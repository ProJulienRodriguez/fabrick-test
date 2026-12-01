import { BusinessError } from '../../../../core/errors/business-error';

/*
 * Verrouillage du mot de passe.renouveller_verrou (docs/origine/fen_verrouiller_mdp.md l. 121-147), qui appelle
 * Gestion_Niveau_Securite.Demande_Autorisation(nNiveau, "Verrouillage") (docs/origine/procedures.md
 * l. 152-220). Le niveau accordé vient du port commun AutorisationPort (core/securite/autorisation.ts).
 *
 * Provisoire : CODE_AUTORISATION_REQUISE, QUESTION_MOT_DE_PASSE, messageAccesRefuse, exigerMotDePasse et
 * verifierNiveauAccorde sont demandés au lead back dans core/securite/autorisation.ts (demande transmise, le
 * socle en garde aussi une copie). Dès qu'ils y sont, remplacer ces définitions par un import du cœur, mêmes
 * noms et même comportement ; seule dureeVerrouillageMs reste propre au lot.
 */

/** Code renvoyé quand le mot de passe n'a pas été saisi : l'interface pose la question, puis renvoie la demande. */
export const CODE_AUTORISATION_REQUISE = 'autorisation_requise';

/** sQuestion d'origine : « Mot de passe : » (Verrouillage ne passe pas de complément de question). */
export const QUESTION_MOT_DE_PASSE = 'Mot de passe :';

export function messageAccesRefuse(niveauDemande: number): string {
  return `Accès protégé niveau ${niveauDemande} refusé.`;
}

/**
 * Saisie validée avec SansEspace(sMotDePasse) = "" : l'origine repose la question sans message.
 * La demande revient à l'interface (409 « autorisation_requise ») avec la question d'origine.
 */
export function exigerMotDePasse(motDePasse: string | undefined): asserts motDePasse is string {
  if ((motDePasse ?? '').trim() === '') {
    throw new BusinessError('conflict', QUESTION_MOT_DE_PASSE, CODE_AUTORISATION_REQUISE);
  }
}

/**
 * [COM-R6] SI Saisie(…, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET
 * PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → « Accès protégé niveau [nNiveauDemande] refusé. »
 */
export function verifierNiveauAccorde(niveauAccorde: number, niveauDemande: number): void {
  if (!(niveauAccorde > 0 && niveauAccorde <= niveauDemande)) {
    throw new BusinessError('invalid', messageAccesRefuse(niveauDemande));
  }
}

/** Durées d'origine en millièmes de seconde (dureeRestant, renouveller_verrou). */
const DUREES_MS: Readonly<Record<number, number>> = { 1: 300000, 2: 300000, 3: 1800000 };

/**
 * Durée du verrouillage accordé : CAS 1 et CAS 2 → 300000 ms, CAS 3 → 1800000 ms ; AUTRE CAS : dureeRestant
 * n'est pas modifiée (null : durée inchangée, le décompte ne tourne que pour les niveaux 1, 2 et 3).
 */
export function dureeVerrouillageMs(niveau: number): number | null {
  return DUREES_MS[niveau] ?? null;
}
