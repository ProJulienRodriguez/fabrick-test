import { BusinessError } from '../../../../core/errors/business-error';
import type { ReponseBeeFact } from '../../domain/facture-achat';
import { BeeFactPort } from '../../application/ports/bee-fact.port';

/** Message de la cible (absent de l'origine) : la connexion à Bee-Fact n'est pas encore branchée. */
export const MESSAGE_BEE_FACT_NON_BRANCHE = 'La connexion à Bee-Fact n’est pas encore disponible.';

/**
 * Production tant que l'adaptateur HTTP n'est pas fourni : tout appel est refusé (501).
 * À reprendre : adaptateur HTTP (URL_BEE_FACT, Chemin_API, compte de connexion de l'utilisateur courant, jeton renouvelé
 * sur un 401) ; adresse et compte absents des documents, réglages demandés au lead back (rapport du lot L13).
 */
export class BeeFactNonBranche extends BeeFactPort {
  private refuser(): Promise<ReponseBeeFact> {
    return Promise.reject(new BusinessError('not_implemented', MESSAGE_BEE_FACT_NON_BRANCHE));
  }

  listeBannettes(): Promise<ReponseBeeFact> {
    return this.refuser();
  }

  facturesDeBannette(): Promise<ReponseBeeFact> {
    return this.refuser();
  }

  cycleDeVie(): Promise<ReponseBeeFact> {
    return this.refuser();
  }

  facture(): Promise<ReponseBeeFact> {
    return this.refuser();
  }

  pdf(): Promise<ReponseBeeFact> {
    return this.refuser();
  }

  appliquerStatut(): Promise<ReponseBeeFact> {
    return this.refuser();
  }

  deplacer(): Promise<ReponseBeeFact> {
    return this.refuser();
  }

  validiteCompte(): Promise<ReponseBeeFact> {
    return this.refuser();
  }
}

/** Données servies par la doublure : réponses au format de Bee-Fact (InvoiceBoxOutput, InvoiceOutput, InvoiceStatusOutput). */
export interface DonneesBeeFact {
  readonly bannettes: ReadonlyArray<{ uuid: string; name: string }>;
  /** Éléments de `results`, par UUID de bannette. */
  readonly factures: Readonly<Record<string, readonly unknown[]>>;
  /** Étapes du cycle de vie, par UUID de facture. */
  readonly cycles?: Readonly<Record<string, readonly unknown[]>>;
  /** Comptes acceptés par /api/login_check : identifiant → jeton. */
  readonly jetons?: Readonly<Record<string, string>>;
}

const OK = (contenu: unknown): ReponseBeeFact => ({ codeEtat: 200, contenu });

/**
 * Doublure en mémoire de Bee-Fact (tests ; démarrage sans base) : réponses tirées des données fournies, appels retenus.
 * `imposer` force la réponse suivante de chaque appel (code d'état d'erreur, échec de l'appel).
 */
export class BeeFactEnMemoire extends BeeFactPort {
  readonly filtres: string[] = [];
  readonly statutsAppliques: Array<{ uuid: string; statut: string }> = [];
  readonly deplacements: Array<{ uuid: string; bannette: string }> = [];
  private impose?: ReponseBeeFact;
  private readonly factures: Map<string, unknown[]>;

  constructor(private readonly donnees: DonneesBeeFact = { bannettes: [], factures: {} }) {
    super();
    this.factures = new Map(Object.entries(donnees.factures).map(([cle, liste]) => [cle, [...liste]]));
  }

  /** Toutes les réponses suivantes valent `reponse` (undefined : retour aux données). */
  imposer(reponse: ReponseBeeFact | undefined): void {
    this.impose = reponse;
  }

  private repondre(contenu: () => unknown): Promise<ReponseBeeFact> {
    return Promise.resolve(this.impose ?? OK(contenu()));
  }

  private trouver(uuidFacture: string): Record<string, unknown> | undefined {
    for (const liste of this.factures.values()) {
      const trouvee = liste.find((f) => (f as { uuid?: unknown }).uuid === uuidFacture);
      if (trouvee !== undefined) return trouvee as Record<string, unknown>;
    }
    return undefined;
  }

  listeBannettes(): Promise<ReponseBeeFact> {
    return this.repondre(() => this.donnees.bannettes);
  }

  facturesDeBannette(uuidBannette: string, filtre: string): Promise<ReponseBeeFact> {
    this.filtres.push(filtre);
    return this.repondre(() => ({ results: this.factures.get(uuidBannette) ?? [] }));
  }

  cycleDeVie(uuidFacture: string): Promise<ReponseBeeFact> {
    return this.repondre(() => this.donnees.cycles?.[uuidFacture] ?? []);
  }

  facture(uuidFacture: string): Promise<ReponseBeeFact> {
    if (this.impose) return Promise.resolve(this.impose);
    const trouvee = this.trouver(uuidFacture);
    return Promise.resolve(trouvee === undefined ? { codeEtat: 404, contenu: { title: 'Not Found', status: 404 } } : OK(trouvee.data));
  }

  pdf(uuidFacture: string): Promise<ReponseBeeFact> {
    return this.repondre(() => new TextEncoder().encode(`%PDF-1.4 ${uuidFacture}`));
  }

  appliquerStatut(uuidFacture: string, statut: string): Promise<ReponseBeeFact> {
    if (!this.impose) this.statutsAppliques.push({ uuid: uuidFacture, statut });
    return this.repondre(() => ({}));
  }

  deplacer(uuidFacture: string, uuidBannette: string): Promise<ReponseBeeFact> {
    if (!this.impose) this.deplacements.push({ uuid: uuidFacture, bannette: uuidBannette });
    return this.repondre(() => ({}));
  }

  validiteCompte(identifiant: string): Promise<ReponseBeeFact> {
    if (this.impose) return Promise.resolve(this.impose);
    const jeton = this.donnees.jetons?.[identifiant];
    return Promise.resolve(jeton === undefined ? { codeEtat: 401, contenu: { code: 401 } } : OK({ token: jeton }));
  }
}
