import { BusinessError } from '../../../../core/errors/business-error';
import { RC, sansEspace, supprimeCaractereInterdit, texteDuChamp } from './texte-wlangage';

/*
 * Fiche envoi de courriel (Fiche envoi de courriel) › Envoyer.
 * Source : docs/origine/fiche_emailing_entete.md, ENVOYER — Clic (l. 1458-1782), et déclarations globales (l. 33-41).
 */

/** Mode d'envoi (combo Mode d'envoi) : 1 et 3 = envoi d'e-mails, 2 = génération des fichiers pour Jade. */
export type ModeEnvoi = 1 | 2 | 3;

/**
 * Mode proposé à l'ouverture de la fiche (déclarations globales, l. 33-41) : Parametre_Lit("Dossier[Préférences]",
 * "EmailingModeEnvoi") = 0 → 2 ; = 1 → 1 ; sinon 3. Déduction : la valeur lue (texte) est comparée comme un nombre,
 * une valeur vide valant 0 comme dans le langage d'origine.
 */
export function modeEnvoiParDefaut(valeurParametre: string | undefined): ModeEnvoi {
  const texte = sansEspace(valeurParametre);
  const nombre = texte === '' ? 0 : Number(texte);
  if (nombre === 0) return 2;
  return nombre === 1 ? 1 : 3;
}

/** Vrai pour les modes qui envoient des e-mails (Mode d'envoi = 1 OU Mode d'envoi = 3). */
export function estEnvoiEmail(mode: ModeEnvoi): boolean {
  return mode === 1 || mode === 3;
}

/**
 * Message de la cible (absent de l'origine) : à l'origine, une liste vide ramène sur l'onglet « Envois par
 * E-Mailing » (RepriseSaisie) sans message.
 */
export const MESSAGE_AUCUN_ENVOI = 'Aucun envoi par E-Mailing pour ce courriel.';

/** [COU-R18] Fiche envoi de courriel › Envoyer : si Table_emailing..vide → le traitement est interrompu (l. 1462-1466). */
export function verifierListeNonVide(nombreDeLignes: number): void {
  if (nombreDeLignes === 0) throw new BusinessError('invalid', MESSAGE_AUCUN_ENVOI);
}

/** [COU-R19] Question d'origine avant l'envoi des e-mails (l. 1480). */
export const QUESTION_ENVOI_EMAILS = "Voulez-vous lancer l'envoi des emails ?";
/** [COU-R28] Question d'origine avant la génération pour Jade (l. 1616). */
export const QUESTION_GENERATION_JADE = 'Voulez-vous lancer la génération des fichiers pour Jade ?';

/**
 * [COU-R19] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET OuiNon(Oui, …) = Non → retour ;
 * [COU-R28] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET OuiNon(Oui, …) = Non → retour.
 * Question à poser avant de lancer le traitement, selon le mode.
 */
export function questionAvantEnvoi(mode: ModeEnvoi): string {
  return estEnvoiEmail(mode) ? QUESTION_ENVOI_EMAILS : QUESTION_GENERATION_JADE;
}

/** Message d'origine de [COU-R23] ; le détail technique (ErreurInfo()) n'est pas renvoyé à l'utilisateur. */
export const MESSAGE_CONNEXION_IMPOSSIBLE = "Impossible d'établir la connexion";

/** [COU-R23] si PAS EmailOuvreSessionSMTP(…) → Erreur(« Impossible d'établir la connexion », …) puis retour (l. 1510-1513). */
export function verifierSessionOuverte(ouverte: boolean): void {
  if (!ouverte) throw new BusinessError('invalid', MESSAGE_CONNEXION_IMPOSSIBLE);
}

/** Cases cochées d'une ligne de Table_emailing (colonnes Okad1, Okad2, Okad3). */
export interface CasesAdresses {
  adresse1: boolean;
  adresse2: boolean;
  adresse3: boolean;
}

/** Adresses d'une ligne de détail (EMAILING_DETAIL.ADRESSEEMAIL, ADRESSEEMAIL2, ADRESSEEMAIL3). */
export interface AdressesDetail {
  ADRESSEEMAIL?: string | null;
  ADRESSEEMAIL2?: string | null;
  ADRESSEEMAIL3?: string | null;
}

export const MESSAGE_ADRESSE2_INVALIDE = 'Adresse email 2 invalide.';
export const MESSAGE_ADRESSE3_INVALIDE = 'Adresse email 3 invalide.';

/**
 * Okad2 — À chaque modification (l. 1319-1322) : si okad2 = Vrai ET SansEspace(ADRESSEEMAIL2) = "" → « Adresse email 2
 * invalide. » ; Okad3 — À chaque modification (l. 1337-1340) : même contrôle pour l'adresse 3. À l'origine la case est
 * décochée ; côté serveur, la sélection reçue qui coche une adresse vide est refusée avec le même message.
 */
