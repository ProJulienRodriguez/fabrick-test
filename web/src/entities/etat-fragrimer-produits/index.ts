/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { EtatFragrimerProduits } from './model/etat-fragrimer-produits';
export { etatFragrimerProduitsGateway, type EtatFragrimerProduitsGateway } from './api/etat-fragrimer-produits.gateway';
