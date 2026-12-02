/*
 * Règles d'écran de la page « DTI + » (docs/origine/composantdti-fen_principale.md), en fonctions pures (sans
 * React). Aucune opération d'API n'existe pour cette page (CONTRAT-LOT.md : « DTI+ (ComposantDTI) : aucune
 * opération ajoutée ») : la saisie, son contrôle avant validation et le fichier « DTI+ » restent dans la page.
 *
 * Sources : ControleAvantValidation (procedures-3.md l. 515-604), ControleChamp (procedures-4.md l. 2865-2921),
 * InitialiserDAA (procedures-4.md l. 803-965), Remplir_Ecran (procedures.md l. 1756-1850), EnregistrerDonnees
 * (procedures-2.md l. 27-136), SauveDonnees (procedures-4.md l. 989-1105), CodesManipVersLib (procedures-3.md
 * l. 197-212), Init_Fenetre et SEL_TYPEDOC (composantdti-fen_principale.md l. 211-281, 1034-1057).
 */
import { dateIso, formatDate } from '../../../shared/ui';

/** Messages d'origine, tels quels (fautes comprises). */
export const MESSAGES_DTI = {
  referenceAvecBarre: "Le numéro de référence ne peux pas contenir le caractère '/'.",
  champsObligatoires: 'La saisie des champs en rouge est obligatoire',
  dureeFormat: "La durée de Transport n'est pas au bon format .(Hnn ou Dnn)",
  paysOrigine: "Le pays d'origine est obligatoire pour les vins importés",
  quantitePositive: 'La quantité doit être positive pour chaque produit',
  pasUnFichierDti: "Le fichier à ouvrir n'est pas un fichier DTI+",
  typeInconnu: 'Type de document inconnu',
  procedureSecours: "En cochant cet interrupteur, il sera possible d'importer dans GAMMA2 un DAE avec une date antérieure à la date du jour.",
  sansInternet: "Aucune connexion Internet n'est active",
} as const;

/** Champs de la page (noms neutres), dans l'ordre de la maquette. */
export const CHAMPS_DTI = [
  'typeDocument',
  'typeCirculation',
  'nombre',
  'reference',
  'numeroFacture',
  'dateFacture',
  'garantie',
  'typeGarant',
  'paysExpedition',
  'paysDestination',
  'typeDestination',
  'lieuExpedition',
  'dateExpedition',
  'dureeTransport',
  'acciseExp',
  'tvaExp',
  'nomExp',
  'adr1Exp',
  'adr2Exp',
  'cpExp',
  'villeExp',
  'paysExp',
  'acciseDest',
  'tvaDest',
  'nomDest',
  'adr1Dest',
  'adr2Dest',
  'cpDest',
  'villeDest',
  'paysDest',
  'acciseLiv',
  'nomLiv',
  'adr1Liv',
  'adr2Liv',
  'cpLiv',
  'villeLiv',
  'paysLiv',
  'organisateur',
  'moyenTransport',
  'dateEnlevement',
  'heureEnlevement',
  'immatriculation',
  'sceaux',
  'infoScelles',
  'infoTransport',
  'tvaTransp',
  'nomTransp',
  'adr1Transp',
  'adr2Transp',
  'cpTransp',
  'villeTransp',
  'paysTransp',
  'acciseRep',
  'tvaRep',
  'nomRep',
  'adr1Rep',
  'adr2Rep',
  'cpRep',
  'villeRep',
  'paysRep',
  'bureauExport',
  'bureauExpedition',
  'nomAutorite',
  'adr1Autorite',
  'adr2Autorite',
  'cpAutorite',
  'villeAutorite',
  'paysAutorite',
  'cheminXml',
] as const;

export type ChampDti = (typeof CHAMPS_DTI)[number];
export type SaisieDti = Readonly<Record<ChampDti, string>>;

/** Saisie vide ; type de document 1 (D.A.E.) et circulation nationale, premières valeurs de leurs listes (déduction). */
export function saisieVide(): SaisieDti {
  const saisie = Object.fromEntries(CHAMPS_DTI.map((champ) => [champ, ''])) as Record<ChampDti, string>;
  saisie.typeDocument = '1';
  saisie.typeCirculation = 'N';
  return saisie;
}

