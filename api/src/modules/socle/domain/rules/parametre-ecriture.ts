import { BusinessError } from '../../../../core/errors/business-error';
import type { DefinitionParametre, EcritureParametre } from '../../../../core/socle/ports-du-socle';
import { LONGUEUR_MAX_FAMILLE_CLEF, messageParametreNonDefini } from './parametre-famille-clef';

/*
 * Écriture d'un paramètre (Composant_Parametres, écriture de SYS_PARAMS_VALEURS), règles [COM-R127] à
 * [COM-R138] relevées sur Ecran Principal › Quitter et › Journal (règles d'origine recopiées dans
 * stocks-et-cuverie/application/sys-params-valeurs.service.ts, l. 30-41). Le code de la procédure n'est pas
 * fourni (DEC-11) : seules les conditions et les messages relevés sont traduits. Le premier contrôle en
 * échec arrête l'écriture (bRetour à Faux : les contrôles suivants sont tous conditionnés par « bRetour »).
 *
 * À reprendre : les messages [COM-R127] à [COM-R129] sont relevés sur une seule ligne (« Famille : … Clé : …
 * La famille… ») ; s'ils étaient composés avec des retours à la ligne (RC) à l'origine, le relevé ne le dit pas.
 */

/** Longueur maximale d'une valeur (SYS_PARAMS_VALEURS.Valeur, VARCHAR(255)). */
export const LONGUEUR_MAX_VALEUR = 255;

const refus = (message: string): BusinessError => new BusinessError('invalid', message);

/** [COM-R127] si taille(sFamille) = 0 OU taille(sFamille) > 50 → « Famille : [sFamille] Clé : [sClef] La famille doit être compris entre 0 et 50 caractéres » */
export function verifierFamilleEcriture(famille: string, clef: string): void {
  if (famille.length === 0 || famille.length > LONGUEUR_MAX_FAMILLE_CLEF) {
    throw refus(`Famille : ${famille} Clé : ${clef} La famille doit être compris entre 0 et 50 caractéres`);
  }
}

/** [COM-R128] si Taille(sClef) = 0 OU Taille(sClef) > 50 → « Famille : [sFamille] Clé : [sClef] La clé doit être compris entre 0 et 50 caractéres » */
export function verifierClefEcriture(famille: string, clef: string): void {
  if (clef.length === 0 || clef.length > LONGUEUR_MAX_FAMILLE_CLEF) {
    throw refus(`Famille : ${famille} Clé : ${clef} La clé doit être compris entre 0 et 50 caractéres`);
  }
}

/** [COM-R129] si Taille(sValeur) > 255 → « Famille : [sFamille] Clé : [sClef] Valeur : [sValeur] La valeur doit être comprise entre 0 et 255 caractéres » */
export function verifierLongueurValeur(famille: string, clef: string, valeur: string): void {
  if (valeur.length > LONGUEUR_MAX_VALEUR) {
    throw refus(`Famille : ${famille} Clé : ${clef} Valeur : ${valeur} La valeur doit être comprise entre 0 et 255 caractéres`);
  }
}

/**
 * [COM-R130] si bRetour ET PAS Est_Parametre_Valide(sFamille, sClef) → « Le paramètre [sFamille] [sClef] n'est pas
 * défini comme un paramètre valide ». Renvoie la définition lue dans SYS_PARAMS_DEFINITIONS.
 */
export function verifierParametreDefiniEcriture(famille: string, clef: string, definition: DefinitionParametre | undefined): DefinitionParametre {
  if (!definition) throw refus(messageParametreNonDefini(famille, clef));
  return definition;
}

/** [COM-R131] si … Type_De_Valeur = "B" ET sValeur <> "0" ET sValeur <> "1" → « Le paramètre [Titre] doit être un booléen (0,1) » */
export function verifierBooleen(definition: DefinitionParametre, valeur: string): void {
  if (definition.typeDeValeur === 'B' && valeur !== '0' && valeur !== '1') {
    throw refus(`Le paramètre ${definition.titre} doit être un booléen (0,1)`);
  }
}

/**
 * EstNumérique(sValeur). Déduction : nombre décimal écrit avec un point, sans espace autour.
 * À reprendre : acceptation exacte d'EstNumérique (virgule décimale, espaces, exposant), non décrite dans les documents.
 */
export function estNumerique(valeur: string): boolean {
  return valeur !== '' && valeur.trim() === valeur && Number.isFinite(Number(valeur));
}

/** [COM-R132] si … Type_De_Valeur = "N" ET PAS EstNumérique(sValeur) → « Le paramètre [Titre] doit être numérique » */
export function verifierNumerique(definition: DefinitionParametre, valeur: string): void {
  if (definition.typeDeValeur === 'N' && !estNumerique(valeur)) {
    throw refus(`Le paramètre ${definition.titre} doit être numérique`);
  }
}

/**
 * [COM-R133] si … Type_De_Valeur = "N" ET NombreDecimale > Nombre_Decimale → « Le paramètre [Titre] a comme nombre de
 * décimale(s) : [Nombre_Decimale] ». `nombreDecimales` est la valeur de NombreDecimale, reçue de l'appelant.
 * À reprendre : le calcul de NombreDecimale (à partir de sValeur) n'est pas décrit ; la règle n'est donc pas
 * appliquée par `verifierEcritureParametre` tant que ce calcul n'est pas fourni.
 */
export function verifierNombreDecimales(definition: DefinitionParametre, nombreDecimales: number): void {
  if (definition.typeDeValeur === 'N' && nombreDecimales > definition.nombreDecimale) {
    throw refus(`Le paramètre ${definition.titre} a comme nombre de décimale(s) : ${definition.nombreDecimale}`);
  }
}

