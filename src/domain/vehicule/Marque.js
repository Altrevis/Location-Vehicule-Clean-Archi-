import { texteObligatoire } from '../partage/texteObligatoire.js';

export class Marque {
  constructor(nom) {
    this.nom = texteObligatoire(nom, 'La marque');
    Object.freeze(this);
  }
}
