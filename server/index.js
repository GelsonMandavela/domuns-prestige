import { Buffer } from 'node:buffer';
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { createServer } from 'node:http';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import process from 'node:process';
import { DatabaseSync } from 'node:sqlite';
import { promisify } from 'node:util';

const port = Number(process.env.API_PORT || 3001);
const databasePath = resolve(process.env.SQLITE_DB_PATH || 'data/domuns.sqlite');
const maxRequestBytes = 1024 * 1024;

mkdirSync(dirname(databasePath), { recursive: true });

const database = new DatabaseSync(databasePath);
const scrypt = promisify(scryptCallback);
database.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;
  CREATE TABLE IF NOT EXISTS clientes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    tel TEXT NOT NULL,
    endereco TEXT NOT NULL,
    email TEXT NOT NULL,
    criado_em TEXT NOT NULL,
    atualizado_em TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS utilizadores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    senha_hash BLOB NOT NULL,
    senha_salt BLOB NOT NULL,
    codigo_recuperacao_hash TEXT NOT NULL,
    criado_em TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessoes (
    token_hash TEXT PRIMARY KEY,
    utilizador_id INTEGER NOT NULL REFERENCES utilizadores(id) ON DELETE CASCADE,
    expira_em TEXT NOT NULL
  );
`);

const toCliente = (row) => ({
  id: row.id,
  nome: row.nome,
  tel: row.tel,
  endereco: row.endereco,
  email: row.email,
  criadoEm: row.criado_em,
  atualizadoEm: row.atualizado_em,
});

const sendJson = (response, status, payload) => {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function readJson(request) {
  let body = '';
  for await (const chunk of request) {
    body += chunk;
    if (Buffer.byteLength(body) > maxRequestBytes) {
      request.resume();
      throw new HttpError(413, 'O pedido excede o tamanho permitido.');
    }
  }

  try {
    return JSON.parse(body);
  } catch {
    throw new HttpError(400, 'O corpo do pedido não contém JSON válido.');
  }
}

async function readJsonObject(request) {
  if (!request.headers['content-type']?.includes('application/json')) {
    throw new HttpError(415, 'O pedido deve usar application/json.');
  }
  const body = await readJson(request);
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'Os dados enviados são inválidos.');
  }
  return body;
}

function validarCliente(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new HttpError(400, 'Os dados do cliente são inválidos.');
  }

  const cliente = {
    nome: typeof value.nome === 'string' ? value.nome.trim() : '',
    tel: typeof value.tel === 'string' ? value.tel.trim() : '',
    endereco: typeof value.endereco === 'string' ? value.endereco.trim() : '',
    email: typeof value.email === 'string' ? value.email.trim() : '',
  };

  if (Object.values(cliente).some((field) => !field)) {
    throw new HttpError(400, 'Preencha todos os campos do cliente.');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cliente.email)) {
    throw new HttpError(400, 'O endereço de e-mail é inválido.');
  }

  return cliente;
}

const selectCliente = database.prepare('SELECT * FROM clientes WHERE id = ?');
const selectClientes = database.prepare('SELECT * FROM clientes ORDER BY id DESC');
const insertCliente = database.prepare(`
  INSERT INTO clientes (nome, tel, endereco, email, criado_em, atualizado_em)
  VALUES (?, ?, ?, ?, ?, ?)
`);
const updateCliente = database.prepare(`
  UPDATE clientes
  SET nome = ?, tel = ?, endereco = ?, email = ?, atualizado_em = ?
  WHERE id = ?
`);
const deleteCliente = database.prepare('DELETE FROM clientes WHERE id = ?');
const selectUserByEmail = database.prepare('SELECT * FROM utilizadores WHERE email = ?');
const insertUser = database.prepare(`
  INSERT INTO utilizadores (email, senha_hash, senha_salt, codigo_recuperacao_hash, criado_em)
  VALUES (?, ?, ?, ?, ?)
`);
const updateUserPassword = database.prepare(`
  UPDATE utilizadores
  SET senha_hash = ?, senha_salt = ?, codigo_recuperacao_hash = ''
  WHERE id = ?
`);
const insertSession = database.prepare(`
  INSERT INTO sessoes (token_hash, utilizador_id, expira_em) VALUES (?, ?, ?)
`);
const selectSessionUser = database.prepare(`
  SELECT u.id, u.email
  FROM sessoes s JOIN utilizadores u ON u.id = s.utilizador_id
  WHERE s.token_hash = ? AND s.expira_em > ?
