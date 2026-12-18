import { texteObligatoire } from '../partage/texteObligatoire.js';

export class TypeVehicule {
  constructor(nom, tarifJournalier) {
    this.nom = texteObligatoire(nom, 'Le type de véhicule');
    this.tarifJournalier = tarifJournalier;
    Object.freeze(this);
  }

  prixPour(periode) {
    return this.tarifJournalier.multiplier(periode.nombreDeJours());
  }
}