/** Ligne de la liste des produits du document. */
export interface LigneProduitDti {
  description: string;
  codeProduit: string;
  millesime: string;
  codeAdministratif: string;
  codeProduitAccise: string;
  categorieVinicole: string;
  codeEBacchus: string;
  codeAppellation: string;
  codeGeo: string;
  zoneViti: string;
  paysOrigine: string;
  codeCompl: string;
  quantite: string;
  nbCols: string;
  nbCartons: string;
  nbPalettes: string;
  conditionnement: string;
  centilisation: string;
  degre: string;
  poidsNet: string;
  poidsBrut: string;
  prix: string;
  marqueFiscale: string;
  codesManip: ReadonlyArray<string>;
  autreInformation: string;
}

/** Type de demande (DAA, DSA, DAC) comparé sans tenir compte de la casse (`~~` d'origine). */
export function estDsa(typeDemande: string): boolean {
  return typeDemande.trim().toUpperCase() === 'DSA';
}

/** Libellé du type de document (Lib_type) après un choix dans « Type de document » (SEL_TYPEDOC, l. 1034-1057). */
export function libelleTypeDocument(typeDocument: string, libelleActuel: string): string {
  if (typeDocument === '1') return 'D.A.E.';
  if (typeDocument === '2') return 'M.V.V.';
  return libelleActuel;
}

/** Affichage selon le type de demande et la circulation : libellé du type et bureau d'exportation visible. */
export interface AffichageDti {
  libelle: string;
  bureauExportVisible: boolean;
}

/**
 * Affichage après l'ouverture d'un document (Init_Fenetre, l. 264-278, puis Remplir_Ecran, l. 1841-1845) : un
 * DSA prend le libellé « D.S.A.E. », « D.A.E.S » en circulation intracommunautaire ; en circulation nationale, le
 * bureau d'exportation est masqué. Hors DSA, rien ne change.
 */
export function affichageApresOuverture(typeDemande: string, typeCirculation: string, actuel: AffichageDti): AffichageDti {
  if (typeDemande !== 'DSA') return actuel;
  if (typeCirculation === 'IC') return { libelle: 'D.A.E.S', bureauExportVisible: true };
  return { libelle: 'D.S.A.E.', bureauExportVisible: typeCirculation === 'N' ? false : actuel.bureauExportVisible };
}

// --- Contrôle avant validation ---------------------------------------------------------------------

const OBLIGATOIRES_COMMUNS: ReadonlyArray<ChampDti> = [
  'acciseExp',
  'tvaExp',
  'typeDestination',
  'typeGarant',
  'moyenTransport',
  'paysDestination',
  'dateEnlevement',
  'nomDest',
  'adr1Dest',
  'cpDest',
  'villeDest',
];

/** Champs de l'autorité compétente remplis de « . » s'ils sont vides, pour un DSA (l. 557-561). */
const AUTORITE_POINT: ReadonlyArray<ChampDti> = ['nomAutorite', 'adr1Autorite', 'cpAutorite', 'villeAutorite', 'paysAutorite'];

/** Champs obligatoires selon le type de demande (ControleAvantValidation, l. 524-579). */
export function champsObligatoires(saisie: SaisieDti, typeDemande: string): ChampDti[] {
  if (estDsa(typeDemande)) return [...OBLIGATOIRES_COMMUNS, 'bureauExpedition'];
  // Type de destination 6 : N° d'accise et N° de TVA du destinataire comparés à hValMax, jamais atteint (l. 566-575).
  const destinataire: ChampDti[] = saisie.typeDestination.trim() === '6' ? [] : ['acciseDest', 'tvaDest'];
  return [...OBLIGATOIRES_COMMUNS, ...destinataire, 'dureeTransport', 'heureEnlevement'];
}

/** Durée du transport au format Hnn ou Dnn (Fonctions_Internes.Controle_Duree) : message d'origine, ou null. */
export function controlerDuree(duree: string): string | null {
  // [COM-R262] Premier caractère ni « H » ni « D ».
  const premier = duree.slice(0, 1);
  if (premier !== 'H' && premier !== 'D') return MESSAGES_DTI.dureeFormat;
  // [COM-R263] Un caractère suivant qui n'est pas un chiffre (bornes de la boucle : du 2e au dernier caractère,
  // déduction, le corps de Controle_Duree est absent de docs/origine/).
  for (const caractere of duree.slice(1)) {
    if (caractere < '0' || caractere > '9') return MESSAGES_DTI.dureeFormat;
  }
  return null;
}

