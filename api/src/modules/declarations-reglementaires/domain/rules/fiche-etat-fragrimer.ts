import { BusinessError } from '../../../../core/errors/business-error';
import type { EtatFragrimerEntete } from '../etat-fragrimer-entete';
import { valeurNumerique } from './mois';

/*
 * États FranceAgriMer : liste (Etats France Agrimer) et fiche (États FranceAgriMer).
 */

/** Paramètre lu à l'ouverture d'une fiche en création (Etats France Agrimer.Ouvre_Fiche, l. 415). */
export const FAMILLE_TYPE_APPORT_FRAGRIMER = 'Apports[ApurementSV8]';
export const CLEF_TYPE_APPORT_FRAGRIMER = 'TypeApport';

export const MESSAGE_TYPE_APPORT_NON_PARAMETRE =
  "Le type d'apport pour les états France Agrimer n'est pas paramétré\n(Dans Etats France Agrimer / paramètres / préférences)";

/**
 * Etats France Agrimer.Ouvre_Fiche (docs/origine/table_etat_fragrimer_entete.md l. 401-417) : en création,
 * SI Parametre_Lit("Apports[ApurementSV8]", "TypeApport") <= 0 _OU_ PAS HLitRecherchePremier(APPORT_TYPE, …)
 * → info(« Le type d'apport pour les états France Agrimer n'est pas paramétré », « (Dans Etats France Agrimer /
 * paramètres / préférences) ») et la fiche ne s'ouvre pas. Les deux lignes sont jointes par un retour à la ligne.
 */
export function idTypeApportFrAgrimer(valeurParametre: string | undefined): number {
  return valeurNumerique(valeurParametre ?? '');
}

export function verifierTypeApportFrAgrimerParametre(idTypeApport: number, typeApportExiste: boolean): void {
  if (idTypeApport <= 0 || !typeApportExiste) throw new BusinessError('invalid', MESSAGE_TYPE_APPORT_NON_PARAMETRE);
}

/**
 * Message des champs obligatoires de gclFiche (classe de fiche, source absente, DEC-11) : hypothèse du référent du
 * lot L7 (DECISIONS-AUTRES-LOTS.md, « Comment les champs obligatoires de Controle_Fiche_Local… »), reprise ici.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

function vide(valeur: unknown): boolean {
  return valeur === undefined || valeur === null || String(valeur).trim() === '';
}

/**
 * États FranceAgriMer.Controle_Fiche_Local (docs/origine/fiche_etat_fragrimer_entete.md l. 1111-1184),
 * champs obligatoires pour tout type d'état : libellé (Libellé), date de l'annexe (Date de l'annexe), type d'apport
 * (SCMB_TypeApports), site apporteur (SCMB_SiteDistillation) et mode de calcul (CMB_ModeCalcul). Une liaison ou un
 * mode de calcul à 0 vaut « non saisi » (combo sans sélection, déduction).
 *
 * À reprendre : champs obligatoires selon le mode de calcul (nModeCalculFrAgri_Poids, _Volume, _ALCP, _Obtenu, _Coef)
 * et selon le type d'état (sFrAgrimerENMarcs, _ENLies, _EMOVin, _DistiCrise, _DPLC, _Divers) : les valeurs de ces
 * constantes ne figurent dans aucun document de l'espace. À reprendre aussi : la question « Les modifications saisies
 * entraîneront un recalcul du détail. » (GP_Recalcul..Modifié dépend de l'écran) et le recalcul du détail
 * (Gestion_EtatsFranceAgrimer.CalculerDetail, clCalculEtat_FranceAgrimer absente).
 */
export function verifierChampsObligatoiresEtatFrAgrimer(entete: Partial<EtatFragrimerEntete>): void {
  const manquant =
    vide(entete.LIBELLE) ||
    vide(entete.DateEtat) ||
    valeurNumerique(entete.IDAPPORT_TYPE) === 0 ||
    valeurNumerique(entete.IDSITES_DISTILLERIES_Apport) === 0 ||
    valeurNumerique(entete.ModeCalcul) === 0;
  if (manquant) throw new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES);
}
