/*
 * Liste des zones viticoles (Liste des zones viticoles, modèle Modele_Table_Mere) et Fiche zone viticole
 * (Fiche zone viticole, modèle Modele_Fiche_Mere) : sélection des lignes, parcours des fiches sélectionnées, produits
 * SV8 de rattachement et messages d'origine (docs/origine/table_zone_viticole.md, docs/origine/fiche_zone_viticole.md).
 */
import type { Sv8ZoneViticoleProduit } from '../../../entities/sv8-zone-viticole-produit';
import type { ZoneViticole } from '../../../entities/zone-viticole';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeZoneViticole = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer (modèle Modele_Table_Mere), mot pour mot. */
export const AUCUNE_LIGNE_ZONE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION_ZONE = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION_ZONE = 'Supprimer';

/** Message d'origine de Supprimer (Info) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_ZONE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_ZONE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Question d'origine de Supprimer_Selection (Fiche zone viticole, l. 21), mot pour mot. */
export const QUESTION_ENLEVER_PRODUIT = 'Supprimer ce enregistrement ?';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_ZONES_NOMBREUSES = 1000;

/**
 * Règle d'origine : [APP2-R46] Ouvre_Fiche, en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer : [APP2-R48].
 */
export function aucuneZoneChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R47] Ouvre_Fiche, en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne incluse) →
 * question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationZones(nombre: number): boolean {
  return nombre >= SEUIL_ZONES_NOMBREUSES;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionZonesNombreuses(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de ZONE_VITICOLE, s'il est connu. */
export function idZone(ligne: ZoneViticole): number | undefined {
  return ligne.IDZONE_VITICOLE === undefined || ligne.IDZONE_VITICOLE === null ? undefined : Number(ligne.IDZONE_VITICOLE);
}

/**
 * Ordre d'affichage de la liste : par identifiant croissant (première colonne de la table). Déduction : l'ordre de
 * Req_Table_ZONE_VITICOLE n'est pas dans les documents ; la base ne garantit aucun ordre sans tri.
 */
export function trierZones(lignes: readonly ZoneViticole[]): ZoneViticole[] {
  return [...lignes].sort((a, b) => (idZone(a) ?? 0) - (idZone(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerZone(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function zonesChoisiesDansLOrdre(lignes: readonly ZoneViticole[], selection: readonly number[]): number[] {
  return lignes.map(idZone).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangZone(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche zone viticole.Controle_Fiche_Local, l. 751 et 752) : « * Code : » et « *Libellé : » sont
 * obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsZoneManquants(code: string, libelle: string): boolean {
  return code.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de zones (colonne « Somme » du pied de table). */
export function libelleNombreZones(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} zone${nombre > 1 ? 's' : ''} viticole${nombre > 1 ? 's' : ''}`;
}

/** Ligne de la table « Produits SV8 de rattachement » (Table_SV8_ZONE_VITICOLE_PRODUIT) telle que la fiche l'affiche. */
export interface LigneProduitZone {
  /** Clé d'affichage, propre à la fiche. */
  cle: string;
  IDSV8_PRODUIT: string;
  TAUX: string;
  /** Ligne ajoutée dans la fiche (Ajouter_Selection), pas encore écrite. */
  nouvelle: boolean;
}

/** Origine (RADAffiche_Local) : HFiltre(SV8_ZONE_VITICOLE_PRODUIT, IDZONE_VITICOLE, id, id) ; aucune ligne sans zone. */
export function produitsDeLaZone(lignes: readonly Sv8ZoneViticoleProduit[], zone: number | undefined): LigneProduitZone[] {
  if (zone === undefined) return [];
  return lignes
    .filter((ligne) => Number(ligne.IDZONE_VITICOLE) === zone)
    .map((ligne, rang) => ({
      cle: `lue-${rang}-${String(ligne.IDSV8_PRODUIT ?? '')}`,
      IDSV8_PRODUIT: ligne.IDSV8_PRODUIT === undefined || ligne.IDSV8_PRODUIT === null ? '' : String(ligne.IDSV8_PRODUIT),
      TAUX: ligne.TAUX === undefined || ligne.TAUX === null ? '' : String(ligne.TAUX),
      nouvelle: false,
    }));
}

/**
 * Lignes ajoutées à écrire après l'enregistrement de la zone. Déduction : une ligne sans produit choisi n'a rien à
 * écrire (IDSV8_PRODUIT est une partie de la clé de SV8_ZONE_VITICOLE_PRODUIT, la base la refuserait) ; un taux vide
 * prend la valeur par défaut de la base (0).
 */
export function produitsAEcrire(lignes: readonly LigneProduitZone[], zone: number): Array<Record<string, unknown>> {
  return lignes
    .filter((ligne) => ligne.nouvelle && ligne.IDSV8_PRODUIT !== '')
    .map((ligne) => ({
      IDSV8_PRODUIT: Number(ligne.IDSV8_PRODUIT),
      IDZONE_VITICOLE: zone,
      ...(ligne.TAUX.trim() === '' ? {} : { TAUX: ligne.TAUX.trim().replace(',', '.') }),
    }));
}
