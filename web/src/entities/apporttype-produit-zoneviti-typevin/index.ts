/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ApporttypeProduitZonevitiTypevin, DemandeComposition, LigneComposition, ProduitPropose } from './model/apporttype-produit-zoneviti-typevin';
export { apporttypeProduitZonevitiTypevinGateway, type ApporttypeProduitZonevitiTypevinGateway } from './api/apporttype-produit-zoneviti-typevin.gateway';
