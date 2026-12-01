/*
 * Compléments (configuration d'un champ complémentaire) : lignes du tableau des paramètres, contrôles de
 * saisie et définition à enregistrer, d'après la classe de configuration des compléments
 * (docs/origine/procedures-2.md l. 447-1080 : Construit_Arbre_Configurations, Ajout_Ligne_Table_Configurations,
 * Selectionne_Valeur_Configuration, Enregistre_Ligne_Table_Configurations, Valide_Enregistrement_Complements,
 * Verrouille_Ligne, Reinitialise_Valeur_Par_Defaut ; docs/origine/procedures-3.md l. 1202-1257 :
 * Ajoute_Branche_Arbre_Configurations) et l'écran (docs/origine/fen_complements.md).
 * Fonctions pures, sans état ni date : l'écran (ui/Complements.tsx) les appelle.
 */
import { dateIso, formatDate } from '../../../shared/ui';
import type { SysChampsComplementsDefinition } from '../../../entities/sys-champs-complements-definition';

/** Messages d'origine, mot pour mot (Valeur — Sortie du champ ; Valide_Enregistrement_Complements). */
export const MESSAGE_OUI_NON = 'Oui ou Non attendu';
export const MESSAGE_NUMERIQUE = 'Numérique non valide';
export const MESSAGE_DATE = 'Date non valide';
export const MESSAGE_NOM_OBLIGATOIRE = 'Nom du champ complémentaire obligatoire';
/** Question d'origine (Valide_Enregistrement_Complements l. 8), double espace compris. */
export const QUESTION_CONFIRMATION = "Confirmez vous l'enregistrement du  champ complémentaire modifié ?";

export function messageBornes(min: number, max: number): string {
  return `Valeur doit être comprise entre ${min} et ${max}`;
}

/**
 * `Fonctions_Internes.sNomTableCampagne <> ""` : l'application a une table des campagnes (CAMPAGNES), le
 * tableau a donc 14 lignes (lignes 13 et 14 de report sur les campagnes). Déduction : l'affectation de
 * sNomTableCampagne n'est pas dans les documents.
 */
export const GESTION_PAR_CAMPAGNE = true;

/**
 * Règle d'origine : [COM-R113] Est_Table_Par_Campagne(sTable) : la table est dans la liste des tables à champs
 * complémentaires et sa colonne 3 vaut « 1 ». Provisoire (CONTRAT-LOT.md, DEC-29) : la liste n'est pas fournie,
 * aucune table n'est gérée par campagne.
 */
export function estTableParCampagne(_table: string): boolean {
  return false;
}

/** Ligne de Table_Complements : Num_Ligne, Paramètre, Valeur, Image (bouton de choix), IdComplements. */
export interface LigneConfiguration {
  numero: number;
  parametre: string;
  valeur: string;
  /** Image (Img_Fleche) : la ligne a un bouton de choix, sa valeur ne se saisit pas. */
  choix: boolean;
  /** Couleur iGrisClair (Verrouille_Ligne) : la ligne ne se choisit pas. */
  grisee: boolean;
  idComplement: string;
}

const TYPES = ['TEXTE', 'NOMBRE', 'DATE', 'CHOIX'] as const;
const MAJUSCULES = ['Tout en minuscules', '1ere Lettre', 'Tout en majuscules', 'Majuscules et minuscules'] as const;

/** Listes de Selectionne_Valeur_Configuration, transmises au choix de valeur (sListe). */
export const LISTE_TYPES = TYPES.join(';');
export const LISTE_OUI_NON = 'Oui;Non';
export const LISTE_MAJUSCULES = MAJUSCULES.join(';');

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function ouiNon(valeur: boolean | undefined): string {
  return valeur ? 'Oui' : 'Non';
}

/** Rang d'une liste d'origine (1 à n) en libellé ; "" hors liste (SELON sans AUTRE CAS). */
function libelleDuRang(liste: readonly string[], rang: number | undefined): string {
  return rang !== undefined && rang >= 1 && rang <= liste.length ? liste[rang - 1] : '';
}

/** Date WinDev « AAAAMMJJ » en « JJ/MM/AAAA » (DateVersChaîne) ; vide sinon. */
export function dateVersChaine(valeur: string): string {
  const jour = /^(\d{4})(\d{2})(\d{2})$/.exec(valeur.trim());
  return jour ? formatDate(`${jour[1]}-${jour[2]}-${jour[3]}`) : '';
}

