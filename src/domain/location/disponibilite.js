const STATUTS_BLOQUANTS = ['RESERVEE', 'PAYEE'];

function bloque(location, vehicule, periode, maintenant) {
  return (
    STATUTS_BLOQUANTS.includes(location.statut(maintenant)) &&
    location.vehiculeId === vehicule.id &&
    location.periode.chevauche(periode)
  );
}

export function estDisponible(vehicule, periode, locations, maintenant) {
  return !locations.some((location) => bloque(location, vehicule, periode, maintenant));
}
