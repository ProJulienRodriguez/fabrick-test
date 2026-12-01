/*
 * Liste des sites apporteurs (modèle Modele_Table_Mere) et Fiche site apporteur (modèle Modele_Fiche_Mere) :
 * sélection des lignes, parcours des fiches sélectionnées, champs obligatoires et messages d'origine
 * (docs/origine/table_sites_distilleries.md, docs/origine/fiche_sites_distilleries.md).
 */
import type { SitesDistilleries } from '../../../entities/sites-distilleries';
import type { SousEntrepositaires } from '../../../entities/sous-entrepositaires';

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeSite = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const AUCUNE_LIGNE_SITE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage, l. 561). */
export const QUESTION_SUPPRESSION_SITE = 'Confirmez vous la suppression des lignes sélectionnées ?';

/** Message d'origine de Supprimer (Info, l. 601) quand la base refuse la suppression d'une ligne. */
export const SUPPRESSION_REFUSEE_SITE = 'La suppression a été refusé.';

/** Message d'origine de Controle_Champ_Obligatoire (procedures-6.md, l. 20), sans le titre du module. */
export const CHAMPS_OBLIGATOIRES_SITE = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Question d'origine de Supprimer_Selection (Fiche site apporteur, l. 19). */
export const QUESTION_ENLEVER_SOUS_ENTREPOSITAIRE = 'Supprimer ce sous entrepositaire ?';

/** Seuil d'Ouvre_Fiche (l. 62) à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_SITES_NOMBREUX = 1000;

/**
 * Règle d'origine : [APP2-R52] Ouvre_Fiche (l. 52), en « Modif » et en « Visu » : TableSelectOccurrence = 0 →
 * « Aucune ligne sélectionnée dans la liste en cours ». Même test dans Supprimer (l. 40) : [APP2-R54].
 */