/** Contrôle des lignes de produits (Controle_Lignes_Produit, corps absent : règles lues dans la spécification). */
export function controlerLignesProduits(lignes: ReadonlyArray<LigneProduitDti>): string | null {
  for (const ligne of lignes) {
    // [COM-R265] Vin importé (catégorie vinicole 4) sans pays d'origine.
    if (ligne.categorieVinicole === '4' && ligne.paysOrigine === '') return MESSAGES_DTI.paysOrigine;
    // [COM-R266] Quantité négative.
    if (Number(ligne.quantite) < 0) return MESSAGES_DTI.quantitePositive;
  }
  return null;
}

/** Résultat du contrôle avant validation : saisie éventuellement complétée, champs en erreur et message. */
export interface ControleDti {
  saisie: SaisieDti;
  invalides: ChampDti[];
  message: string | null;
  ton: 'info' | 'erreur';
  /** Faux : le traitement s'arrête (RepriseSaisie d'origine). */
  ok: boolean;
}

/** Contrôle avant validation (ControleAvantValidation), arrêté au premier cas faux comme à l'origine. */
export function controlerAvantValidation(saisie: SaisieDti, lignes: ReadonlyArray<LigneProduitDti>, typeDemande: string): ControleDti {
  // [COM-R257] Le numéro de référence ne contient pas « / » : erreur, puis reprise de saisie.
  if (saisie.reference.includes('/')) {
    return { saisie, invalides: ['reference'], message: MESSAGES_DTI.referenceAvecBarre, ton: 'erreur', ok: false };
  }
  let complete: Record<ChampDti, string> = { ...saisie };
  const invalides = champsObligatoires(saisie, typeDemande).filter((champ) => saisie[champ] === '');
  if (estDsa(typeDemande)) {
    complete = { ...complete, ...Object.fromEntries(AUTORITE_POINT.filter((champ) => saisie[champ] === '').map((champ) => [champ, '.'])) };
  }
  // [COM-R260] / [COM-R261] : message « … obligatoire. » de ControleChamp, jamais affiché ici (appel toujours
  // avec bSansretour = Vrai, l. 524-577) : branche sans effet, non traduite.
  // [COM-R258] Champs obligatoires vides : message d'information, puis reprise de saisie.
  if (invalides.length > 0) {
    return { saisie: complete, invalides, message: MESSAGES_DTI.champsObligatoires, ton: 'info', ok: false };
  }
  // Format de la durée, hors DSA (l. 587-592) ; l'arrêt après le message est une déduction (Controle_Duree absent).
  const duree = estDsa(typeDemande) ? null : controlerDuree(complete.dureeTransport);
  if (duree) return { saisie: complete, invalides: ['dureeTransport'], message: duree, ton: 'erreur', ok: false };
  // À reprendre : [COM-R264] / [COM-R259] adresses de l'expéditeur, du destinataire, du lieu de livraison et du
  // transporteur (Controler_Adresse, l. 594-600) : corps absent de docs/origine/, la façon d'extraire le nom de
  // rue de l'adresse est inconnue.
  const lignesKo = controlerLignesProduits(lignes);
  if (lignesKo) return { saisie: complete, invalides: [], message: lignesKo, ton: 'erreur', ok: false };
  return { saisie: complete, invalides: [], message: null, ton: 'info', ok: true };
}

// --- Fichier « DTI+ » ------------------------------------------------------------------------------

/** Valeurs du fichier sans champ à l'écran, gardées pour être réécrites telles quelles. */
export type CacheDti = Readonly<Record<string, string>>;

interface ColonneChamp {
  champ: ChampDti;
  sansEspaces?: boolean;
  date?: boolean;
}
type ColonneFichier = ColonneChamp | { cache: string };

/**
 * Ligne d'en-tête du fichier, champ par champ, séparés par « | » (ordre d'EnregistrerDonnees, l. 42-120, relu
 * dans le même ordre par InitialiserDAA, l. 851-929). Le découpage à la lecture (Fonctions_Internes.Extraire_Chaine,
 * absente de docs/origine/) est déduit de l'écriture : n-ième morceau séparé par « | ».
 */
