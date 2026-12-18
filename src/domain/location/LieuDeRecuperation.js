import { texteObligatoire } from '../partage/texteObligatoire.js';

export class LieuDeRecuperation {
  constructor(nom, adresse) {
    this.nom = texteObligatoire(nom, 'Le nom du lieu');
    this.adresse = texteObligatoire(adresse, "L'adresse du lieu");
    Object.freeze(this);
  }
}
