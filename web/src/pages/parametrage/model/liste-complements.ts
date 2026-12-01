/*
 * Modèle de la page « Champs complémentaires » (liste des valeurs des champs complémentaires d'une table),
 * d'après le code d'origine (docs/origine/fen_liste_complements.md) et les procédures globales qu'elle
 * appelle (docs/origine/procedures.md : Renvoyer_Liste_Champs_Complementaires, RemplirTabAssoCC,
 * DonneNomColonne). Fonctions pures, sans accès aux données : la page lit par les ports des entités.
 */
import type { SysChampsComplementsDefinition } from '../../../entities/sys-champs-complements-definition';
import type { SysChampsComplementsValeurs } from '../../../entities/sys-champs-complements-valeurs';

/** Nature d'une colonne (CreerColonne : saisie numérique, texte ou date). */
export type NatureColonne = 'texte' | 'nombre' | 'date' | 'booleen';

export interface ColonneComplement {
  /** Nom de la colonne (DonneNomColonne : « COL_CC_ » + identifiant de la définition). */
  cle: string;
  /** Libellé de la colonne : nom du champ complémentaire (col1..Libellé = champsComp.Nom_Champ). */
  libelle: string;
  nature: NatureColonne;
}

export interface LigneComplement {
  /** Identifiant de l'enregistrement de la table (IdEnrLie). */
  id: number;
  /** Valeur affichée par colonne (clé : COL_CC_<id>). */
  valeurs: Readonly<Record<string, string>>;
}

/** Préfixe des champs exclus des deux requêtes d'origine (Nom_Champ NOT LIKE 'Zone libre%'). */
const PREFIXE_ZONE_LIBRE = 'Zone libre';

/** Séparateur de lignes de WinDev (RC) utilisé par RemplirTabAssoCC puis relu par l'affichage d'une ligne. */
const RC = '\r\n';

/** DonneNomColonne : « COL_CC_ » + IDSYS_CHAMPS_COMPLEMENTS_DEFINITION. */
export function nomColonne(idDefinition: number | undefined): string {
  return `COL_CC_${idDefinition ?? ''}`;
}

/**
 * Renvoyer_Liste_Champs_Complementaires : définitions de la table (Table_Lie = sTable), sans les champs
 * « Zone libre… », triées par Complement_Numero.
 */
export function definitionsDeLaTable(definitions: readonly SysChampsComplementsDefinition[], table: string): SysChampsComplementsDefinition[] {
  return definitions
    .filter((d) => d.Table_Lie === table && !(d.Nom_Champ ?? '').startsWith(PREFIXE_ZONE_LIBRE))
    .sort((a, b) => (a.Complement_Numero ?? 0) - (b.Complement_Numero ?? 0));
}

/** Types de rubrique saisis en numérique, cadrés à droite, vides si zéro (CreerColonne, CAS 1,28,4,…). */
const TYPES_NUMERIQUES = [1, 28, 4, 3, 5, 19, 12, 9, 22, 20, 17, 31, 6, 7];
/** Types de rubrique saisis en date (CreerColonne, CAS 10,14,24). */
const TYPES_DATE = [10, 14, 24];
/** Type de rubrique booléen : colonne interrupteur (CreerColonne, SI nTypeRubrique <> 27 … SINON). */
const TYPE_BOOLEEN = 27;

/**
 * CreerTableChampsComple, colonnes des champs complémentaires : le type du champ (1 texte, 2 numérique,
 * 3 date, 4 choix) devient un type de rubrique (1 et 4 → 2, 2 → 1, 3 → 10, les autres inchangés), puis
 * CreerColonne choisit la saisie : numérique, date, interrupteur (27) ou texte.
 */
export function natureDuType(typeChamp: number | undefined): NatureColonne {
  const correspondance: Record<number, number> = { 1: 2, 4: 2, 2: 1, 3: 10 };
  const rubrique = typeChamp === undefined ? 0 : (correspondance[typeChamp] ?? typeChamp);
  if (rubrique === TYPE_BOOLEEN) return 'booleen';
  if (TYPES_NUMERIQUES.includes(rubrique)) return 'nombre';
  if (TYPES_DATE.includes(rubrique)) return 'date';
  return 'texte';
}

/**
 * Valeur d'une colonne interrupteur. À reprendre : le format d'un booléen dans
 * SYS_CHAMPS_COMPLEMENTS_VALEURS.Valeur n'est pas documenté ; déduction : conversion de WinDev d'une
 * chaîne en booléen (vide ou « 0 » → faux, autre nombre → vrai).
 */
