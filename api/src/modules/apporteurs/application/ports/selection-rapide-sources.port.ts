import type { AdressesEmailApporteur, LigneRattachee } from '../../domain/selection-rapide';

/**
 * Lectures nécessaires au calcul de la sélection rapide (Calcule_Ensembles, docs/origine/fen_sr_apporteurs.md
 * l. 595-931). Seule CCCAVET4 appartient à ce lot ; les autres tables se lisent par la surface publique de leur
 * propriétaire (DEC-31) : APPORTEURS et DECLARATION_RECOLTE (L10), PARTS_HISTORIQUE_MVT et campagne en cours (L16
 * provisoirement / socle), SV8_VOLUME, APPORTS. Un adaptateur sans surface refuse la lecture (BusinessError
 * « not_implemented ») plutôt que de lire la table d'un autre module.
 */
export abstract class SelectionRapideSourcesPort {
  /** Identifiants de tous les apporteurs (TOUT_SELECTIONNER, COMPTE("*") de Charge_Ecran l. 276-277). */
  abstract apporteurs(): Promise<number[]>;

  /** Apporteurs référencés par une liaison d'intégrité interdite (HListeLiaison, l. 633-650). */
  abstract apporteursNonSupprimables(): Promise<number[]>;

  /** Adresses e-mail des apporteurs (AdresseEmail, ADRESSEEMAILE), pour Verifications_Adresse_Email (l. 670, 682). */
  abstract adressesEmail(): Promise<AdressesEmailApporteur[]>;

  /** Équivalent d'EmailVérifieAdresse(adresse) = emailAdresseValide (procedures-2.md l. 1637). */
  abstract estAdresseEmailValide(adresse: string): boolean;

  /** Variables.nCampagneEnCours. */
  abstract campagneEnCours(): Promise<number>;

  /** Lignes de PARTS_HISTORIQUE_MVT (IDPARTS_HISTORIQUE, IDAPPORTEURS), l. 706-712. */
  abstract mouvementsDeParts(): Promise<LigneRattachee[]>;

  /** PARTS_HISTORIQUE_MVT : apporteurs dont SUM(DEBIT-CREDIT) > 0 pour CAMPAGNE <= campagne (l. 720-733). */
  abstract apporteursAvecParts(campagneMaximale: number): Promise<number[]>;

  /** DECLARATION_RECOLTE : apporteurs avec CAMPAGNE = campagne et VOLUME > 0 (l. 760-769). */
  abstract apporteursAvecDeclaration(campagne: number): Promise<number[]>;

  /** SV8_VOLUME : apporteurs dont SUM(HLPRO) > 0 pour CAMPAGNE = campagne (l. 783-796). */
  abstract apporteursAvecSv8(campagne: number): Promise<number[]>;

  /** Lignes d'APPORTS (IDAPPORTS, IDAPPORTEURS), l. 822-828. */
  abstract apports(): Promise<LigneRattachee[]>;

  /** APPORTS : apporteurs ayant un apport de CAMPAGNE = campagne (l. 836-844). */
  abstract apporteursAvecApports(campagne: number): Promise<number[]>;

  /** Lignes de CCCAVET4 (IDCCCAVET4, IDAPPORTEURS), l. 872-878 et 886-893 : table du lot. */
  abstract ribs(): Promise<LigneRattachee[]>;
}
