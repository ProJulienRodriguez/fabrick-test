import type { DeclarationEnregistree, LigneDeclarationSaisie, SaisieDeclaration } from '../../../entities/declaration-recolte';
import type { DetailSv8, LigneSv8, SaisieLigneSv8 } from '../../../entities/sv8-volume';

/*
 * Lignes des deux grilles de la fenêtre interne ZI_DR_SV8 (docs/origine/zi_dr_sv8.md), telles qu'on les saisit à
 * l'écran. Les règles de gestion restent au serveur (CONTRAT.md « ZI_DR_SV8 ») ; ici, seulement ce que la fenêtre
 * d'origine fait sur ses propres champs (Événement 19, campagne retenue pour « Voir », textes des questions).
 */

/** Ligne de Table_Req_Table_DECLARATION_RECOLTE, avec les indicateurs `..Modifié` de la ligne et des colonnes SV8. */
export type LigneDr = LigneDeclarationSaisie & { modifiee?: boolean; volumeSv8Modifie?: boolean; alcoolSv8Modifie?: boolean };

/** Ligne de Table_Req_Table_SV8_VOLUME : VOLUME ↔ HLPRO, VOLUME_TOTAL ↔ HLTOTAUX. */
export interface LigneSv8Saisie {
  IDSV8_VOLUME: number;
  IDSV8_PRODUIT: number;
  IDZONE_VITICOLE: number;
  HLPRO: string;
  TAUX: string;
  ALCLIV: string;
  HLTOTAUX: string;
  modifiee?: boolean;
}

/** Contexte reçu de l'appelant (CHARGE_DR_SV8) et choisi à l'écran. */
export interface ContexteSaisie {
  /** nIDAPPORTEURS (0 = tous). */
  idApporteur: number;
  /** Campagne d'affectation des parts sociales..ValeurMémorisée (0 = toutes). */
  campagne: number;
  /** variables.nCampagneEnCours. */
  campagneEnCours: number;
}

export function entierRecu(valeur: unknown, defaut: number): number {
  const n = typeof valeur === 'string' && valeur.trim() !== '' ? Number(valeur) : valeur;
  return typeof n === 'number' && Number.isFinite(n) ? Math.trunc(n) : defaut;
}

export function texteDecimal(valeur: number | string | null | undefined): string {
  return valeur === null || valeur === undefined ? '' : String(valeur);
}

/** Valeur décimale nulle (vide compris) : « SI TAUX <> 0 ». */
export function estNul(valeur: string): boolean {
  const n = Number(valeur.trim() === '' ? '0' : valeur);
  return !Number.isFinite(n) || n === 0;
}

/** Campagne d'une ligne vide : Campagne d'affectation des parts sociales si elle est choisie, sinon la campagne en cours. */
function campagneParDefaut(contexte: ContexteSaisie): number {
  return contexte.campagne > 0 ? contexte.campagne : contexte.campagneEnCours;
}

/**
 * Table_Req_Table_DECLARATION_RECOLTE › Événement 19 (entrée dans la ligne) : SI IDDECLARATION_RECOLTE = 0, l'apporteur
 * reçu (s'il y en a un) et, SI CAMPAGNE = 0, la campagne choisie ou la campagne en cours.
 */
export function entreeDansLaLigne(ligne: LigneDr, contexte: ContexteSaisie): LigneDr {
  if (ligne.IDDECLARATION_RECOLTE !== 0) return ligne;
  const IDAPPORTEURS = contexte.idApporteur !== 0 ? contexte.idApporteur : ligne.IDAPPORTEURS;
  const CAMPAGNE = ligne.CAMPAGNE === 0 ? campagneParDefaut(contexte) : ligne.CAMPAGNE;
  return { ...ligne, IDAPPORTEURS, CAMPAGNE };
}

