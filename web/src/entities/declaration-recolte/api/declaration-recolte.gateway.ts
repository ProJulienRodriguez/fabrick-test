import { token } from '../../../shared/di';
import type { DeclarationRecolte } from '../model/declaration-recolte';
import type {
  DeclarationEnregistree,
  FiltreSaisieDeclarations,
  LigneDeclarationSaisie,
  ReglagesDrSv8,
  SaisieDeclaration,
} from '../model/saisie-declarations';

/** Port d'accès aux lignes de DECLARATION_RECOLTE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface DeclarationRecolteGateway {
  list(): Promise<DeclarationRecolte[]>;
  create(input: Record<string, unknown>): Promise<DeclarationRecolte>;
  update(id: string, input: Record<string, unknown>): Promise<DeclarationRecolte>;
  remove(id: string): Promise<void>;
  /** ZI_DR_SV8 › Déclarations globales : paramètres « Apporteurs[DRSV8] » lus à l'ouverture. */
  reglagesSaisie(): Promise<ReglagesDrSv8>;
  /** ZI_DR_SV8.AFFICHE_DR : lignes de la grille. */
  lignesSaisie(filtre: FiltreSaisieDeclarations): Promise<LigneDeclarationSaisie[]>;
  /** ZI_DR_SV8.VALIDE_SAISIE_DR : enregistre la ligne (et le SV8 du produit par défaut). */
  enregistrerSaisie(saisie: SaisieDeclaration): Promise<DeclarationEnregistree>;
  /** ZI_DR_SV8.Supp_DECLARATION : suppression, une fois la question d'origine confirmée. */
  supprimerSaisie(id: number): Promise<void>;
}

export const declarationRecolteGateway = token<DeclarationRecolteGateway>("declaration-recolte");
