/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Sv8ZoneViticoleProduit } from './model/sv8-zone-viticole-produit';
export { sv8ZoneViticoleProduitGateway, type Sv8ZoneViticoleProduitGateway } from './api/sv8-zone-viticole-produit.gateway';