const COLONNES_FICHIER: ReadonlyArray<ColonneFichier> = [
  { cache: 'documentRef' },
  { cache: 'ligne2' },
  { champ: 'nomExp' },
  { champ: 'adr1Exp' },
  { champ: 'adr2Exp' },
  { champ: 'cpExp' },
  { champ: 'villeExp' },
  { champ: 'paysExp' },
  { champ: 'tvaExp', sansEspaces: true },
  { champ: 'acciseExp', sansEspaces: true },
  { cache: 'ligne11' },
  { cache: 'ligne12' },
  { champ: 'reference' },
  { champ: 'nomDest' },
  { champ: 'adr1Dest' },
  { champ: 'adr2Dest' },
  { champ: 'cpDest' },
  { champ: 'villeDest' },
  { champ: 'paysDest' },
  { champ: 'tvaDest', sansEspaces: true },
  { champ: 'acciseDest', sansEspaces: true },
  { champ: 'numeroFacture' },
  { champ: 'dateFacture', date: true },
  { champ: 'nomLiv' },
  { champ: 'adr1Liv' },
  { champ: 'adr2Liv' },
  { champ: 'cpLiv' },
  { champ: 'villeLiv' },
  { champ: 'paysLiv' },
  { cache: 'ligne30' },
  { champ: 'nomAutorite' },
  { champ: 'adr1Autorite' },
  { champ: 'adr2Autorite' },
  { champ: 'cpAutorite' },
  { champ: 'villeAutorite' },
  { champ: 'nomTransp' },
  { champ: 'adr1Transp' },
  { champ: 'adr2Transp' },
  { champ: 'cpTransp' },
  { champ: 'villeTransp' },
  { champ: 'garantie' },
  // À reprendre : valeur par défaut « 3 » passée à Extraire_Chaine pour le moyen de transport (l. 892), sens inconnu.
  { champ: 'moyenTransport' },
  { champ: 'immatriculation' },
  { champ: 'nombre' },
  { champ: 'sceaux' },
  { champ: 'paysExpedition' },
  { champ: 'paysDestination' },
  { champ: 'nomRep' },
  { champ: 'adr1Rep' },
  { champ: 'adr2Rep' },
  { champ: 'cpRep' },
  { champ: 'villeRep' },
  { champ: 'paysRep' },
  { champ: 'tvaRep', sansEspaces: true },
  { champ: 'acciseRep', sansEspaces: true },
  { champ: 'lieuExpedition' },
  { champ: 'dateExpedition', date: true },
  { champ: 'dureeTransport' },
  { cache: 'ligne59' },
  { cache: 'ligne60' },
  { cache: 'ligne61' },
  { cache: 'ligne62' },
  { cache: 'ligne63' },
  { cache: 'ligne64' },
  { cache: 'ligne65' },
  { champ: 'typeGarant' },
  { champ: 'infoScelles' },
  { champ: 'infoTransport' },
  { champ: 'organisateur' },
  { champ: 'tvaTransp' },
  { champ: 'bureauExport' },
  { champ: 'typeCirculation' },
  { champ: 'dateEnlevement', date: true },
  { champ: 'heureEnlevement' },
  { cache: 'numeroSecours' },
  { champ: 'typeDestination' },
  { champ: 'paysTransp' },
];

const LIGNE_DETAIL = 'Detail_Facture';
const TYPES_CONNUS = new Set(['DAA', 'DSA', 'DAC']);

/** Lignes d'un fichier texte ; une fin de ligne finale ne crée pas de ligne vide (fin de fichier). */
const MARQUE_UTF8 = String.fromCodePoint(0xfeff);

function lignesDuTexte(texte: string): string[] {
  const lignes = (texte.startsWith(MARQUE_UTF8) ? texte.slice(1) : texte).split(/\r?\n/);
  if (lignes.length > 0 && lignes[lignes.length - 1] === '') lignes.pop();
  return lignes;
}

/**
 * Égalité « très souple » de la première ligne avec « DTI+ » (`~~` d'origine) : sans tenir compte de la casse ni
 * des espaces (déduction sur l'étendue de `~~`).
 */
