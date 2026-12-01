import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Fiche mouvement part sociale › « Dévalider » (Dévalider, docs/origine/fiche_parts_historique_mvt.md l. 1959-1975) :
 * Gestion_Niveau_Securite.Demande_Autorisation(3) (procedures-2.md l. 669-737), puis lecture bloquante du mouvement
 * (ZErreurBlocage, procedures-2.md l. 906-911) et MOUVEMENT_VALIDE = Faux.
 */

/** Demande_Autorisation(3). */
export const NIVEAU_DEVALIDATION = 3;
/** sQuestion d'origine (aucun complément de question). */
export const QUESTION_MOT_DE_PASSE = 'Mot de passe :';
/** Code renvoyé quand le mot de passe n'a pas été saisi (même convention que les autres modules). */
export const CODE_AUTORISATION_REQUISE = 'autorisation_requise';
/** ZErreurBlocage : valeur par défaut de sMessage. */
export const MESSAGE_ENREGISTREMENT_BLOQUE = "L'enregistrement est en cours de modification sur un autre poste.";

/** [COM-R6] SansEspace(sMotDePasse) <> "" : sans mot de passe, la demande revient à l'interface (question d'origine), sans refus. */
export function exigerMotDePasse(motDePasse: string | undefined): asserts motDePasse is string {
  if ((motDePasse ?? '').trim() === '') throw new BusinessError('conflict', QUESTION_MOT_DE_PASSE, CODE_AUTORISATION_REQUISE);
}

/** [COM-R6] SI PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → « Accès protégé niveau [nNiveauDemande] refusé. » */
export function verifierNiveauAccorde(niveauAccorde: number, niveauDemande: number): void {
  if (!(niveauAccorde > 0 && niveauAccorde <= niveauDemande)) {
    throw new BusinessError('invalid', `Accès protégé niveau ${niveauDemande} refusé.`);
  }
}

/**
 * [COM-R9] [COM-R10] Lecture avec hBlocageEcriture : si l'enregistrement est bloqué par un autre poste, ZErreurBlocage
 * affiche « L'enregistrement est en cours de modification sur un autre poste. ». L'origine relit ensuite en boucle
 * (goto LECTURE) ; la cible refuse en conflit et l'utilisateur relance l'action.
 */
export function verifierEnregistrementLibre(verrouPris: boolean): void {
  if (!verrouPris) throw new BusinessError('conflict', MESSAGE_ENREGISTREMENT_BLOQUE);
}
