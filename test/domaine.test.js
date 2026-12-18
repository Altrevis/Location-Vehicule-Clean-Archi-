import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Client } from '../src/domain/client/Client.js';
import { LieuDeRecuperation } from '../src/domain/location/LieuDeRecuperation.js';
import { Periode } from '../src/domain/location/Periode.js';
import { reserver } from '../src/domain/location/reservation.js';
import { StatutLocation } from '../src/domain/location/statuts/StatutLocation.js';
import { Montant } from '../src/domain/partage/Montant.js';
import {
  AnnulationImpossible,
  ChoixDuLieuImpossible,
  ErreurMetier,
  PaiementImpossible,
  VehiculeIndisponible,
} from '../src/domain/partage/erreurs.js';
import { Marque } from '../src/domain/vehicule/Marque.js';
import { Modele } from '../src/domain/vehicule/Modele.js';
import { TypeVehicule } from '../src/domain/vehicule/TypeVehicule.js';
import { Vehicule } from '../src/domain/vehicule/Vehicule.js';

const alice = new Client('c1', 'Alice');
const citadine = new TypeVehicule('citadine', Montant.euros(35));
const clio = new Vehicule(
  'v1',
  new Modele({ nom: 'Clio', marque: new Marque('Renault'), type: citadine }),
);
const peugeot = new Vehicule(
  'v2',
  new Modele({ nom: '208', marque: new Marque('Peugeot'), type: citadine }),
);
const gare = new LieuDeRecuperation('Agence de la gare', '1 place de la Gare, Lyon');

const MIDI = new Date('2027-01-01T12:00:00Z');
const MIDI_29 = new Date('2027-01-01T12:29:59Z');
const MIDI_30 = new Date('2027-01-01T12:30:00Z');

const louer = (debut, fin, locations = [], vehicule = clio, maintenant = MIDI) =>
  reserver({
    id: 'l1',
    client: alice,
    vehicule,
    periode: new Periode(debut, fin),
    locations,
    maintenant,
  });

test('une période compte le premier et le dernier jour', () => {
  assert.equal(new Periode('2027-01-10', '2027-01-10').nombreDeJours(), 1);
  assert.equal(new Periode('2027-01-30', '2027-02-02').nombreDeJours(), 4);
});

test('une période invalide est refusée', () => {
  assert.throws(() => new Periode('2027-01-12', '2027-01-10'), ErreurMetier);
  assert.throws(() => new Periode('2027-02-30', '2027-03-02'), ErreurMetier);
  assert.throws(() => new Periode('demain', '2027-03-02'), ErreurMetier);
  assert.throws(() => new Periode(undefined, undefined), ErreurMetier);
});

test('le montant vaut la durée multipliée par le tarif du type de véhicule', () => {
  assert.equal(louer('2027-01-10', '2027-01-12').montant.enEuros(), 105);
});

test('un véhicule déjà loué est indisponible, même pour un seul jour commun', () => {
  const locations = [louer('2027-01-10', '2027-01-12')];
  assert.throws(() => louer('2027-01-12', '2027-01-15', locations), VehiculeIndisponible);
  assert.doesNotThrow(() => louer('2027-01-13', '2027-01-15', locations));
  assert.doesNotThrow(() => louer('2027-01-10', '2027-01-12', locations, peugeot));
});

test('une annulation libère le véhicule', () => {
  const location = louer('2027-01-10', '2027-01-12');
  location.annuler('c1');
  assert.equal(location.statut(MIDI), 'ANNULEE');
  assert.doesNotThrow(() => louer('2027-01-10', '2027-01-12', [location]));
});

test("on n'annule ni deux fois, ni la réservation d'un autre", () => {
  const location = louer('2027-01-10', '2027-01-12');
  assert.throws(() => location.annuler('c2'), AnnulationImpossible);
  location.annuler('c1');
  assert.throws(() => location.annuler('c1'), AnnulationImpossible);
});

test('un véhicule a un modèle, qui a une marque et un type', () => {
  assert.equal(clio.modele.nom, 'Clio');
  assert.equal(clio.modele.marque.nom, 'Renault');
  assert.equal(clio.modele.type.nom, 'citadine');
});

