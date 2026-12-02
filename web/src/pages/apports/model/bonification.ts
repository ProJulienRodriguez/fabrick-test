/*
 * Bonification de degré par apporteur (objet de bonification des apports de l'origine) : regroupement des apports
 * non encore analysés par apporteur, totaux, et règles des feux de la page. Fonctions pures, sans appel à l'API.
 *
 * Sources : docs/origine/procedures.md (ChargerDonnees, ApporteurADesRepartitions, ADesBonifAAppliquer),
 * docs/origine/procedures-3.md (BonifAAppliquer, ADesRepartitions, CalculerALCPBonif),
 * docs/origine/procedures-4.md (Calculer_Degre), docs/origine/fen_appliquer_bonif_degre.md (Actualiser_Feux).
 */
import type { Apporteurs } from '../../../entities/apporteurs';
import type { Apports, ApporteurBonifie } from '../../../entities/apports';
import { FEUX_VIDES, ajouterElement, purger, type GestionFeux } from './feux';

/** Type de produit des marcs (`sTypeProduitMLVA_Marcs`, DECISIONS-AUTRES-LOTS.md). */
export const TYPE_MARCS = 'M';
/** Types de produit solides (Renvoyer_Produit_Est_un_Liquide : marcs et autres solides, CONTRAT-LOT.md « M ou S »). */
const TYPES_SOLIDES = new Set([TYPE_MARCS, 'S']);

/** Bonification d'un apport non analysé (P_ALCPBonif et degré bonifié de l'apport). */
export interface ApportBonifLigne {
  idApport: number;
  /** Degré et Alc. P. de l'apport avant bonification (m_DEGRE, m_ALCP). */
  degreAvant: number;
  alcpAvant: number;
  alcpBonif: number;
  degreBonif: number;
}

/** Une ligne de la liste : un apporteur et ses apports. */
export interface LigneApporteur {
  idApporteur: number;
  code: string;
  raisonSociale: string;
  apports: Apports[];
  nbApportsTotal: number;
  alcpTotal: number;
  degreMoyen: number;
  nbNonAnalyses: number;
  alcpNonAnalyse: number;
  /** Seuils de contrôle (CalculerMinMax) : absents tant que les degrés n'ont pas été saisis. */
  alcpMin?: number;
  alcpMax?: number;
  alcpBonif: number;
  degreBonifMoyen: number;
  /** Bonification de chaque apport non analysé. */
  bonifs: ApportBonifLigne[];
}

/** État d'affichage d'une ligne (couleur de fond et état de l'origine). */
export type EtatLigne = 'grisee' | 'normale' | 'bonifiee' | 'erreur';

function nombre(valeur: number | undefined): number {
  return typeof valeur === 'number' && Number.isFinite(valeur) ? valeur : 0;
}

function arrondi2(valeur: number): number {
  return Math.round(valeur * 100) / 100;
}

/**
 * Arrondi au type monétaire de l'origine (six décimales) : évite qu'une somme de réels diffère de l'Alc. P. total
 * par une erreur d'arrondi et passe pour une bonification. Déduction (type des variables d'origine).
 */
function monetaire(valeur: number): number {
  return Math.round(valeur * 1e6) / 1e6;
}

function estSolide(typeMLV: string): boolean {
  return TYPES_SOLIDES.has(typeMLV);
}

/**
 * Calculer_Degre (procedures-4.md) : liquide → ALCP / volume × 100, solide → ALCP / poids × 10 000, arrondi à
 * deux décimales. Déduction : la division d'origine (`Division`, code absent) rend 0 pour un diviseur nul.
 */
export function calculerDegre(typeMLV: string, alcp: number, volume: number, poids: number): number {
  const liquide = !estSolide(typeMLV);
  const diviseur = liquide ? volume : poids;
  if (diviseur === 0) return 0;
  return arrondi2((alcp / diviseur) * (liquide ? 100 : 10000));
}

function somme(apports: Apports[], lire: (apport: Apports) => number | undefined): number {
  return apports.reduce((total, apport) => total + nombre(lire(apport)), 0);
}

function nonAnalyses(apports: Apports[]): Apports[] {
  return apports.filter((apport) => !apport.FLAGANALYSE);
}

function analyses(apports: Apports[]): Apports[] {
  return apports.filter((apport) => Boolean(apport.FLAGANALYSE));
}

