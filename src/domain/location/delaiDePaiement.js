const DELAI_DE_PAIEMENT = 30 * 60 * 1000;

export function dateLimiteDePaiement(reserveeLe) {
  return new Date(reserveeLe.getTime() + DELAI_DE_PAIEMENT);
}