test('le type, la marque, le modèle et le lieu doivent être renseignés', () => {
  assert.throws(() => new TypeVehicule('', Montant.euros(35)), ErreurMetier);
  assert.throws(() => new Marque('  '), ErreurMetier);
  assert.throws(() => new Modele({ marque: new Marque('Renault'), type: citadine }), ErreurMetier);
  assert.throws(() => new LieuDeRecuperation('Agence de la gare', ''), ErreurMetier);
});

test('une location se réserve, se paie, puis reçoit un lieu de récupération', () => {
  const location = louer('2027-01-10', '2027-01-12');
  assert.equal(location.statut(MIDI), 'RESERVEE');
  location.payer('c1', Montant.euros(105), MIDI);
  assert.equal(location.statut(MIDI), 'PAYEE');
  location.choisirLieuDeRecuperation('c1', gare);
  assert.equal(location.lieuDeRecuperation, gare);
});

test('un paiement est refusé si le montant, le client ou le statut ne convient pas', () => {
  const location = louer('2027-01-10', '2027-01-12');
  assert.throws(() => location.payer('c1', Montant.euros(100), MIDI), PaiementImpossible);
  assert.throws(() => location.payer('c2', Montant.euros(105), MIDI), PaiementImpossible);
  assert.equal(location.statut(MIDI), 'RESERVEE');
  location.payer('c1', Montant.euros(105), MIDI);
  assert.throws(() => location.payer('c1', Montant.euros(105), MIDI), PaiementImpossible);

  const annulee = louer('2027-01-10', '2027-01-12');
  annulee.annuler('c1');
  assert.throws(() => annulee.payer('c1', Montant.euros(105), MIDI), PaiementImpossible);
});

test('le lieu se choisit après le paiement, et seulement par le client', () => {
  const location = louer('2027-01-10', '2027-01-12');
  assert.throws(() => location.choisirLieuDeRecuperation('c1', gare), ChoixDuLieuImpossible);
  location.payer('c1', Montant.euros(105), MIDI);
  assert.throws(() => location.choisirLieuDeRecuperation('c2', gare), ChoixDuLieuImpossible);
  assert.equal(location.lieuDeRecuperation, null);
});

test("une location payée bloque le véhicule et ne s'annule plus", () => {
  const location = louer('2027-01-10', '2027-01-12');
  location.payer('c1', Montant.euros(105), MIDI);
  assert.throws(() => location.annuler('c1'), AnnulationImpossible);
  assert.throws(() => louer('2027-01-12', '2027-01-15', [location]), VehiculeIndisponible);
});

test('une réservation non payée expire au bout de 30 minutes et libère le véhicule', () => {
  const location = louer('2027-01-10', '2027-01-12');
  assert.deepEqual(location.expireLe, MIDI_30);
  assert.equal(location.statut(MIDI_29), 'RESERVEE');
  assert.throws(
    () => louer('2027-01-10', '2027-01-12', [location], clio, MIDI_29),
    VehiculeIndisponible,
  );
  assert.equal(location.statut(MIDI_30), 'EXPIREE');
  assert.doesNotThrow(() => louer('2027-01-10', '2027-01-12', [location], clio, MIDI_30));
});

test('une réservation se paie avant son expiration, pas après', () => {
  const tropTard = louer('2027-01-10', '2027-01-12');
  assert.throws(() => tropTard.payer('c1', Montant.euros(105), MIDI_30), PaiementImpossible);
  const aTemps = louer('2027-01-10', '2027-01-12');
  assert.doesNotThrow(() => aTemps.payer('c1', Montant.euros(105), MIDI_29));
});

test("une location payée n'expire pas", () => {
  const location = louer('2027-01-10', '2027-01-12');
  location.payer('c1', Montant.euros(105), MIDI);
  assert.equal(location.statut(MIDI_30), 'PAYEE');
  assert.throws(
    () => louer('2027-01-10', '2027-01-12', [location], clio, MIDI_30),
    VehiculeIndisponible,
  );
});

test("un nouveau statut s'ajoute par extension et refuse toute action par défaut", () => {
  class Terminee extends StatutLocation {
    constructor() {
      super('TERMINEE', { bloqueLeVehicule: false });
    }
  }
  const terminee = new Terminee();
  assert.equal(terminee.au(MIDI), terminee);
  assert.throws(() => terminee.payer(), PaiementImpossible);
  assert.throws(() => terminee.annuler(), AnnulationImpossible);
  assert.throws(() => terminee.verifierChoixDuLieu(), ChoixDuLieuImpossible);
});
