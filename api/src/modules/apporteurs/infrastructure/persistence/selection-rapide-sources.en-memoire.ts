import { SelectionRapideSourcesPort } from '../../application/ports/selection-rapide-sources.port';
import type { AdressesEmailApporteur, LigneRattachee } from '../../domain/selection-rapide';

/** Données servies par la doublure en mémoire ; les lectures par campagne sont indexées par numéro de campagne. */
export interface DonneesSelectionRapide {
  apporteurs?: number[];
  nonSupprimables?: number[];
  adressesEmail?: AdressesEmailApporteur[];
  estAdresseEmailValide?: (adresse: string) => boolean;
  campagneEnCours?: number;
  mouvementsDeParts?: LigneRattachee[];
  /** Apporteurs de solde de parts > 0, par campagne maximale. */
  avecParts?: Record<number, number[]>;
  avecDeclaration?: Record<number, number[]>;
  avecSv8?: Record<number, number[]>;
  apports?: LigneRattachee[];
  avecApports?: Record<number, number[]>;
  ribs?: LigneRattachee[];
}

/**
 * Sources de la sélection rapide en mémoire : doublure des tests, jamais en production. Chaque lecture est retenue
 * dans `lectures` (pour vérifier qu'un critère inactif ne lit rien et la campagne demandée).
 */
export class InMemorySelectionRapideSources extends SelectionRapideSourcesPort {
  readonly lectures: string[] = [];

  constructor(private readonly donnees: DonneesSelectionRapide = {}) {
    super();
  }

  private lire<T>(nom: string, valeur: T): Promise<T> {
    this.lectures.push(nom);
    return Promise.resolve(valeur);
  }

  apporteurs(): Promise<number[]> {
    return this.lire('apporteurs', this.donnees.apporteurs ?? []);
  }

  apporteursNonSupprimables(): Promise<number[]> {
    return this.lire('apporteursNonSupprimables', this.donnees.nonSupprimables ?? []);
  }

  adressesEmail(): Promise<AdressesEmailApporteur[]> {
    return this.lire('adressesEmail', this.donnees.adressesEmail ?? []);
  }

  estAdresseEmailValide(adresse: string): boolean {
    return (this.donnees.estAdresseEmailValide ?? (() => true))(adresse);
  }

  campagneEnCours(): Promise<number> {
    return this.lire('campagneEnCours', this.donnees.campagneEnCours ?? 0);
  }

  mouvementsDeParts(): Promise<LigneRattachee[]> {
    return this.lire('mouvementsDeParts', this.donnees.mouvementsDeParts ?? []);
  }

  apporteursAvecParts(campagneMaximale: number): Promise<number[]> {
    return this.lire(`apporteursAvecParts(${campagneMaximale})`, this.donnees.avecParts?.[campagneMaximale] ?? []);
  }

  apporteursAvecDeclaration(campagne: number): Promise<number[]> {
    return this.lire(`apporteursAvecDeclaration(${campagne})`, this.donnees.avecDeclaration?.[campagne] ?? []);
  }

  apporteursAvecSv8(campagne: number): Promise<number[]> {
    return this.lire(`apporteursAvecSv8(${campagne})`, this.donnees.avecSv8?.[campagne] ?? []);
  }

  apports(): Promise<LigneRattachee[]> {
    return this.lire('apports', this.donnees.apports ?? []);
  }

  apporteursAvecApports(campagne: number): Promise<number[]> {
    return this.lire(`apporteursAvecApports(${campagne})`, this.donnees.avecApports?.[campagne] ?? []);
  }

  ribs(): Promise<LigneRattachee[]> {
    return this.lire('ribs', this.donnees.ribs ?? []);
  }
}