function estEnTeteDti(ligne: string): boolean {
  return ligne.replace(/\s/g, '').toUpperCase() === 'DTI+';
}

/** En-tête lu : logiciel, type de demande, et message d'origine si le fichier est refusé. */
export interface EnTeteFichierDti {
  ok: boolean;
  message: string | null;
  logiciel: string;
  typeDemande: string;
  source: string;
}

/** Contrôle des deux premières lignes du fichier (InitialiserDAA, l. 818-838, 952-955). */
export function lireEnTeteFichier(texte: string): EnTeteFichierDti {
  const lignes = lignesDuTexte(texte);
  const refus = (message: string | null): EnTeteFichierDti => ({ ok: false, message, logiciel: '', typeDemande: '', source: '' });
  // [COM-R254] Première ligne différente de « DTI+ ».
  if (!estEnTeteDti(lignes[0] ?? '')) return refus(MESSAGES_DTI.pasUnFichierDti);
  // [COM-R255] Pas de deuxième ligne : refus sans message.
  if (lignes.length < 2) return refus(null);
  const [logiciel = '', typeDemande = '', source = ''] = lignes[1].split('|');
  // [COM-R256] Type de document ni DAA, ni DSA, ni DAC.
  if (!TYPES_CONNUS.has(typeDemande)) return refus(MESSAGES_DTI.typeInconnu);
  return { ok: true, message: null, logiciel, typeDemande, source };
}

/** Contenu d'un fichier ouvert, à reporter à l'écran. */
export interface FichierDti extends EnTeteFichierDti {
  saisie: SaisieDti;
  cache: CacheDti;
  /** Lignes de produits du fichier, gardées telles quelles. */
  lignesBrutes: string[];
}

function valeurLue(colonne: ColonneChamp, valeur: string): string {
  if (colonne.sansEspaces) return valeur.split(' ').join('');
  if (colonne.date) return dateIso(valeur);
  return valeur;
}

/** Ligne d'en-tête du document reportée dans la saisie et le cache (InitialiserDAA, l. 849-929). */
function lireLigneDocument(ligne: string, saisie: Record<ChampDti, string>, cache: Record<string, string>): void {
  const morceaux = ligne.split('|');
  COLONNES_FICHIER.forEach((colonne, rang) => {
    const valeur = morceaux[rang] ?? '';
    if ('cache' in colonne) cache[colonne.cache] = valeur;
    else saisie[colonne.champ] = valeurLue(colonne, valeur);
  });
}

/** Report à l'écran (Remplir_Ecran, l. 1759-1845) des valeurs lues. */
function remplirEcran(saisie: Record<ChampDti, string>, typeDemande: string): void {
  // Référence limitée à 22 caractères (InitialiserDAA, l. 942-944).
  saisie.reference = saisie.reference.slice(0, 22);
  // Lieu de livraison vide : celui du destinataire (l. 1786-1794).
  if (saisie.nomLiv.trim() === '') {
    if (saisie.acciseLiv.trim() === '') saisie.acciseLiv = saisie.acciseDest;
    saisie.nomLiv = saisie.nomDest;
    saisie.adr1Liv = saisie.adr1Dest;
    saisie.adr2Liv = saisie.adr2Dest;
    saisie.cpLiv = saisie.cpDest;
    saisie.villeLiv = saisie.villeDest;
    saisie.paysLiv = saisie.paysDest;
  }
  // DSA : type de sceaux et informations sur les scellés vidés (l. 1811-1817).
  if (typeDemande === 'DSA') {
    saisie.sceaux = '';
    saisie.infoScelles = '';
  }
  // Organisateur du transport : 1 par défaut (l. 1834).
  if (saisie.organisateur === '') saisie.organisateur = '1';
}

/**
 * Lecture d'un fichier « DTI+ » (InitialiserDAA puis Remplir_Ecran). La N° d'accise du lieu de livraison, le
 * bureau d'expédition, le pays de l'autorité compétente et le chemin du fichier XML ne sont pas dans le fichier :
 * ils gardent leur valeur à l'écran.
 */
