/*
 * Modèle d'importation des apports chargé en mémoire et contrôle de sa viabilité : traduction de la
 * classe d'origine du modèle (Charge_ModeleImport, ControleViable, Donne_ElementDetail,
 * docs/origine/procedures.md l. 440-707) et de DoitExister (docs/origine/procedures-3.md l. 612-634).
 * Fonctions pures : aucune lecture de l'API, aucune date.
 */
import type { ModeleImportapportDetail } from './modele-importapport-detail';

/** Un champ du modèle, tel que la liste fixe de Charge_ModeleImport le déclare. */
export interface ChampModele {
  /** Nom du champ de l'apport (rubrique de APPORTS, ou nom composé pour l'apporteur). */
  nomChamp: string;
  libelle: string;
  obligatoire: boolean;
  pasSaisie: boolean;
  pasDefaut: boolean;
}

/** Un champ du modèle, avec son paramétrage lu dans MODELE_IMPORTAPPORT_DETAIL. */
export interface DetailModele extends ChampModele {
  aSaisir: boolean;
  valeurDefaut: string;
  positionDebut: number;
  longueur: number;
}

/** Message d'un contrôle (élément de feu tricolore) : 1 orange, 2 rouge. */
export interface ElementControle {
  cle: string;
  niveau: 1 | 2;
  message: string;
  deblocable: boolean;
}

/** Résultat de ControleViable : le booléen renvoyé et les messages ajoutés à l'objet des feux reçu. */
export interface ResultatViabilite {
  viable: boolean;
  elements: ElementControle[];
}

/** Noms des champs du modèle utilisés par les contrôles (rubriques de APPORTS). */
export const CHAMP_MODELE = {
  site: 'IDSITES_DISTILLERIES',
  typeApport: 'IDAPPORT_TYPE',
  apporteurCode: 'IDAPPORTEURSCode',
  apporteurCvi: 'IDAPPORTEURSCVI',
  zone: 'IDZONE_VITICOLE',
  typeVin: 'IDTYPEVIN',
  produit: 'IDPRODUITS',
  numero: 'NUM_ApportNumerique',
  date: 'DATE',
  transporteur: 'IDTRANSPORTEURS',
  transportAdherent: 'TRANSPORT_ADHERENT',
  produitPaiement: 'IDPRODUITS_PAIEMENT',
  volume: 'VOLUME',
  poidsBrut: 'POIDSBRUT',
  tare: 'TARE',
  poidsNet: 'POIDSNET',
  degre: 'DEGRE',
  flagAnalyse: 'FLAGANALYSE',
} as const;

function champ(nomChamp: string, libelle: string, obligatoire = false, pasSaisie = false, pasDefaut = false): ChampModele {
  return { nomChamp, libelle, obligatoire, pasSaisie, pasDefaut };
}

/*
 * Liste fixe de Charge_ModeleImport (Ajoute_ChampModele, procedures.md l. 486-510), dans le même ordre.
 * À reprendre : les libellés que l'origine lit dans l'analyse (APPORTS.<rubrique>..Libellé) sont absents des
 * documents ; le libellé de la colonne ou du champ de l'écran d'import est repris (déduction). DATE garde
 * APPORTS.DATE..Nom, comme à l'origine. NUEMPA et NUEMPD n'ont aucun libellé connu : leur nom de rubrique est gardé.
 */
