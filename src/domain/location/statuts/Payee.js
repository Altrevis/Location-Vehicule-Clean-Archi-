import { AnnulationImpossible } from '../../partage/erreurs.js';
import { StatutLocation } from './StatutLocation.js';

export class Payee extends StatutLocation {
  constructor() {
    super('PAYEE', { bloqueLeVehicule: true });
  }

  annuler() {
    throw new AnnulationImpossible('Une location déjà payée ne peut pas être annulée');
  }

  verifierChoixDuLieu() {}
}