export function lireFichier(texte: string, courante: SaisieDti): FichierDti {
  const enTete = lireEnTeteFichier(texte);
  const saisie: Record<ChampDti, string> = { ...courante };
  const cache: Record<string, string> = {};
  const lignesBrutes: string[] = [];
  if (!enTete.ok) return { ...enTete, saisie: courante, cache, lignesBrutes };
  let detail = false;
  for (const ligne of lignesDuTexte(texte).slice(2)) {
    if (ligne === LIGNE_DETAIL) detail = true;
    else if (!detail) lireLigneDocument(ligne, saisie, cache);
    // À reprendre : découpage d'une ligne de produit (LignesProduitsDAA.InitialiseProduit, absente de
    // docs/origine/) : la ligne est gardée telle quelle pour être réécrite, sans s'afficher dans la liste.
    else if (ligne !== '') lignesBrutes.push(ligne);
  }
  // À reprendre : recalage des données venues de la gestion de cave (Controles_Gescave, si le logiciel est
  // « GCV » sans source) et retrait des accents (Objet_SansAccents) : effets non repris.
  remplirEcran(saisie, enTete.typeDemande);
  return { ...enTete, saisie, cache, lignesBrutes };
}

function valeurEcrite(colonne: ColonneFichier, saisie: SaisieDti, cache: CacheDti): string {
  if ('cache' in colonne) return cache[colonne.cache] ?? '';
  const valeur = saisie[colonne.champ];
  return colonne.date ? formatDate(valeur) : valeur;
}

/**
 * Texte du fichier « DTI+ » enregistré (EnregistrerDonnees et SauveDonnees) : « DTI+ », logiciel|type|DTI+, ligne
 * du document, « Detail_Facture » puis les lignes de produits.
 */
export function texteEnregistrement(saisie: SaisieDti, cache: CacheDti, logiciel: string, typeDemande: string, lignesBrutes: ReadonlyArray<string>): string {
  const document = COLONNES_FICHIER.map((colonne) => valeurEcrite(colonne, saisie, cache)).join('|');
  // À reprendre : lignes de produits saisies à l'écran (Renvoyer_Ligne_A_Ecrire, 40 valeurs par ligne dont la
  // plupart sans colonne à l'écran) et mention « Bouteille revetue de CRD » de MAJ_Onglet : les lignes lues
  // dans le fichier sont réécrites telles quelles.
  return ['DTI+', `${logiciel}|${typeDemande}|DTI+`, document, LIGNE_DETAIL, ...lignesBrutes].join('\r\n') + '\r\n';
}

// --- Codes de manipulation ---------------------------------------------------------------------------

/**
 * Libellé des codes de manipulation d'une ligne (CodesManipVersLib) : « < plusieurs valeurs > » au-delà d'un code.
 * À reprendre : libellé d'un code (Donne_Lib_element_opviniM09) lu dans la table de référence M09, absente de
 * openapi.json : le code s'affiche tel quel.
 */
export function libelleCodesManip(codes: ReadonlyArray<string>): string {
  if (codes.length > 1) return '< plusieurs valeurs >';
  return codes[0] ?? '';
}

/** Code renvoyé par la fenêtre de choix (Cherche_Valeur) : premier morceau avant « | », vide sans choix. */
export function codeChoisi(resultat: unknown): string {
  if (typeof resultat !== 'string' || resultat === '|') return '';
  return resultat.split('|')[0];
}

/** Codes renvoyés par la sélection multiple (SelectionneValeurs) ; null si la fenêtre n'a rien renvoyé. */
export function codesChoisis(resultat: unknown): string[] | null {
  if (Array.isArray(resultat)) return resultat.filter((code): code is string => typeof code === 'string' && code !== '');
  if (typeof resultat === 'string') return resultat.split('\t').filter((code) => code !== '');
  return null;
}

/** Lignes de produits avec les codes de manipulation de la ligne `rang` remplacés. */
export function avecCodesManip(lignes: ReadonlyArray<LigneProduitDti>, rang: number, codes: ReadonlyArray<string>): LigneProduitDti[] {
  return lignes.map((ligne, i) => (i === rang ? { ...ligne, codesManip: codes } : ligne));
}

/** Chemin du fichier XML complété d'un séparateur final à la sortie du champ (ComplèteRep). */
export function completerRepertoire(chemin: string): string {
  if (chemin === '' || chemin.endsWith('\\') || chemin.endsWith('/')) return chemin;
  return `${chemin}\\`;
}
