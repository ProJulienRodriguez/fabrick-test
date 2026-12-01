/*
 * Fiche envoi de courriel : fonctions pures de l'écran (docs/origine/fiche_emailing_entete.md).
 * Les contrôles de l'envoi ([COU-R18], [COU-R19], [COU-R23], [COU-R26] à [COU-R28]) et la date obligatoire
 * (Controle_Fiche_Local) sont faits par le serveur (CONTRAT-LOT.md) : l'écran affiche ses messages tels quels.
 */
import type { EmailingDetail } from '../../../entities/emailing-detail';
import type { CorpsEnvoi, EmailingEntete, ModeEnvoi, ResultatEnvoi } from '../../../entities/emailing-entete';
import type { MessageDocumente } from '../../../shared/ui';

/** Ligne de l'onglet « Envois par E-Mailing » : adresses de l'envoi et cases Okad1, Okad2, Okad3. */
export interface LigneCourriel {
  id: number;
  idApporteur?: number;
  adresse1: string;
  adresse2: string;
  adresse3: string;
  statut: string;
  ok1: boolean;
  ok2: boolean;
  ok3: boolean;
}

/** Ligne de l'onglet « Envois par courriers (détail) » : case OK2. */
export interface LigneCourrier {
  id: number;
  idApporteur?: number;
  ok: boolean;
}

/** Rang d'une adresse : 1 (Okad1, ADRESSEEMAIL), 2 (Okad2, ADRESSEEMAIL2), 3 (Okad3, ADRESSEEMAIL3). */
export type RangAdresse = 1 | 2 | 3;

/** Saisies de la fiche (champs liés à EMAILING_ENTETE). */
export interface SaisieFiche {
  DATE: string;
  HEURE: string;
  LIBELLE: string;
  OBJETDUMAIL: string;
  CORPSDUMAIL: string;
  DEMANDEACCUSEDELECTURE: boolean;
  PIECEJOINTE_COMPLEMENTAIRE_NOM: string;
  STATUTENVOI: string;
  DATEHEURE_MODIFICATION: string;
}

/**
 * Libellés des modes d'envoi : repris de la maquette et de ses notes (le contrat dit « libellés des modes non
 * fournis par les documents » ; l'origine ne cite que les valeurs 1, 2 et 3).
 */
export const LIBELLES_MODE: ReadonlyArray<{ valeur: ModeEnvoi; libelle: string }> = [
  { valeur: 1, libelle: 'Messagerie Outlook du poste' },
  { valeur: 2, libelle: 'Génération des fichiers pour Jade' },
  { valeur: 3, libelle: 'Serveur SMTP' },
];

/** Mode par défaut : branche « sinon » des déclarations globales d'origine (l. 36-40). */
export const MODE_PAR_DEFAUT: ModeEnvoi = 3;

/** Début du statut d'une ligne dont l'envoi a échoué ([COU-R26], [COU-R27]). */
export const DEBUT_ECHEC_ENVOI = "Impossible d'envoyer l'email : ";

/** Okad2 / Okad3 — À chaque modification : messages d'origine (sans identifiant de règle). */
export const ADRESSE_INVALIDE: Readonly<Record<2 | 3, string>> = {
  2: 'Adresse email 2 invalide.',
  3: 'Adresse email 3 invalide.',
};

const sansEspace = (texte: string | undefined): string => (texte ?? '').trim();

function adresse(ligne: LigneCourriel, rang: RangAdresse): string {
  if (rang === 1) return ligne.adresse1;
  return rang === 2 ? ligne.adresse2 : ligne.adresse3;
}

function avecCase(ligne: LigneCourriel, rang: RangAdresse, coche: boolean): LigneCourriel {
  if (rang === 1) return { ...ligne, ok1: coche };
  return rang === 2 ? { ...ligne, ok2: coche } : { ...ligne, ok3: coche };
}

/**
 * « Tous » : Bouton_tous coche Okad1 sur toutes les lignes ; Bouton_tous2 et Bouton_tous3 ne cochent Okad2 / Okad3
 * que sur les lignes dont l'adresse 2 / 3 est renseignée (`SansEspace(adresse) <> ""`), sans décocher les autres.
 */
