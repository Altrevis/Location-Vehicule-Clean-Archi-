import { Annulee } from './Annulee.js';
import { Expiree } from './Expiree.js';
import { Payee } from './Payee.js';
import { StatutLocation } from './StatutLocation.js';

export class Reservee extends StatutLocation {
  #expireLe;

  constructor(expireLe) {
    super('RESERVEE', { bloqueLeVehicule: true });
    this.#expireLe = expireLe.getTime();
  }

  au(maintenant) {
    return maintenant.getTime() >= this.#expireLe ? new Expiree() : this;
  }

  payer() {
    return new Payee();
  }

  annuler() {
    return new Annulee();
  }
}
