import { BusinessError } from '../../../../core/errors/business-error';
import { aaaammDecale, anneeEtMois, libelleDuMois, nomDuMois, valeurNumerique } from './mois';

/*
 * Validation du dépôt de la DRM (Validation du dépôt de la DRM, docs/origine/fen_drmdepot.md) et Gestion_DRM.Renvoi_DernierMoisValide
 * (docs/origine/procedures-2.md l. 933-979). Fonctions pures : la date du jour (gDate) est reçue en paramètre.
 */

/** Paramètre du dernier mois de dépôt de DRM validé : Parametre_Lit / Parametre_Ecrit("Dossier[Options]", "DRMDEPOTAAAAMM"). */
export const FAMILLE_DEPOT_DRM = 'Dossier[Options]';
export const CLEF_DEPOT_DRM = 'DRMDEPOTAAAAMM';

/** État de l'écran à son ouverture (« Fin d'initialisation de la fenêtre »). */
export interface EtatDepotDrm {
  /** sAAAAMM_Valide : dernier mois validé (déduit de la date du jour s'il n'y a jamais eu de dépôt). */
  dernierMoisValide: string;
  /** bPremiereCloture : aucun dépôt validé (paramètre vide). */
  premiereCloture: boolean;
  /** sAAAAMM_A_Valider : mois suivant le dernier mois validé. */
  moisAValider: string;
  /** Dernier mois de dépôt DRM validé : : « Aucun » à la première clôture, sinon « mois année ». */
  libelleMoisValide: string;
  /** Mois de dépôt DRM à valider : : « mois année ». */
  libelleMoisAValider: string;
}

/**
 * Renvoi_DernierMoisValide + fin d'initialisation de Validation du dépôt de la DRM : paramètre vide → première clôture, dernier mois
 * validé = mois du jour − 2 ; sinon le mois du paramètre. Mois à valider = dernier mois validé + 1.
 */
export function etatDepotDrm(parametreDepot: string | undefined, aujourdHui: Date): EtatDepotDrm {
  const valeur = (parametreDepot ?? '').trim();
  const premiereCloture = valeur === '';
  const dernierMoisValide = premiereCloture
    ? aaaammDecale(aujourdHui.getFullYear(), aujourdHui.getMonth() + 1, -2)
    : aaaammDecale(anneeEtMois(valeur).annee, anneeEtMois(valeur).mois, 0);
  const { annee, mois } = anneeEtMois(dernierMoisValide);
  const moisAValider = aaaammDecale(annee, mois, 1);
  return {
    dernierMoisValide,
    premiereCloture,
    moisAValider,
    libelleMoisValide: premiereCloture ? 'Aucun' : libelleDuMois(dernierMoisValide),
    libelleMoisAValider: libelleDuMois(moisAValider),
  };
}

/** Prochain mois de DRM proposé par Edition de la DRM à l'ouverture : mois du dernier dépôt + 1, vide sans dépôt. */
export function prochainMoisDrm(parametreDepot: string | undefined): string {
  const valeur = (parametreDepot ?? '').trim();
  if (valeur === '') return '';
  const { annee, mois } = anneeEtMois(valeur);
  return aaaammDecale(annee, mois, 1);
}

export const MESSAGE_MOIS_INVALIDE = 'Mois invalide';

/** [DR-R1] / [DR-R6] SI (1 <= Droite(s, 2) <= 12) = Faux → « Mois invalide » (bornes incluses). */
export function verifierMoisDuDepot(aaaamm: string): void {
  const mois = valeurNumerique(aaaamm.slice(-2));
  if (!(mois >= 1 && mois <= 12)) throw new BusinessError('invalid', MESSAGE_MOIS_INVALIDE);
}

/** [DR-R2] / [DR-R7] SI (1980 <= Gauche(s, 4) <= 2100) = Faux → « Mois invalide » (bornes incluses). */
export function verifierAnneeDuDepot(aaaamm: string): void {
  const annee = valeurNumerique(aaaamm.slice(0, 4));
  if (!(annee >= 1980 && annee <= 2100)) throw new BusinessError('invalid', MESSAGE_MOIS_INVALIDE);
}

/**
 * [DR-R3] SI val(sAAAAMM_A_Valider) > val(sAAAAMM_Now) → info(« Mois de régie actuel [mois] [année] »,
 * « Validation dépôt DRM pour le mois de [Mois de dépôt DRM à valider :] non autorisé ! ») ; les deux lignes sont jointes par un
 * retour à la ligne. Le mois courant est égal : accepté (comparaison stricte).
 */
export function verifierMoisNonFutur(moisAValider: string, aujourdHui: Date): void {
  const moisCourant = aaaammDecale(aujourdHui.getFullYear(), aujourdHui.getMonth() + 1, 0);
  if (valeurNumerique(moisAValider) > valeurNumerique(moisCourant)) {
    throw new BusinessError(
      'invalid',
      `Mois de régie actuel ${libelleMoisRegie(aujourdHui)}\n` +
        `Validation dépôt DRM pour le mois de ${libelleDuMois(moisAValider)} non autorisé !`,
    );
  }
}

/** Mois de régie actuel de [DR-R3] (NuméroDeMoisVersLettre(dDate..mois) + " " + dDate..annee), affiché par l'écran. */
export function libelleMoisRegie(aujourdHui: Date): string {
  return `${nomDuMois(aujourdHui.getMonth() + 1)} ${aujourdHui.getFullYear()}`;
}

/** [DR-R4] Question de confirmation de la validation. */
export function questionValidationDepot(moisAValider: string): string {
  return `Confirmez-vous la validation du dépôt de DRM pour le mois de ${libelleDuMois(moisAValider)} ?`;
}

/** [DR-R8] Question de confirmation de la dévalidation (bouton par défaut : Non). */
export function questionDevalidationDepot(dernierMoisValide: string): string {
  return `Confirmez-vous la dévalidation du dépôt de DRM du mois de ${libelleDuMois(dernierMoisValide)} ?`;
}

/** RAD_DEVALIDE : nouveau dernier mois validé = mois validé − 1. */
export function moisApresDevalidation(dernierMoisValide: string): string {
  const { annee, mois } = anneeEtMois(dernierMoisValide);
  return aaaammDecale(annee, mois, -1);
}

/** Niveau demandé par Dévalider : Gestion_Niveau_Securite.Demande_Autorisation(3). */
export const NIVEAU_DEVALIDATION = 3;

/**
 * [COM-R6] / [DR-R5] SI PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande)
 * → « Accès protégé niveau [nNiveauDemande] refusé. » (le traitement est interrompu).
 */
export function verifierNiveauAccorde(niveauAccorde: number, niveauDemande: number): void {
  if (!(niveauAccorde > 0 && niveauAccorde <= niveauDemande)) {
    throw new BusinessError('invalid', `Accès protégé niveau ${niveauDemande} refusé.`);
  }
}

/** Code renvoyé quand le mot de passe de niveau n'a pas été saisi (convention des autres lots, CONTRAT du socle). */
export const CODE_AUTORISATION_REQUISE = 'autorisation_requise';

/** Saisie(…, sMotDePasse, « Mot de passe : ») : sans mot de passe, la question revient à l'interface (409). */
export function exigerMotDePasse(motDePasse: string | undefined): asserts motDePasse is string {
  if ((motDePasse ?? '').trim() === '') throw new BusinessError('conflict', 'Mot de passe :', CODE_AUTORISATION_REQUISE);
}
