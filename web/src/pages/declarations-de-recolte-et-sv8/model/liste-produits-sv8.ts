/*
 * Liste des produits SV8 (Liste des produits SV8, modèle Modele_Table_Mere) et Fiche produit SV8 (Fiche produit SV8,
 * modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées, zones viticoles de
 * rattachement et messages d'origine (docs/origine/table_sv8_produit.md, docs/origine/fiche_sv8_produit.md).
 */
import type { Sv8Produit } from '../../../entities/sv8-produit';
import type { Sv8ZoneViticoleProduit } from '../../../entities/sv8-zone-viticole-produit';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeProduitSv8 = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer (modèle Modele_Table_Mere), mot pour mot. */
export const AUCUNE_LIGNE_PRODUIT = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_PRODUIT = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_PRODUIT = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_PRODUIT = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procédures globales), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_PRODUIT = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Question d'origine de Supprimer_Selection (Fiche produit SV8), mot pour mot. */
export const QUESTION_ENLEVER_ZONE = 'Supprimer ce enregistrement ?';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_PRODUITS_NOMBREUX = 1000;

/**
 * Règle d'origine : [DEC-R51] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [DEC-R53].
 */
export function aucunProduitChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [DEC-R52] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationProduits(nombre: number): boolean {
  return nombre >= SEUIL_PRODUITS_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionProduitsNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de SV8_PRODUIT, s'il est connu. */
export function idProduit(ligne: Sv8Produit): number | undefined {
  return ligne.IDSV8_PRODUIT === undefined || ligne.IDSV8_PRODUIT === null ? undefined : Number(ligne.IDSV8_PRODUIT);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_SV8_PRODUIT n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierProduits(lignes: readonly Sv8Produit[]): Sv8Produit[] {
  return [...lignes].sort((a, b) => (idProduit(a) ?? 0) - (idProduit(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerProduit(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function produitsChoisisDansLOrdre(lignes: readonly Sv8Produit[], selection: readonly number[]): number[] {
  return lignes.map(idProduit).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangProduit(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche produit SV8.Controle_Fiche_Local, l. 752 et 753) : « * Code : » et « * Libellé : » sont
 * obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsProduitManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de produits (colonne « Somme » du pied de table). */
export function libelleNombreProduits(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} produit${nombre > 1 ? 's' : ''} SV8`;
}

/** Ligne de la table « Zones viticoles de rattachement » (Table_SV8_ZONE_VITICOLE_PRODUIT) telle que la fiche l'affiche. */
export interface LigneZoneProduit {
  /** Clé d'affichage, propre à la fiche. */
  cle: string;
  IDZONE_VITICOLE: string;
  TAUX: string;
  /** Ligne ajoutée dans la fiche (Ajouter_Selection), pas encore écrite. */
  nouvelle: boolean;
}

/** Origine (RADAffiche_Local) : hfiltre(SV8_ZONE_VITICOLE_PRODUIT, IDSV8_PRODUIT, id, id) ; aucune ligne sans produit. */
export function zonesDuProduit(lignes: readonly Sv8ZoneViticoleProduit[], produit: number | undefined): LigneZoneProduit[] {
  if (produit === undefined) return [];
  return lignes
    .filter((ligne) => Number(ligne.IDSV8_PRODUIT) === produit)
    .map((ligne, rang) => ({
      cle: `lue-${rang}-${String(ligne.IDZONE_VITICOLE ?? '')}`,
      IDZONE_VITICOLE: ligne.IDZONE_VITICOLE === undefined || ligne.IDZONE_VITICOLE === null ? '' : String(ligne.IDZONE_VITICOLE),
      TAUX: ligne.TAUX === undefined || ligne.TAUX === null ? '' : String(ligne.TAUX),
      nouvelle: false,
    }));
}

/**
 * Lignes ajoutées à écrire après l'enregistrement du produit (Ajouter_Selection rattache la ligne au produit affiché).
 * Déduction : une ligne sans zone choisie n'a rien à écrire (IDZONE_VITICOLE est une partie de la clé de
 * SV8_ZONE_VITICOLE_PRODUIT, la base la refuserait) ; un taux vide prend la valeur par défaut de la base (0).
 */
export function zonesAEcrire(lignes: readonly LigneZoneProduit[], produit: number): Array<Record<string, unknown>> {
  return lignes
    .filter((ligne) => ligne.nouvelle && ligne.IDZONE_VITICOLE !== '')
    .map((ligne) => ({
      IDSV8_PRODUIT: produit,
      IDZONE_VITICOLE: Number(ligne.IDZONE_VITICOLE),
      ...(ligne.TAUX.trim() === '' ? {} : { TAUX: ligne.TAUX.trim().replace(',', '.') }),
    }));
}
