/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { ModeleImportapportDetail } from './model/modele-importapport-detail';
export {
  CHAMP_MODELE,
  CHAMPS_MODELE,
  chargerModele,
  controleViable,
  doitExister,
  donneElementDetail,
  valeurNumerique,
  type ChampModele,
  type DetailModele,
  type ElementControle,
  type ResultatViabilite,
} from './model/controle-modele';
export { modeleImportapportDetailGateway, type ModeleImportapportDetailGateway } from './api/modele-importapport-detail.gateway';
