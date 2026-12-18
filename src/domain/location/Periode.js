import { ErreurMetier } from '../partage/erreurs.js';
import { verifierDate } from '../partage/verifierDate.js';

const UN_JOUR = 24 * 60 * 60 * 1000;

export class Periode {
  constructor(debut, fin) {
    verifierDate(debut);
    verifierDate(fin);
    if (fin < debut) {
      throw new ErreurMetier('La date de fin doit être après la date de début');
    }
    this.debut = debut;
    this.fin = fin;
    Object.freeze(this);
  }

  nombreDeJours() {
    return (Date.parse(this.fin) - Date.parse(this.debut)) / UN_JOUR + 1;
  }

  chevauche(autre) {
    return this.debut <= autre.fin && autre.debut <= this.fin;
  }
}
