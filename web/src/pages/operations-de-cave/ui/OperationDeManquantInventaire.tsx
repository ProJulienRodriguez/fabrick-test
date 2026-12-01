// Écran construit d'après sa maquette (page Opération de manquant/inventaire) : balisage de la zone principale, branché.
import { useEffect, useState, type MouseEvent } from 'react';
import './OperationDeManquantInventaire.css';
import {
  operationsEntetesGateway,
  type FeuOperation,
  type LigneOperationSaisie,
  type OperationSaisie,
  type OperationValidee,
  type OperationsEntetes,
} from '../../../entities/operations-entetes';
import { operationsLignesGateway, type OperationsLignes } from '../../../entities/operations-lignes';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway, type SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Champ, GrilleFormulaire, Icone, Libelle, Liste, Montant, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import { Dialogue, EtapesParcours, Message, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';

/**
 * Écran d'origine Opération de manquant/inventaire (« Opération de manquant/inventaire »), lot L2 — Opérations de cave.
 *
 * Déroulement d'origine : choix de la période (année, mois), du site apporteur et du sous entrepositaire, puis
 * « Commencer la saisie » (reprise d'un inventaire existant du mois ou début d'un nouvel inventaire) ; saisie des
 * quantités et degrés constatés ; « Valider ».
 *
 * Règles d'origine (contrôle de l'opération, `Cl_Operation_Generique.Controle_Operation`) : portées par le
 * serveur (`POST /operations_entetes/controler` et `/valider`, CONTRAT-LOT.md) ; l'écran affiche les feux et le
 * message de l'API tel quel. Celles qui concernent un inventaire (type d'opération 1) :
 * - [COM-R48] « Date de l'opération non valide » ; [COM-R49] « D.R.M de [mois] [année] déjà déposée » ;
 *   [COM-R50] « Heure de l'opération non valide » ; [COM-R51] « Libelle de l'opération non saisi » ;
 *   [COM-R52] « Type de l'opération non défini » ; [COM-R53] « Site apporteur non saisi » ;
 * - [COM-R54] « Aucun produits dans l'inventaire » ; [COM-R55] « Aucun produit saisi dans l'inventaire » ;
 *   [COM-R56] « Jour et mois de l'opération : [JJ/MM] ne correspondent pas au paramétrage du jour et mois de
 *   manquant : [JJ/MM] ».
 * Les règles [COM-R57] à [COM-R106] portent sur les autres types d'opération : le même contrôle serveur les
 * applique, elles ne peuvent pas se déclencher sur un inventaire. Lecture des paramètres ([COM-R3], [COM-R4],
 * [COM-R5], [COM-R11]) : serveur.
 *
 * À reprendre :
 * - chargement des produits à inventorier (« pour tout PRODUITS sur CODE_PRODUIT » › `Ajoute_Ligne_Operation`) :
 *   la construction de la ligne (`Cl_Operation_Ligne_Generique.IDPRODUITS`, produit douane, type de droit,
 *   unités, `MAJ_QTE_EN_STOCK`, `Calcule_StockConstate_Sur_Manquant`, `Fixe_Degre_Sur_Degre_En_Stock`) est dans la
 *   classe de ligne, dont le code est absent (DEC-11) ; seules les lignes d'un inventaire repris sont chargées.
 * - stock théorique d'une ligne reprise (`MAJ_QTE_EN_STOCK`) : même raison ; le manquant affiché est celui
 *   enregistré, recalculé (stock − constaté, `Modifie_Quantite_Constatee_Operation_Ligne`) dès que le stock est connu.
 * - recalcul de l'alcool constaté et manquant à la sortie des champs (`Calcule_Operation`, `Renvoyer_Ligne_Operation`) :
 *   classe de ligne absente (DEC-11).
 * - date proposée à l'ouverture : jour et mois du paramètre « DateManquant » (`Composant_Parametres`, sources
 *   absentes, DEC-11) ; la page prend le repli d'origine, le jour même à 23:59.
 * - impression automatique (`Int_Impression`, paramètre « OpImpAuto ») : non disponible au contrat
 *   (CONTRAT-LOT.md, « Pas encore fait »).
 * - « Déverrouiller les erreurs bloquantes » (`Debloquer_TousFeuxRouge`) : le contrôle du serveur ne renvoie pas
 *   les feux déblocables ; l'action recalcule les feux (`Gerer_Allumage_Feux`).
 * - verrou de l'opération reprise (`Charge_Operation(…, Vrai)`, `hBlocageEcriture`) : remplacé par le contrôle de
 *   version à l'écriture (DEC-26, décision du référent) ; la reprise échoue, avec le message d'origine, si
 *   l'opération ne peut pas être relue. Le conflit à l'écriture (409 de /valider) revient au back du lot L2.
 * - libellé « aucun » du sous entrepositaire dans les questions (`variables.saucun`) : valeur absente du code fourni.
 * - « Détail des messages » : la page du socle ne reçoit ses messages qu'ouverte en dialogue.
 */

/** Type d'opération « inventaire » (constante `nOperation_Inventaire`, CONTRAT-LOT.md). */
const TYPE_INVENTAIRE = 1;

/** Mois de la liste (`Charge_Combo_Mois` : nom du mois, initiale en majuscule). */
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];

/** Temps laissé à la lecture du message de validation avant la fermeture (choix de l'interface, absent de l'origine). */
const DELAI_LECTURE_MS = 3000;

const MESSAGE_AUTRE_POSTE ='Opération en cours de modification sur un autre poste';

type Ligne = Record<string, unknown>;

interface Question {
  question: string;
  detail?: string;
  onOui: () => void;
}