/** D° bonifié moyen (CalculerALCPBonif) : Calculer_Degre(type, Alc. P. bonifié, somme des volumes, somme des poids). */
function degreBonifMoyen(apports: Apports[], alcpBonif: number, typeMLV: string): number {
  return calculerDegre(typeMLV, alcpBonif, somme(apports, (a) => a.VOLUME), somme(apports, (a) => a.POIDSNET));
}

/**
 * Totaux d'un apporteur (CalculerTotaux). Déduction retenue par l'équipe (option b, code d'origine absent) :
 * nombre, somme ALCP, non analysés = FLAGANALYSE faux. Au départ, l'Alc. P. bonifié vaut l'Alc. P. total
 * (BonifAAppliquer) : chaque apport non analysé garde son Alc. P. et son degré.
 */
function calculerTotaux(ligne: Pick<LigneApporteur, 'idApporteur' | 'code' | 'raisonSociale' | 'apports'>, typeMLV: string): LigneApporteur {
  const { apports } = ligne;
  const aBonifier = nonAnalyses(apports);
  const alcpTotal = monetaire(somme(apports, (a) => a.ALCP));
  const degreMoyen = degreBonifMoyen(apports, alcpTotal, typeMLV);
  return {
    ...ligne,
    nbApportsTotal: apports.length,
    alcpTotal,
    degreMoyen,
    nbNonAnalyses: aBonifier.length,
    alcpNonAnalyse: monetaire(somme(aBonifier, (a) => a.ALCP)),
    alcpBonif: alcpTotal,
    degreBonifMoyen: degreMoyen,
    bonifs: aBonifier.map((apport) => ({
      idApport: nombre(apport.IDAPPORTS),
      degreAvant: nombre(apport.DEGRE),
      alcpAvant: nombre(apport.ALCP),
      alcpBonif: nombre(apport.ALCP),
      degreBonif: nombre(apport.DEGRE),
    })),
  };
}

/** Alc. P. d'un apport au degré donné : volume × degré / 100 (liquide), poids × degré / 10 000 (solide). */
function alcpAuDegre(apport: Apports, degre: number, typeMLV: string): number {
  return estSolide(typeMLV) ? (nombre(apport.POIDSNET) * degre) / 10000 : (nombre(apport.VOLUME) * degre) / 100;
}

/**
 * CalculerMinMax(degré minimum, degré maximum) — hypothèse de l'équipe (option b, code d'origine absent) : seuils
 * en Alc. P. de l'apporteur entier = somme ALCP des analysés + Alc. P. des non analysés au degré minimum (maximum).
 */
export function calculerMinMax(ligne: LigneApporteur, degreMin: number, degreMax: number, typeMLV: string): LigneApporteur {
  const alcpAnalyses = somme(analyses(ligne.apports), (a) => a.ALCP);
  const aBonifier = nonAnalyses(ligne.apports);
  const seuil = (degre: number) => monetaire(alcpAnalyses + aBonifier.reduce((total, a) => total + alcpAuDegre(a, degre, typeMLV), 0));
  return { ...ligne, alcpMin: seuil(degreMin), alcpMax: seuil(degreMax) };
}

/**
 * AppliquerBonif(Alc. P. cible) — hypothèse de l'équipe (option b, code d'origine absent) : le reste (cible − Alc. P.
 * des analysés) se répartit sur les non analysés au prorata de leur Alc. P. ; chaque degré bonifié se calcule par
 * Calculer_Degre ; les analysés restent inchangés ; pas de bornage (les feux [APP-R53] et [APP-R54] signalent les
 * dépassements). Puis CalculerALCPBonif : Alc. P. bonifié = somme des Alc. P. bonifiés de tous les apports.
 */
