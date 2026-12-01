/*
 * Envoi d'un courriel groupé (CONTRAT-LOT.md : `GET /emailing_entete/mode-envoi`, `POST /emailing_entete/envoyer`).
 */

/** Mode d'envoi (origine : 1 messagerie du poste, 2 génération des fichiers pour Jade, 3 serveur SMTP). */
export type ModeEnvoi = 1 | 2 | 3;

/** Cases cochées d'une ligne de l'onglet « Envois par E-Mailing » (Okad1, Okad2, Okad3). */
export interface LigneAEnvoyer {
  IDEMAILING_DETAIL: number;
  adresse1: boolean;
  adresse2: boolean;
  adresse3: boolean;
}

/** Corps de la demande d'envoi. */
export interface CorpsEnvoi {
  IDEMAILING_ENTETE: number;
  modeEnvoi: ModeEnvoi;
  lignes: LigneAEnvoyer[];
}

/** Réponse d'un envoi terminé : statut recalculé de l'en-tête, statut de chaque ligne, message d'information. */
export interface ResultatEnvoi {
  STATUTENVOI?: string;
  lignes?: Array<{ IDEMAILING_DETAIL: number; STATUTENVOI?: string }>;
  message?: string;
}

/** Issue d'une demande d'envoi : faite, ou question d'origine à poser (409 `confirmation_requise`). */
export type IssueEnvoi = { statut: 'fait'; resultat: ResultatEnvoi } | { statut: 'confirmation_requise'; question: string };