/** DETAIL_SV8 (Clic) : SI nCampagne = 0, la campagne choisie, sinon la campagne en cours. */
export function campagneDuDetail(ligne: LigneDr, contexte: ContexteSaisie): number {
  return ligne.CAMPAGNE === 0 ? campagneParDefaut(contexte) : ligne.CAMPAGNE;
}

/** Ligne envoyée à VALIDE_SAISIE_DR. */
export function saisieDeLaLigne(ligne: LigneDr): SaisieDeclaration {
  return {
    IDDECLARATION_RECOLTE: ligne.IDDECLARATION_RECOLTE,
    IDAPPORTEURS: ligne.IDAPPORTEURS,
    CAMPAGNE: ligne.CAMPAGNE,
    VOLUME: ligne.VOLUME,
    DEGRE: ligne.DEGRE,
    VOLUME_LIES: ligne.VOLUME_LIES,
    SURFACE: ligne.SURFACE,
    ALCOOL_EN_FRANCHISE: ligne.ALCOOL_EN_FRANCHISE,
    RENDEMENT_KG_HL: ligne.RENDEMENT_KG_HL,
    ALCOOL_APPORTE_AILLEURS: ligne.ALCOOL_APPORTE_AILLEURS,
    VOLUME_SV8: ligne.VOLUME_SV8,
    VOLUME_SV8_MODIFIE: ligne.volumeSv8Modifie === true,
    ALCOOL_SV8: ligne.ALCOOL_SV8,
    ALCOOL_SV8_MODIFIE: ligne.alcoolSv8Modifie === true,
  };
}

/** Supp_DECLARATION : question d'origine (docs/origine/zi_dr_sv8.md l. 1288). */
export function questionSuppressionDeclaration(ligne: LigneDr): string {
  return `Confirmez-vous la suppression de la ligne de déclaration de ${ligne.RAISON_SOCIALE} campagne : ${ligne.CAMPAGNE} ?`;
}

/** Supp_SV8 : question d'origine (docs/origine/zi_dr_sv8.md l. 1319), avec la valeur affichée du produit. */
export function questionSuppressionSv8(libelleProduit: string): string {
  return `Confirmez-vous la suppression de la ligne : ${libelleProduit} ?`;
}

/** Colonnes saisissables de la grille des déclarations. */
export type ChampDr =
  | 'CAMPAGNE'
  | 'VOLUME'
  | 'DEGRE'
  | 'VOLUME_LIES'
  | 'SURFACE'
  | 'ALCOOL_EN_FRANCHISE'
  | 'RENDEMENT_KG_HL'
  | 'ALCOOL_APPORTE_AILLEURS'
  | 'VOLUME_SV8'
  | 'ALCOOL_SV8';

/** Saisie d'une colonne : la ligne devient modifiée, et VOLUME_SV8..Modifié / ALCOOL_SV8..Modifié pour leurs colonnes. */
export function ligneModifiee(ligne: LigneDr, champ: ChampDr, valeur: string): LigneDr {
  if (champ === 'CAMPAGNE') return { ...ligne, CAMPAGNE: entierRecu(valeur, 0), modifiee: true };
  if (champ === 'VOLUME_SV8') return { ...ligne, VOLUME_SV8: valeur, volumeSv8Modifie: true, modifiee: true };
  if (champ === 'ALCOOL_SV8') return { ...ligne, ALCOOL_SV8: valeur, alcoolSv8Modifie: true, modifiee: true };
  return { ...ligne, [champ]: valeur, modifiee: true };
}

/**
 * Après VALIDE_SAISIE_DR : identifiant de la déclaration ajoutée, volume relu (le SV8 peut le recalculer), sommes SV8
 * relues (Req_Somme_SV8), puis VOLUME_SV8..Modifié = Faux et ALCOOL_SV8..Modifié = Faux.
 */