export function appliquerBonif(ligne: LigneApporteur, cible: number, typeMLV: string): LigneApporteur {
  if (ligne.alcpNonAnalyse === 0) return ligne;
  const alcpAnalyses = somme(analyses(ligne.apports), (a) => a.ALCP);
  const reste = cible - alcpAnalyses;
  const bonifs = nonAnalyses(ligne.apports).map((apport) => {
    const alcpBonif = monetaire((nombre(apport.ALCP) * reste) / ligne.alcpNonAnalyse);
    return {
      idApport: nombre(apport.IDAPPORTS),
      degreAvant: nombre(apport.DEGRE),
      alcpAvant: nombre(apport.ALCP),
      alcpBonif,
      degreBonif: calculerDegre(typeMLV, alcpBonif, nombre(apport.VOLUME), nombre(apport.POIDSNET)),
    };
  });
  const alcpBonif = monetaire(alcpAnalyses + bonifs.reduce((total, b) => total + b.alcpBonif, 0));
  return { ...ligne, bonifs, alcpBonif, degreBonifMoyen: degreBonifMoyen(ligne.apports, alcpBonif, typeMLV) };
}

/**
 * ChargerDonnees (procedures.md) : rupture sur l'apporteur (apports triés par identifiant d'apporteur), puis
 * apporteurs triés par raison sociale. Le code et la raison sociale (jointure de la requête d'origine) viennent de
 * la table des apporteurs.
 */
export function regrouperParApporteur(apports: Apports[], apporteurs: Apporteurs[], typeMLV: string): LigneApporteur[] {
  const parId = new Map(apporteurs.map((a) => [nombre(a.IDAPPORTEURS), a]));
  const tries = [...apports].sort((a, b) => nombre(a.IDAPPORTEURS) - nombre(b.IDAPPORTEURS));
  const groupes: Array<Pick<LigneApporteur, 'idApporteur' | 'code' | 'raisonSociale' | 'apports'>> = [];
  for (const apport of tries) {
    const id = nombre(apport.IDAPPORTEURS);
    const dernier = groupes.length > 0 ? groupes[groupes.length - 1] : undefined;
    if (dernier?.idApporteur === id) {
      dernier.apports.push(apport);
    } else {
      const apporteur = parId.get(id);
      groupes.push({ idApporteur: id, code: apporteur?.CODE_APPORTEUR ?? '', raisonSociale: apporteur?.RAISON_SOCIALE ?? '', apports: [apport] });
    }
  }
  return [...groupes].sort((a, b) => a.raisonSociale.localeCompare(b.raisonSociale)).map((groupe) => calculerTotaux(groupe, typeMLV));
}

/** BonifAAppliquer (procedures-3.md) : `rALCPTotal <> rALCPBonif`. */
export function bonifAAppliquer(ligne: LigneApporteur): boolean {
  return ligne.alcpTotal !== ligne.alcpBonif;
}

/** ADesBonifAAppliquer (procedures.md) : au moins un apporteur a une bonification à appliquer. */
export function aDesBonifAAppliquer(lignes: LigneApporteur[]): boolean {
  return lignes.some(bonifAAppliquer);
}

/**
 * [COM-R46] ADesRepartitions (procedures-3.md) : faux sans apport ; sinon apports triés sur FLAGANALYSE croissant
 * puis ID_REPARTION décroissant, et le premier doit être non analysé avec un ID_REPARTION non nul.
 */
export function aDesRepartitions(apports: Apports[]): boolean {
  if (apports.length === 0) return false;
  const premier = [...apports].sort(
    (a, b) => Number(Boolean(a.FLAGANALYSE)) - Number(Boolean(b.FLAGANALYSE)) || nombre(b.ID_REPARTION) - nombre(a.ID_REPARTION),
  )[0];
  return !premier.FLAGANALYSE && nombre(premier.ID_REPARTION) !== 0;
}

/** Nombre saisi (« 8,50 » ou « 8.50 ») ; `undefined` pour une saisie non numérique. */
export function lireNombre(saisie: string): number | undefined {
  const valeur = Number(saisie.trim().replace(',', '.'));
  return Number.isFinite(valeur) ? valeur : undefined;
}

/** Degré saisi ; 0 pour une saisie vide ou non numérique (champ numérique de l'origine). */
export function lireDegre(saisie: string): number {
  return lireNombre(saisie) ?? 0;
}

/** Résultat de Actualiser_Feux : objet des feux, état de la colonne « Bonifié » et état de chaque ligne. */
export interface FeuxBonification {
  gestion: GestionFeux;
  bonifSaisissable: boolean;
  etats: EtatLigne[];
}

