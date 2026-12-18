import {
  AnnulationImpossible,
  ChoixDuLieuImpossible,
  PaiementImpossible,
} from '../partage/erreurs.js';

export class Location {
  #statut = 'RESERVEE';
  #lieuDeRecuperation = null;
  #expireLe;

  constructor({ id, clientId, vehiculeId, periode, montant, expireLe }) {
    this.id = id;
    this.clientId = clientId;
    this.vehiculeId = vehiculeId;
    this.periode = periode;
    this.montant = montant;
    this.#expireLe = expireLe.getTime();
    Object.freeze(this);
  }

  statut(maintenant) {
    const estExpiree = this.#statut === 'RESERVEE' && maintenant.getTime() >= this.#expireLe;
    return estExpiree ? 'EXPIREE' : this.#statut;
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
    if (this.statut(maintenant) !== 'RESERVEE') {
      throw new PaiementImpossible('Cette réservation est déjà payée, annulée ou expirée');
    }
    if (!montant.estEgalA(this.montant)) {
      throw new PaiementImpossible('Le montant payé ne correspond pas au prix de la location');
    }
    this.#statut = 'PAYEE';
  }

  choisirLieuDeRecuperation(clientId, lieu) {
    if (clientId !== this.clientId) {
      throw new ChoixDuLieuImpossible('Un client ne peut choisir le lieu que de sa propre location');
    }
    if (this.#statut !== 'PAYEE') {
      throw new ChoixDuLieuImpossible('La location doit être payée avant de choisir le lieu');
    }
    this.#lieuDeRecuperation = lieu;
  }

  annuler(clientId) {
    if (clientId !== this.clientId) {
      throw new AnnulationImpossible('Un client ne peut annuler que sa propre réservation');
    }
    if (this.#statut === 'PAYEE') {
      throw new AnnulationImpossible('Une location déjà payée ne peut pas être annulée');
    }
    if (this.#statut === 'ANNULEE') {
      throw new AnnulationImpossible('Cette réservation est déjà annulée');
    }
    this.#statut = 'ANNULEE';
  }
}