export function ligneEnregistree(ligne: LigneDr, reponse: DeclarationEnregistree): LigneDr {
  const declaration = reponse.declaration;
  return {
    ...ligne,
    IDDECLARATION_RECOLTE: entierRecu(declaration?.IDDECLARATION_RECOLTE, ligne.IDDECLARATION_RECOLTE),
    VOLUME: declaration?.VOLUME === undefined ? ligne.VOLUME : texteDecimal(declaration.VOLUME),
    RENDEMENT_KG_HL: declaration?.RENDEMENT_KG_HL === undefined ? ligne.RENDEMENT_KG_HL : texteDecimal(declaration.RENDEMENT_KG_HL),
    VOLUME_SV8: reponse.VOLUME_SV8,
    ALCOOL_SV8: reponse.ALCOOL_SV8,
    modifiee: false,
    volumeSv8Modifie: false,
    alcoolSv8Modifie: false,
  };
}

/** Repère d'une ligne de déclaration : apporteur et campagne (Retour1 › Clic). */
export interface RepereLigne {
  IDAPPORTEURS: number;
  CAMPAGNE: number;
}

/**
 * Ligne sélectionnée après l'affichage : celle de l'apporteur et de la campagne repérés (Retour1 : TableSelectPlus),
 * sinon la première. Déduction : une table WinDev en sélection simple a toujours une ligne sélectionnée après son
 * remplissage, la première par défaut.
 */
export function rangRetenu(lignes: readonly LigneDr[], repere: RepereLigne | undefined): number | null {
  if (lignes.length === 0) return null;
  if (!repere) return 0;
  const rang = lignes.findIndex((l) => l.IDAPPORTEURS === repere.IDAPPORTEURS && l.CAMPAGNE === repere.CAMPAGNE);
  return rang < 0 ? 0 : rang;
}

/** Sélection après le retrait d'une ligne (TableSupprime) : la ligne qui prend sa place, sinon la précédente. */
export function rangApresRetrait(rang: number | null, longueur: number): number | null {
  if (rang === null || longueur === 0) return null;
  return Math.min(rang, longueur - 1);
}

/** Événement 21 : « Volume SV8 » en orange clair SI VOLUME_SV8 <> 0 ET VOLUME_SV8 <> VOLUME. */
export function volumeSv8EnEcart(ligne: LigneDr): boolean {
  return !estNul(ligne.VOLUME_SV8) && Number(ligne.VOLUME_SV8) !== Number(ligne.VOLUME === '' ? '0' : ligne.VOLUME);
}

export function lignesDuDetail(detail: DetailSv8): LigneSv8Saisie[] {
  return detail.lignes.map((l: LigneSv8) => ({
    IDSV8_VOLUME: entierRecu(l.IDSV8_VOLUME, 0),
    IDSV8_PRODUIT: entierRecu(l.IDSV8_PRODUIT, 0),
    IDZONE_VITICOLE: entierRecu(l.IDZONE_VITICOLE, 0),
    HLPRO: texteDecimal(l.HLPRO),
    TAUX: texteDecimal(l.TAUX),
    ALCLIV: texteDecimal(l.ALCLIV),
    HLTOTAUX: texteDecimal(l.HLTOTAUX),
  }));
}

/** Événement 20 de la grille SV8 : la ligne, pour l'apporteur et la campagne en cours du détail. */
export function saisieDeLaLigneSv8(ligne: LigneSv8Saisie, detail: DetailSv8): SaisieLigneSv8 {
  return {
    IDSV8_VOLUME: ligne.IDSV8_VOLUME,
    IDAPPORTEURS: detail.IDAPPORTEURS,
    CAMPAGNE: detail.CAMPAGNE,
    IDSV8_PRODUIT: ligne.IDSV8_PRODUIT,
    IDZONE_VITICOLE: ligne.IDZONE_VITICOLE,
    HLPRO: ligne.HLPRO,
    TAUX: ligne.TAUX,
    ALCLIV: ligne.ALCLIV,
    HLTOTAUX: ligne.HLTOTAUX,
  };
}
