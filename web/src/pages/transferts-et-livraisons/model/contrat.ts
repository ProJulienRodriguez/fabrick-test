/*
 * Calculs et contrôles de la liste et de la fiche des contrats (docs/origine/table_contrat.md, fiche_contrat.md).
 * Fonctions pures, sans date ni appel : l'écran les appelle avec les valeurs affichées.
 *
 * La table CONTRAT appartient au référentiel (module `referentiel` de l'API) : ses écritures génériques n'ont aucune
 * règle côté serveur. Le contrôle des champs obligatoires de la fiche (Controle_Fiche_Local) est fait ici, comme à
 * l'origine (procédure de la fenêtre). À reprendre : le porter aussi par le serveur, quand le propriétaire de CONTRAT
 * l'exposera (surface `public/`).
 */

/** Ouvre_Fiche (Modele_Table_Mere) : question à partir de 1 000 lignes sélectionnées (borne incluse). */
export const SEUIL_LIGNES_NOMBREUSES = 1000;

export const AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';

export const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';

/** Texte de la question [TRA-R29] (Ouvre_Fiche), le nombre de lignes à la place de %1. */
export function questionLignesNombreuses(nombre: string): string {
  return `Vous avez demandé à passer en modification sur ${nombre} fiche(s). Cette opération peut être relativement longue.`;
}

/** [TRA-R29] vrai à partir de 1 000 lignes choisies. */
export function demandeConfirmationLignesNombreuses(nombre: number): boolean {
  return nombre >= SEUIL_LIGNES_NOMBREUSES;
}

/**
 * Types de produit (Tables_Memoires.tTab_TypeProduitMLVA, combo CMB_MLV) : codes décidés au registre (DECISIONS.md,
 * « Valeurs de PRODUITS.TypeMLV ») ; libellés repris de l'écran de génération des opérations d'apport (déduction).
 */
export const TYPES_PRODUIT: ReadonlyArray<{ code: string; libelle: string }> = [
  { code: 'M', libelle: 'Marcs' },
  { code: 'S', libelle: 'Autres solides' },
  { code: 'L', libelle: 'Lies' },
  { code: 'V', libelle: 'Vins' },
  { code: 'F', libelle: 'Autres fluides' },
];

/** Code du type « Vins » : le type de vin n'est saisissable et obligatoire que pour lui (Gere_Affichage_Champ, Controle_Fiche_Local). */
export const TYPE_PRODUIT_VINS = 'V';

/** Arrondi(x, n) du langage d'origine : au plus proche, la moitié en s'éloignant de zéro. */
export function arrondi(valeur: number, decimales: number): number {
  const facteur = 10 ** decimales;
  return (Math.sign(valeur) * Math.round(Math.abs(valeur) * facteur)) / facteur;
}

/** Division(a, b, défaut) du langage d'origine : `défaut` si b = 0. */
export function division(a: number, b: number, defaut: number): number {
  return b === 0 ? defaut : a / b;
}

/** Taux du type d'apport lus par calculer_MinMax (APPORT_TYPE). */
export interface TauxTypeApport {
  TVM?: number;
  TVP?: number;
  TDM?: number;
  TDP?: number;
  TAM?: number;
  TAP?: number;
}

export interface MinMax {
  volMin: number;
  volMax: number;
  degMin: number;
  degMax: number;
  apMin: number;
  apMax: number;
}

const TAUX_SANS_LIMITE = 99.99;

/** SELON taux : 0 → la valeur souscrite ; 99,99 → la borne ouverte ; sinon le calcul. */
function selonTaux(taux: number | undefined, souscrit: number, ouvert: number, calcul: (t: number) => number): number {
  const t = Number(taux ?? 0);
  if (t === 0) return souscrit;
  if (t === TAUX_SANS_LIMITE) return ouvert;
  return calcul(t);
}

/**
 * Fiche contrat.calculer_MinMax : bornes de volume, de degré et d'alcool pur à partir du souscrit et des taux du type
 * d'apport ; sans type d'apport trouvé, 0 et les maximums d'origine.
 */
export function calculerMinMax(type: TauxTypeApport | undefined, vols: number, degs: number, aps: number): MinMax {
  if (!type) return { volMin: 0, degMin: 0, apMin: 0, apMax: 99999.9999, degMax: 99.99, volMax: 999999.99 };
  return {
    volMin: selonTaux(type.TVM, vols, 0, (t) => (vols * (100 - t)) / 100),
    volMax: selonTaux(type.TVP, vols, 999999.99, (t) => (vols * (100 + t)) / 100),
    degMin: selonTaux(type.TDM, degs, 0, (t) => Math.max(degs - t, 0)),
    degMax: selonTaux(type.TDP, degs, 99.99, (t) => Math.min(degs + t, 99.99)),
    apMin: selonTaux(type.TAM, aps, 0, (t) => (aps * (100 - t)) / 100),
    apMax: selonTaux(type.TAP, aps, 99999.9999, (t) => (aps * (100 + t)) / 100),
  };
}

/** Fiche contrat.calculer_AlcoolPur (et Volume souscrit initial / Degré souscrit initial › À chaque modification) : degré × volume / 100, à 4 décimales. */
export function calculerAlcoolPur(degre: number, volume: number): number {
  return arrondi((degre * volume) / 100, 4);
}

/**
 * Fiche contrat.calculer_DegVolume_From_Alcool (et Alcool pur souscrit initial › À chaque modification) : volume et degré recalculés
 * depuis l'alcool pur saisi ; `undefined` si volume et degré valent 0 (RETOUR, rien ne change).
 */