export function aucunSiteChoisi(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Règle d'origine : [APP2-R53] Ouvre_Fiche (l. 62), en « Modif » et en « Visu » : nNombreLigne >= 1000 (borne
 * incluse) → question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationSites(nombre: number): boolean {
  return nombre >= SEUIL_SITES_NOMBREUX;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionSitesNombreux(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** Identifiant d'une ligne de SITES_DISTILLERIES, s'il est connu. */
export function idSite(ligne: SitesDistilleries): number | undefined {
  return ligne.IDSITES_DISTILLERIES === undefined || ligne.IDSITES_DISTILLERIES === null ? undefined : Number(ligne.IDSITES_DISTILLERIES);
}

/** Identifiant d'une ligne de SOUS_ENTREPOSITAIRES, s'il est connu. */
export function idSousEntrepositaire(ligne: SousEntrepositaires): number | undefined {
  return ligne.IDSOUS_ENTREPOSITAIRES === undefined || ligne.IDSOUS_ENTREPOSITAIRES === null ? undefined : Number(ligne.IDSOUS_ENTREPOSITAIRES);
}

/**
 * Ordre d'affichage de la liste : par code croissant, puis par identifiant. Déduction : l'ordre de
 * Req_Table_SITES_DISTILLERIES n'est pas dans les documents ; la maquette trie la première colonne (Code).
 */
export function trierSites(lignes: readonly SitesDistilleries[]): SitesDistilleries[] {
  return [...lignes].sort((a, b) => (a.CODE_SITE ?? '').localeCompare(b.CODE_SITE ?? '', 'fr') || (idSite(a) ?? 0) - (idSite(b) ?? 0));
}

/**
 * Sélection d'une table multisélection WinDev : un clic choisit la seule ligne cliquée ; Ctrl+clic ajoute la ligne
 * au choix ou l'en retire.
 */
export function basculerSite(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants choisis, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function sitesChoisisDansLOrdre(lignes: readonly SitesDistilleries[], selection: readonly number[]): number[] {
  return lignes.map(idSite).filter((id): id is number => id !== undefined && selection.includes(id));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangSite(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * Règle d'origine (Fiche site apporteur.Controle_Fiche_Local, l. 16 à 18) : « * Code : », « * Numéro d'accise : » et
 * « * Libellé : » sont obligatoires (gclFiche:Controle_Champ_Obligatoire_Unitaire, rubriques texte : vide = manquant).
 */
export function champsSiteManquants(code: string, accise: string, libelle: string): boolean {
  return code.trim() === '' || accise.trim() === '' || libelle.trim() === '';
}

/** Libellé du nombre de sites (colonne « Somme » du pied de table). */
export function libelleNombreSites(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} site${nombre > 1 ? 's' : ''}`;
}

/** Libellé du nombre de sous-entrepositaires d'un site. */
export function libelleNombreSousEntrepositaires(nombre: number, nombreFormate: string): string {
  return `${nombreFormate} sous-entrepositaire${nombre > 1 ? 's' : ''}`;
}

/** Rubriques texte de SITES_DISTILLERIES saisies dans la fiche (docs/specs/fiche_sites_distilleries.md, « Saisies »). */
export const CHAMPS_TEXTE_SITE = [
  'CODE_SITE',
  'CODE_APPORT',
  'LIBELLE',
  'NOM_SITE',
  'NUM_ACCISE',
  'ADRESSE1',
  'ADRESSE2',
  'CODEPOSTAL',
  'VILLE',
  'TELEPHONE1',
  'TELEPHONE2',
  'TELEPHONEPORTABLE',
  'TELECOPIE',
  'ADRESSEEMAIL',
  'ADRESSESITE',
  'CodeFRAgrimer',
  'GRPFRAgrimer',
  'INSE',
  'APE',
  'PPMCVI',
  'NUM_TVA',
  'NUM_SIRET',
] as const;

export type ChampTexteSite = (typeof CHAMPS_TEXTE_SITE)[number];

/** Rubriques reliées à une liste déroulante (Combos.Charge_Combo_Sur_Table des déclarations globales). */
export const CHAMPS_LISTE_SITE = ['IDVITI_RECETTES_DOUANES', 'IDDISTILLERIE_APPORTEUSE', 'IDBANQUES'] as const;

export type ChampListeSite = (typeof CHAMPS_LISTE_SITE)[number];

/** Valeurs saisies dans la fiche : textes, identifiants des listes (texte vide : aucun), interrupteur et logo. */
export type SaisiesSite = Record<ChampTexteSite | ChampListeSite, string> & {
  GENERATION_RELOGEMENT_ENTREE: boolean;
  /** Contenu de l'image en base64 (openapi.json : `contentEncoding: base64`) ; vide sans logo. */
  Logo: string;
};

function texteDe(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

/** Saisies de la fiche pour une ligne lue (ou vides en création). */
export function saisiesSite(fiche: SitesDistilleries | undefined): SaisiesSite {
  const textes = Object.fromEntries(CHAMPS_TEXTE_SITE.map((champ) => [champ, texteDe(fiche?.[champ])])) as Record<ChampTexteSite, string>;
  const listes = Object.fromEntries(
    CHAMPS_LISTE_SITE.map((champ) => {
      const id = Number(fiche?.[champ] ?? 0);
      return [champ, Number.isFinite(id) && id > 0 ? String(id) : ''];
    }),
  ) as Record<ChampListeSite, string>;
  return { ...textes, ...listes, GENERATION_RELOGEMENT_ENTREE: fiche?.GENERATION_RELOGEMENT_ENTREE === true, Logo: texteDe(fiche?.Logo) };
}

/**
 * Corps envoyé à l'API : textes sans espaces autour, identifiants en nombre ; une liste sans valeur n'est pas envoyée
 * (À reprendre : valeur « aucun » des listes d'origine, Variables.sAucun, absente des documents).
 */
export function corpsSite(saisies: SaisiesSite): Record<string, unknown> {
  const corps: Record<string, unknown> = {};
  for (const champ of CHAMPS_TEXTE_SITE) corps[champ] = saisies[champ].trim();
  for (const champ of CHAMPS_LISTE_SITE) if (saisies[champ] !== '') corps[champ] = Number(saisies[champ]);
  corps.GENERATION_RELOGEMENT_ENTREE = saisies.GENERATION_RELOGEMENT_ENTREE;
  corps.Logo = saisies.Logo;
  return corps;
}

/** Contenu base64 d'une adresse de données (`data:image/…;base64,<contenu>`) lue par le navigateur. */
export function contenuBase64(adresseDeDonnees: string): string {
  const virgule = adresseDeDonnees.indexOf(',');
  return virgule < 0 ? '' : adresseDeDonnees.slice(virgule + 1);
}

/** Sous-entrepositaires du site, dans l'ordre de leur identifiant (MAJ_SOUS_ENTREPOSITAIRES ne trie pas : déduction). */
export function trierSousEntrepositaires(lignes: readonly SousEntrepositaires[]): SousEntrepositaires[] {
  return [...lignes].sort((a, b) => (idSousEntrepositaire(a) ?? 0) - (idSousEntrepositaire(b) ?? 0));
}

/**
 * Origine (MAJ_SOUS_ENTREPOSITAIRES, l. 6) : sans ligne choisie et avec au moins une ligne, la première est choisie.
 */
export function sousEntrepositaireChoisiParDefaut(lignes: readonly SousEntrepositaires[], choisi: number | undefined): number | undefined {
  if (choisi !== undefined && lignes.some((ligne) => idSousEntrepositaire(ligne) === choisi)) return choisi;
  return lignes.length > 0 ? idSousEntrepositaire(lignes[0]) : undefined;
}
