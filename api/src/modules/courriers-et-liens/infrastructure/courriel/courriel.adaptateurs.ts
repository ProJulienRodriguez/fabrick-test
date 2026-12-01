import { BusinessError } from '../../../../core/errors/business-error';
import { CourrielPort, type MessageCourriel, type ResultatEnvoiCourriel } from '../../application/ports/courriel.port';

/** Message de la cible (absent de l'origine) : aucun adaptateur d'envoi branché. */
export const MESSAGE_COURRIEL_NON_BRANCHE = 'L’envoi des courriels n’est pas encore disponible.';

/** Sans adaptateur d'envoi (SMTP, coffre) : refus 501 avant toute écriture. */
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
 * Doublure (tests et recette, DEC-42) : aucun envoi réel ; les messages sont retenus. Une adresse listée dans
 * `refusees` fait échouer l'envoi qui la contient, avec `motif`.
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
