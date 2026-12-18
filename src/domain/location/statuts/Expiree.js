import { StatutLocation } from './StatutLocation.js';

export class Expiree extends StatutLocation {
  constructor() {
    super('EXPIREE', { bloqueLeVehicule: false });
  }
}