function controlerLigne(ligne: LigneApporteur, controleMin: boolean, controleMax: boolean, depart: GestionFeux): { gestion: GestionFeux; etat: EtatLigne } {
  let gestion = depart;
  let etat: EtatLigne = 'bonifiee';
  const libelle = `${ligne.code} - ${ligne.raisonSociale}`;
  // [APP-R53] contrôle du minimum actif et minimum > Alc. P. bonifié (comparaison stricte, comme à l'origine).
  if (controleMin && ligne.alcpMin !== undefined && ligne.alcpMin > ligne.alcpBonif) {
    gestion = ajouterElement(gestion, `CTRLMin${ligne.idApporteur}`, 2, `${libelle} Alc. P. Bonifié inférieur au seuil de contrôle`, true);
    etat = 'erreur';
  }
  // [APP-R54] contrôle du maximum actif et maximum < Alc. P. bonifié.
  if (controleMax && ligne.alcpMax !== undefined && ligne.alcpMax < ligne.alcpBonif) {
    gestion = ajouterElement(gestion, `CTRLMax${ligne.idApporteur}`, 2, `${libelle} Alc. P. Bonifié supérieur au seuil de contrôle`, true);
    etat = 'erreur';
  }
  // [APP-R55] [COM-R47] apporteur bonifié dont des apports sont répartis (espace final du message d'origine).
  if (aDesRepartitions(ligne.apports)) {
    gestion = ajouterElement(gestion, `CTRLRepartition${ligne.idApporteur}`, 2, `${libelle}: il y a des apports répartis, vous devrez procéder à une répartition `, true);
  }
  return { gestion, etat };
}

/**
 * Actualiser_Feux(bFlag) (fen_appliquer_bonif_degre.md) : purge des messages (avec les clés déverrouillées si
 * `purgerDebloquees`), contrôles des seuils, puis de chaque apporteur ayant des apports non analysés.
 */
export function actualiserFeux(
  lignes: LigneApporteur[],
  degreMin: number,
  degreMax: number,
  depart: GestionFeux = FEUX_VIDES,
  purgerDebloquees = false,
): FeuxBonification {
  const controleMin = degreMin > 0;
  const controleMax = degreMax > 0;
  let uneBonifSaisie = false;
  let gestion = purger(depart, purgerDebloquees);
  // [APP-R51] degré minimum non saisi (espace initial du message d'origine).
  if (!controleMin) gestion = ajouterElement(gestion, 'CTRLMin', 2, ' Il faut saisir un degré minimum', false);
  // [APP-R52] degré maximum non saisi.
  if (!controleMax) gestion = ajouterElement(gestion, 'CTRLMax', 2, ' Il faut saisir un degré maximum', false);
  const etats: EtatLigne[] = [];
  for (const ligne of lignes) {
    if (ligne.nbNonAnalyses === 0) {
      etats.push('grisee');
    } else if (bonifAAppliquer(ligne)) {
      uneBonifSaisie = true;
      const resultat = controlerLigne(ligne, controleMin, controleMax, gestion);
      gestion = resultat.gestion;
      etats.push(resultat.etat);
    } else {
      etats.push('normale');
    }
  }
  // [APP-R56] aucune bonification saisie.
  if (!uneBonifSaisie) gestion = ajouterElement(gestion, 'PasDeSaisie', 2, 'Aucune bonification saisie', false);
  return { gestion, bonifSaisissable: controleMin && controleMax, etats };
}

/**
 * Demande envoyée au serveur ([COM-R42] à [COM-R44] y sont contrôlées) : pour chaque apport non analysé, son
 * identifiant, son degré et son Alc. P. avant bonification, et son degré bonifié (ValiderBonif n'écrit DEGRE que
 * pour les non analysés ; l'historique garde le degré et l'Alc. P. d'avant).
 */
export function demandeBonification(lignes: LigneApporteur[]): { apporteurs: ApporteurBonifie[] } {
  return {
    apporteurs: lignes.map((ligne) => ({
      codeApporteur: ligne.code,
      raisonSociale: ligne.raisonSociale,
      alcpTotal: ligne.alcpTotal,
      alcpBonif: ligne.alcpBonif,
      degreMoyen: ligne.degreMoyen,
      degreBonifMoyen: ligne.degreBonifMoyen,
      apports: ligne.bonifs.map((b) => ({ idApport: b.idApport, degreAvant: b.degreAvant, alcpAvant: b.alcpAvant, degreBonif: b.degreBonif })),
    })),
  };
}
