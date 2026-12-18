import { Location } from './Location.js';
import { VehiculeIndisponible } from '../partage/erreurs.js';

export function estDisponible(vehicule, periode, locations, maintenant) {
  return !locations.some((location) => location.bloque(vehicule, periode, maintenant));
}

export function reserver({ id, client, vehicule, periode, locations, maintenant }) {
  if (!estDisponible(vehicule, periode, locations, maintenant)) {
    throw new VehiculeIndisponible('Ce véhicule est déjà loué sur cette période');
  }
  return new Location({ id, clientId: client.id, vehicule, periode, reserveeLe: maintenant });
}