export function valeurBooleenne(valeur: string | undefined): boolean {
  const texte = (valeur ?? '').trim();
  return texte !== '' && Number(texte) !== 0 && !Number.isNaN(Number(texte));
}

/** VideSiZéro des colonnes numériques : « 0 » s'affiche vide. */
export function nombreAffiche(valeur: string | undefined): number | null {
  const texte = (valeur ?? '').trim().replace(',', '.');
  const nombre = Number(texte);
  if (texte === '' || Number.isNaN(nombre) || nombre === 0) return null;
  return nombre;
}

export function colonnesDesDefinitions(definitions: readonly SysChampsComplementsDefinition[]): ColonneComplement[] {
  return definitions.map((d) => ({ cle: nomColonne(d.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION), libelle: d.Nom_Champ ?? '', nature: natureDuType(d.Type_Champ) }));
}

/**
 * Valeur relue par l'affichage d'une ligne (TableChamps_Complemenaire, événement 21) : la ligne
 * « COL_CC_n=valeur » est coupée par RC puis par « = » (ExtraitChaîne(sVal, 2, "=")) ; une valeur qui
 * contient un retour à la ligne ou un « = » n'est donc affichée que jusqu'à ce caractère (comportement
 * d'origine, signalé dans le rapport).
 */
export function valeurRelue(valeur: string | undefined): string {
  const premiereLigne = (valeur ?? '').split(RC)[0];
  return premiereLigne.split('=')[0];
}

/**
 * RemplirTabAssoCC puis affichage d'une ligne : valeurs des champs (définitions déjà filtrées par la table),
 * de la campagne demandée, regroupées par enregistrement (IdEnrLie), dans l'ordre IdEnrLie puis
 * Complement_Numero ; un enregistrement d'identifiant nul n'est pas rempli (SI nId > 0).
 * Déduction : l'origine affiche tous les enregistrements de la table (filtrés par l'appelant) ; sans accès
 * générique à cette table, la liste montre les enregistrements qui ont au moins une valeur.
 */
export function lignesDesValeurs(
  valeurs: readonly SysChampsComplementsValeurs[],
  definitions: readonly SysChampsComplementsDefinition[],
  campagne: number | undefined,
): LigneComplement[] {
  const retenues = new Set(definitions.map((d) => d.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION));
  const parId = new Map<number, Record<string, string>>();
  for (const v of valeurs) {
    const id = v.IdEnrLie ?? 0;
    if (!retenues.has(v.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION) || v.Campagne !== campagne || id <= 0) continue;
    const ligne = parId.get(id) ?? {};
    ligne[nomColonne(v.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION)] = valeurRelue(v.Valeur);
    parId.set(id, ligne);
  }
  return [...parId.entries()].sort(([a], [b]) => a - b).map(([id, valeursLigne]) => ({ id, valeurs: valeursLigne }));
}

/** Recherche de la page (ajoutée par la maquette) : identifiant ou une des valeurs contient le texte cherché. */
export function lignesCherchees(lignes: readonly LigneComplement[], recherche: string): LigneComplement[] {
  const cherche = recherche.trim().toLocaleLowerCase('fr-FR');
  if (cherche === '') return [...lignes];
  return lignes.filter((l) => [String(l.id), ...Object.values(l.valeurs)].some((texte) => texte.toLocaleLowerCase('fr-FR').includes(cherche)));
}

/** Sélection d'une ligne : seule, ou ajoutée/retirée avec Ctrl (POUR TOUTE LIGNE SELECTIONNEE). */
export function basculerLigne(selection: readonly number[], id: number, ajout: boolean): number[] {
  if (!ajout) return [id];
  return selection.includes(id) ? selection.filter((s) => s !== id) : [...selection, id];
}

/**
 * Donne_Enregistrement_Selectionnes : identifiants des lignes sélectionnées, dans l'ordre de la liste
 * (POUR TOUTE LIGNE SELECTIONNEE), séparés par « | » ; vide sans sélection.
 */
export function enregistrementsSelectionnes(lignes: readonly LigneComplement[], selection: readonly number[]): string {
  return lignes
    .filter((l) => selection.includes(l.id))
    .map((l) => String(l.id))
    .join('|');
}

/** Titre d'origine : « Liste des champs complémentaires » + sTable. */
export function titreDeLaListe(table: string): string {
  return `Liste des champs complémentaires ${table}`;
}
