import { AnnulationImpossible } from '../../partage/erreurs.js';
import { StatutLocation } from './StatutLocation.js';

export class Annulee extends StatutLocation {
  constructor() {
    super('ANNULEE', { bloqueLeVehicule: false });
  }

  annuler() {
    throw new AnnulationImpossible('Cette réservation est déjà annulée');
  }
}
