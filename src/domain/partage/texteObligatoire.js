import { ErreurMetier } from './erreurs.js';

export function texteObligatoire(valeur, libelle) {
  if (typeof valeur !== 'string' || valeur.trim() === '') {
    throw new ErreurMetier(`${libelle} est obligatoire`);
  }
  return valeur.trim();
}
