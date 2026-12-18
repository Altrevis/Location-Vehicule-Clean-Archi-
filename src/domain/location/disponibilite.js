function bloque(location, vehicule, periode, maintenant) {
  return (
    location.bloqueLeVehicule(maintenant) &&
    location.vehiculeId === vehicule.id &&
    location.periode.chevauche(periode)
  );
}

export function estDisponible(vehicule, periode, locations, maintenant) {
  return !locations.some((location) => bloque(location, vehicule, periode, maintenant));
}
