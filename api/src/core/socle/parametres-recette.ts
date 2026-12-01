import { type DefinitionParametre, type EcritureParametre, type FamilleEtClefParametre, ParametresNonBranches, ParametresPort } from './ports-du-socle';

/*
 * Doublure de recette du port « paramètres » (recette jouée sans base, réglage PARAMETRES_DOUBLURE, core/config/env.ts) :
 * mêmes définitions et valeurs que database/jeu-essai/socle.sql (SYS_PARAMS_DEFINITIONS 106 à 109, SYS_PARAMS_VALEURS
 * 101 à 104). Données FICTIVES du jeu d'essai, jamais des valeurs d'origine ; hors réglage, ParametresNonBranches reste.
 */

/** Un paramètre du jeu d'essai : (famille, clé), sa définition, sa liste de valeurs possibles et sa valeur enregistrée. */
export interface ParametreDeRecette {
  /** IDSYS_PARAMS_DEFINITIONS de la définition dans socle.sql. */
  idDefinition: number;
  famille: string;
  clef: string;
  definition: DefinitionParametre;
  /** Liste_Valeurs_Possibles (« SelectImpr » : choix d'une imprimante), vide sans aide à la saisie. */
  listeValeursPossibles: string;
  valeur: string;
}

const definitionEssai = (titre: string, typeDeValeur = ''): DefinitionParametre => ({ titre, typeDeValeur, nombreDecimale: 0, borneMin: '', borneMax: '' });

/**
 * Paramètres « Apporteurs[DRSV8] » lus à l'ouverture de ZI_DR_SV8 (Parametre_Lit), alignés sur socle.sql :
 * produit SV8 100 (« SV8-VIN »), zone viticole 101 (« Zone essai Sud »), rendement prévisionnel 130 (valeur d'essai,
 * hypothèse : aucune valeur d'origine dans les documents). Puis le paramètre imprimante de l'écran Paramètres
 * (définition 109) : titre, famille et clé de la maquette docs/maquettes/fen_parametrage.html, liste « SelectImpr »,
 * type « T », valeur d'essai « Imprimante d'essai » (hypothèse, aucun nom d'imprimante réel), placé en dernier.
 */
export const PARAMETRES_DE_RECETTE: readonly ParametreDeRecette[] = [
  {
    idDefinition: 106,
    famille: 'Apporteurs[DRSV8]',
    clef: 'SV8_PRODUITDefaut',
    definition: definitionEssai('Produit SV8 par défaut'),
    listeValeursPossibles: '',
    valeur: '100',
  },
  {
    idDefinition: 107,
    famille: 'Apporteurs[DRSV8]',
    clef: 'ZONE_VITICOLEDefaut',
    definition: definitionEssai('Zone viticole par défaut'),
    listeValeursPossibles: '',
    valeur: '101',
  },
  {
    idDefinition: 108,
    famille: 'Apporteurs[DRSV8]',
    clef: 'SV8_Rendement_prévisionnel',
    definition: definitionEssai('Rendement prévisionnel SV8'),
    listeValeursPossibles: '',
    valeur: '130',
  },
  {
    idDefinition: 109,
    famille: 'IMPRESSION',
    clef: 'IMPRIMANTE_ETATS',
    definition: definitionEssai('Imprimante des états', 'T'),
    listeValeursPossibles: 'SelectImpr',
    valeur: "Imprimante d'essai",
  },
];

/**
 * Paramètres de recette en lecture seule : un paramètre du jeu d'essai est défini et lisible ; tout autre reste comme
 * sans base (non défini, lecture 501) et l'enregistrement est refusé (501), comme ParametresNonBranches.
 */
export class ParametresDeRecette extends ParametresPort {
  /** Hors jeu d'essai : comportement sans base (lecture et enregistrement 501). */
  private readonly sansBase = new ParametresNonBranches();

  constructor(private readonly parametres: readonly ParametreDeRecette[] = PARAMETRES_DE_RECETTE) {
    super();
  }

  private trouver(famille: string, clef: string): ParametreDeRecette | undefined {
    return this.parametres.find((p) => p.famille === famille && p.clef === clef);
  }

  /** La valeur ne dépend ni de l'utilisateur ni de la campagne (paramètres « G » de niveau 1 du jeu d'essai). */
  async lire(famille: string, clef: string): Promise<string | undefined> {
    const parametre = this.trouver(famille, clef);
    return parametre ? parametre.valeur : this.sansBase.lire();
  }

  async estDefini(famille: string, clef: string): Promise<boolean> {
    return this.trouver(famille, clef) !== undefined;
  }

  async definition(famille: string, clef: string): Promise<DefinitionParametre | undefined> {
    return this.trouver(famille, clef)?.definition;
  }

  /** Famille et clé de la définition IDSYS_PARAMS_DEFINITIONS du jeu d'essai ; hors jeu d'essai, absentes (comme sans base). */
  async familleEtClef(idDefinition: number): Promise<FamilleEtClefParametre | undefined> {
    const parametre = this.parametres.find((p) => p.idDefinition === idDefinition);
    return parametre ? { famille: parametre.famille, clef: parametre.clef } : undefined;
  }

  /** Liste_Valeurs_Possibles de (famille, clé) dans le jeu d'essai, absente si le paramètre n'y est pas. */
  async listeValeursPossibles(famille: string, clef: string): Promise<string | undefined> {
    return this.trouver(famille, clef)?.listeValeursPossibles;
  }

  protected async enregistrer(ecriture: EcritureParametre): Promise<void> {
    await this.sansBase.ecrire(ecriture, () => undefined);
  }
}
