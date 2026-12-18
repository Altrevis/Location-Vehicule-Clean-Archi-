import { ErreurMetier } from './erreurs.js';

export function verifierDate(date) {
  const estValide =
    typeof date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(Date.parse(date)) &&
    new Date(date).toISOString().startsWith(date);
  if (!estValide) {
    throw new ErreurMetier('Une date doit être valide et au format AAAA-MM-JJ');
  }
}
