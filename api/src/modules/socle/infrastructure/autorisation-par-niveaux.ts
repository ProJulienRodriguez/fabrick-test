import type { EmpreinteMotDePassePort } from '../../../core/securite/empreinte-mot-de-passe';
import type { ClockPort } from '../../../core/time/clock';
import { AutorisationPort } from '../application/ports/autorisation.port';
import { niveauParMotDePasseTemporaire } from '../domain/rules/autorisation-niveau';

/** Réglages d'exploitation de l'autorisation (core/config/env.ts : env.autorisation). */
export interface ReglagesAutorisation {
  /** tListeNiveau : empreintes dans l'ordre, la position donne le niveau (1 = première). */
  empreintesNiveaux: readonly string[];
  /** Mots de passe temporaires de niveau actifs (recette) ; inactifs par défaut. */
  motsDePasseTemporaires: boolean;
}

/**
 * Hypothèse du référent sur [COM-R6] (DECISIONS.md) : tListeNiveau rangée au coffre, première
 * empreinte correspondante (tcLinéairePremier) ; à défaut, mots de passe temporaires sur la date du serveur.
 * À reprendre : sources absentes (DEC-11), contenu de tListeNiveau. Provisoire dans le module en
 * attendant l'adaptateur commun du cœur (demandé au lead back).
 */
export class AutorisationParNiveaux extends AutorisationPort {
  constructor(
    private readonly reglages: ReglagesAutorisation,
    private readonly empreintes: EmpreinteMotDePassePort,
    private readonly horloge: ClockPort,
  ) {
    super();
  }

  async niveauAccorde(motDePasse: string): Promise<number> {
    for (const [index, empreinte] of this.reglages.empreintesNiveaux.entries()) {
      if (await this.empreintes.correspond(motDePasse, empreinte)) return index + 1;
    }
    return this.reglages.motsDePasseTemporaires ? niveauParMotDePasseTemporaire(motDePasse, this.horloge.now()) : 0;
  }
}

/** Doublure des tests : niveau fixé par mot de passe. */
export class AutorisationEnMemoire extends AutorisationPort {
  private readonly niveaux: Map<string, number>;

  constructor(niveaux: ReadonlyArray<[motDePasse: string, niveau: number]> = []) {
    super();
    this.niveaux = new Map(niveaux);
  }

  async niveauAccorde(motDePasse: string): Promise<number> {
    return this.niveaux.get(motDePasse) ?? 0;
  }
}
