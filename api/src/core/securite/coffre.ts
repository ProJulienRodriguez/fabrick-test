import { BusinessError } from '../errors/business-error';
import { retenirAvantEcriture } from '../persistence/unite-de-travail';

/*
 * Port « coffre » : secrets de service (DEC-21, DEC-42, decisions-architecture.md : « aucun secret dans le code ni
 * dans les images, stockage en coffre-fort »). Un secret est désigné par un nom choisi par le module propriétaire
 * (par exemple la famille et la clé du paramètre d'origine, `nomDeSecret`) ; il n'est jamais écrit dans
 * SYS_PARAMS_VALEURS, jamais renvoyé par l'API, jamais journalisé. Les contrôles d'écriture restent au module appelant.
 * À reprendre : technologie du coffre de production (proposition à valider par un expert, revue sécurité DEC-23) ;
 * d'ici là, refus 501 en production et doublure en mémoire en recette (COFFRE_DOUBLURE, DEC-42).
 */

/** Nom d'un secret rangé à la place du paramètre d'origine (famille, clé). */
export const nomDeSecret = (famille: string, clef: string): string => `${famille}/${clef}`;

/** Port « coffre » : range et relit un secret de service. */
export abstract class CoffrePort {
  /** Range (ou remplace) le secret `nom`. */
  abstract ranger(nom: string, secret: string): Promise<void>;
  /** Secret `nom`, absent s'il n'a jamais été rangé. Réservé aux adaptateurs serveur (envoi de courriel…). */
  abstract lire(nom: string): Promise<string | undefined>;
}

/** Message de la cible (absent de l'origine) : coffre de production pas encore branché. */
export const MESSAGE_COFFRE_NON_BRANCHE = 'Le coffre des secrets n’est pas encore disponible.';

/** Production tant que le coffre n'est pas choisi : rangement et lecture refusés (501). */
export class CoffreNonBranche extends CoffrePort {
  async ranger(): Promise<void> {
    throw new BusinessError('not_implemented', MESSAGE_COFFRE_NON_BRANCHE);
  }

  async lire(): Promise<string | undefined> {
    throw new BusinessError('not_implemented', MESSAGE_COFFRE_NON_BRANCHE);
  }
}

/** Doublure en mémoire (tests et recette, DEC-42) : secrets perdus à l'arrêt, annulés avec la transaction du cœur. */
export class CoffreEnMemoire extends CoffrePort {
  private readonly secrets = new Map<string, string>();

  constructor(secrets: ReadonlyArray<[nom: string, secret: string]> = []) {
    super();
    for (const [nom, secret] of secrets) this.secrets.set(nom, secret);
  }

  async ranger(nom: string, secret: string): Promise<void> {
    retenirAvantEcriture(this, () => {
      const avant = new Map(this.secrets);
      return () => {
        this.secrets.clear();
        for (const [cle, valeur] of avant) this.secrets.set(cle, valeur);
      };
    });
    this.secrets.set(nom, secret);
  }

  async lire(nom: string): Promise<string | undefined> {
    return this.secrets.get(nom);
  }
}