interface DrapeauxValidation {
  confirmeAvertissements?: boolean;
  confirme?: boolean;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/** Nombre saisi (virgule ou point décimal) ; `undefined` pour une saisie vide ou non numérique. */
function nombre(valeur: unknown): number | undefined {
  if (typeof valeur === 'number') return valeur;
  const saisi = texte(valeur).trim().replace(',', '.');
  if (saisi === '') return undefined;
  const lu = Number(saisi);
  return Number.isFinite(lu) ? lu : undefined;
}

function identifiant(valeur: unknown): number {
  return nombre(valeur) ?? 0;
}

function quantiteUnite(valeur: unknown, unite: unknown): string {
  const quantite = formatNombre(nombre(valeur), 2);
  return quantite === '' ? '' : `${quantite} ${texte(unite)}`.trim();
}

function alcoolPuissance(valeur: unknown): string {
  const quantite = formatNombre(nombre(valeur), 2);
  return quantite === '' ? '' : `${quantite} hl AP`;
}

function deuxChiffres(valeur: number): string {
  return String(valeur).padStart(2, '0');
}

/** Heure posée par l'origine à l'ouverture et au changement de mois (`+ "2359"`). */
const HEURE_INVENTAIRE = '23:59';

/**
 * Dernier jour du mois, « AAAA-MM-JJ » (`MAJ_AAAAMM` : `DernierJourDuMois(dDate) + "2359"`, l'heure à part).
 * L'année est prise telle quelle (une année saisie « 1 » est l'an 0001, comme `dDate..Année = SaiAnnee`).
 */
function finDeMois(annee: number, mois: number): string {
  const date = new Date(2000, 0, 1);
  date.setFullYear(annee, mois, 0);
  return `${String(date.getFullYear()).padStart(4, '0')}-${deuxChiffres(date.getMonth() + 1)}-${deuxChiffres(date.getDate())}`;
}

/** Ouverture : repli d'origine `gdate + "2359"` (voir « À reprendre » pour le paramètre « DateManquant »). */
function valeursInitiales(): Record<string, string> {
  const aujourdhui = new Date();
  const date = `${aujourdhui.getFullYear()}-${deuxChiffres(aujourdhui.getMonth() + 1)}-${deuxChiffres(aujourdhui.getDate())}`;
  return {
    SaiAnnee: String(aujourdhui.getFullYear()),
    Cmb_Mois: String(aujourdhui.getMonth() + 1),
    // `SaiDateHEURE` (date et heure d'origine) : saisi en deux champs, la date et l'heure, comme les autres opérations du lot.
    SaiDateHEURE_DATE: date,
    SaiDateHEURE_HEURE: HEURE_INVENTAIRE,
    SaiDATE_DEBUT: date,
    Sai_LIBELLE_OPERATION: '',
    Int_Impression: 'false',
  };
}

/** Mois de l'opération « AAAAMM » d'après sa date (`MonOperation:AAAAMM`). */
function aaaamm(dateHeure: string): string {
  return dateHeure.slice(0, 7).replace('-', '');
}

/** `DateVersChaîne(AAAAMM + "01", "Mmmm") + " " + Gauche(AAAAMM, 4)`. */
function moisEnLettres(valeur: string): string {
  const mois = Number(valeur.slice(4, 6));
  return `${MOIS[mois - 1] ?? ''} ${valeur.slice(0, 4)}`.trim();
}

/**
 * Ligne enregistrée d'un inventaire repris (`Charge_Operation` : les lignes d'inventaire sont toutes montées en
 * sortie ; une ligne en entrée reprend ses valeurs en entrée).
 */
function ligneReprise(ligne: OperationsLignes, produits: Produits[]): Ligne {
  const produit = produits.find((p) => p.IDPRODUITS === ligne.IDPRODUITS);
  const enEntree = ligne.PRODUIT_ENTREE === true;
  const colonnes = ligne as Record<string, unknown>;
  return {
    ...ligne,
    CODE_PRODUIT: produit?.CODE_PRODUIT ?? '',
    DEGRE: texte(ligne.DEGRE),
    QTE_CONSTATEE: texte(ligne.QTE_CONSTATEE),
    QTE_PIQUETTE_CONSTATEE: texte(ligne.QTE_PIQUETTE_CONSTATEE),
    ALCOOL_CONSTATE: ligne.QTE_ALCOOL_CONSTATEE,
    MANQUANT_QTE: enEntree ? ligne.QTE_ENTREE : ligne.QTE_SORTIE,
    MANQUANT_QTE_PIQUETTE: enEntree ? ligne.QTE_PIQUETTE_ENTREE : ligne.QTE_PIQUETTE_SORTIE,
    MANQUANT_ALCOOL: enEntree ? ligne.QTE_ALCOOL_ENTREE : ligne.QTE_ALCOOL_SORTIE,
    Sel: colonnes.SAISIE_PAR_OPERATEUR === true,
  };
}

/** Ligne transmise à la validation (colonnes de OPERATIONS_LIGNES, quantités constatées de l'inventaire). */
function ligneSaisie(ligne: Ligne): LigneOperationSaisie {
  const enEntree = ligne.PRODUIT_ENTREE === true;
  return {
    ...(ligne.IDOPERATIONS_LIGNES === undefined ? {} : { IDOPERATIONS_LIGNES: ligne.IDOPERATIONS_LIGNES }),
    IDPRODUITS: ligne.IDPRODUITS,
    LIBELLE_PRODUIT: ligne.LIBELLE_PRODUIT,
    IDPRODUITS_DOUANES: ligne.IDPRODUITS_DOUANES,
    LIBELLE_PRODUIT_DOUANE: ligne.LIBELLE_PRODUIT_DOUANE,
    ID_CATEGORIE_PRODUIT: ligne.ID_CATEGORIE_PRODUIT,
    CODE_CATEGORIE_PRODUIT: ligne.CODE_CATEGORIE_PRODUIT,
    IDTYPES_DROITS: ligne.IDTYPES_DROITS,
    LIBELLE_TYPE_DROIT: ligne.LIBELLE_TYPE_DROIT,
    DROIT_CIRCULATION: ligne.DROIT_CIRCULATION,
    DROIT_SECU: ligne.DROIT_SECU,
    IDUNITES_STOCKAGES_1: ligne.IDUNITES_STOCKAGES_1,
    LIBELLE_UNITE_1: ligne.LIBELLE_UNITE_1,
    IDUNITES_STOCKAGES_2: ligne.IDUNITES_STOCKAGES_2,
    LIBELLE_UNITE_2: ligne.LIBELLE_UNITE_2,
    IDFAMILLES_PRODUITS: ligne.IDFAMILLES_PRODUITS,
    LIBELLE_FAMILLE: ligne.LIBELLE_FAMILLE,
    CAPACITE_BOUTEILLE: ligne.CAPACITE_BOUTEILLE,
    PRODUIT_ENTREE: enEntree,
    DEGRE: nombre(ligne.DEGRE),
    SAISIE_PAR_OPERATEUR: ligne.Sel === true,
    QTE_CONSTATEE: nombre(ligne.QTE_CONSTATEE),
    QTE_PIQUETTE_CONSTATEE: nombre(ligne.QTE_PIQUETTE_CONSTATEE),
    QTE_ALCOOL_CONSTATEE: nombre(ligne.ALCOOL_CONSTATE),
    ...(enEntree
      ? { QTE_ENTREE: nombre(ligne.MANQUANT_QTE), QTE_PIQUETTE_ENTREE: nombre(ligne.MANQUANT_QTE_PIQUETTE), QTE_ALCOOL_ENTREE: nombre(ligne.MANQUANT_ALCOOL) }
      : { QTE_SORTIE: nombre(ligne.MANQUANT_QTE), QTE_PIQUETTE_SORTIE: nombre(ligne.MANQUANT_QTE_PIQUETTE), QTE_ALCOOL_SORTIE: nombre(ligne.MANQUANT_ALCOOL) }),
  };
}

interface EtatFeux {
  bloquantes: string;
  alertes: string;
  detailBloquantes: string;
  detailAlertes: string;
  global: { ton: 'succes' | 'alerte' | 'danger'; libelle: string } | null;
}

function pluriel(nombreElements: number, singulier: string, plurielTexte: string): string {
  return `${formatNombre(nombreElements)} ${nombreElements > 1 ? plurielTexte : singulier}`;
}

/**
 * Feux tricolores de l'opération (`Gerer_Allumage_Feux`), avec leurs messages en info-bulle. Sans réponse du
 * contrôle (en cours ou en échec, le message de l'API est affiché), aucun feu n'est affirmé.
 */
function etatFeux(feux: FeuOperation[] | null): EtatFeux {
  if (feux === null) {
    return { bloquantes: 'Erreurs bloquantes non contrôlées', alertes: 'Alertes non contrôlées', detailBloquantes: '', detailAlertes: '', global: null };
  }
  const rouges = feux.filter((feu) => feu.niveau === 2);
  const oranges = feux.filter((feu) => feu.niveau === 1);
  let global: EtatFeux['global'] = { ton: 'succes', libelle: 'Conforme' };
  if (oranges.length > 0) global = { ton: 'alerte', libelle: 'Alerte' };
  if (rouges.length > 0) global = { ton: 'danger', libelle: 'Erreur bloquante' };
  return {
    bloquantes: rouges.length === 0 ? "Pas d'erreur bloquante" : pluriel(rouges.length, 'erreur bloquante', 'erreurs bloquantes'),
    alertes: oranges.length === 0 ? "Pas d'alerte" : pluriel(oranges.length, 'alerte', 'alertes'),
    detailBloquantes: rouges.map((feu) => feu.message).join('\n'),
    detailAlertes: oranges.map((feu) => feu.message).join('\n'),
    global,
  };
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Question d'origine reçue de l'API, sur une ou plusieurs lignes : la première est la question. */
function decouperQuestion(question: string): { question: string; detail?: string } {
  const [premiere, ...suite] = question.split(/\r?\n/);
  const detail = suite.join(' ').trim();
  return { question: premiere, detail: detail === '' ? undefined : detail };
}

export default function OperationDeManquantInventaire() {
  const [values, setValues] = useState<Record<string, string>>(valeursInitiales);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'succes' | 'erreur'>('erreur');
  const [question, setQuestion] = useState<Question | null>(null);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [sousEntrepositaires, setSousEntrepositaires] = useState<SousEntrepositaires[]>([]);
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [selection, setSelection] = useState(-1);
  const [feux, setFeux] = useState<FeuOperation[] | null>(null);
  /** Saisie commencée : l'en-tête est grisé et « Commencer la saisie » masqué (`GP_ENTETE`, `BtnOK_ENTETE`). */
  const [saisieCommencee, setSaisieCommencee] = useState(false);
  /** Inventaire repris (0 : nouvel inventaire). */
  const [idOperation, setIdOperation] = useState(0);
  const [numeroOperation, setNumeroOperation] = useState('');
  /** Opération validée : le message d'origine reste affiché, puis la page se ferme (`ferme(MaFenêtre, Vrai)`). */
  const [fermetureDemandee, setFermetureDemandee] = useState(false);
  const operations = useGateway(operationsEntetesGateway);
  const operationsLignes = useGateway(operationsLignesGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const sousEntrepositairesPort = useGateway(sousEntrepositairesGateway);
  const produitsPort = useGateway(produitsGateway);

  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  function afficherErreur(cause: unknown) {
    setTonMessage('erreur');
    setMessage(messageErreur(cause));
  }

  function afficherInfo(texteInfo: string) {
    setTonMessage('info');
    setMessage(texteInfo);
  }

  // Ouverture : sites et sous entrepositaires (`Rempli_Combi_SITES_DISTILLERIES`).
  useEffect(() => {
    sitesPort.list().then(setSites).catch(afficherErreur);
    sousEntrepositairesPort.list().then(setSousEntrepositaires).catch(afficherErreur);
  }, []);

  const site = sites.find((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const sousEntrepositaire = sousEntrepositaires.find((s) => texte(s.IDSOUS_ENTREPOSITAIRES) === values.IDSOUS_ENTREPOSITAIRES);
  const sousEntrepositairesDuSite = sousEntrepositaires.filter((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const dateInventaire = values.SaiDateHEURE_DATE ?? '';
  const heureInventaire = values.SaiDateHEURE_HEURE ?? '';
  /** `SaiDateHEURE` : « AAAA-MM-JJTHH:MM », ou la date seule sans heure saisie. */
  const dateHeure = dateInventaire === '' || heureInventaire === '' ? dateInventaire : `${dateInventaire}T${heureInventaire.slice(0, 5)}`;
  /** `DATE_MVT` transmise : sans heure, la date seule, et le contrôle allume « Heure de l'opération non valide » ([COM-R50]). */
  const dateMvt = dateHeure.includes('T') ? `${dateHeure}:00` : dateHeure;

  function operationSaisie(): OperationSaisie {
    return {
      entete: {
        ...(idOperation === 0 ? {} : { IDOPERATIONS_ENTETES: idOperation }),
        IDTYPE_OPERATION: TYPE_INVENTAIRE,
        DATE_MVT: dateMvt === '' ? undefined : dateMvt,
        DATE_DEBUT: values.SaiDATE_DEBUT || undefined,
        LIBELLE_OPERATION: values.Sai_LIBELLE_OPERATION ?? '',
        IDSITES_DISTILLERIES: identifiant(values.IDSITES_DISTILLERIES),
        LIBELLE_SITE: site?.LIBELLE,
        IDSOUS_ENTREPOSITAIRES: identifiant(values.IDSOUS_ENTREPOSITAIRES),
        LIBELLE_SOUS_ENTREPOSITAIRE: sousEntrepositaire?.LIBELLE,
      },
      lignesEntrees: [],
      lignesSorties: lignes.map(ligneSaisie),
    };
  }

  /** `controles_champs` : feux recalculés par le contrôle du serveur, sans écriture. */
  async function controler(): Promise<FeuOperation[] | null> {
    try {
      const recus = await operations.controler(operationSaisie());
      setFeux(recus);
      return recus;
    } catch (cause) {
      setFeux(null);
      afficherErreur(cause);
      return null;
    }
  }

  // À l'ouverture et à chaque changement de l'en-tête ou des lignes (sortie des champs à l'origine).
  useEffect(() => {
    const minuterie = window.setTimeout(() => void controler(), 300);
    return () => window.clearTimeout(minuterie);
  }, [values, lignes, sites, sousEntrepositaires, idOperation]);

  // L'Info d'origine est modale : la fenêtre ne se ferme qu'une fois le message lu. Ici, le message reste affiché
  // DELAI_LECTURE_MS avant la fermeture ; la minuterie est annulée si l'utilisateur quitte la page entre-temps.
  useEffect(() => {
    if (!fermetureDemandee) return undefined;
    const minuterie = window.setTimeout(() => fermer(true), DELAI_LECTURE_MS);
    return () => window.clearTimeout(minuterie);
  }, [fermetureDemandee]);

  function changerSite(valeur: string) {
    setValues((current) => ({ ...current, IDSITES_DISTILLERIES: valeur, IDSOUS_ENTREPOSITAIRES: '' }));
  }

  /** `MAJ_AAAAMM` : la date de l'inventaire devient le dernier jour du mois choisi, à 23:59. */
  function majAaaamm(annee: string, mois: string) {
    const an = Number(annee);
    const m = Number(mois);
    if (!Number.isInteger(an) || an < 1 || an > 9999 || !Number.isInteger(m) || m < 1 || m > 12) return;
    setValues((current) => ({ ...current, SaiDateHEURE_DATE: finDeMois(an, m), SaiDateHEURE_HEURE: HEURE_INVENTAIRE }));
  }

  function changerMois(valeur: string) {
    change('Cmb_Mois', valeur);
    majAaaamm(values.SaiAnnee ?? '', valeur);
  }

  function changerLigne(index: number, colonne: string, valeur: string) {
    setLignes((courantes) =>
      courantes.map((ligne, i) => {
        if (i !== index) return ligne;
        const modifiee: Ligne = { ...ligne, [colonne]: valeur };
        // `Modifie_Quantite_Constatee_Operation_Ligne` : manquant = stock − constaté.
        const stock = nombre(ligne.QTE_STOCK);
        const constate = nombre(valeur);
        if (colonne === 'QTE_CONSTATEE' && stock !== undefined && constate !== undefined) modifiee.MANQUANT_QTE = stock - constate;
        // `Modifie_Quantite_Piquette_Constatee_Operation_Ligne` : manquant piquette = stock piquette − constaté.
        const stockPiquette = nombre(ligne.QTE_PIQUETTE_STOCK);
        if (colonne === 'QTE_PIQUETTE_CONSTATEE' && stockPiquette !== undefined && constate !== undefined) modifiee.MANQUANT_QTE_PIQUETTE = stockPiquette - constate;
        return modifiee;
      }),
    );
  }

  /** `Sel` (à chaque modification) : `Modifie_SaisieParOperateur_Operation_Ligne`, puis `Fixe_Couleur_Ligne_Inventaire`. */
  function changerSel(index: number, coche: boolean) {
    setSelection(index);
    setLignes((courantes) => courantes.map((ligne, i) => (i === index ? { ...ligne, Sel: coche } : ligne)));
  }

  /** Fin de « Commencer la saisie » : en-tête grisé, bouton masqué, tableau des produits (`GP_TABLE`). */
  function commencer(lignesChargees: Ligne[]) {
    setLignes(lignesChargees);
    setSaisieCommencee(true);
  }

  /**
   * Reprise de l'inventaire existant (`Charge_Operation(nIDOPERATIONS_ENTETES, Vrai)`), relu par
   * `GET /operations_entetes/:id`. À l'origine, la lecture renvoie Faux si l'enregistrement est bloqué par un autre
   * poste ou introuvable ; ici, aucun verrou n'est posé à la relecture (DEC-26 : contrôle de version à l'écriture,
   * conflit au 409 de /valider, back du lot L2) : une relecture en échec ou sans opération vaut ce refus
   * (décision du référent, valable pour les écrans qui appellent `Charge_Operation(…, Vrai)`).
   */
  async function reprendre(id: number) {
    setQuestion(null);
    let entete: OperationsEntetes | undefined;
    try {
      const relu = await operations.get(String(id));
      entete = identifiant(relu.IDOPERATIONS_ENTETES) === id ? relu : undefined;
    } catch {
      entete = undefined;
    }
    // Règle d'origine : [OPE-R54] l'opération ne peut pas être chargée (bloquée ou introuvable) →
    // info « Opération en cours de modification sur un autre poste », puis retour.
    if (!entete) {
      afficherInfo(MESSAGE_AUTRE_POSTE);
      return;
    }
    try {
      const [toutesLignes, listeProduits] = await Promise.all([operationsLignes.list(), produitsPort.list()]);
      setIdOperation(id);
      setNumeroOperation(texte(entete.NUM_OPERATION));
      change('Sai_LIBELLE_OPERATION', texte(entete.LIBELLE_OPERATION));
      // À reprendre : ajout des produits absents de l'inventaire repris (`Ajoute_Ligne_Operation`, DEC-11).
      commencer(toutesLignes.filter((l) => l.IDOPERATIONS_ENTETES === id).map((l) => ligneReprise(l, listeProduits)));
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  /** Début d'un nouvel inventaire, après « Oui » à [OPE-R56]. */
  function debuter() {
    setQuestion(null);
    // À reprendre : une ligne par produit (« pour tout PRODUITS sur CODE_PRODUIT », `Ajoute_Ligne_Operation`,
    // produits inactifs sans stock écartés) : construction de la ligne dans la classe de ligne absente (DEC-11).
    commencer([]);
  }

  async function commencerLaSaisie() {
    setMessage('');
    // Règle d'origine : [OPE-R53] si MonOperation:IDSITES_DISTILLERIES < 1 → la liste des sites s'ouvre et le
    // traitement est interrompu (`ComboOuvre`, `RepriseSaisie`).
    if (identifiant(values.IDSITES_DISTILLERIES) < 1) {
      document.getElementById('op-site')?.focus();
      return;
    }
    const idSousEntrepositaire = identifiant(values.IDSOUS_ENTREPOSITAIRES);
    // À reprendre : libellé « aucun » (`variables.saucun`) sans sous entrepositaire, valeur absente du code fourni.
    const libelleSousEntrepositaire = idSousEntrepositaire > 0 ? texte(sousEntrepositaire?.LIBELLE) : '';
    const libelleSite = texte(site?.LIBELLE);
    let existantes: OperationsEntetes[];
    try {
      // Recherche de l'inventaire du mois : même site, même sous entrepositaire, même AAAAMM, type inventaire.
      const mois = aaaamm(dateHeure);
      existantes = (await operations.list()).filter(
        (e) =>
          e.IDTYPE_OPERATION === TYPE_INVENTAIRE &&
          identifiant(e.IDSITES_DISTILLERIES) === identifiant(values.IDSITES_DISTILLERIES) &&
          identifiant(e.IDSOUS_ENTREPOSITAIRES) === idSousEntrepositaire &&
          texte(e.AAAAMM) === mois,
      );
    } catch (cause) {
      afficherErreur(cause);
      return;
    }
    const existante = existantes[0];
    if (existante) {
      const id = identifiant(existante.IDOPERATIONS_ENTETES);
      // Règle d'origine : [OPE-R54] « Reprendre la saisie » puis échec du chargement → « Opération en cours de
      // modification sur un autre poste » (voir `reprendre`).
      // Règle d'origine : [OPE-R55] « Annuler » → retour, rien n'est fait.
      setQuestion({
        question: `Une opération de Manquant/Inventaire existe déjà pour : Le mois de : ${moisEnLettres(texte(existante.AAAAMM))} Le site apporteur :  ${libelleSite} Le sous entrepositaire :  ${libelleSousEntrepositaire} Opération N° ${texte(existante.NUM_OPERATION)} Confirmez-vous la reprise de saisie de cette opération ?`,
        onOui: () => void reprendre(id),
      });
      return;
    }
    // Règle d'origine : [OPE-R56] « Annuler » → retour, rien n'est fait.
    setQuestion({
      question: `Confirmez-vous le début d'inventaire pour : Site apporteur : ${libelleSite} Sous entrepositaire : ${libelleSousEntrepositaire}`,
      onOui: () => debuter(),
    });
  }

  function terminer(operation: OperationValidee) {
    // Message d'origine : Info("Opération de " + Minuscule(sCodeOperation) + " validée."), puis fermeture
    // (ferme(MaFenêtre, Vrai)). La fermeture attend que le message ait été lu (voir `fermetureDemandee`).
    setTonMessage('succes');
    setMessage(`Opération de ${texte(operation.entete.CODE_TYPE_MOUVEMENT).toLowerCase()} validée.`);
    setFermetureDemandee(true);
  }

  /**
   * `RAD_VALIDE` (suite) : le serveur demande la confirmation des avertissements, puis [OPE-R52] « Confirmez-vous
   * la validation de l'opération ? » (sur « Non », la saisie reprend), puis enregistre l'inventaire.
   */
  async function soumettre(drapeaux: DrapeauxValidation) {
    setQuestion(null);
    try {
      const resultat = await operations.valider({ ...operationSaisie(), ...drapeaux });
      if (resultat.statut === 'validee') {
        terminer(resultat.operation);
        return;
      }
      const suite: DrapeauxValidation =
        resultat.statut === 'avertissements_a_confirmer' ? { ...drapeaux, confirmeAvertissements: true } : { ...drapeaux, confirme: true };
      setQuestion({ ...decouperQuestion(resultat.question), onOui: () => void soumettre(suite) });
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  async function valider() {
    setMessage('');
    // Règle d'origine : [OPE-R51] si PAS FeuxTricolores.Controle_Feux(Vrai, Faux) → le traitement est interrompu :
    // un feu rouge arrête la validation. L'origine est silencieuse (bSilencieux = Vrai) et laisse les feux allumés ;
    // ici, les messages des feux rouges (ceux du contrôle du serveur, tels quels) sont affichés dans le message.
    const recus = await controler();
    if (recus === null) return;
    const rouges = recus.filter((feu) => feu.niveau === 2);
    if (rouges.length > 0) {
      afficherErreur(rouges.map((feu) => feu.message).join('\n'));
      return;
    }
    // Règle d'origine : [OPE-R52] « Confirmez-vous la validation de l'opération ? » : question posée avant
    // l'écriture, sur la réponse 409 du serveur.
    await soumettre({});
  }

  function fermerAction() {
    // `ferme` : fermeture sans validation.
    fermer(false);
  }

  function btnDetail() {
    // À reprendre : transmission des feux à « Détail des messages » (page du socle, pas un dialogue).
    navigate('detail-des-messages');
  }

  function actualiser() {
    // `Actualiser_Feux` : recalcul des feux.
    void controler();
  }

  function deverrouillerLesErreursBloquantes(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    // `Debloquer_TousFeuxRouge` puis `Gerer_Allumage_Feux` : à reprendre (feux déblocables absents du contrôle du
    // serveur) ; les feux sont recalculés.
    void controler();
  }

  const etat = etatFeux(feux);
  const moisChoisi = MOIS[Number(values.Cmb_Mois) - 1] ?? '';
  const enTete = [
    idOperation === 0 ? 'Nouvelle opération' : `Reprise de l'opération N° ${numeroOperation}`,
    site?.LIBELLE,
    formatDateHeure(dateHeure),
  ].filter((partie) => partie !== undefined && partie !== '');

  return (
    <div className="stack" data-page="operation-de-manquant-inventaire">
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">
          Accueil
        </a>
        <a href="#/historique-des-operations">
          Historique des opérations
        </a>
        <span aria-current="page">
          Opération de manquant/inventaire
        </span>
      </nav>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Opération de manquant/inventaire
          </h1>
          <p className="page-subtitle">
            Inventaire d'un site : stock théorique, quantités et degrés constatés, manquants calculés.
          </p>
        </div>
      </div>
      {/* Message et question en tête de page : visibles sans défiler, et avant les replis qui documentent les
          mêmes textes (fermés, donc masqués). */}
      <Message texte={message} ton={tonMessage} />
      {/* `Dialogue(…)` d'origine : boîte du socle au titre de la fenêtre, la question d'origine affichée comme un
          message (`.message`), « Non » (Annuler) par défaut. */}
      {question && (
        <Dialogue
          titre="Opération de manquant/inventaire"
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestion(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setQuestion(null)}>
                Non
              </Bouton>
              <Bouton variante="principal" onClick={question.onOui}>
                Oui
              </Bouton>
            </>
          }
        >
          <Message texte={question.question} ton="info" />
          {question.detail && <p>{question.detail}</p>}
        </Dialogue>
      )}
      <div className="card card--accent">
        <CarteEnTete>
          <CarteTitre>
            {`Inventaire de ${moisChoisi.toLowerCase()} ${values.SaiAnnee ?? ''}`.trim()}
          </CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>
          {enTete.join(' · ')}
        </CarteSousTitre>
      </div>
      <EtapesParcours
        libelle="Étapes de l'inventaire"
        etapes={['Période et site', 'Saisie des quantités constatées', 'Validation']}
        courante={saisieCommencee ? 1 : 0}
      />
      <Carte id="etat-controles" aria-labelledby="t-controles">
        <CarteEnTete>
          <CarteTitre id="t-controles">
            État des contrôles
          </CarteTitre>
          <CarteSousTitre>
            Feux des règles métier de l'opération
          </CarteSousTitre>
        </CarteEnTete>
        <div className="row">
          <Badge title={etat.detailBloquantes || undefined}>
            {etat.bloquantes}
          </Badge>
          <Badge title={etat.detailAlertes || undefined}>
            {etat.alertes}
          </Badge>
          {etat.global && (
            <Badge ton={etat.global.ton}>
              <span className="dot"></span>
              {etat.global.libelle}
            </Badge>
          )}
          <span className="spacer"></span>
          <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles" onClick={() => btnDetail()}>
            <Icone nom="info" />
            Détail des messages
          </a>
          <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => actualiser()}>
            <Icone nom="refresh" />
            Actualiser
          </Bouton>
          {/* « Plus d'actions » toujours ouvert : le lien reste visible (DECISIONS.md, solution de la page du socle). */}
          <details className="menu inventaire-menu" open>
            <summary className="btn btn--ghost btn--small" onClick={(event) => event.preventDefault()}>
              Plus d'actions
            </summary>
            <div className="menu__list">
              <a className="btn" href="#/operation-de-manquant-inventaire" aria-describedby="t-controles" onClick={(event) => deverrouillerLesErreursBloquantes(event)}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </div>
          </details>
        </div>
        <Aide>
          La validation est interrompue tant qu'une erreur bloquante reste allumée.
        </Aide>
      </Carte>
      <Aide>
        Les champs marqués * sont obligatoires.
      </Aide>
      <div className="grid-main">
        <Carte aria-labelledby="t-entete">
          <CarteEnTete>
            <CarteTitre id="t-entete">
              Période et site de l'inventaire
            </CarteTitre>
          </CarteEnTete>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="inv-annee">
                Année
              </Libelle>
              <Saisie id="inv-annee" inputMode="numeric" aria-required="true" disabled={saisieCommencee} value={values.SaiAnnee ?? ''} onChange={(event) => change('SaiAnnee', event.target.value)} onBlur={(event) => majAaaamm(event.target.value, values.Cmb_Mois ?? '')} />
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="inv-mois">
                Mois
              </Libelle>
              <Liste id="inv-mois" aria-required="true" disabled={saisieCommencee} value={values.Cmb_Mois ?? ''} onChange={(event) => changerMois(event.target.value)}>
                {MOIS.map((libelle, rang) => (
                  <option key={libelle} value={String(rang + 1)}>
                    {libelle}
                  </option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-date">
                Date de l'inventaire
              </Libelle>
              <Saisie id="op-date" type="date" aria-required="true" aria-describedby="op-date-aide" disabled={saisieCommencee} value={dateInventaire} onChange={(event) => change('SaiDateHEURE_DATE', event.target.value)} />
              <Aide id="op-date-aide">
                Jour et mois égaux au jour de manquant paramétré, dans un mois dont la DRM n'est pas encore déposée.
              </Aide>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-heure">
                Heure de l'inventaire
              </Libelle>
              <Saisie id="op-heure" type="time" aria-required="true" aria-describedby="op-date-aide" disabled={saisieCommencee} value={heureInventaire} onChange={(event) => change('SaiDateHEURE_HEURE', event.target.value)} />
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-libelle">
                Libellé de l'opération
              </Libelle>
              <Saisie id="op-libelle" aria-required="true" value={values.Sai_LIBELLE_OPERATION ?? ''} onChange={(event) => change('Sai_LIBELLE_OPERATION', event.target.value)} />
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-site">
                Site apporteur
              </Libelle>
              <Liste id="op-site" aria-required="true" disabled={saisieCommencee} value={values.IDSITES_DISTILLERIES ?? ''} onChange={(event) => changerSite(event.target.value)}>
                <option value="">—</option>
                {sites.map((s) => (
                  <option key={texte(s.IDSITES_DISTILLERIES)} value={texte(s.IDSITES_DISTILLERIES)}>
                    {texte(s.LIBELLE)}
                  </option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle htmlFor="op-se">
                Sous entrepositaire
              </Libelle>
              <Liste id="op-se" disabled={saisieCommencee} value={values.IDSOUS_ENTREPOSITAIRES ?? ''} onChange={(event) => change('IDSOUS_ENTREPOSITAIRES', event.target.value)}>
                <option value="">—</option>
                {sousEntrepositairesDuSite.map((s) => (
                  <option key={texte(s.IDSOUS_ENTREPOSITAIRES)} value={texte(s.IDSOUS_ENTREPOSITAIRES)}>
                    {texte(s.LIBELLE)}
                  </option>
                ))}
              </Liste>
            </Champ>
          </GrilleFormulaire>
          {!saisieCommencee && (
            <div className="row">
              <span className="spacer"></span>
              <Bouton aria-describedby="entete-aide" onClick={() => void commencerLaSaisie()}>
                <Icone nom="list" />
                Commencer la saisie
              </Bouton>
            </div>
          )}
          <Aide id="entete-aide">
            Charge, après confirmation, les produits en stock du site pour la saisie des quantités constatées ; la période et le site ne se modifient plus ensuite.
          </Aide>
        </Carte>
        <aside className="stack" aria-label="Options et messages de l'opération">
          <Carte aria-labelledby="t-options">
            <CarteEnTete>
              <CarteTitre id="t-options">
                Options
              </CarteTitre>
            </CarteEnTete>
            <Champ>
              <Libelle className="check" htmlFor="op-impression">
                <Case className="switch" id="op-impression" checked={values.Int_Impression === 'true'} onChange={(event) => change('Int_Impression', String(event.target.checked))} />
                Impression de l'opération
              </Libelle>
            </Champ>
            <Champ>
              <Libelle htmlFor="op-debut">
                Date de début
              </Libelle>
              <Saisie id="op-debut" type="date" value={values.SaiDATE_DEBUT ?? ''} onChange={(event) => change('SaiDATE_DEBUT', event.target.value)} />
            </Champ>
          </Carte>
          <details className="fold">
            <summary>
              Messages des contrôles de l'opération
            </summary>
            <div className="fold__body">
              <ul className="list">
                <li className="list__item">
                  <Badge ton="info">
                    Question
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Confirmez-vous la validation de l'opération ?
                    </strong>
                    <small>
                      Valider · avant l'enregistrement de l'inventaire
                    </small>
                  </span>
                </li>
                {[
                  ["Date de l'opération non valide", 'date absente ou incorrecte'],
                  ['D.R.M de [mois] [année] déjà déposée', "la DRM du mois de l'inventaire est déposée"],
                  ["Heure de l'opération non valide", 'heure absente ou à 00:00'],
                  ["Libellé de l'opération non saisi", 'libellé vide'],
                  ["Type de l'opération non défini", "type d'opération absent"],
                  ['Site apporteur non saisi', 'aucun site choisi'],
                  ["Aucun produit dans l'inventaire", 'aucune ligne chargée'],
                  ["Aucun produit saisi dans l'inventaire", 'lignes chargées mais aucune quantité constatée saisie'],
                  ["Jour et mois de l'opération : [JJ/MM] ne correspondent pas au paramétrage du jour et mois de manquant : [JJ/MM]", "date de l'inventaire différente du jour de manquant paramétré"],
                ].map(([libelle, cas]) => (
                  <li key={libelle} className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        {libelle}
                      </strong>
                      <small>
                        {`Ouverture, Valider · ${cas}`}
                      </small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
          <details className="fold">
            <summary>
              Messages des paramètres à l'ouverture
            </summary>
            <div className="fold__body">
              <ul className="list">
                {[
                  ['La famille doit être comprise entre 0 et 50 caractères', 'famille du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)'],
                  ['La clé doit être comprise entre 0 et 50 caractères', 'clé du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)'],
                  ['Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères', 'valeur du paramètre de plus de 255 caractères'],
                  ["Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", 'paramètre inconnu des définitions'],
                  ['Le paramètre [titre] doit être un booléen (0,1)', "paramètre booléen d'une autre valeur que 0 ou 1"],
                  ['Le paramètre [titre] doit être numérique', 'paramètre numérique non numérique'],
                  ['Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', 'trop de décimales'],
                  ['Le paramètre [titre] a comme borne minimum : [borne minimum]', 'valeur numérique ou date sous la borne minimum'],
                  ['Le paramètre [titre] a comme borne maximum : [borne maximum]', 'valeur numérique ou date au-dessus de la borne maximum'],
                  ['Le paramètre [titre] doit être une date', "paramètre date dont la valeur n'est pas une date"],
                ].map(([libelle, cas]) => (
                  <li key={libelle} className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        {libelle}
                      </strong>
                      <small>
                        {`Ouverture · ${cas}`}
                      </small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </aside>
      </div>
      <Carte id="lignes" aria-labelledby="t-lignes">
        <CarteEnTete>
          <CarteTitre id="t-lignes">
            Quantités constatées
          </CarteTitre>
          <Badge>
            {pluriel(lignes.length, 'produit', 'produits')}
          </Badge>
        </CarteEnTete>
        <Aide>
          Saisissez la quantité et le degré constatés ; le manquant est l'écart entre le stock et le constaté.
        </Aide>
        <ZoneTableau>
          <Tableau>
            <caption>
              Produits de l'inventaire : stock, constaté et manquant
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  Sélection
                </th>
                <th scope="col">
                  <span>
                    Libellé
                  </span>
                  <br />
                  <small>
                    {'Code · Famille · Capacité bouteille · Sens'}
                  </small>
                </th>
                <th scope="col">
                  <span>
                    Produit douane
                  </span>
                  <br />
                  <small>
                    Catégorie
                  </small>
                </th>
                <th scope="col">
                  <span>
                    Type de droit
                  </span>
                  <br />
                  <small>
                    {'Circulation · Sécurité sociale'}
                  </small>
                </th>
                <th scope="col" className="table__num">
                  <span>
                    Qté en stock
                  </span>
                  <br />
                  <small>
                    {'Degré en stock · Piquette en stock'}
                  </small>
                </th>
                <th scope="col" className="table__num">
                  <span>
                    Qté constatée
                  </span>
                  <br />
                  <small>
                    {'Unité · Unité de stockage 1'}
                  </small>
                </th>
                <th scope="col" className="table__num">
                  Degré constaté
                </th>
                <th scope="col" className="table__num">
                  <span>
                    Piquette constatée
                  </span>
                  <br />
                  <small>
                    {'Unité piquette · code'}
                  </small>
                </th>
                <th scope="col" className="table__num">
                  <span>
                    Manquant
                  </span>
                  <br />
                  <small>
                    Manquant piquette
                  </small>
                </th>
                <th scope="col" className="table__num">
                  <span>
                    Alcool manquant
                  </span>
                  <br />
                  <small>
                    {'En stock · Constaté'}
                  </small>
                </th>
              </tr>
            </thead>
            <tbody>
              {lignes.map((ligne, index) => {
                const produit = texte(ligne.LIBELLE_PRODUIT);
                return (
                  <tr key={`${texte(ligne.IDOPERATIONS_LIGNES)}-${index}`} className={index === selection ? 'is-selected' : undefined} aria-selected={index === selection} onClick={() => setSelection(index)}>
                    <td>
                      <Case aria-label={`Sélectionner ${produit}`} checked={ligne.Sel === true} onChange={(event) => changerSel(index, event.target.checked)} />
                    </td>
                    <td>
                      <div className="cell-main">
                        <Icone nom="tag" />
                        <span>
                          <strong>
                            {produit}
                          </strong>
                          <small>
                            {[texte(ligne.CODE_PRODUIT), texte(ligne.LIBELLE_FAMILLE), quantiteUnite(ligne.CAPACITE_BOUTEILLE, 'l'), ligne.PRODUIT_ENTREE === true ? 'entrée' : 'sortie'].join(' · ')}
                          </small>
                        </span>
                      </div>
                    </td>
                    <td>
                      <span>
                        {texte(ligne.LIBELLE_PRODUIT_DOUANE)}
                      </span>
                      <br />
                      <small className="muted">
                        {texte(ligne.CODE_CATEGORIE_PRODUIT)}
                      </small>
                    </td>
                    <td>
                      <span>
                        {texte(ligne.LIBELLE_TYPE_DROIT)}
                      </span>
                      <br />
                      <small className="muted">
                        {`${formatMontant(nombre(ligne.DROIT_CIRCULATION))} · ${formatMontant(nombre(ligne.DROIT_SECU))}`}
                      </small>
                    </td>
                    <td className="table__num">
                      <span>
                        {quantiteUnite(ligne.QTE_STOCK, ligne.LIBELLE_UNITE_1)}
                      </span>
                      <br />
                      <small className="muted">
                        {`${quantiteUnite(ligne.DEGRE_STOCK, '% vol.')} · ${quantiteUnite(ligne.QTE_PIQUETTE_STOCK, ligne.LIBELLE_UNITE_2)}`}
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Quantité constatée, ${produit}`} value={texte(ligne.QTE_CONSTATEE)} onChange={(event) => changerLigne(index, 'QTE_CONSTATEE', event.target.value)} />
                      <br />
                      <small className="muted">
                        {`${texte(ligne.LIBELLE_UNITE_1)} · ${texte(ligne.CODE_UNITE_1)}`}
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Degré d'alcool constaté en % vol., ${produit}`} value={texte(ligne.DEGRE)} onChange={(event) => changerLigne(index, 'DEGRE', event.target.value)} />
                    </td>
                    <td className="table__num">
                      {/* `QTE_PIQUETTE_CONSTATEE` (entrée dans le champ) : sans unité piquette, la saisie est refusée. */}
                      <Saisie inputMode="decimal" aria-label={`Quantité piquette constatée, ${produit}`} disabled={identifiant(ligne.IDUNITES_STOCKAGES_2) < 1} value={texte(ligne.QTE_PIQUETTE_CONSTATEE)} onChange={(event) => changerLigne(index, 'QTE_PIQUETTE_CONSTATEE', event.target.value)} />
                      <br />
                      <small className="muted">
                        {`${texte(ligne.LIBELLE_UNITE_2)} · ${texte(ligne.CODE_UNITE_2)}`}
                      </small>
                    </td>
                    <td className="table__num">
                      <strong>
                        {quantiteUnite(ligne.MANQUANT_QTE, ligne.LIBELLE_UNITE_1)}
                      </strong>
                      <br />
                      <small className="muted">
                        {`piquette ${quantiteUnite(ligne.MANQUANT_QTE_PIQUETTE, ligne.LIBELLE_UNITE_2)}`}
                      </small>
                    </td>
                    <td className="table__num">
                      <strong>
                        {alcoolPuissance(ligne.MANQUANT_ALCOOL)}
                      </strong>
                      <br />
                      <small className="muted">
                        {`${formatNombre(nombre(ligne.ALCOOL_STOCk), 2)} · ${formatNombre(nombre(ligne.ALCOOL_CONSTATE), 2)}`}
                      </small>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
      </Carte>
      <CartePied>
        <span className="muted">
          Produits
        </span>
        <Montant>
          {formatNombre(lignes.length)}
        </Montant>
        <span className="spacer"></span>
        <Bouton variante="principal" disabled={fermetureDemandee} onClick={() => void valider()}>
          <Icone nom="check" />
          Valider l'inventaire
        </Bouton>
        <Bouton onClick={() => fermerAction()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