export function verifierCasesCochees(cases: CasesAdresses, adresses: AdressesDetail): void {
  if (cases.adresse2 && sansEspace(adresses.ADRESSEEMAIL2) === '') throw new BusinessError('invalid', MESSAGE_ADRESSE2_INVALIDE);
  if (cases.adresse3 && sansEspace(adresses.ADRESSEEMAIL3) === '') throw new BusinessError('invalid', MESSAGE_ADRESSE3_INVALIDE);
}

/** l. 1532 : SI OkAD1=Faux et Okad2=Faux et Okad3=Faux ALORS CONTINUER (ligne ignorée). */
export function ligneRetenue(cases: CasesAdresses | undefined): cases is CasesAdresses {
  return cases !== undefined && (cases.adresse1 || cases.adresse2 || cases.adresse3);
}

/**
 * Destinataires du message (l. 1571-1573) : l'adresse 1 si elle est renseignée et cochée, l'adresse 2 de même.
 * L'adresse 3 n'est jamais ajoutée : la ligne est en commentaire dans le code d'origine.
 */
export function destinataires(cases: CasesAdresses, adresses: AdressesDetail): string[] {
  const liste: string[] = [];
  const adresse1 = sansEspace(adresses.ADRESSEEMAIL);
  const adresse2 = sansEspace(adresses.ADRESSEEMAIL2);
  if (adresse1 !== '' && cases.adresse1) liste.push(adresse1);
  if (adresse2 !== '' && cases.adresse2) liste.push(adresse2);
  return liste;
}

/**
 * Nom de la pièce jointe d'une ligne (l. 1540-1544) : libellé du courriel sans caractère interdit (remplacé par « - »)
 * + « - » + identifiant de la ligne + « .PDF » ; libellé vide : « E-Mailing-<identifiant>.PDF ».
 */
export function nomPieceJointe(libelle: unknown, idDetail: number | string): string {
  const texte = sansEspace(libelle);
  if (texte !== '') return `${supprimeCaractereInterdit(texte, '-')}-${idDetail}.PDF`;
  return `E-Mailing-${idDetail}.PDF`;
}

/** Statut d'une ligne envoyée (l. 1578). */
export const STATUT_ENVOI_REUSSI = 'Envoi réussi';
/** Début du statut et du message d'un envoi refusé (l. 1581-1582, 1588-1589). */
export const MESSAGE_ENVOI_IMPOSSIBLE = "Impossible d'envoyer l'email : ";

/**
 * [COU-R26] (mode 1) et [COU-R27] (mode 3) : si PAS EmailEnvoieMessage(…) → Erreur(« Impossible d'envoyer l'email : »,
 * motif) et EMAILING_DETAIL.STATUTENVOI = « Impossible d'envoyer l'email : » + RC + motif ; sinon « Envoi réussi ».
 * Le traitement continue avec la ligne suivante.
 */
export function statutApresEnvoi(resultat: { envoye: true } | { envoye: false; motif: string }): string {
  return resultat.envoye ? STATUT_ENVOI_REUSSI : `${MESSAGE_ENVOI_IMPOSSIBLE}${RC}${resultat.motif}`;
}

export const STATUT_REUSSI_PARTIELLEMENT = 'Envoi réussi partiellement';
export const STATUT_ECHOUE = 'Envoi échoué';

/**
 * Statut de l'en-tête après l'envoi (l. 1746-1774) : d'après les lignes d'envoi par e-mail (ENVOIPARCOURRIER = Faux),
 * « Envoi réussi » si toutes ont réussi, « Envoi réussi partiellement » si certaines seulement, « Envoi échoué » si
 * aucune ; toute autre valeur de statut (vide compris) compte comme un échec. Aucune ligne : statut inchangé (undefined).
 */
export function statutEntete(statutsDesLignes: readonly unknown[]): string | undefined {
  const reussi = statutsDesLignes.some((statut) => texteDuChamp(statut) === STATUT_ENVOI_REUSSI);
  const echoue = statutsDesLignes.some((statut) => texteDuChamp(statut) !== STATUT_ENVOI_REUSSI);
  if (echoue) return reussi ? STATUT_REUSSI_PARTIELLEMENT : STATUT_ECHOUE;
  return reussi ? STATUT_ENVOI_REUSSI : undefined;
}

/** Message de fin (Info, l. 1610-1612). */
export const MESSAGE_ENVOI_TERMINE = "Envoi de l'E-Mailing terminé.";
