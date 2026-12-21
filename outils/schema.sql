-- Projet Plume — base de données D1 « plume » (compteur anonyme et messages)
-- Création : npx wrangler d1 execute plume --remote --file outils/schema.sql

-- Totaux par jour : une ligne par règle (« regle:a-a ») et par type de série (« mode:regle »).
-- Aucune donnée ne permet d'identifier un visiteur.
CREATE TABLE IF NOT EXISTS stats (
  jour     TEXT    NOT NULL,            -- AAAA-MM-JJ, heure de Paris
  cle      TEXT    NOT NULL,
  sessions INTEGER NOT NULL DEFAULT 0,  -- séries commencées (au moins une réponse)
  finies   INTEGER NOT NULL DEFAULT 0,  -- séries menées jusqu'au bilan
  reponses INTEGER NOT NULL DEFAULT 0,
  justes   INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (jour, cle)
);

-- Messages de la page Contact.
CREATE TABLE IF NOT EXISTS messages (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  quand   TEXT NOT NULL,                -- date et heure UTC
  sujet   TEXT NOT NULL,
  texte   TEXT NOT NULL,
  contact TEXT,                         -- adresse laissée par l'expéditeur, facultative
  page    TEXT,                         -- page d'où le message a été envoyé
  lu      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS messages_quand ON messages (quand);
