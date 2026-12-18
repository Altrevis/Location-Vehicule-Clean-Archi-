import { ErreurMetier } from './erreurs.js';

export class Montant {
  constructor(centimes) {
    if (!Number.isInteger(centimes) || centimes < 0) {
      throw new ErreurMetier('Un montant doit être un nombre entier de centimes, positif ou nul');
    }
    this.centimes = centimes;
    Object.freeze(this);
  }

  static euros(valeur) {
    return new Montant(Math.round(valeur * 100));
  }

  multiplier(facteur) {
    return new Montant(this.centimes * facteur);
  }

  estEgalA(autre) {
    return this.centimes === autre.centimes;
  }

  enEuros() {
    return this.centimes / 100;
  }
}
