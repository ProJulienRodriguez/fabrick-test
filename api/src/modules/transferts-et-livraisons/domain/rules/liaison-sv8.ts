import type { ApportTransfert } from '../apport-transfert';

/*
 * Fiche transfert d'apports.Validation_Local (docs/origine/fiche_apport_transfert.md l. 1662-1693, règle l. 23) :
 * en modification, si le site d'origine, le produit, le poids ou le volume changent et que le transfert est lié à des
 * apports dans l'apurement SV8 (APPORT_TRANSFERT_REPARTITION), l'origine demande confirmation (OuiNon, Non par défaut) ;
 * Non → RepriseSaisie (rien n'est enregistré) ; Oui → suppression des liaisons
 * (DELETE FROM APPORT_TRANSFERT_REPARTITION WHERE IDAPPORT_TRANSFERT=%1) puis enregistrement.
 */

/** Les quatre lignes d'OuiNon, réunies par un retour à la ligne (déduction : OuiNon affiche un paramètre par ligne). */
export const QUESTION_LIAISON_SV8 = [
  "Des éléments impactant les apports liés aux transferts dans l'apurement SV8 (site, produit, poids, volume) ont été modifiés.",
  'Cette modification entraine la suppression de la liaison entre les transferts et les apports.',
  "Vous devrez retourner dans l'apurement SV8 pour refaire cette liaison.",
  'Confirmez-vous votre choix ?',
].join('\n');

type ChampImpactant = 'IDSITES_DISTILLERIES_ORIGINE' | 'IDPRODUITS' | 'POIDSNET' | 'VOLUME';
const CHAMPS_IMPACTANTS: readonly ChampImpactant[] = ['IDSITES_DISTILLERIES_ORIGINE', 'IDPRODUITS', 'POIDSNET', 'VOLUME'];

/** Valeur numérique comparée (rubrique numérique HFSQL : vide = 0). */
function nombre(valeur: unknown): number {
  const n = Number(valeur ?? 0);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Validation_Local l. 1667 : APPORT_TRANSFERT.IDSITES_DISTILLERIES_ORIGINE <> CMB_SiteOrigine OU IDPRODUITS <> CMB_Produits
 * OU POIDSNET <> Poids net OU VOLUME <> Volume. Seuls les champs transmis sont comparés (les autres sont inchangés).
 */
export function modificationImpacteApurementSv8(enregistre: Partial<ApportTransfert>, saisie: Partial<ApportTransfert>): boolean {
  return CHAMPS_IMPACTANTS.some((champ) => champ in saisie && nombre(saisie[champ]) !== nombre(enregistre[champ]));
}
