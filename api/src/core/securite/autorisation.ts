import type { ClockPort } from '../time/clock';
import type { EmpreinteMotDePassePort } from './empreinte-mot-de-passe';

/*
 * Gestion_Niveau_Securite.Demande_Autorisation (docs/origine/procedures-3.md l. 1491-1588), selon
 * l'hypothèse du référent sur [COM-R6] (DECISIONS.md, « Pour [COM-R6] … ») : port commun à tous
 * les appelants de Demande_Autorisation, reçu par FOURNISSEURS_DU_SOCLE.
 */

/** Niveau accordé par un mot de passe (tListeNiveau, puis mots de passe temporaires) ; 0 si aucun. */
export abstract class AutorisationPort {
  abstract niveauAccorde(motDePasse: string): Promise<number>;
}

/** Réglages d'exploitation de l'autorisation (core/config/env.ts : env.autorisation). */
export interface ReglagesAutorisation {
  /** tListeNiveau : empreintes dans l'ordre, la position donne le niveau (1 = première). */
  empreintesNiveaux: readonly string[];
  /** Mots de passe temporaires de niveau actifs (recette) ; inactifs par défaut. */
  motsDePasseTemporaires: boolean;
}

function chiffres(date: Date): { jjmmaaaa: number; mmjj: number } {
  const deux = (n: number): string => String(n).padStart(2, '0');
  const jour = deux(date.getDate());
  const mois = deux(date.getMonth() + 1);
  return { jjmmaaaa: Number(`${jour}${mois}${date.getFullYear()}`), mmjj: Number(`${mois}${jour}`) };
}

/**
 * [COM-R6] Mots de passe temporaires (entiers WinDev, partie entière) : niveau 2 = JJMMAAAA / MMJJ,
 * niveau 3 = JJMMAAAA / 7654, sur la date du serveur reçue en paramètre.
 */
export function motsDePasseTemporaires(dateServeur: Date): { niveau2: string; niveau3: string } {
  const { jjmmaaaa, mmjj } = chiffres(dateServeur);
  return { niveau2: String(Math.trunc(jjmmaaaa / mmjj)), niveau3: String(Math.trunc(jjmmaaaa / 7654)) };
}

/** [COM-R6] Niveau accordé par un mot de passe temporaire (comparaison exacte, niveau 2 d'abord), 0 sinon. */
export function niveauParMotDePasseTemporaire(motDePasse: string, dateServeur: Date): number {
  const { niveau2, niveau3 } = motsDePasseTemporaires(dateServeur);
  if (motDePasse === niveau2) return 2;
  if (motDePasse === niveau3) return 3;
  return 0;
}

/**
 * Hypothèse du référent sur [COM-R6] : tListeNiveau rangée au coffre, première empreinte
 * correspondante (tcLinéairePremier) ; à défaut, mots de passe temporaires sur la date du serveur.
 * À reprendre : sources absentes (DEC-11), contenu de tListeNiveau.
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
