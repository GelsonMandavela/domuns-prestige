# Domuns Prestige

Aplicação web em React/Vite com uma API local em Node.js e persistência SQLite.

## Executar

Requer Node.js 22.5 ou superior.

```bash
npm install
npm run dev
```

O comando inicia a aplicação web e a API. Abra o endereço local apresentado pelo Vite.

## Publicação no GitHub Pages

O workflow de GitHub Actions compila o frontend com o base path do repositório e
publica o conteúdo de `dist/`. Nas definições do repositório, configure **Pages →
Build and deployment → Source** como **GitHub Actions**. O workflow também publica
uma página de fallback para permitir abrir e atualizar rotas da aplicação.

## Estrutura do projeto

- `index.html`: única página de entrada do Vite.
- `src/site/`: página pública do site.
- `src/app/`: autenticação, dashboard e gestão de clientes.
- `server/index.js`: API local e criação das tabelas `clientes`, `utilizadores` e `sessoes`.
- `data/domuns.sqlite`: base SQLite criada/usada pela API; ignorada pelo Git.
- `database/media-schema.sql`: esquema opcional para tabelas de multimédia.
- `public/css/` e `public/js/`: ficheiros AdminLTE referenciados por `index.html`.

As antigas páginas HTML do template AdminLTE (demos, exemplos de formulários e layouts)
não fazem parte da aplicação React e foram removidas. Os ficheiros AdminLTE em `public/`
foram mantidos porque a entrada atual ainda os carrega.

## Base de dados

Os utilizadores, sessões e clientes são guardados em `data/domuns.sqlite`. As senhas são
armazenadas como hash com salt e as sessões usam um cookie HTTP-only. A API só aceita
ligações locais. Ao criar uma conta, guarde o código de recuperação: é necessário para
redefinir a senha e só é apresentado uma vez.

Para inspecionar a base com o DB Browser for SQLite:

```bash
sqlitebrowser data/domuns.sqlite
```

A aplicação usa SQLite local; a configuração Firebase antiga não é necessária e não é
carregada. A aplicação não importa nem apaga dados que possam continuar hospedados no
Firebase.

As tabelas de multimédia ainda não existem na base atual. Para criá-las:

```bash
sqlite3 data/domuns.sqlite < database/media-schema.sql
```