export function toutCocher(lignes: readonly LigneCourriel[], rang: RangAdresse): LigneCourriel[] {
  return lignes.map((ligne) => (rang === 1 || sansEspace(adresse(ligne, rang)) !== '' ? avecCase(ligne, rang, true) : ligne));
}

/** « Aucun » (Bouton_aucun, Bouton_aucun2, Bouton_aucun3) : la colonne est décochée sur toutes les lignes. */
export function rienCocher(lignes: readonly LigneCourriel[], rang: RangAdresse): LigneCourriel[] {
  return lignes.map((ligne) => avecCase(ligne, rang, false));
}

/** Bouton_tous1 / Bouton_aucun1 : la colonne OK2 de l'onglet courrier est cochée / décochée sur toutes les lignes. */
export function cocherCourriers(lignes: readonly LigneCourrier[], coche: boolean): LigneCourrier[] {
  return lignes.map((ligne) => ({ ...ligne, ok: coche }));
}

/**
 * Case d'une adresse cochée ou décochée par l'utilisateur. Okad2 / Okad3 (À chaque modification) : cocher une adresse
 * vide affiche « Adresse email 2 invalide. » / « Adresse email 3 invalide. » et la case est décochée.
 */
export function cocherAdresse(ligne: LigneCourriel, rang: RangAdresse, coche: boolean): { ligne: LigneCourriel; erreur?: string } {
  if (coche && rang !== 1 && sansEspace(adresse(ligne, rang)) === '') {
    return { ligne: avecCase(ligne, rang, false), erreur: ADRESSE_INVALIDE[rang] };
  }
  return { ligne: avecCase(ligne, rang, coche) };
}

/** Maj_Onglet_P1_3 : lignes d'envoi par e-mail affichées, puis « Tous » appliqué aux trois adresses. */
export function lignesCourriel(details: readonly EmailingDetail[]): LigneCourriel[] {
  const lues = details.map((detail) => ({
    id: detail.IDEMAILING_DETAIL ?? 0,
    idApporteur: detail.IDAPPORTEURS,
    adresse1: detail.ADRESSEEMAIL ?? '',
    adresse2: detail.ADRESSEEMAIL2 ?? '',
    adresse3: detail.ADRESSEEMAIL3 ?? '',
    statut: detail.STATUTENVOI ?? '',
    ok1: false,
    ok2: false,
    ok3: false,
  }));
  return toutCocher(toutCocher(toutCocher(lues, 1), 2), 3);
}

/** Maj_Onglet_P1_4 : lignes d'envoi par courrier affichées, puis « Tous » appliqué (OK2). */
export function lignesCourrier(details: readonly EmailingDetail[]): LigneCourrier[] {
  return details.map((detail) => ({ id: detail.IDEMAILING_DETAIL ?? 0, idApporteur: detail.IDAPPORTEURS, ok: true }));
}

/**
 * Lignes relues après l'envoi (fin d'ENVOYER : TableAffiche) : statuts et adresses relus, cases gardées pour les
 * lignes déjà affichées (déduction : le code d'origine ne dit pas ce que deviennent les colonnes non liées).
 */
export function relireLignes(affichees: readonly LigneCourriel[], details: readonly EmailingDetail[]): LigneCourriel[] {
  const cases = new Map(affichees.map((ligne) => [ligne.id, ligne]));
  return lignesCourriel(details).map((ligne) => {
    const avant = cases.get(ligne.id);
    return avant ? { ...ligne, ok1: avant.ok1, ok2: avant.ok2, ok3: avant.ok3 } : ligne;
  });
}

/** Corps de la demande d'envoi : cases de l'onglet « Envois par E-Mailing » (CONTRAT-LOT.md). */
export function corpsEnvoi(idEntete: number, mode: ModeEnvoi, lignes: readonly LigneCourriel[]): CorpsEnvoi {
  return {
    IDEMAILING_ENTETE: idEntete,
    modeEnvoi: mode,
    lignes: lignes.map((ligne) => ({ IDEMAILING_DETAIL: ligne.id, adresse1: ligne.ok1, adresse2: ligne.ok2, adresse3: ligne.ok3 })),
  };
}