export function degreVolumeDepuisAlcool(volume: number, degre: number, alcool: number): { volume: number; degre: number } | undefined {
  if (volume === 0 && degre === 0) return undefined;
  if (alcool === 0) return { volume: 0, degre: 0 };
  if (volume !== 0) return { volume: arrondi(volume, 2), degre: arrondi((alcool * 100) / volume, 2) };
  return { volume: arrondi((alcool * 100) / degre, 2), degre: arrondi(degre, 2) };
}

/** Apport lu pour le récapitulatif (APPORTS). */
export interface ApportRecap {
  DATE?: string;
  VOLUME?: number;
  ALCP?: number;
  FLAGAPPORTANNULE?: boolean;
}

export interface Recapitulatif {
  nombre: number;
  premier: string;
  dernier: string;
  volumeApporte: number;
  alcoolApporte: number;
  degre: number;
  volumeReste: number;
  alcoolReste: number;
}

/**
 * Fiche contrat.MAJ_OngletRecap : apports non annulés du contrat (en création, aucun), dates du premier et du dernier,
 * volume et alcool pur apportés, degré moyen, reste à apporter (jamais négatif).
 */
export function recapitulatif(apports: readonly ApportRecap[], vols: number, aps: number): Recapitulatif {
  const retenus = apports.filter((a) => !a.FLAGAPPORTANNULE);
  const dates = retenus.map((a) => (a.DATE ?? '').slice(0, 10)).filter((d) => d !== '');
  const volumeApporte = retenus.reduce((somme, a) => somme + Number(a.VOLUME ?? 0), 0);
  const alcoolApporte = retenus.reduce((somme, a) => somme + Number(a.ALCP ?? 0), 0);
  return {
    nombre: retenus.length,
    premier: dates.reduce((min, d) => (min === '' || d < min ? d : min), ''),
    dernier: dates.reduce((max, d) => (d > max ? d : max), ''),
    volumeApporte,
    alcoolApporte,
    degre: retenus.length === 0 ? 0 : division(100 * alcoolApporte, volumeApporte, 0),
    volumeReste: Math.max(0, vols - volumeApporte),
    alcoolReste: Math.max(0, aps - alcoolApporte),
  };
}

/** Liste des contrats › Table, événement 21 : SOLDEVOL = VOLS − VOLUME ; POURCVOL = Division(VOLUME, VOLS, 0). */
export function soldeEtPourcentage(vols: number, volumeApports: number): { solde: number; pourcentage: number } {
  return { solde: vols - volumeApports, pourcentage: division(volumeApports, vols, 0) };
}

/**
 * Message de la cible, signalé : le message de gclFiche:Validation n'est pas dans l'espace (même texte que la fiche
 * bon de livraison, api/src/modules/transferts-et-livraisons/CONTRAT.md).
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Champs obligatoires non saisis :';

/** Saisie contrôlée par Controle_Fiche_Local : identifiants et codes tels que l'écran les tient. */
export interface SaisieContrat {
  IDAPPORTEURS?: string;
  IDZONE_VITICOLE?: string;
  IDAPPORT_TYPE?: string;
  NUMC?: string;
  TypeMLV?: string;
  IDTYPEVIN?: string;
}

/** Une combo ou un nombre est vide à 0 (Controle_Champ_Obligatoire_Unitaire : « pas <=0 mais =0 »), un texte s'il n'a que des espaces. */
function vide(valeur: string | undefined, nombre: boolean): boolean {
  const texte = (valeur ?? '').trim();
  if (texte === '') return true;
  if (!nombre) return false;
  const lu = Number(texte.replace(',', '.'));
  return !Number.isFinite(lu) || lu === 0;
}

/**
 * Fiche contrat.Controle_Fiche_Local (docs/origine/fiche_contrat.md l. 966-976) : libellés d'origine (sans « * ») des
 * champs obligatoires vides, dans l'ordre de l'origine.
 */
export function champsObligatoiresManquants(saisie: SaisieContrat): string[] {
  const manquants: string[] = [];
  // [Fiche contrat.Controle_Fiche_Local l. 16] SI SCMB_Adherent.Combo_MC = ""
  if (vide(saisie.IDAPPORTEURS, true)) manquants.push('Apporteur');
  // [l. 17] SI SCMB_ZoneViti.Combo_MC = ""
  if (vide(saisie.IDZONE_VITICOLE, true)) manquants.push('Zone viticole');
  // [l. 18] SI CMB_IDAPPORT_TYPE = ""
  if (vide(saisie.IDAPPORT_TYPE, true)) manquants.push("Type d'apport");
  // [l. 20] SI Numéro de contrat = ""
  if (vide(saisie.NUMC, true)) manquants.push('Numéro de contrat');
  // [l. 21] SI CMB_MLV = ""
  if (vide(saisie.TypeMLV, false)) manquants.push('Type de produit');
  // [l. 23] SI CMB_MLV = "V" ET SCMB_TypeVin.Combo_MC = ""
  if ((saisie.TypeMLV ?? '') === TYPE_PRODUIT_VINS && vide(saisie.IDTYPEVIN, true)) manquants.push('Type de vin');
  return manquants;
}

/** Message de refus de l'enregistrement, ou `undefined` si la fiche est complète. */
export function refusChampsObligatoires(saisie: SaisieContrat): string | undefined {
  const manquants = champsObligatoiresManquants(saisie);
  return manquants.length === 0 ? undefined : `${MESSAGE_CHAMPS_OBLIGATOIRES} ${manquants.join(', ')}`;
}
