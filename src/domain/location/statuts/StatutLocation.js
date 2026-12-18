import {
  AnnulationImpossible,
  ChoixDuLieuImpossible,
  PaiementImpossible,
} from '../../partage/erreurs.js';

export class StatutLocation {
  constructor(nom, { bloqueLeVehicule }) {
    this.nom = nom;
    this.bloqueLeVehicule = bloqueLeVehicule;
  }

  au(_maintenant) {
    return this;
  }

  payer() {
    throw new PaiementImpossible('Cette location ne peut pas ou plus être payée');
  }

  annuler() {
    throw new AnnulationImpossible('Cette location ne peut pas ou plus être annulée');
  }

  verifierChoixDuLieu() {
    throw new ChoixDuLieuImpossible('La location doit être payée avant de choisir le lieu');
  }
}
