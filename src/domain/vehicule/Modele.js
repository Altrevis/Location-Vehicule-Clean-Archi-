import { texteObligatoire } from '../partage/texteObligatoire.js';

export class Modele {
  constructor({ nom, marque, type }) {
    this.nom = texteObligatoire(nom, 'Le modèle');
    this.marque = marque;
    this.type = type;
    Object.freeze(this);
  }
}