/** [COU-R26] / [COU-R27] : statuts des lignes dont l'envoi a échoué, affichés comme l'erreur d'origine. */
export function echecsEnvoi(resultat: ResultatEnvoi): string[] {
  return (resultat.lignes ?? []).map((ligne) => ligne.STATUTENVOI ?? '').filter((statut) => statut.startsWith(DEBUT_ECHEC_ENVOI));
}

/** Mode reçu de l'API ; le mode par défaut pour toute autre valeur. */
export function modeLu(valeur: unknown): ModeEnvoi {
  const lu = Number(valeur);
  return lu === 1 || lu === 2 || lu === 3 ? lu : MODE_PAR_DEFAUT;
}

/** Fiche vierge (création). */
export const SAISIE_VIERGE: SaisieFiche = {
  DATE: '',
  HEURE: '',
  LIBELLE: '',
  OBJETDUMAIL: '',
  CORPSDUMAIL: '',
  DEMANDEACCUSEDELECTURE: false,
  PIECEJOINTE_COMPLEMENTAIRE_NOM: '',
  STATUTENVOI: '',
  DATEHEURE_MODIFICATION: '',
};

/** Saisies affichées pour un en-tête lu (date « AAAA-MM-JJ », heure « HH:MM[:SS] »). */
export function valeursDepuis(entete: EmailingEntete): SaisieFiche {
  return {
    DATE: (entete.DATE ?? '').slice(0, 10),
    HEURE: (entete.HEURE ?? '').slice(0, 8),
    LIBELLE: entete.LIBELLE ?? '',
    OBJETDUMAIL: entete.OBJETDUMAIL ?? '',
    CORPSDUMAIL: entete.CORPSDUMAIL ?? '',
    DEMANDEACCUSEDELECTURE: entete.DEMANDEACCUSEDELECTURE === true,
    PIECEJOINTE_COMPLEMENTAIRE_NOM: entete.PIECEJOINTE_COMPLEMENTAIRE_NOM ?? '',
    STATUTENVOI: entete.STATUTENVOI ?? '',
    DATEHEURE_MODIFICATION: entete.DATEHEURE_MODIFICATION ?? '',
  };
}

/** Heure saisie pour l'API (format `time` d'openapi.json : « HH:MM:SS ») ; absente si vide. */
function heureApi(heure: string): string | undefined {
  const lue = heure.trim();
  if (lue === '') return undefined;
  return lue.length === 5 ? `${lue}:00` : lue;
}

/**
 * Valeurs envoyées à l'API (OK, Nouveau, Joindre, Envoyer). La date de mise à jour n'est pas envoyée : elle est
 * renseignée à l'enregistrement. Une date vidée part à `null` : le serveur rend alors la date obligatoire
 * (Controle_Fiche_Local, CONTRAT-LOT.md).
 */
export function enteteSaisi(saisie: SaisieFiche): Record<string, unknown> {
  return {
    DATE: saisie.DATE.trim() === '' ? null : saisie.DATE,
    HEURE: heureApi(saisie.HEURE),
    LIBELLE: saisie.LIBELLE,
    OBJETDUMAIL: saisie.OBJETDUMAIL,
    CORPSDUMAIL: saisie.CORPSDUMAIL,
    DEMANDEACCUSEDELECTURE: saisie.DEMANDEACCUSEDELECTURE,
    PIECEJOINTE_COMPLEMENTAIRE_NOM: saisie.PIECEJOINTE_COMPLEMENTAIRE_NOM,
    STATUTENVOI: saisie.STATUTENVOI,
  };
}

/** Parcours des fiches (Premier, Precedent, Suivant, Dernier). */
export type Parcours = 'premier' | 'precedent' | 'suivant' | 'dernier';

/**
 * Rang de la fiche visée parmi `total` fiches, depuis la fiche affichée (`rang`, -1 en création) ; -1 si aucune.
 * Précédent sur la première et Suivant sur la dernière restent sur place ; en création, ils ne changent rien
 * (déduction : le code de gclFiche:precedent / suivant est absent des documents).
 */