/**
 * val(texte) sur une borne. À reprendre : val() de WinDev sur une borne non numérique n'est pas décrit ; une borne
 * qui ne se lit pas comme un nombre ne déclenche pas le contrôle (déduction).
 */
function valeurDeBorne(borne: string): number | undefined {
  return estNumerique(borne) ? Number(borne) : undefined;
}

/** [COM-R134] si … Type_De_Valeur = "N" ET Borne_Min <> "" ET val(sValeur) < val(Borne_Min) → « Le paramètre [Titre] a comme borne minimum : [Borne_Min] » */
export function verifierBorneMinNumerique(definition: DefinitionParametre, valeur: string): void {
  if (definition.typeDeValeur !== 'N' || definition.borneMin === '') return;
  const borne = valeurDeBorne(definition.borneMin);
  if (borne !== undefined && Number(valeur) < borne) {
    throw refus(`Le paramètre ${definition.titre} a comme borne minimum : ${definition.borneMin}`);
  }
}

/** [COM-R135] si … Type_De_Valeur = "N" ET Borne_Max <> "" ET val(sValeur) > val(Borne_Max) → « Le paramètre [Titre] a comme borne maximum : [Borne_Max] » */
export function verifierBorneMaxNumerique(definition: DefinitionParametre, valeur: string): void {
  if (definition.typeDeValeur !== 'N' || definition.borneMax === '') return;
  const borne = valeurDeBorne(definition.borneMax);
  if (borne !== undefined && Number(valeur) > borne) {
    throw refus(`Le paramètre ${definition.titre} a comme borne maximum : ${definition.borneMax}`);
  }
}

/**
 * DateValide(sValeur). Déduction : date au format AAAAMMJJ (format des dates en chaîne de WinDev), jour existant.
 * À reprendre : format attendu de la valeur d'un paramètre de type « D », non décrit dans les documents.
 */
export function dateValide(valeur: string): boolean {
  if (valeur.length !== 8 || !/^\d+$/.test(valeur)) return false;
  const annee = Number(valeur.slice(0, 4));
  const mois = Number(valeur.slice(4, 6));
  const jour = Number(valeur.slice(6, 8));
  if (mois < 1 || mois > 12 || jour < 1) return false;
  const bissextile = (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
  const joursDuMois = [31, bissextile ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return jour <= (joursDuMois[mois - 1] ?? 0);
}

/** [COM-R136] si … Type_De_Valeur = "D" ET PAS DateValide(sValeur) ET sValeur <> "" → « Le paramètre [Titre] doit être une date » */
export function verifierDate(definition: DefinitionParametre, valeur: string): void {
  if (definition.typeDeValeur === 'D' && valeur !== '' && !dateValide(valeur)) {
    throw refus(`Le paramètre ${definition.titre} doit être une date`);
  }
}

/**
 * Bornes d'un paramètre date ([COM-R137], [COM-R138]) : `valeur` et `borne` sont les résultats de val(sValeur) et
 * val(Borne_…), `borneAffichee` celui de DateVersChaîne(Borne_…), reçus de l'appelant.
 * À reprendre : la conversion par val() d'une date (format stocké de la valeur et de la borne, valeur vide admise
 * par [COM-R136] dont val() vaut 0) et le format de DateVersChaîne ne sont pas décrits ; ces deux règles ne sont donc
 * pas appliquées par `verifierEcritureParametre` tant que ces conversions ne sont pas fournies.
 */
export interface ComparaisonDate {
  valeur: number;
  borne: number;
  borneAffichee: string;
}

/** [COM-R137] si … Type_De_Valeur = "D" ET Borne_Min <> "" ET val(sValeur) < val(Borne_Min) → « Le paramètre [Titre] a comme borne minimum : [DateVersChaîne(Borne_Min)] » */
export function verifierBorneMinDate(definition: DefinitionParametre, comparaison: ComparaisonDate): void {
  if (definition.typeDeValeur === 'D' && definition.borneMin !== '' && comparaison.valeur < comparaison.borne) {
    throw refus(`Le paramètre ${definition.titre} a comme borne minimum : ${comparaison.borneAffichee}`);
  }
}

/** [COM-R138] si … Type_De_Valeur = "D" ET Borne_Max <> "" ET val(sValeur) > val(Borne_Max) → « Le paramètre [Titre] a comme borne maximum : [DateVersChaîne(Borne_Max)] » */
export function verifierBorneMaxDate(definition: DefinitionParametre, comparaison: ComparaisonDate): void {
  if (definition.typeDeValeur === 'D' && definition.borneMax !== '' && comparaison.valeur > comparaison.borne) {
    throw refus(`Le paramètre ${definition.titre} a comme borne maximum : ${comparaison.borneAffichee}`);
  }
}

/**
 * Contrôles d'écriture d'un paramètre, dans l'ordre d'origine ; le premier en échec lève l'erreur (contrôle passé
 * au port « paramètres » du cœur, `ParametresPort.ecrire`, avant toute écriture).
 * À reprendre : [COM-R133], [COM-R137] et [COM-R138] ne sont pas appliqués (voir leurs fonctions).
 */
export function verifierEcritureParametre(ecriture: EcritureParametre, definitionLue: DefinitionParametre | undefined): void {
  const { famille, clef, valeur } = ecriture;
  verifierFamilleEcriture(famille, clef);
  verifierClefEcriture(famille, clef);
  verifierLongueurValeur(famille, clef, valeur);
  const definition = verifierParametreDefiniEcriture(famille, clef, definitionLue);
  verifierBooleen(definition, valeur);
  verifierNumerique(definition, valeur);
  verifierBorneMinNumerique(definition, valeur);
  verifierBorneMaxNumerique(definition, valeur);
  verifierDate(definition, valeur);
}
