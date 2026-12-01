/*
 * Liste des compteurs alcooliques (modèle Modele_Table_Mere) et Fiche compteur alcoolique (modèle Modele_Fiche_Mere) :
 * sélection des lignes, parcours des fiches sélectionnées, champs obligatoires et messages d'origine
 * (docs/origine/table_compteurs_alcool.md, docs/origine/fiche_compteurs_alcool.md).
 */
import type { CompteursAlcool } from '../../../entities/compteurs-alcool';
import type { SitesDistilleries } from '../../../entities/sites-distilleries';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeCompteur = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche et de Supprimer, mot pour mot. */
export const AUCUNE_LIGNE_COMPTEUR = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste ». */
export const QUESTION_SUPPRESSION_COMPTEUR = 'Confirmez vous la suppression des lignes sélectionnées ?';

/** Message d'origine de Supprimer quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_COMPTEUR = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-3.md), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_COMPTEUR = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_COMPTEURS_NOMBREUX = 1000;

/** Règle d'origine : [STO-R12] et [STO-R14] : aucune ligne sélectionnée → « Aucune ligne sélectionnée… ». */
export function aucunCompteurChoisi(nombre: number): boolean {
  return nombre === 0;
}

/** Règle d'origine : [STO-R13] : 1 000 lignes sélectionnées ou plus (borne incluse) → question. */
export function demandeConfirmationCompteurs(nombre: number): boolean {
  return nombre >= SEUIL_COMPTEURS_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche, pour `nombre` fiches sélectionnées. */
export function questionCompteursNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de COMPTEURS_ALCOOL, s'il est connu. */
export function idCompteur(ligne: CompteursAlcool): number | undefined {
  return ligne.IDCOMPTEURS_ALCOOL === undefined || ligne.IDCOMPTEURS_ALCOOL === null ? undefined : Number(ligne.IDCOMPTEURS_ALCOOL);
}

/** Ligne de la liste : le compteur et le site apporteur (code et libellé), comme Req_Table_COMPTEURS_ALCOOL. */
export interface LigneCompteur extends CompteursAlcool {
  CODE_SITE?: string;
  LIBELLE?: string;
}

/** Jointure avec les sites (déduction : la requête d'origine n'est pas dans les documents). */
export function joindreSites(compteurs: readonly CompteursAlcool[], sites: readonly SitesDistilleries[]): LigneCompteur[] {
  const parId = new Map(sites.map((site) => [Number(site.IDSITES_DISTILLERIES), site]));
  return compteurs.map((compteur) => {
    const site = parId.get(Number(compteur.IDSITES_DISTILLERIES));
    return { ...compteur, CODE_SITE: site?.CODE_SITE ?? '', LIBELLE: site?.LIBELLE ?? '' };
  });
}

/**
 * Ordre d'affichage : par identifiant croissant. Déduction : l'ordre de Req_Table_COMPTEURS_ALCOOL n'est pas dans
 * les documents.
 */
export function trierCompteurs<T extends CompteursAlcool>(lignes: readonly T[]): T[] {
  return [...lignes].sort((a, b) => (idCompteur(a) ?? 0) - (idCompteur(b) ?? 0));
}

/** Sélection d'une table multisélection : clic = ligne seule ; Ctrl+clic = ajoute ou retire la ligne. */
export function basculerCompteur(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table. */
export function compteursChoisisDansLOrdre(lignes: readonly CompteursAlcool[], selection: readonly number[]): number[] {
  return lignes.map(idCompteur).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangCompteur(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/** Règle d'origine (Controle_Fiche_Local) : « * Numéro de compteur » et « * Site distillerie » sont obligatoires. */
export function champsCompteurManquants(idSite: string, numero: string): boolean {
  return idSite.trim() === '' || numero.trim() === '';
}

/** Valeurs saisies dans la fiche (texte ; vide : non renseigné). */
export interface SaisiesCompteur {
  NUM_COMPTEUR: string;
  IDSITES_DISTILLERIES: string;
  INDEX_VOLUME: string;
  INDEX_ALCOOL: string;
  PRCT_FREINTE: string;
}

function texteDe(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

/** Saisies de la fiche pour une ligne lue (ou vides en création). */
export function saisiesCompteur(fiche: CompteursAlcool | undefined): SaisiesCompteur {
  return {
    NUM_COMPTEUR: texteDe(fiche?.NUM_COMPTEUR),
    IDSITES_DISTILLERIES: texteDe(fiche?.IDSITES_DISTILLERIES),
    INDEX_VOLUME: texteDe(fiche?.INDEX_VOLUME),
    INDEX_ALCOOL: texteDe(fiche?.INDEX_ALCOOL),
    PRCT_FREINTE: texteDe(fiche?.PRCT_FREINTE),
  };
}

const CHAMPS_NOMBRE = ['INDEX_VOLUME', 'INDEX_ALCOOL', 'PRCT_FREINTE'] as const;

/** Corps envoyé à l'API : un nombre vide n'est pas envoyé (la base met sa valeur par défaut). */
export function corpsCompteur(saisies: SaisiesCompteur): Record<string, unknown> {
  const corps: Record<string, unknown> = {
    NUM_COMPTEUR: saisies.NUM_COMPTEUR.trim(),
    IDSITES_DISTILLERIES: Number(saisies.IDSITES_DISTILLERIES),
  };
  for (const champ of CHAMPS_NOMBRE) {
    const valeur = saisies[champ].trim().replace(',', '.');
    if (valeur !== '' && Number.isFinite(Number(valeur))) corps[champ] = Number(valeur);
  }
  return corps;
}