export const CHAMPS_MODELE: readonly ChampModele[] = [
  champ(CHAMP_MODELE.site, "Site d'apport", true),
  champ(CHAMP_MODELE.typeApport, "Type d'apport", true),
  champ(CHAMP_MODELE.apporteurCode, 'Apporteur (Code)', false, true, true),
  champ(CHAMP_MODELE.apporteurCvi, 'Apporteur (CVI)', false, true, true),
  champ('IDCONTRAT', 'N° de contrat', false, true, true),
  champ(CHAMP_MODELE.zone, 'Zone', true),
  champ(CHAMP_MODELE.typeVin, 'Type de vin'),
  champ(CHAMP_MODELE.produit, 'Produit', true),
  champ(CHAMP_MODELE.numero, "N° d'apport", true),
  champ(CHAMP_MODELE.date, 'DATE', true),
  champ('NUM_DOC_ACCOMPAGNEMENT', 'N° accompagnement', true, true, true),
  champ('NUEMPA', 'NUEMPA', false, true, true),
  champ('NUEMPD', 'NUEMPD', false, true, true),
  champ(CHAMP_MODELE.transporteur, 'Code transporteur', true),
  champ(CHAMP_MODELE.transportAdherent, 'Transport adhérent'),
  champ(CHAMP_MODELE.produitPaiement, 'Produit de paiement'),
  champ(CHAMP_MODELE.volume, 'Volume', false, true, true),
  champ(CHAMP_MODELE.poidsBrut, 'Poids Brut', false, true, true),
  champ(CHAMP_MODELE.tare, 'Tare', false, true, true),
  champ(CHAMP_MODELE.poidsNet, 'Poids net', false, true, true),
  champ(CHAMP_MODELE.degre, 'Degré'),
  champ(CHAMP_MODELE.flagAnalyse, 'Degré analysé'),
  champ('BureauAccompagnement', "Lieu de l'acquit", false, true, true),
  champ('OBSERVATION', 'Observation', false, true, true),
];

function booleen(valeur: unknown): boolean {
  return valeur === true || valeur === 1 || valeur === '1' || valeur === 'true';
}

