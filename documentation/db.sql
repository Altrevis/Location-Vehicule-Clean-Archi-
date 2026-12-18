-- Location de véhicules : schéma PostgreSQL
-- Import dans dbdiagram.io : Import > From PostgreSQL

-- EXPIREE n'est pas stocké : une location RESERVEE est expirée dès que expire_le est atteint.
CREATE TYPE statut_location AS ENUM ('RESERVEE', 'PAYEE', 'ANNULEE');

-- Véhicule

CREATE TABLE types_vehicule (
  id INTEGER PRIMARY KEY,
  nom VARCHAR(100) NOT NULL UNIQUE,
  tarif_journalier_centimes INTEGER NOT NULL CHECK (tarif_journalier_centimes >= 0)
);

CREATE TABLE marques (
  id INTEGER PRIMARY KEY,
  nom VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE modeles (
  id INTEGER PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  marque_id INTEGER NOT NULL REFERENCES marques (id),
  type_vehicule_id INTEGER NOT NULL REFERENCES types_vehicule (id),
  UNIQUE (marque_id, nom)
);

CREATE TABLE vehicules (
  id VARCHAR(36) PRIMARY KEY,
  modele_id INTEGER NOT NULL REFERENCES modeles (id)
);

-- Client

CREATE TABLE clients (
  id VARCHAR(36) PRIMARY KEY,
  nom VARCHAR(100) NOT NULL
);

-- Location

CREATE TABLE lieux_de_recuperation (
  id INTEGER PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  adresse VARCHAR(255) NOT NULL
);

-- montant_centimes est figé à la réservation : un changement de tarif ne le modifie pas.
-- lieu_de_recuperation_id reste vide tant que la location n'est pas payée.
CREATE TABLE locations (
  id VARCHAR(36) PRIMARY KEY,
  client_id VARCHAR(36) NOT NULL REFERENCES clients (id),
  vehicule_id VARCHAR(36) NOT NULL REFERENCES vehicules (id),
  lieu_de_recuperation_id INTEGER REFERENCES lieux_de_recuperation (id),
  date_debut DATE NOT NULL,
  date_fin DATE NOT NULL,
  montant_centimes INTEGER NOT NULL CHECK (montant_centimes >= 0),
  statut statut_location NOT NULL DEFAULT 'RESERVEE',
  expire_le TIMESTAMPTZ NOT NULL,
  CHECK (date_fin >= date_debut),
  CHECK (lieu_de_recuperation_id IS NULL OR statut = 'PAYEE')
);

CREATE INDEX idx_locations_disponibilite ON locations (vehicule_id, date_debut, date_fin);
CREATE INDEX idx_locations_client ON locations (client_id);
