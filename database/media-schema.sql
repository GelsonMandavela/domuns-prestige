CREATE TABLE IF NOT EXISTS imagens_carrossel (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ficheiro TEXT NOT NULL,
  texto_alternativo TEXT NOT NULL,
  legenda TEXT,
  ordem INTEGER NOT NULL DEFAULT 0,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
  criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_imagens_carrossel_ativas_ordem
  ON imagens_carrossel (ativo, ordem, id);

CREATE TABLE IF NOT EXISTS videos_site (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  descricao TEXT,
  ficheiro TEXT NOT NULL,
  poster TEXT,
  ordem INTEGER NOT NULL DEFAULT 0,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
  criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_videos_site_ativos_ordem
  ON videos_site (ativo, ordem, id);

CREATE TABLE IF NOT EXISTS audios_site (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  titulo TEXT NOT NULL,
  descricao TEXT,
  ficheiro TEXT NOT NULL,
  ordem INTEGER NOT NULL DEFAULT 0,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0, 1)),
  criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_audios_site_ativos_ordem
  ON audios_site (ativo, ordem, id);