function nombre(valeur: unknown): number {
  const n = Number(valeur);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Charge_ModeleImport (procedures.md l. 466-527) : la liste fixe des champs, puis, pour chaque ligne de
 * MODELE_IMPORTAPPORT_DETAIL du modèle dont le nom de champ figure dans la liste (recherche exacte), son
 * paramétrage. Un modèle sans identifiant (0) n'a aucun détail.
 */
export function chargerModele(lignes: readonly ModeleImportapportDetail[], idModele: number): DetailModele[] {
  const details: DetailModele[] = CHAMPS_MODELE.map((c) => ({ ...c, aSaisir: false, valeurDefaut: '', positionDebut: 0, longueur: 0 }));
  if (idModele <= 0) return details;
  for (const ligne of lignes) {
    if (Number(ligne.IDMODELE_IMPORTAPPORT_ENTETE) !== idModele) continue;
    const indice = details.findIndex((d) => d.nomChamp === ligne.NomChamp);
    if (indice < 0) continue;
    details[indice] = {
      ...details[indice],
      aSaisir: booleen(ligne.ASaisir),
      valeurDefaut: typeof ligne.ValeurDefaut === 'string' ? ligne.ValeurDefaut : '',
      positionDebut: nombre(ligne.PositionDebut),
      longueur: nombre(ligne.Longueur),
    };
  }
  return details;
}

/** DoitExister (procedures-3.md l. 632-633) : à saisir, ou une valeur par défaut, ou une position de début. */
export function doitExister(detail: Pick<DetailModele, 'aSaisir' | 'valeurDefaut' | 'positionDebut'>): boolean {
  return detail.aSaisir || detail.valeurDefaut !== '' || detail.positionDebut > 0;
}

/**
 * Donne_ElementDetail (procedures.md l. 698-706) : le champ du nom donné, sans tenir compte de la casse.
 * [COM-R123] Absent : `undefined` (l'origine renvoie Faux ; l'appelant décide).
 */
export function donneElementDetail(details: readonly DetailModele[], nomChamp: string): DetailModele | undefined {
  const cherche = nomChamp.toLowerCase();
  return details.find((d) => d.nomChamp.toLowerCase() === cherche);
}

/** `val()` de WinLangage : la valeur numérique du texte, 0 s'il n'est pas un nombre (virgule acceptée). */
export function valeurNumerique(texte: string): number {
  const n = Number.parseFloat(texte.trim().replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

function existe(details: readonly DetailModele[], nomChamp: string): boolean {
  const detail = donneElementDetail(details, nomChamp);
  return detail !== undefined && doitExister(detail);
}

function controlesChamps(details: readonly DetailModele[], elements: ElementControle[]): boolean {
  let viable = true;
  for (const detail of details) {
    // [COM-R114] si monDetail:m_ValeurDefaut <> "" ET PAS bDefautOk → « Valeur par défaut du champ … incorrecte »
    // À reprendre : bDefautOk vient de monDetail:TraduireValeur (procedures.md l. 279 et suivantes), qui cherche
    // la valeur dans plusieurs tables ; ce n'est pas une fonction pure et aucune opération de l'API ne la rend.
    // La valeur par défaut est donc tenue pour correcte, sans feu.
    // [COM-R115]
    if (detail.obligatoire && !doitExister(detail)) {
      elements.push({ cle: detail.nomChamp, niveau: 2, message: `Paramétrage du champ ${detail.libelle} obligatoire`, deblocable: false });
      viable = false;
    }
  }
  return viable;
}

function controleApporteur(details: readonly DetailModele[], elements: ElementControle[]): boolean {
  const nbApporteur = Number(existe(details, CHAMP_MODELE.apporteurCode)) + Number(existe(details, CHAMP_MODELE.apporteurCvi));
  // [COM-R116] (le message d'origine finit par une espace)
  if (nbApporteur === 0) {
    elements.push({ cle: 'Apporteur', niveau: 2, message: "Identification de l'apporteur (code ou CVI) obligatoire ", deblocable: false });
    return false;
  }
  // [COM-R117]
  if (nbApporteur === 2) {
    elements.push({ cle: 'Apporteur', niveau: 2, message: "Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps", deblocable: false });
    return false;
  }
  return true;
}

/** `selon vrai` des poids (procedures.md l. 630-647) : rend bPoidsOK. */
function controlePoids(details: readonly DetailModele[], elements: ElementControle[]): boolean {
  const brut = existe(details, CHAMP_MODELE.poidsBrut);
  const tare = existe(details, CHAMP_MODELE.tare);
  const net = existe(details, CHAMP_MODELE.poidsNet);
  if (!brut && !tare && !net) return false;
  // [COM-R118] avertissement (orange) : le modèle reste viable (le message d'origine finit par une espace)
  if (brut && tare && net) {
    elements.push({ cle: 'BrutTareNet', niveau: 1, message: 'Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences ', deblocable: false });
    return true;
  }
  // [COM-R119] rouge ; l'origine ne rend pas le modèle non viable pour ce cas (bRetour inchangé)
  if (brut && !tare) {
    elements.push({ cle: 'BrutTare', niveau: 2, message: 'Le poids brut est paramétré mais pas la tare ', deblocable: false });
    return false;
  }
  // [COM-R120] rouge ; bRetour inchangé, comme à l'origine
  if (!brut && tare) {
    elements.push({ cle: 'BrutTare', niveau: 2, message: 'La tare est paramétrée mais pas le poids brut', deblocable: false });
    return false;
  }
  return true;
}

/**
 * ControleViable (procedures.md l. 600-666) : contrôle le paramétrage du modèle ; rend le booléen d'origine
 * et les messages qu'il ajoute à l'objet des feux reçu, dans le même ordre.
 */
export function controleViable(details: readonly DetailModele[]): ResultatViabilite {
  const elements: ElementControle[] = [];
  let viable = controlesChamps(details, elements);
  if (!controleApporteur(details, elements)) viable = false;
  const poidsOk = controlePoids(details, elements);
  // [COM-R121] le volume n'est pas testé à l'origine, malgré le message (signalé, non corrigé)
  if (!poidsOk && !existe(details, CHAMP_MODELE.poidsBrut)) {
    elements.push({ cle: 'PoidsVolume', niveau: 2, message: 'Aucun poids, ni le volume ne sont paramétrés', deblocable: false });
    viable = false;
  }
  // [COM-R122] `pas … ~= ""` : valeur par défaut non vide (espaces ignorés), puis val() <= 0
  const numero = donneElementDetail(details, CHAMP_MODELE.numero);
  if (numero && numero.valeurDefaut.trim() !== '' && valeurNumerique(numero.valeurDefaut) <= 0) {
    elements.push({ cle: 'NumeroDefaut', niveau: 2, message: 'Le numéro par défaut doit être supérieur à 0 !', deblocable: false });
    viable = false;
  }
  return { viable, elements };
}