export function rangVise(parcours: Parcours, rang: number, total: number): number {
  if (total === 0) return -1;
  if (parcours === 'premier') return 0;
  if (parcours === 'dernier') return total - 1;
  if (rang < 0) return -1;
  return parcours === 'precedent' ? Math.max(0, rang - 1) : Math.min(total - 1, rang + 1);
}

/**
 * Fiches parcourues : tous les envois, par numéro (déduction : la liste des envois navigue vers la fiche sans lui
 * transmettre sa sélection, comme la fiche transfert d'apports).
 */
export function trierParId(entetes: readonly EmailingEntete[]): EmailingEntete[] {
  return entetes.slice().sort((a, b) => (a.IDEMAILING_ENTETE ?? 0) - (b.IDEMAILING_ENTETE ?? 0));
}

/** Contenu base64 d'une adresse de données (`data:…;base64,<contenu>`) lue par le navigateur. */
export function contenuBase64(adresseDonnees: string): string {
  const virgule = adresseDonnees.indexOf(',');
  return virgule < 0 ? '' : adresseDonnees.slice(virgule + 1);
}

/** Messages d'origine de la fiche (docs/specs/fiche_emailing_entete.md l. 159-212, code d'origine), textes tels quels. */
export const MESSAGES_FICHE: MessageDocumente[] = [
  { nature: 'Question', texte: "Voulez-vous lancer l'envoi des emails ?", contexte: 'Envoyer · mode Outlook ou SMTP' },
  { nature: 'Question', texte: 'Voulez-vous lancer la génération des fichiers pour Jade ?', contexte: 'Envoyer · mode Jade' },
  { nature: 'Erreur', texte: 'Impossible de déterminer le répertoire par défaut.', contexte: 'Envoyer · mode Outlook ou SMTP' },
  { nature: 'Erreur', texte: "Impossible d'ouvrir la session outlook. [détail de l'erreur]", contexte: 'Envoyer · mode Outlook' },
  { nature: 'Erreur', texte: "Impossible d'établir la connexion [détail de l'erreur]", contexte: 'Envoyer · mode SMTP' },
  { nature: 'Avertissement', texte: "Extraction de la pièce complémentaire échouée. [détail de l'erreur]", contexte: 'Envoyer · pièce jointe complémentaire' },
  { nature: 'Erreur', texte: 'Fichier EMAILING_DETAIL bloqué par un autre poste. Veuillez le libérer.', contexte: 'Envoyer · destinataires verrouillés' },
  { nature: 'Erreur', texte: "Impossible d'envoyer l'email : [détail de l'erreur]", contexte: "Envoyer · échec d'envoi d'un courriel" },
  { nature: 'Information', texte: "Envoi de l'E-Mailing terminé.", contexte: 'Envoyer · fin de l’envoi' },
  { nature: 'Avertissement', texte: 'Le répertoire : [répertoire] est en cours d\'utilisation. génération annulée', contexte: 'Envoyer · mode Jade' },
  { nature: 'Erreur', texte: '[message d\'erreur du système]', contexte: 'Envoyer · répertoire ou fichier de génération ; Joindre un fichier · fichier impossible à attacher' },
  { nature: 'Erreur', texte: 'Adresse email 2 invalide.', contexte: 'Case de l’adresse 2 cochée sans adresse' },
  { nature: 'Erreur', texte: 'Adresse email 3 invalide.', contexte: 'Case de l’adresse 3 cochée sans adresse' },
  { nature: 'Contrôle', texte: 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', contexte: 'OK, Nouveau · date absente' },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Envoyer · paramètre mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Envoyer · paramètre mal nommé' },
  { nature: 'Contrôle', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture, Envoyer · paramètre inconnu' },
  { nature: 'Contrôle', texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur de paramètre trop longue' },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] doit être un booléen (0,1) · doit être numérique · doit être une date', contexte: 'Ouverture · valeur relue d’un type inattendu' },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre] · a comme borne minimum : [borne] · a comme borne maximum : [borne]', contexte: 'Ouverture · valeur relue hors des limites' },
];