`);
const deleteSession = database.prepare('DELETE FROM sessoes WHERE token_hash = ?');
const deleteUserSessions = database.prepare('DELETE FROM sessoes WHERE utilizador_id = ?');

const hashToken = (token) => createHash('sha256').update(token).digest('hex');
const sessionCookie = (token, maxAge) =>
  `dp_session=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}`;

function readSessionToken(request) {
  const cookie = request.headers.cookie
    ?.split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith('dp_session='));
  return cookie?.slice('dp_session='.length) || '';
}

function validarEmail(value) {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new HttpError(400, 'O endereço de e-mail é inválido.');
  }
  return email;
}

function validarSenha(value) {
  if (typeof value !== 'string' || value.length < 8 || Buffer.byteLength(value) > 128) {
    throw new HttpError(400, 'A senha deve ter entre 8 e 128 bytes.');
  }
  return value;
}

async function criarHashSenha(password, salt = randomBytes(16)) {
  return { hash: await scrypt(password, salt, 64), salt };
}

async function validarSenhaUtilizador(user, password) {
  const hash = await scrypt(password, user.senha_salt, 64);
  return timingSafeEqual(hash, user.senha_hash);
}

async function handleAuthRequest(request, response, url) {
  if (request.method === 'POST' && url.pathname === '/api/auth/register') {
    const body = await readJsonObject(request);
    const email = validarEmail(body.email);
    const password = validarSenha(body.password);
    const existing = selectUserByEmail.get(email);
    if (existing) {
      throw new HttpError(409, 'Já existe uma conta com este e-mail.');
    }

    const { hash, salt } = await criarHashSenha(password);
    const recoveryCode = randomBytes(16).toString('hex');
    const result = insertUser.run(
      email,
      hash,
      salt,
      hashToken(recoveryCode),
      new Date().toISOString(),
    );
    sendJson(response, 201, { email, recoveryCode, id: result.lastInsertRowid });
    return true;
  }

  if (request.method === 'POST' && url.pathname === '/api/auth/login') {
    const body = await readJsonObject(request);
    const email = validarEmail(body.email);
    const password = typeof body.password === 'string' ? body.password : '';
    const user = selectUserByEmail.get(email);
    if (!user || Buffer.byteLength(password) > 128 ||
      !(await validarSenhaUtilizador(user, password))) {
      throw new HttpError(401, 'E-mail ou senha incorretos.');
    }

    const token = randomBytes(32).toString('hex');
    const maxAge = 60 * 60 * 24 * 30;
    insertSession.run(
      hashToken(token),
      user.id,
      new Date(Date.now() + maxAge * 1000).toISOString(),
    );
    response.setHeader('Set-Cookie', sessionCookie(token, maxAge));
    sendJson(response, 200, { id: user.id, email: user.email });
    return true;
  }

  if (request.method === 'GET' && url.pathname === '/api/auth/me') {
    const token = readSessionToken(request);
    const user = token
      ? selectSessionUser.get(hashToken(token), new Date().toISOString())
      : null;
    if (!user) {
      throw new HttpError(401, 'A sessão não é válida.');
    }
    sendJson(response, 200, user);
    return true;
  }

  if (request.method === 'POST' && url.pathname === '/api/auth/logout') {
    const token = readSessionToken(request);
    if (token) deleteSession.run(hashToken(token));
    response.setHeader('Set-Cookie', sessionCookie('', 0));
    sendJson(response, 200, { terminado: true });
    return true;
  }

  if (request.method === 'POST' && url.pathname === '/api/auth/reset-password') {
    const body = await readJsonObject(request);
    const email = validarEmail(body.email);
    const recoveryCode = typeof body.recoveryCode === 'string' ? body.recoveryCode : '';
    const password = validarSenha(body.password);
    const user = selectUserByEmail.get(email);
    if (!user || !user.codigo_recuperacao_hash ||
      hashToken(recoveryCode) !== user.codigo_recuperacao_hash) {
      throw new HttpError(400, 'E-mail ou código de recuperação inválido.');
    }

    const { hash, salt } = await criarHashSenha(password);
    updateUserPassword.run(hash, salt, user.id);
    deleteUserSessions.run(user.id);
    sendJson(response, 200, { redefinida: true });
    return true;
  }

  return false;
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://127.0.0.1');
    if (await handleAuthRequest(request, response, url)) return;

    const match = url.pathname.match(/^\/api\/clientes(?:\/(\d+))?$/);

    if (!match) {
      sendJson(response, 404, { error: 'Endpoint não encontrado.' });
      return;
    }

    const token = readSessionToken(request);
    const sessionUser = token
      ? selectSessionUser.get(hashToken(token), new Date().toISOString())
      : null;
    if (!sessionUser) {
      throw new HttpError(401, 'Inicie sessão para aceder aos clientes.');
    }

    const id = match[1] ? Number(match[1]) : null;

    if (request.method === 'GET' && id === null) {
      sendJson(response, 200, selectClientes.all().map(toCliente));
      return;
    }

    if (request.method === 'POST' && id === null) {
      if (!request.headers['content-type']?.includes('application/json')) {
        throw new HttpError(415, 'O pedido deve usar application/json.');
      }

      const cliente = validarCliente(await readJson(request));
      const agora = new Date().toISOString();
      const result = insertCliente.run(
        cliente.nome,
        cliente.tel,
        cliente.endereco,
        cliente.email,
        agora,
        agora,
      );
      sendJson(response, 201, toCliente(selectCliente.get(result.lastInsertRowid)));
      return;
    }

    if (request.method === 'PUT' && id !== null) {
      if (!request.headers['content-type']?.includes('application/json')) {
        throw new HttpError(415, 'O pedido deve usar application/json.');
      }

      const cliente = validarCliente(await readJson(request));
      const result = updateCliente.run(
        cliente.nome,
        cliente.tel,
        cliente.endereco,
        cliente.email,
        new Date().toISOString(),
        id,
      );
      if (result.changes === 0) {
        throw new HttpError(404, 'Cliente não encontrado.');
      }
      sendJson(response, 200, toCliente(selectCliente.get(id)));
      return;
    }

    if (request.method === 'DELETE' && id !== null) {
      const result = deleteCliente.run(id);
      if (result.changes === 0) {
        throw new HttpError(404, 'Cliente não encontrado.');
      }
      sendJson(response, 200, { id, removido: true });
      return;
    }

    sendJson(response, 405, { error: 'Método não permitido.' });
  } catch (error) {
    if (error instanceof HttpError) {
      sendJson(response, error.status, { error: error.message });
      return;
    }

    console.error('Erro na API de clientes:', error);
    sendJson(response, 500, { error: 'Não foi possível concluir o pedido.' });
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`API SQLite disponível em http://127.0.0.1:${port}`);
  console.log(`Base de dados SQLite: ${databasePath}`);
});

function closeServer() {
  server.close(() => {
    database.close();
    process.exit(0);
  });
}

process.on('SIGINT', closeServer);
process.on('SIGTERM', closeServer);
