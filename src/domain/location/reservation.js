import { VehiculeIndisponible } from '../partage/erreurs.js';
import { dateLimiteDePaiement } from './delaiDePaiement.js';
import { estDisponible } from './disponibilite.js';
import { Location } from './Location.js';

export function reserver({ id, client, vehicule, periode, locations, maintenant }) {
  if (!estDisponible(vehicule, periode, locations, maintenant)) {
    throw new VehiculeIndisponible('Ce véhicule est déjà loué sur cette période');
  }
  return new Location({
    id,
    clientId: client.id,
    vehiculeId: vehicule.id,
    periode,
    montant: vehicule.prixPour(periode),
    expireLe: dateLimiteDePaiement(maintenant),
  });
}
