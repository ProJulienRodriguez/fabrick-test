import { randomBytes, randomUUID } from 'node:crypto';

/*
 * Identifiants et jetons injectés (règle « domaine-sans-hasard » du harnais) : le domaine et
 * l'application reçoivent un IdentifiantsPort, remplacé par une suite prévisible dans les tests.
 * Les numéros métier (COMPTEURS) passent par le port « numérotation » (socle/ports-du-socle.ts).
 */
export abstract class IdentifiantsPort {
  /** Identifiant unique (UUID v4). */
  abstract nouveau(): string;
  /** Jeton opaque imprévisible (256 bits, base64url) : session, lien à usage unique. */
  abstract jeton(): string;
}

/** Tirage cryptographique de node:crypto : la production. */
export class IdentifiantsAleatoires extends IdentifiantsPort {
  nouveau(): string {
    return randomUUID();
  }

  jeton(): string {
    return randomBytes(32).toString('base64url');
  }
}

/** Suite prévisible (« id-1 », « jeton-2 »…) : doublure des tests, jamais en production. */
export class IdentifiantsSequentiels extends IdentifiantsPort {
  private rang = 0;

  nouveau(): string {
    this.rang += 1;
    return `id-${this.rang}`;
  }

  jeton(): string {
    this.rang += 1;
    return `jeton-${this.rang}`;
  }
}
