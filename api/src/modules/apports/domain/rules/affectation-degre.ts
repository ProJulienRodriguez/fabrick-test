import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Modification des degrés › Appliquer : Modification des degrés.Affecter_Degre_Selection et Appliquer_nouveau_Degre
 * (docs/origine/fen_affectation_degre.md l. 371-460).
 */

/** [APP-R50] TableSelect(Table_REQ_ApportSaisieDegres) <= 0 → Info « Aucune ligne sélectionnée », RETOUR. */
export const MESSAGE_AUCUNE_LIGNE = 'Aucune ligne sélectionnée';

export function verifierLignesSelectionnees(ids: readonly unknown[]): void {
  if (ids.length === 0) throw new BusinessError('invalid', MESSAGE_AUCUNE_LIGNE);
}

/** [COM-R6] Demande_Autorisation(3, "Affectation du degré", "Affecter le degré saisi aux lignes sélectionnées?"). */
export const QUESTION_AFFECTATION_DEGRE = 'Affecter le degré saisi aux lignes sélectionnées?';

/** Appliquer_nouveau_Degre : SI rDegOrig <> rNouveauDegre (comparaison de monétaires) → l'apport est modifié. */
export function degreAModifier(degreOrigine: number | string | null | undefined, nouveauDegre: number): boolean {
  return Number(degreOrigine ?? 0) !== nouveauDegre;
}

/** bApportReparti = APPORTS.ID_REPARTION ET PAS APPORTS.FLAG_FICTIF. */
export function apportReparti(apport: { ID_REPARTION?: number | string | null; FLAG_FICTIF?: boolean | null }): boolean {
  return Number(apport.ID_REPARTION ?? 0) !== 0 && apport.FLAG_FICTIF !== true;
}

/** info("Certains des apports modifiés…", "Vous devrez procéder…") : une ligne par paramètre. */
export const MESSAGE_NOUVELLE_REPARTITION =
  'Certains des apports modifiés sont des apports de groupements qui ont été répartis.\nVous devrez procéder à une nouvelle répartition pour ces apports';