/** Date saisie « JJ/MM/AAAA » en « AAAAMMJJ » (ChaîneVersDate) ; vide sinon. */
export function chaineVersDate(valeur: string): string {
  return dateIso(valeur).replaceAll('-', '');
}

/** DateValide d'une date « AAAAMMJJ » : mois de 1 à 12, jour existant dans le mois (années bissextiles). */
export function dateValide(valeur: string): boolean {
  const jour = /^(\d{4})(\d{2})(\d{2})$/.exec(valeur);
  if (!jour) return false;
  const [annee, mois, quantieme] = [Number(jour[1]), Number(jour[2]), Number(jour[3])];
  if (mois < 1 || mois > 12 || quantieme < 1) return false;
  const bissextile = (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
  const jours = [31, bissextile ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return quantieme <= jours[mois - 1];
}

/** EstNumérique : nombre signé, décimales séparées par une virgule ou un point (déduction). */
export function estNumerique(valeur: string): boolean {
  return /^[+-]?\d+(?:[.,]\d+)?$/.test(valeur.trim());
}

function val(valeur: string): number {
  const nombre = Number(valeur.trim().replace(',', '.'));
  return Number.isFinite(nombre) ? nombre : 0;
}

/** Libellé de la feuille d'un champ (Ajoute_Branche_Arbre_Configurations, Ajout_Ligne_Table_Configurations). */
export function libelleChamp(definition: SysChampsComplementsDefinition): string {
  const nom = texte(definition.Nom_Champ);
  if (nom.slice(0, 10).toUpperCase() === 'ZONE LIBRE') return `${nom} (non utilisé)`;
  if (definition.Obligatoire) return `${nom} *`;
  return nom;
}

/** Branche de l'arbre : une table liée et ses champs, par numéro de complément croissant. */
export interface BrancheTable {
  table: string;
  champs: SysChampsComplementsDefinition[];
}

/**
 * Construit_Arbre_Configurations : une branche par table (ordre croissant), restreinte à la table liée de
 * l'écran si elle est donnée ; feuilles par Complement_Numero croissant. Déduction : la liste des tables à
 * champs complémentaires (Fonctions_Internes, DEC-29) n'est pas fournie ; les tables sont celles des définitions.
 */
export function construireArbre(definitions: readonly SysChampsComplementsDefinition[], tableLiee: string): BrancheTable[] {
  const parTable = new Map<string, SysChampsComplementsDefinition[]>();
  for (const definition of definitions) {
    const table = texte(definition.Table_Lie);
    if (tableLiee !== '' && table.toUpperCase() !== tableLiee.toUpperCase()) continue;
    parTable.set(table, [...(parTable.get(table) ?? []), definition]);
  }
  return [...parTable.keys()]
    .sort((a, b) => a.localeCompare(b))
    .map((table) => ({
      table,
      champs: [...(parTable.get(table) ?? [])].sort((a, b) => (a.Complement_Numero ?? 0) - (b.Complement_Numero ?? 0)),
    }));
}

/** Ajout_Ligne_Table_Configurations : les 12 (ou 14) lignes de la définition, avant Verrouille_Ligne. */
export function lignesDeDefinition(definition: SysChampsComplementsDefinition, tableLiee: string): LigneConfiguration[] {
  const id = texte(definition.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION);
  const date = definition.Type_Champ === 3;
  const ligne = (numero: number, parametre: string, valeur: string, choix = false): LigneConfiguration => ({
    numero,
    parametre,
    valeur,
    choix,
    grisee: false,
    idComplement: id,
  });
  const borne = (valeur: string | undefined) => (date ? dateVersChaine(texte(valeur)) : texte(valeur));
  const lignes = [
    ligne(1, 'Nom du champ', texte(definition.Nom_Champ)),
    ligne(2, 'Type', libelleDuRang(TYPES, definition.Type_Champ), true),
    ligne(3, 'Obligatoire', ouiNon(definition.Obligatoire), true),
    ligne(4, 'Nombre de caractères', texte(definition.Nombre_Caracteres)),
    ligne(5, 'Majuscule', libelleDuRang(MAJUSCULES, definition.Type_Majuscule), true),
    ligne(6, 'Nombre de chiffres avant virgules', texte(definition.Nombre_Chiffre_Avant_Virgule)),
    ligne(7, 'Nombre de chiffres aprés virgules', texte(definition.Nombre_Chiffre_Apres_Virgule)),
    ligne(8, 'Valeur mini', borne(definition.Borne_Min), date),
    ligne(9, 'Valeur maxi', borne(definition.Borne_Max), date),
    ligne(10, 'Séparateur de millier', ouiNon(definition.Separateur_Millier), true),
    ligne(11, 'Choix', texte(definition.Choix)),
    ligne(12, 'Code Correspondance', texte(definition.CodeCorrespondance)),
  ];
  if (GESTION_PAR_CAMPAGNE) {
    const multi = !estTableParCampagne(tableLiee) && definition.ValeurMultiCampagne === true;
    lignes.push(ligne(13, 'Reporter sur toutes les campagnes', ouiNon(multi), true));
    lignes.push(ligne(14, 'Reporter sur campagne suivante  lors de la fin de campagne', ouiNon(definition.ReporterValeur), true));
  }
  return verrouillerLignes(lignes, tableLiee);
}

function typeDe(lignes: readonly LigneConfiguration[]): number {
  return TYPES.indexOf(lignes.find((l) => l.numero === 2)?.valeur as (typeof TYPES)[number]) + 1;
}

/** Lignes grisées selon le type (Verrouille_Ligne l. 956-978). */
function griseeSelonType(numero: number, type: number): boolean {
  if (numero === 4 || numero === 5) return type !== 1;
  if (numero === 6 || numero === 7 || numero === 10) return type !== 2;
  if (numero === 8 || numero === 9) return type !== 2 && type !== 3;
  if (numero === 11) return type !== 4;
  return false;
}

/** Lignes 13 et 14 (Verrouille_Ligne l. 990-1010) : état grisé et bouton de choix. */
function etatCampagne(numero: number, ligne13: string, tableLiee: string): { grisee: boolean; choix: boolean } {
  if (estTableParCampagne(tableLiee)) return numero === 13 ? { grisee: true, choix: false } : { grisee: false, choix: true };
  if (numero === 13) return { grisee: false, choix: true };
  const oui = ligne13.toUpperCase() === 'OUI';
  return { grisee: !oui, choix: oui };
}

/**
 * Verrouille_Ligne : lignes grisées selon le type de champ ; bouton de choix des lignes 8 et 9 pour une date ;
 * lignes 13 et 14 selon la gestion par campagne de la table liée et la valeur de la ligne 13.
 */
export function verrouillerLignes(lignes: readonly LigneConfiguration[], tableLiee: string): LigneConfiguration[] {
  const type = typeDe(lignes);
  const ligne13 = lignes.find((l) => l.numero === 13)?.valeur ?? '';
  return lignes.map((ligne) => {
    if (ligne.numero >= 13) return { ...ligne, ...etatCampagne(ligne.numero, ligne13, tableLiee) };
    const choix = ligne.numero === 8 || ligne.numero === 9 ? type === 3 : ligne.choix;
    return { ...ligne, choix, grisee: griseeSelonType(ligne.numero, type) };
  });
}

/** Valeurs par défaut de Reinitialise_Valeur_Par_Defaut, lignes 4 à 12, selon le type. */
const DEFAUTS: Readonly<Record<number, readonly string[]>> = {
  1: ['50', 'Aucune', '0', '0', '', '', 'Non', '', ''],
  2: ['0', '0', '6', '0', '', '', 'Non', '', ''],
  3: ['0', '0', '0', '0', '', '', 'Non', '', ''],
  4: ['0', '0', '0', '0', '', '', 'Non', '', ''],
};

/** Reinitialise_Valeur_Par_Defaut : lignes 4 à 12 remises aux valeurs du type ; rien pour un type inconnu. */
export function reinitialiserValeurs(lignes: readonly LigneConfiguration[]): LigneConfiguration[] {
  const defauts = DEFAUTS[typeDe(lignes)];
  if (!defauts) return [...lignes];
  return lignes.map((ligne) => (ligne.numero >= 4 && ligne.numero <= 12 ? { ...ligne, valeur: defauts[ligne.numero - 4] } : ligne));
}

/** Choix de valeur d'une ligne (Selectionne_Valeur_Configuration) : liste proposée, ou calendrier. */
export type ChoixDeLigne = { nature: 'liste'; liste: string } | { nature: 'calendrier' } | null;

export function choixDeLigne(numero: number): ChoixDeLigne {
  if (numero === 2) return { nature: 'liste', liste: LISTE_TYPES };
  if (numero === 5) return { nature: 'liste', liste: LISTE_MAJUSCULES };
  if (numero === 8 || numero === 9) return { nature: 'calendrier' };
  if ([3, 10, 13, 14].includes(numero)) return { nature: 'liste', liste: LISTE_OUI_NON };
  return null;
}

/** Résultat du calendrier : date valide rendue en « JJ/MM/AAAA », sinon tel quel (l. 722-723). */
export function valeurDuCalendrier(resultat: unknown): string {
  const brut = texte(resultat);
  const aaaammjj = chaineVersDate(brut) || brut.replaceAll('-', '');
  return dateValide(aaaammjj) ? dateVersChaine(aaaammjj) : brut;
}

function controleNombre(valeur: string, min: number, max: number): string | null {
  if (!estNumerique(valeur)) return MESSAGE_NUMERIQUE;
  if (val(valeur) < min || val(valeur) > max) return messageBornes(min, max);
  return null;
}

function controleBorne(valeur: string, typeLigne2: string): string | null {
  if (valeur === '') return null;
  if (typeLigne2 === 'DATE') return dateValide(chaineVersDate(valeur)) ? null : MESSAGE_DATE;
  return estNumerique(valeur) ? null : MESSAGE_NUMERIQUE;
}

/**
 * Valeur — Sortie du champ (docs/origine/fen_complements.md l. 495-580) : message d'erreur d'origine, ou null.
 * Ligne 3 : « Oui » ou « Non » ; ligne 4 : numérique de 1 à 50 ; ligne 6 : de 1 à 8 ; ligne 7 : de 0 à 10
 * (bornes incluses) ; lignes 8 et 9 : date valide si le type est DATE, numérique sinon, vide accepté.
 */
export function controlerSortie(numero: number, valeur: string, typeLigne2: string): string | null {
  switch (numero) {
    case 3:
      return valeur !== 'Oui' && valeur !== 'Non' ? MESSAGE_OUI_NON : null;
    case 4:
      return controleNombre(valeur, 1, 50);
    case 6:
      return controleNombre(valeur, 1, 8);
    case 7:
      return controleNombre(valeur, 0, 10);
    case 8:
    case 9:
      return controleBorne(valeur, typeLigne2);
    default:
      return null;
  }
}

/** Lignes 8 et 9, après un contrôle réussi : Remplace(Valeur, ".", ","). */
export function valeurApresSortie(numero: number, valeur: string): string {
  return numero === 8 || numero === 9 ? valeur.replaceAll('.', ',') : valeur;
}

function rangDe(liste: readonly string[], valeur: string): number {
  return liste.indexOf(valeur) + 1;
}

/**
 * Enregistre_Ligne_Table_Configurations puis Valide_Enregistrement_Complements (l. 877-893) : colonnes de
 * SYS_CHAMPS_COMPLEMENTS_DEFINITION reprises des lignes et du texte, sur la définition lue en base.
 * Rien si le tableau n'a pas le nombre de lignes attendu (12, ou 14 avec la gestion par campagne).
 */
export function definitionModifiee(
  definition: SysChampsComplementsDefinition,
  lignes: readonly LigneConfiguration[],
  commentaire: string,
): SysChampsComplementsDefinition | null {
  if (lignes.length !== (GESTION_PAR_CAMPAGNE ? 14 : 12)) return null;
  const v = (numero: number) => lignes.find((l) => l.numero === numero)?.valeur ?? '';
  const borne = (numero: number) => (v(2) === 'DATE' ? chaineVersDate(v(numero)) : v(numero));
  const modifiee: SysChampsComplementsDefinition = {
    ...definition,
    Nom_Champ: v(1),
    Type_Champ: rangDe(TYPES, v(2)),
    Obligatoire: v(3) === 'Oui',
    Nombre_Caracteres: val(v(4)),
    Type_Majuscule: rangDe(MAJUSCULES, v(5)),
    Nombre_Chiffre_Avant_Virgule: val(v(6)),
    Nombre_Chiffre_Apres_Virgule: val(v(7)),
    Borne_Min: borne(8),
    Borne_Max: borne(9),
    Separateur_Millier: v(10) === 'Oui',
    Choix: v(11),
    CodeCorrespondance: v(12),
    Commentaire: commentaire,
  };
  if (GESTION_PAR_CAMPAGNE) {
    modifiee.ValeurMultiCampagne = v(13) === 'Oui';
    modifiee.ReporterValeur = v(14) === 'Oui';
  }
  return modifiee;
}

/** Règle d'origine : [COM-R277] nom du champ vide au moment de l'enregistrement → message, rien n'est écrit. */
export function nomObligatoireManquant(modifiee: SysChampsComplementsDefinition): boolean {
  return texte(modifiee.Nom_Champ) === '';
}
