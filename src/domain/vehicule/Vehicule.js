export class Vehicule {
  constructor(id, modele) {
    this.id = id;
    this.modele = modele;
    Object.freeze(this);
  }

  prixPour(periode) {
    return this.modele.type.prixPour(periode);
  }
}
