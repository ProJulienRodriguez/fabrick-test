/*
 * Liste des déclarations de récoltes (Liste des déclarations de récoltes, modèle Modele_Table_Mere) et Fiche déclaration
 * de récolte (Fiche déclaration de récolte, modèle Modele_Fiche_Mere) : sélection des lignes, filtre de campagne,
 * rendement calculé et messages d'origine (docs/origine/table_declaration_recolte.md,
 * docs/origine/fiche_declaration_recolte.md).
 */

/** Mode d'ouverture de la fiche (paramètre sModeOuverture d'Ouvre_Fiche). */
export type ModeFiche = 'Création' | 'Modif' | 'Visu';

/** Message d'origine d'Ouvre_Fiche (l. 52) et de Supprimer (l. 40), mot pour mot. */
export const MESSAGE_AUCUNE_LIGNE = 'Aucune ligne sélectionnée dans la liste en cours';

/** Question d'origine de Supprimer sur le volet « Liste » (sMessage) et son verbe de confirmation (sVerbeConfirmation). */
export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
export const VERBE_SUPPRESSION = 'Supprimer';

/** Message d'origine (gclFiche:Controle_Champ_Obligatoire_Unitaire, procedures-4.md). */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Seuil d'Ouvre_Fiche (l. 62) à partir duquel l'origine demande confirmation avant d'ouvrir la fiche. */
export const SEUIL_SELECTION_LONGUE = 1000;

/** Sel_Campagne : 1 campagne en cours (valeur initiale d'origine), 2 toutes les campagnes. */
export type SelecteurCampagne = 1 | 2;

/**
 * Règle d'origine : [DEC-R3] Ouvre_Fiche (l. 62), en « Modif » et en « Visu » : SI nNombreLigne >= 1000
 * (borne incluse) → question ; « Ne pas passer » (2) → RETOUR.
 */
export function demandeConfirmationSelectionLongue(nombre: number): boolean {
  return nombre >= SEUIL_SELECTION_LONGUE;
}

/** Question d'origine d'Ouvre_Fiche (l. 62), pour `nombre` fiches sélectionnées. */
export function questionSelectionLongue(nombre: number): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/**
 * Règle d'origine : [DEC-R2] (Ouvre_Fiche l. 52, « Modif » / « Visu ») et [DEC-R4] (Supprimer l. 40) :
 * aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
 */
export function aucuneLigneChoisie(nombre: number): boolean {
  return nombre === 0;
}

/**
 * Ordre d'affichage : par identifiant croissant (première colonne). Déduction : l'ordre de
 * Req_Table_DECLARATION_RECOLTE n'est pas dans les documents.
 */
export function trierParIdentifiant<L extends { IDDECLARATION_RECOLTE?: number }>(lignes: readonly L[]): L[] {
  return [...lignes].sort((a, b) => Number(a.IDDECLARATION_RECOLTE ?? 0) - Number(b.IDDECLARATION_RECOLTE ?? 0));
}

/** Variables.nCampagneEnCours : campagne de la première société (HLitPremier(SOCIETE), plus petit identifiant). */
export function campagneDeLaPremiereSociete(societes: ReadonlyArray<{ IdSocieteSoc?: number; CampagneEnCours?: number }>): number | undefined {
  const premiere = [...societes].sort((a, b) => Number(a.IdSocieteSoc ?? 0) - Number(b.IdSocieteSoc ?? 0))[0];
  return premiere?.CampagneEnCours;
}

/**
 * RAD_AFFICHE (l. 168-170) : SI Sel_Campagne = 1 → la requête ne garde que Variables.nCampagneEnCours ; sinon
 * toutes les campagnes. Campagne en cours inconnue (aucune société lue) : tout est affiché (déduction).
 */
export function deLaCampagne<L extends { CAMPAGNE?: number }>(lignes: readonly L[], campagneEnCours: number | undefined, selecteur: SelecteurCampagne): L[] {
  if (selecteur !== 1 || campagneEnCours === undefined || campagneEnCours <= 0) return [...lignes];
  return lignes.filter((ligne) => Number(ligne.CAMPAGNE) === campagneEnCours);
}

/**
 * Sélection d'une table multisélection WinDev : un clic sélectionne la seule ligne cliquée ; Ctrl+clic
 * ajoute la ligne à la sélection ou l'en retire.
 */
export function basculerSelection(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((choisi) => choisi !== id) : [...selection, id];
}

/** Identifiants sélectionnés, dans l'ordre de la table (Genere_Filtre parcourt TableSelect de 1 à n). */
export function selectionDansLOrdre<L>(lignes: readonly L[], selection: readonly number[], id: (ligne: L) => number | undefined): number[] {
  return lignes.map(id).filter((valeur): valeur is number => valeur !== undefined && selection.includes(valeur));
}

/** Rang borné dans la sélection parcourue (Premier, Précédent, Suivant, Dernier) ; -1 sans sélection. */
export function rangBorne(rang: number, taille: number): number {
  if (taille === 0) return -1;
  return Math.min(Math.max(rang, 0), taille - 1);
}

/**
 * CALCUL_RENDEMENT (fiche) et colonne RENDEMENT (table) : RENDEMENT = Division(VOLUME, SURFACE).
 * Déduction : la procédure Division n'est pas dans les documents ; une surface nulle donne 0 (pas de division
 * par zéro).
 */
export function rendementHlHa(volume: number | string | undefined, surface: number | string | undefined): number {
  const v = Number(volume ?? 0);
  const s = Number(surface ?? 0);
  if (!Number.isFinite(v) || !Number.isFinite(s) || s === 0) return 0;
  return v / s;
}

/** Rubrique numérique obligatoire : manquante quand `Val(saisie) = 0` (un texte non numérique vaut 0). */
function numeriqueManquant(saisie: string): boolean {
  const valeur = Number(saisie.trim());
  return saisie.trim() === '' || Number.isNaN(valeur) || valeur === 0;
}

/**
 * Controle_Fiche_Local (l. 16-17) : « * Campagne : » et « * Apporteur : » sont obligatoires
 * (gclFiche:Controle_Champ_Obligatoire_Unitaire).
 */
export function champsObligatoiresManquants(campagne: string, idApporteur: string): boolean {
  return numeriqueManquant(campagne) || numeriqueManquant(idApporteur);
}
