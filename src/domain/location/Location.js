import {
  AnnulationImpossible,
  ChoixDuLieuImpossible,
  PaiementImpossible,
} from '../partage/erreurs.js';
import { Reservee } from './statuts/Reservee.js';

export class Location {
  #statut;
  #lieuDeRecuperation = null;
  #expireLe;

  constructor({ id, clientId, vehiculeId, periode, montant, expireLe }) {
    this.id = id;
    this.clientId = clientId;
    this.vehiculeId = vehiculeId;
    this.periode = periode;
    this.montant = montant;
    this.#expireLe = expireLe.getTime();
    this.#statut = new Reservee(expireLe);
    Object.freeze(this);
  }

  statut(maintenant) {
    return this.#statut.au(maintenant).nom;
  }

  bloqueLeVehicule(maintenant) {
    return this.#statut.au(maintenant).bloqueLeVehicule;
  }

  get expireLe() {
    return new Date(this.#expireLe);
  }

  get lieuDeRecuperation() {
    return this.#lieuDeRecuperation;
  }

  payer(clientId, montant, maintenant) {
    if (clientId !== this.clientId) {
      throw new PaiementImpossible('Un client ne peut payer que sa propre réservation');
    }
    const statutSuivant = this.#statut.au(maintenant).payer();
    if (!montant.estEgalA(this.montant)) {
      throw new PaiementImpossible('Le montant payé ne correspond pas au prix de la location');
    }
    this.#statut = statutSuivant;
  }

  choisirLieuDeRecuperation(clientId, lieu) {
    if (clientId !== this.clientId) {
      throw new ChoixDuLieuImpossible('Un client ne peut choisir le lieu que de sa propre location');
    }
    this.#statut.verifierChoixDuLieu();
    this.#lieuDeRecuperation = lieu;
  }

  annuler(clientId) {
    if (clientId !== this.clientId) {
      throw new AnnulationImpossible('Un client ne peut annuler que sa propre réservation');
    }
    this.#statut = this.#statut.annuler();
  }
}
