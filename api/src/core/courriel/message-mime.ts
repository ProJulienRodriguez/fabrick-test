import type { MessageCourriel, PieceJointeCourriel } from './courriel';

/*
 * Composition d'un message au format Internet (RFC 5322, MIME RFC 2045-2047) pour l'adaptateur SMTP : corps en texte
 * UTF-8, pièces jointes, en-têtes non ASCII en mots encodés, tout contenu en base64 (aucune ligne ne commence par
 * « . » ni ne contient la frontière « =_ »). Pur : la date est reçue en paramètre.
 */

const FRONTIERE = '=_Partie_Courriel';
const FIN = '\r\n';
/** 11 caractères au plus par mot encodé : 44 octets UTF-8, soit un mot de 72 caractères (limite RFC 2047 : 75). */
const CARACTERES_PAR_MOT = 11;
const ASCII_IMPRIMABLE = /^[\x20-\x7e]*$/;

/** Adresse utilisable dans une commande SMTP : non vide, sans espace, fin de ligne, chevron ni virgule. */
export function adresseAcceptable(adresse: string): boolean {
  return /^[^\s<>,]+$/.test(adresse);
}

const base64 = (contenu: string | Uint8Array): string =>
  (typeof contenu === 'string' ? Buffer.from(contenu, 'utf8') : Buffer.from(contenu)).toString('base64');

/** Base64 coupé en lignes de 76 caractères (RFC 2045 § 6.8). */
function base64EnLignes(contenu: string | Uint8Array): string {
  return (base64(contenu).match(/.{1,76}/g) ?? []).join(FIN);
}

/** Un mot encodé (RFC 2047) ; texte ASCII imprimable sans « =? » : tel quel. */
function motEncode(texte: string): string {
  return ASCII_IMPRIMABLE.test(texte) && !texte.includes('=?') ? texte : `=?UTF-8?B?${base64(texte)}?=`;
}

/** En-tête non structuré (Subject, Content-Description) : mots encodés repliés sur plusieurs lignes. */
function texteEncode(texte: string): string {
  if (ASCII_IMPRIMABLE.test(texte) && !texte.includes('=?') && texte.length <= 900) return texte;
  const caracteres = Array.from(texte);
  const morceaux: string[] = [];
  for (let debut = 0; debut < caracteres.length; debut += CARACTERES_PAR_MOT) {
    morceaux.push(`=?UTF-8?B?${base64(caracteres.slice(debut, debut + CARACTERES_PAR_MOT).join(''))}?=`);
  }
  return morceaux.join(`${FIN} `);
}

/** Paramètre entre guillemets (nom de fichier) : guillemets et barres obliques inverses retirés. */
const parametre = (texte: string): string => `"${motEncode(texte.replace(/["\\\r\n]/g, ''))}"`;

/** Type MIME d'une pièce jointe : « type/sous-type » simple, sinon application/octet-stream. */
const typeMime = (type: string): string => (/^[\w.+-]+\/[\w.+-]+$/.test(type) ? type : 'application/octet-stream');

function partie(entetes: string[], contenu: string | Uint8Array): string {
  return [`--${FRONTIERE}`, ...entetes, 'Content-Transfer-Encoding: base64', '', base64EnLignes(contenu)].join(FIN);
}

function partiePieceJointe(piece: PieceJointeCourriel): string {
  return partie(
    [
      `Content-Type: ${typeMime(piece.type)}; name=${parametre(piece.nom)}`,
      `Content-Description: ${texteEncode(piece.description)}`,
      `Content-Disposition: attachment; filename=${parametre(piece.nom)}`,
    ],
    piece.contenu,
  );
}

/**
 * Message complet, prêt pour DATA (RFC 5321 § 4.5.2 : lignes commençant par « . » doublées, fin « . » seul).
 * Les adresses doivent avoir été contrôlées par `adresseAcceptable`.
 */
export function composerMessage(message: MessageCourriel, expediteur: string, date: Date): string {
  const entetes = [
    `From: <${expediteur}>`,
    `To: ${message.destinataires.map((adresse) => `<${adresse}>`).join(`,${FIN} `)}`,
    `Subject: ${texteEncode(message.sujet)}`,
    `Date: ${date.toUTCString()}`,
    'MIME-Version: 1.0',
    // ConfirmationLecture de l'origine : accusé de lecture demandé (RFC 8098).
    ...(message.confirmationLecture ? [`Disposition-Notification-To: <${expediteur}>`] : []),
    `Content-Type: multipart/mixed; boundary="${FRONTIERE}"`,
  ];
  const parties = [partie(['Content-Type: text/plain; charset=utf-8'], message.corps), ...message.piecesJointes.map(partiePieceJointe)];
  const texte = [...entetes, '', ...parties, `--${FRONTIERE}--`].join(FIN);
  return `${texte.replace(/^\./gm, '..')}${FIN}.${FIN}`;
}
