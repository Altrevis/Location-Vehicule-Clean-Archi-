import { ErreurMetier } from '../partage/erreurs.js';

const UN_JOUR = 24 * 60 * 60 * 1000;

function verifierDate(date) {
  const estValide =
    typeof date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(Date.parse(date)) &&
    new Date(date).toISOString().startsWith(date); 
  if (!estValide) {
    throw new ErreurMetier('Une date doit être valide et au format AAAA-MM-JJ');
  }
}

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
