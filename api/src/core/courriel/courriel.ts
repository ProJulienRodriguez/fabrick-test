import { BusinessError } from '../errors/business-error';

/*
 * Port « courriel » (DEC-42) : envoi côté serveur, secret SMTP au coffre, doublure en recette (aucun envoi réel).
 * Équivalent de EmailOuvreSessionSMTP / EmailEnvoieMessage / EmailFermeSession de l'origine. Même forme que le port
 * local du lot L9 (courriers-et-liens/application/ports/courriel.port.ts), pour qu'il le remplace sans autre changement.
 * Les messages et les règles d'envoi (destinataires, statut, objet…) restent au module appelant.
 */

/** Pièce jointe (EmailAttache) : contenu du mémo binaire (texte lu en UTF-8, ou octets). */
export interface PieceJointeCourriel {
  nom: string;
  contenu: string | Uint8Array;
  /** ContentType (« application/pdf » à l'origine). */
  type: string;
  /** ContentDescription. */
  description: string;
}

/** Message à envoyer (variable de type email de l'origine). */
export interface MessageCourriel {
  destinataires: string[];
  sujet: string;
  corps: string;
  confirmationLecture: boolean;
  piecesJointes: PieceJointeCourriel[];
  /** Expéditeur ; absent : le compte de la session. */
  expediteur?: string;
}

/** Résultat d'un envoi : le motif d'un refus est un texte destiné à l'utilisateur, sans détail technique. */
export type ResultatEnvoiCourriel = { envoye: true } | { envoye: false; motif: string };

/** Port « courriel » : une session à la fois par appelant (ouvrir, envoyer…, fermer). */
export abstract class CourrielPort {
  /** Ouvre la session d'envoi ; faux si la connexion est impossible. */
  abstract ouvrirSession(): Promise<boolean>;
  abstract envoyer(message: MessageCourriel): Promise<ResultatEnvoiCourriel>;
  abstract fermerSession(): Promise<void>;
}

/** Message de la cible (absent de l'origine) : aucun adaptateur d'envoi branché. */
export const MESSAGE_COURRIEL_NON_BRANCHE = 'L’envoi des courriels n’est pas encore disponible.';

/** Sans adaptateur d'envoi : refus 501 avant toute écriture. */
export class CourrielNonBranche extends CourrielPort {
  async ouvrirSession(): Promise<boolean> {
    throw new BusinessError('not_implemented', MESSAGE_COURRIEL_NON_BRANCHE);
  }

  async envoyer(): Promise<ResultatEnvoiCourriel> {
    throw new BusinessError('not_implemented', MESSAGE_COURRIEL_NON_BRANCHE);
  }

  async fermerSession(): Promise<void> {
    // Rien à fermer.
  }
}

/**
 * Doublure (tests et recette, COURRIEL_DOUBLURE, DEC-42) : aucun envoi réel, les messages sont retenus. Une adresse
 * listée dans `refusees` fait échouer l'envoi qui la contient, avec `motif`.
 */
export class CourrielEnMemoire extends CourrielPort {
  readonly envoyes: MessageCourriel[] = [];
  sessionOuverte = false;

  constructor(
    private readonly connexionPossible = true,
    private readonly refusees: readonly string[] = [],
    private readonly motif = 'Destinataire refusé.',
  ) {
    super();
  }

  async ouvrirSession(): Promise<boolean> {
    this.sessionOuverte = this.connexionPossible;
    return this.connexionPossible;
  }

  async envoyer(message: MessageCourriel): Promise<ResultatEnvoiCourriel> {
    if (message.destinataires.some((adresse) => this.refusees.includes(adresse))) return { envoye: false, motif: this.motif };
    this.envoyes.push(message);
    return { envoye: true };
  }

  async fermerSession(): Promise<void> {
    this.sessionOuverte = false;
  }
}
