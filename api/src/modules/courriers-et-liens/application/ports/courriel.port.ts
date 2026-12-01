/*
 * Port « courriel » (DEC-42 : envoi côté serveur, secret SMTP en coffre, doublure en recette sans envoi réel).
 * Équivalent de EmailOuvreSessionSMTP / EmailEnvoieMessage / EmailFermeSession de l'origine. Le cœur commun n'en
 * fournit pas encore : port local au module, en attendant celui du lead back (voir le rapport du lot L9).
 * Le serveur, le compte, le mot de passe et le port SMTP (paramètres « EmailingSMTP… ») relèvent de l'adaptateur.
 */

/** Pièce jointe (EmailAttache) : contenu tel qu'il est enregistré dans le mémo binaire. */
export interface PieceJointeCourriel {
  nom: string;
  contenu: string;
  /** ContentType : « application/pdf » à l'origine. */
  type: string;
  /** ContentDescription : objet du courriel à l'origine. */
  description: string;
}

/** Message à envoyer (variable de type email de l'origine). */
export interface MessageCourriel {
  destinataires: string[];
  sujet: string;
  corps: string;
  confirmationLecture: boolean;
  piecesJointes: PieceJointeCourriel[];
  /** Expéditeur (paramètre « EmailingSMTPExpediteur ») ; absent : celui de l'adaptateur. */
  expediteur?: string;
}

/** Résultat d'un envoi : le motif d'un refus est un texte destiné à l'utilisateur, sans détail technique. */
export type ResultatEnvoiCourriel = { envoye: true } | { envoye: false; motif: string };

export abstract class CourrielPort {
  /** Ouvre la session d'envoi ; faux si la connexion est impossible. */
  abstract ouvrirSession(): Promise<boolean>;
  abstract envoyer(message: MessageCourriel): Promise<ResultatEnvoiCourriel>;
  abstract fermerSession(): Promise<void>;
}
