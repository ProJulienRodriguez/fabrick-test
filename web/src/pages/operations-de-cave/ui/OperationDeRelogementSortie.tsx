// Écran de la page Opération de relogement sortie : balisage de la maquette (prototype modernisé), branché.
import { useEffect, useState, type KeyboardEvent } from 'react';
import {
  operationsEntetesGateway,
  type FeuOperation,
  type LigneOperationSaisie,
  type OperationSaisie,
  type OperationValidee,
} from '../../../entities/operations-entetes';
import { operationsLignesGateway, type OperationsLignes } from '../../../entities/operations-lignes';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway, type SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { useGateway } from '../../../shared/di';
import { fermer, navigate, useValeursDialogue } from '../../../shared/router';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Champ, GrilleFormulaire, Icone, Libelle, Liste, Montant, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import { EnTetePage, FilArianePage, Message, QuestionOuiNon, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';

/**
 * Écran d'origine Opération de relogement sortie (`operation-de-relogement-sortie`), lot L2 — Opérations de cave.
 *
 * Valeurs d'ouverture de l'écran d'origine : `IDOPERATIONS_ENTETES` (0 : création, sinon modification),
 * lues par `useValeursDialogue` ; ouverte par son adresse, la page est en création.
 *
 * Règles d'origine (contrôle de l'opération, `Cl_Operation_Generique.Controle_Operation`) : portées par le
 * serveur (`POST /operations_entetes/controler` et `/valider`, CONTRAT-LOT.md) ; l'écran affiche les feux
 * et le message de l'API tel quel. Celles qui concernent un relogement sortie (type d'opération 10,
 * `nOperation_Relogement_Sortie`) :
 * - [COM-R48] « Date de l'opération non valide » ; [COM-R49] « D.R.M de [mois] [année] déjà déposée » ;
 *   [COM-R50] « Heure de l'opération non valide » ; [COM-R51] « Libelle de l'opération non saisi » ;
 *   [COM-R52] « Type de l'opération non défini » ; [COM-R53] « Site apporteur non saisi » ;
 * - [COM-R93] « Présence de produits en entrée non autorisé en relogement sortie » ;
 *   [COM-R94] « Aucun produits en sortie » ; [COM-R95] « Site apporteur de destination non saisi » ;
 *   [COM-R96] « Site apporteur de destination identique à celui d'origine » ;
 *   [COM-R97] « Sous entrepositaire : '[code]' différent du sous entrepositaire externe : '[code externe]' »
 *   (codes transmis par l'écran : `CODE_SOUS_ENTREPOSITAIRE`, `CODE_SOUS_ENTREPOSITAIRE_EXTERNE`) ;
 *   [COM-R98] « Numéro de timbre non saisi » et [COM-R99] « Numéro d'accompagnement non saisi »
 *   (ni timbre ni n° d'accompagnement).
 * Les règles [COM-R54] à [COM-R92] et [COM-R100] à [COM-R106] portent sur les autres types d'opération : le
 * même contrôle serveur les applique, elles ne peuvent pas se déclencher sur un relogement sortie.
 * Lecture des paramètres ([COM-R3], [COM-R4], [COM-R5], [COM-R11]) et suppression de l'opération modifiée
 * ([COM-R107], [COM-R108], [COM-R6]) : serveur, à la validation.
 *
 * À reprendre :
 * - sélection des produits (« Ajouter un produit » › liste des produits, `Menu_PRODUITS_Modal`) : la page
 *   « Liste des produits » (lot L14) ne rend pas encore la sélection à son appelant ; la construction de la
 *   ligne (`Ajoute_Ligne_Operation`, `Renvoyer_Ligne_Operation`) est dans la classe de ligne, dont le code
 *   est absent (DEC-11).
 * - recalcul de l'alcool puissance, du degré, de la quantité, du volume et du stock d'une ligne
 *   (`MAJ_ALCOOL_PUISSANCE`, `MAJ_DEGRE`, `MAJ_QTE`, `MAJ_STOCK`, `Modifie_volume_Operation_Ligne`) :
 *   classe de ligne absente (DEC-11).
 * - valeur proposée de « Génération du relogement entrée » au choix du site de destination
 *   (`MonOperation:GENERATION_RELOGEMENT_ENTREE`) : classe absente (DEC-11) ; la génération elle-même n'est
 *   pas encore faite par le serveur (CONTRAT-LOT.md, « Pas encore fait »). L'écran transmet l'interrupteur.
 * - impression automatique (`Int_Impression`, paramètre « OpImpAuto ») : lecture du paramètre et impression
 *   non disponibles au contrat.
 * - « Déverrouiller les erreurs bloquantes » (`Debloquer_TousFeuxRouge`) : le contrôle du serveur ne renvoie
 *   pas les feux déblocables ; l'action recalcule les feux.
 * - « Détail des messages » : la page du socle ne reçoit ses messages qu'ouverte en dialogue.
 * - après la validation d'une création, l'origine rouvre une nouvelle opération (`RAD_FERME`, fenêtre MDI) ;
 *   la page se ferme (DEC-30).
 * - modification : paramètre `bSansEnregistrement_Operation_Supprimé` sans équivalent au contrat.
 * - quantité piquette sans unité piquette (`QTE_PIQUETTE` › Entrée dans le champ, `IDUNITES_STOCKAGES_2 < 1`) :
 *   la saisie est refusée (champ en lecture seule).
 */

/** Type d'opération « relogement sortie » (constante `nOperation_Relogement_Sortie`, CONTRAT-LOT.md). */
const TYPE_RELOGEMENT_SORTIE = 10;

type Ligne = Record<string, unknown>;

interface Question {
  question: string;
  detail?: string;
  danger?: boolean;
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
  const saisi = texte(valeur).trim().replace(',', '.');
  if (saisi === '') return undefined;
  const lu = Number(saisi);
  return Number.isFinite(lu) ? lu : undefined;
}

/** Identifiant d'une liste : 0 sans choix (liaison à 0, enregistrée NULL par le serveur). */
function identifiant(valeur: unknown): number {
  return nombre(valeur) ?? 0;
}

function valeurNombre(valeur: unknown, decimales?: number): string {
  return formatNombre(typeof valeur === 'number' ? valeur : nombre(valeur), decimales);
}

function valeurMontant(valeur: unknown): string {
  return formatMontant(typeof valeur === 'number' ? valeur : nombre(valeur));
}

/** Date et heure du jour, au format « AAAA-MM-JJTHH:MM » : `gdate + HeureSys()` à l'origine. */
function maintenant(): string {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

/** Le champ date-heure d'origine `SaiDateHEURE` est saisi en deux parties, date et heure. */
function partiesDateHeure(dateHeure: string): Record<string, string> {
  return { SaiDateHEURE_DATE: dateHeure.slice(0, 10), SaiDateHEURE_HEURE: dateHeure.slice(11, 16) };
}

function valeursInitiales(): Record<string, string> {
  const dateHeure = maintenant();
  // Déclarations globales : SaiDateHEURE et SaiDATE_DEBUT valent la date-heure du jour ;
  // Int_GENERATION_RELOGEMENT_ENTREE = Faux.
  return {
    ...partiesDateHeure(dateHeure),
    SaiDATE_DEBUT: dateHeure.slice(0, 10),
    Int_Impression: 'false',
    Int_GENERATION_RELOGEMENT_ENTREE: 'false',
  };
}

/** Date-heure recomposée ; vide sans date. Une heure vide vaut 00:00 (refusée par [COM-R50]). */
function dateHeureSaisie(values: Record<string, string>): string {
  const date = values.SaiDateHEURE_DATE ?? '';
  if (date === '') return '';
  const heure = values.SaiDateHEURE_HEURE ?? '';
  return `${date}T${heure === '' ? '00:00' : heure}`;
}

/** Date de l'opération pour l'API (secondes ajoutées) ; absente si vide. */
function dateMouvement(saisie: string | undefined): string | undefined {
  if (!saisie) return undefined;
  return saisie.length === 16 ? `${saisie}:00` : saisie;
}

/** Ligne de sortie transmise à la validation (colonnes de OPERATIONS_LIGNES). */
function ligneSaisie(ligne: Ligne): LigneOperationSaisie {
  return {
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
    // Ajouter_Selection : Ajoute_Ligne_Operation(nIDProduit, Faux, …) — toujours un produit en sortie.
    PRODUIT_ENTREE: false,
    DEGRE: nombre(ligne.DEGRE),
    QTE_SORTIE: nombre(ligne.QTE),
    QTE_PIQUETTE_SORTIE: nombre(ligne.QTE_PIQUETTE),
    QTE_ALCOOL_SORTIE: nombre(ligne.ALCOOL_PUISSANCE),
    VOLUME: nombre(ligne.VOLUME),
  };
}

/**
 * Ligne enregistrée affichée dans le tableau (`Charge_operation`) : quantités de sortie.
 * Déduction : l'alcool puissance d'une ligne de sortie est sa quantité d'alcool en sortie.
 */
function ligneAffichee(ligne: OperationsLignes, produits: Produits[]): Ligne {
  const produit = produits.find((p) => p.IDPRODUITS === ligne.IDPRODUITS);
  return {
    ...ligne,
    CODE_PRODUIT: produit?.CODE_PRODUIT ?? '',
    QTE: texte(ligne.QTE_SORTIE),
    QTE_PIQUETTE: texte(ligne.QTE_PIQUETTE_SORTIE),
    DEGRE: texte(ligne.DEGRE),
    VOLUME: texte(ligne.VOLUME),
    ALCOOL_PUISSANCE: ligne.QTE_ALCOOL_SORTIE,
  };
}

interface EtatFeux {
  bloquantes: string;
  alertes: string;
  detailBloquantes: string;
  detailAlertes: string;
  /** Feu le plus grave ; `null` tant que le contrôle n'a pas répondu. */
  global: { ton: 'succes' | 'alerte' | 'danger'; libelle: string } | null;
}

function pluriel(nombreElements: number, singulier: string, plurielTexte: string): string {
  return `${formatNombre(nombreElements)} ${nombreElements > 1 ? plurielTexte : singulier}`;
}

/** Feux tricolores de l'opération (`Gerer_Allumage_Feux`), avec leurs messages en info-bulle. */
function etatFeux(feux: FeuOperation[] | null): EtatFeux {
  // Sans réponse du contrôle (en cours ou en échec, message de l'API affiché) : aucun feu n'est affirmé.
  if (feux === null) {
    return { bloquantes: 'Erreurs bloquantes non contrôlées', alertes: 'Alertes non contrôlées', detailBloquantes: '', detailAlertes: '', global: null };
  }
  const rouges = (feux ?? []).filter((feu) => feu.niveau === 2);
  const oranges = (feux ?? []).filter((feu) => feu.niveau === 1);
  let global: EtatFeux['global'] = null;
  if (feux !== null) {
    global = { ton: 'succes', libelle: 'Conforme' };
    if (oranges.length > 0) global = { ton: 'alerte', libelle: 'Alerte' };
    if (rouges.length > 0) global = { ton: 'danger', libelle: 'Erreur bloquante' };
  }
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

function sansLigne(lignes: Ligne[], index: number): Ligne[] {
  return lignes.filter((_, i) => i !== index);
}

/** Messages des contrôles d'un relogement sortie (maquette de l'écran), affichés repliés. */
const MESSAGES_CONTROLES: Array<{ texte: string; quand: string }> = [
  { texte: "Date de l'opération non valide", quand: 'date absente ou incorrecte' },
  { texte: 'D.R.M de [mois] [année] déjà déposée', quand: "la DRM du mois de l'opération est déposée" },
  { texte: "Heure de l'opération non valide", quand: 'heure absente ou à 00:00' },
  { texte: "Libellé de l'opération non saisi", quand: 'libellé vide' },
  { texte: "Type de l'opération non défini", quand: "type d'opération absent" },
  { texte: 'Site apporteur non saisi', quand: 'aucun site de sortie choisi' },
  { texte: 'Présence de produits en entrée non autorisée en relogement sortie', quand: 'une ligne en entrée' },
  { texte: 'Aucun produit en sortie', quand: 'aucune ligne en sortie' },
  { texte: 'Site apporteur de destination non saisi', quand: 'aucun site de destination choisi' },
  { texte: "Site apporteur de destination identique à celui d'origine", quand: 'même site et même sous-entrepositaire des deux côtés' },
  {
    texte: "Sous entrepositaire : '[code]' différent du sous entrepositaire externe : '[code externe]'",
    quand: 'codes de sous-entrepositaire différents entre sortie et destination',
  },
  { texte: 'Numéro de timbre non saisi', quand: 'ni timbre ni numéro d\'accompagnement' },
  { texte: "Numéro d'accompagnement non saisi", quand: "ni timbre ni numéro d'accompagnement" },
];

/** Messages des paramètres lus à l'ouverture ([COM-R3], [COM-R4], [COM-R5] et contrôles des valeurs). */
const MESSAGES_PARAMETRES: Array<{ texte: string; quand: string }> = [
  {
    texte: 'La famille doit être comprise entre 0 et 50 caractères',
    quand: 'famille du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)',
  },
  {
    texte: 'La clé doit être comprise entre 0 et 50 caractères',
    quand: 'clé du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)',
  },
  {
    texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères',
    quand: 'valeur du paramètre de plus de 255 caractères',
  },
  { texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", quand: 'paramètre inconnu des définitions' },
  { texte: 'Le paramètre [titre] doit être un booléen (0,1)', quand: "paramètre booléen d'une autre valeur que 0 ou 1" },
  { texte: 'Le paramètre [titre] doit être numérique', quand: 'paramètre numérique non numérique' },
  { texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', quand: 'trop de décimales' },
  { texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', quand: 'valeur numérique ou date sous la borne minimum' },
  { texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', quand: 'valeur numérique ou date au-dessus de la borne maximum' },
  { texte: 'Le paramètre [titre] doit être une date', quand: "paramètre date dont la valeur n'est pas une date" },
];

export default function OperationDeRelogementSortie() {
  const [values, setValues] = useState<Record<string, string>>(valeursInitiales);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'succes' | 'erreur'>('erreur');
  const [question, setQuestion] = useState<Question | null>(null);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [sousEntrepositaires, setSousEntrepositaires] = useState<SousEntrepositaires[]>([]);
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [selection, setSelection] = useState(-1);
  const [feux, setFeux] = useState<FeuOperation[] | null>(null);
  const operations = useGateway(operationsEntetesGateway);
  const operationsLignes = useGateway(operationsLignesGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const sousEntrepositairesPort = useGateway(sousEntrepositairesGateway);
  const produitsPort = useGateway(produitsGateway);
  const ouverture = useValeursDialogue();
  /** Opération modifiée (0 : création), paramètre `nIDOPERATIONS_ENTETES` de l'origine. */
  const idOperation = identifiant(ouverture.IDOPERATIONS_ENTETES);

  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  function afficherErreur(cause: unknown) {
    setTonMessage('erreur');
    setMessage(messageErreur(cause));
  }

  // Ouverture : listes des sites apporteurs et sous entrepositaires (`Rempli_Combi_SITES_DISTILLERIES`).
  useEffect(() => {
    sitesPort.list().then(setSites).catch(afficherErreur);
    sousEntrepositairesPort.list().then(setSousEntrepositaires).catch(afficherErreur);
  }, []);

  // Ouverture en modification (`Charge_operation`) : en-tête, sites de sortie et de destination, lignes.
  useEffect(() => {
    if (idOperation === 0) return;
    Promise.all([operations.list(), operationsLignes.list(), produitsPort.list()])
      .then(([entetes, toutesLignes, produits]) => {
        const entete = entetes.find((e) => e.IDOPERATIONS_ENTETES === idOperation);
        if (!entete) return;
        setValues((current) => ({
          ...current,
          Sai_LIBELLE_OPERATION: texte(entete.LIBELLE_OPERATION),
          SaiDATE_DEBUT: texte(entete.DATE_DEBUT).slice(0, 10),
          ...partiesDateHeure(texte(entete.DATE_MVT).slice(0, 16)),
          IDSITES_DISTILLERIES: texte(entete.IDSITES_DISTILLERIES),
          IDSOUS_ENTREPOSITAIRES: texte(entete.IDSOUS_ENTREPOSITAIRES),
          IDSITES_DISTILLERIES_EXTERNE: texte(entete.IDSITES_DISTILLERIES_EXTERNE),
          IDSOUS_ENTREPOSITAIRES_EXTERNE: texte(entete.IDSOUS_ENTREPOSITAIRES_EXTERNE),
          NUM_TIMBRE: texte(entete.NUM_TIMBRE),
          NUM_DOC_ACCOMPAGNEMENT: texte(entete.NUM_DOC_ACCOMPAGNEMENT),
        }));
        setLignes(toutesLignes.filter((l) => l.IDOPERATIONS_ENTETES === idOperation).map((l) => ligneAffichee(l, produits)));
      })
      .catch(afficherErreur);
  }, [idOperation]);

  const site = sites.find((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const siteDestination = sites.find((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES_EXTERNE);
  const sousEntrepositaire = sousEntrepositaires.find((s) => texte(s.IDSOUS_ENTREPOSITAIRES) === values.IDSOUS_ENTREPOSITAIRES);
  const sousEntrepositaireDestination = sousEntrepositaires.find(
    (s) => texte(s.IDSOUS_ENTREPOSITAIRES) === values.IDSOUS_ENTREPOSITAIRES_EXTERNE,
  );
  // Sous entrepositaires du site choisi (filtre « IDSITES_DISTILLERIES = site » de MC_SITE_SOUS_ENTREPOSITAIRE).
  const sousEntrepositairesDuSite = sousEntrepositaires.filter((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const sousEntrepositairesDuSiteDestination = sousEntrepositaires.filter(
    (s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES_EXTERNE,
  );

  function operationSaisie(): OperationSaisie {
    return {
      entete: {
        ...(idOperation === 0 ? {} : { IDOPERATIONS_ENTETES: idOperation }),
        IDTYPE_OPERATION: TYPE_RELOGEMENT_SORTIE,
        DATE_MVT: dateMouvement(dateHeureSaisie(values)),
        DATE_DEBUT: values.SaiDATE_DEBUT || undefined,
        LIBELLE_OPERATION: values.Sai_LIBELLE_OPERATION ?? '',
        // ModèleDeChamps1 : site et sous entrepositaire de sortie (origine).
        IDSITES_DISTILLERIES: identifiant(values.IDSITES_DISTILLERIES),
        LIBELLE_SITE: site?.LIBELLE,
        IDSOUS_ENTREPOSITAIRES: identifiant(values.IDSOUS_ENTREPOSITAIRES),
        LIBELLE_SOUS_ENTREPOSITAIRE: sousEntrepositaire?.LIBELLE,
        // ModèleDeChamps2 : site et sous entrepositaire de destination (colonnes _EXTERNE de l'en-tête).
        IDSITES_DISTILLERIES_EXTERNE: identifiant(values.IDSITES_DISTILLERIES_EXTERNE),
        LIBELLE_SITE_EXTERNE: siteDestination?.LIBELLE,
        IDSOUS_ENTREPOSITAIRES_EXTERNE: identifiant(values.IDSOUS_ENTREPOSITAIRES_EXTERNE),
        LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE: sousEntrepositaireDestination?.LIBELLE,
        NUM_TIMBRE: values.NUM_TIMBRE ?? '',
        NUM_DOC_ACCOMPAGNEMENT: values.NUM_DOC_ACCOMPAGNEMENT ?? '',
      },
      // Un relogement sortie n'a que des produits en sortie.
      lignesEntrees: [],
      lignesSorties: lignes.map(ligneSaisie),
      // [COM-R97] : codes des sous entrepositaires de sortie et de destination, valeurs de l'écran.
      CODE_SOUS_ENTREPOSITAIRE: sousEntrepositaire?.CODE_SOUS_ENTREPOSITAIRE ?? '',
      CODE_SOUS_ENTREPOSITAIRE_EXTERNE: sousEntrepositaireDestination?.CODE_SOUS_ENTREPOSITAIRE ?? '',
      // Int_GENERATION_RELOGEMENT_ENTREE › MonOperation:GENERATION_RELOGEMENT_ENTREE.
      GENERATION_RELOGEMENT_ENTREE: values.Int_GENERATION_RELOGEMENT_ENTREE === 'true',
    };
  }

  /** `controles_champs` : feux recalculés par le contrôle du serveur, sans écriture. */
  async function controler() {
    try {
      setFeux(await operations.controler(operationSaisie()));
    } catch (cause) {
      setFeux(null);
      afficherErreur(cause);
    }
  }

  // À l'ouverture et à chaque changement de l'en-tête ou des lignes (sortie des champs à l'origine).
  useEffect(() => {
    const minuterie = window.setTimeout(() => void controler(), 300);
    return () => window.clearTimeout(minuterie);
  }, [values, lignes, sites, sousEntrepositaires]);

  function changerSite(champSite: string, champSousEntrepositaire: string, valeur: string) {
    // Le site rechargé, la liste des sous entrepositaires est celle du nouveau site.
    setValues((current) => ({ ...current, [champSite]: valeur, [champSousEntrepositaire]: '' }));
  }

  function changerLigne(index: number, colonne: string, valeur: string) {
    setLignes((courantes) => courantes.map((ligne, i) => (i === index ? { ...ligne, [colonne]: valeur } : ligne)));
  }

  function selectionnerAuClavier(event: KeyboardEvent<HTMLTableRowElement>, index: number) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelection(index);
    }
  }

  function ajouter() {
    // À reprendre : appel Ajouter_Selection — la liste des produits (lot L14) ne rend pas encore les
    // produits choisis ; ajout des lignes en sortie puis contrôle des feux au retour.
    navigate('liste-des-produits');
  }

  function retirerLigne(index: number) {
    setQuestion(null);
    setLignes((courantes) => sansLigne(courantes, index));
    setSelection(-1);
  }

  function enlever() {
    // `Supprimer_Selection` : sans ligne sélectionnée (TableSelect < 1), rien n'est fait.
    if (selection < 0 || selection >= lignes.length) return;
    const ligne = lignes[selection];
    const index = selection;
    // Règle d'origine : [OPE-R57] « Confirmez-vous la suppression de la ligne N° : %1 Produit : %2 Quantité : %3 » ;
    // « Annuler » ne fait rien.
    setQuestion({
      question: `Confirmez-vous la suppression de la ligne N° : ${index + 1} Produit : ${texte(ligne.CODE_PRODUIT)} Quantité : ${texte(ligne.QTE)}`,
      danger: true,
      onOui: () => retirerLigne(index),
    });
  }

  function terminer(operation: OperationValidee) {
    // Message d'origine : Info("Opération de " + Minuscule(sCodeOperation) + " validée."), puis fermeture.
    setTonMessage('succes');
    setMessage(`Opération de ${texte(operation.entete.CODE_TYPE_MOUVEMENT).toLowerCase()} validée.`);
    fermer(true);
  }

  /**
   * `RAD_VALIDE` : le serveur contrôle les feux ([OPE-R58] : un feu rouge refuse, message du premier feu),
   * demande la confirmation des avertissements, puis [OPE-R59] « Confirmez-vous la validation de
   * l'opération ? » ; en modification, [OPE-R60] il supprime l'opération (stocks remis) avant de la
   * réenregistrer ([COM-R107], [COM-R108]).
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
      // Sur « Non » (« Annuler » à l'origine), la saisie reprend.
      setQuestion({ ...decouperQuestion(resultat.question), onOui: () => void soumettre(suite) });
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  function valider() {
    setMessage('');
    void soumettre({});
  }

  function fermerAction() {
    // Fermer : ferme(MaFenêtre, Faux).
    fermer();
  }

  function btnDetail() {
    // À reprendre : transmission des feux à « Détail des messages » (page du socle, pas un dialogue).
    navigate('detail-des-messages');
  }

  function actualiser() {
    // `Actualiser_Feux` : recalcul des feux.
    void controler();
  }

  function deverrouillerLesErreursBloquantes() {
    // À reprendre : `Debloquer_TousFeuxRouge` (feux déblocables absents du contrôle du serveur) ; les feux
    // sont recalculés (`Gerer_Allumage_Feux`).
    void controler();
  }

  const etat = etatFeux(feux);
  const trajet = [site?.LIBELLE ? `de ${site.LIBELLE}` : '', siteDestination?.LIBELLE ? `vers ${siteDestination.LIBELLE}` : '']
    .filter((p) => p !== '')
    .join(' ');
  const enTete = [idOperation === 0 ? 'Nouvelle opération' : "Modification de l'opération", trajet, formatDateHeure(dateHeureSaisie(values))].filter(
    (partie) => partie !== undefined && partie !== '',
  );

  return (
    <div className="stack" data-page="operation-de-relogement-sortie">
      <FilArianePage
        etapes={[
          { libelle: 'Accueil', route: 'ecran-principal' },
          { libelle: 'Historique des opérations', route: 'historique-des-operations' },
          { libelle: 'Opération de relogement sortie' },
        ]}
      />
      <EnTetePage
        titre="Opération de relogement sortie"
        sousTitre="Envoi de produits vers un autre site ou sous-entrepositaire : site de destination, document d'accompagnement et lignes en sortie."
      />
      <div className="card card--accent">
        <CarteEnTete>
          <CarteTitre>Relogement sortie</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{enTete.join(' · ')}</CarteSousTitre>
      </div>
      <Carte id="etat-controles" aria-labelledby="t-controles">
        <CarteEnTete>
          <CarteTitre id="t-controles">État des contrôles</CarteTitre>
          <CarteSousTitre>Feux des règles métier de l'opération</CarteSousTitre>
        </CarteEnTete>
        <div className="row">
          <Badge title={etat.detailBloquantes || undefined}>{etat.bloquantes}</Badge>
          <Badge title={etat.detailAlertes || undefined}>{etat.alertes}</Badge>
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
          <details className="menu">
            <summary className="btn btn--ghost btn--small">Plus d'actions</summary>
            <div className="menu__list">
              <a className="btn" href="#/operation-de-relogement-sortie" aria-describedby="t-controles" onClick={() => deverrouillerLesErreursBloquantes()}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </div>
          </details>
        </div>
      </Carte>
      <Aide>Les champs marqués * sont obligatoires.</Aide>
      <div className="grid-main">
        <Carte aria-labelledby="t-entete">
          <CarteEnTete>
            <CarteTitre id="t-entete">En-tête de l'opération</CarteTitre>
          </CarteEnTete>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="op-date">
                Date de l'opération
              </Libelle>
              <Saisie id="op-date" type="date" aria-required="true" aria-describedby="op-date-aide" value={values.SaiDateHEURE_DATE ?? ''} onChange={(event) => change('SaiDateHEURE_DATE', event.target.value)} />
              <Aide id="op-date-aide">Date et heure valides, dans un mois dont la DRM n'est pas encore déposée.</Aide>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-heure">
                Heure de l'opération
              </Libelle>
              <Saisie id="op-heure" type="time" aria-required="true" aria-describedby="op-date-aide" value={values.SaiDateHEURE_HEURE ?? ''} onChange={(event) => change('SaiDateHEURE_HEURE', event.target.value)} />
            </Champ>
            <Champ pleineLargeur>
              <Libelle obligatoire htmlFor="op-libelle">
                Libellé de l'opération
              </Libelle>
              <Saisie id="op-libelle" aria-required="true" value={values.Sai_LIBELLE_OPERATION ?? ''} onChange={(event) => change('Sai_LIBELLE_OPERATION', event.target.value)} />
            </Champ>
            <div className="form-section">Site de sortie (origine)</div>
            <Champ>
              <Libelle obligatoire htmlFor="op-site">
                Site apporteur sortie
              </Libelle>
              <Liste id="op-site" aria-required="true" value={values.IDSITES_DISTILLERIES ?? ''} onChange={(event) => changerSite('IDSITES_DISTILLERIES', 'IDSOUS_ENTREPOSITAIRES', event.target.value)}>
                <option value="">—</option>
                {sites.map((s) => (
                  <option key={texte(s.IDSITES_DISTILLERIES)} value={texte(s.IDSITES_DISTILLERIES)}>
                    {texte(s.LIBELLE)}
                  </option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle htmlFor="op-se">Sous entrepositaire sortie</Libelle>
              <Liste id="op-se" value={values.IDSOUS_ENTREPOSITAIRES ?? ''} onChange={(event) => change('IDSOUS_ENTREPOSITAIRES', event.target.value)}>
                <option value="">—</option>
                {sousEntrepositairesDuSite.map((s) => (
                  <option key={texte(s.IDSOUS_ENTREPOSITAIRES)} value={texte(s.IDSOUS_ENTREPOSITAIRES)}>
                    {`${texte(s.CODE_SOUS_ENTREPOSITAIRE)} · ${texte(s.LIBELLE)}`}
                  </option>
                ))}
              </Liste>
            </Champ>
            <div className="form-section">Site de destination</div>
            <Champ>
              <Libelle obligatoire htmlFor="op-site-ext">
                Site apporteur destination
              </Libelle>
              <Liste
                id="op-site-ext"
                aria-required="true"
                aria-describedby="op-site-ext-aide"
                value={values.IDSITES_DISTILLERIES_EXTERNE ?? ''}
                onChange={(event) => changerSite('IDSITES_DISTILLERIES_EXTERNE', 'IDSOUS_ENTREPOSITAIRES_EXTERNE', event.target.value)}
              >
                <option value="">—</option>
                {sites.map((s) => (
                  <option key={texte(s.IDSITES_DISTILLERIES)} value={texte(s.IDSITES_DISTILLERIES)}>
                    {texte(s.LIBELLE)}
                  </option>
                ))}
              </Liste>
              <Aide id="op-site-ext-aide">Différent du site de sortie ; le sous-entrepositaire doit avoir le même code des deux côtés.</Aide>
            </Champ>
            <Champ>
              <Libelle htmlFor="op-se-ext">Sous entrepositaire destination</Libelle>
              <Liste id="op-se-ext" value={values.IDSOUS_ENTREPOSITAIRES_EXTERNE ?? ''} onChange={(event) => change('IDSOUS_ENTREPOSITAIRES_EXTERNE', event.target.value)}>
                <option value="">—</option>
                {sousEntrepositairesDuSiteDestination.map((s) => (
                  <option key={texte(s.IDSOUS_ENTREPOSITAIRES)} value={texte(s.IDSOUS_ENTREPOSITAIRES)}>
                    {`${texte(s.CODE_SOUS_ENTREPOSITAIRE)} · ${texte(s.LIBELLE)}`}
                  </option>
                ))}
              </Liste>
            </Champ>
            <Champ pleineLargeur>
              <Libelle className="check" htmlFor="op-gen-entree">
                <Case
                  className="switch"
                  id="op-gen-entree"
                  checked={values.Int_GENERATION_RELOGEMENT_ENTREE === 'true'}
                  onChange={(event) => change('Int_GENERATION_RELOGEMENT_ENTREE', String(event.target.checked))}
                />
                Génération du relogement entrée
              </Libelle>
            </Champ>
            <div className="form-section">Document d'accompagnement</div>
            <Champ>
              <Libelle htmlFor="op-timbre">Numéro de timbre</Libelle>
              <Saisie id="op-timbre" aria-describedby="op-doc-aide" value={values.NUM_TIMBRE ?? ''} onChange={(event) => change('NUM_TIMBRE', event.target.value)} />
            </Champ>
            <Champ>
              <Libelle htmlFor="op-dae">Numéro d'accompagnement</Libelle>
              <Saisie id="op-dae" aria-describedby="op-doc-aide" value={values.NUM_DOC_ACCOMPAGNEMENT ?? ''} onChange={(event) => change('NUM_DOC_ACCOMPAGNEMENT', event.target.value)} />
            </Champ>
            <Aide className="field--full" id="op-doc-aide">
              Au moins l'un des deux est obligatoire : numéro de timbre ou numéro d'accompagnement.
            </Aide>
          </GrilleFormulaire>
        </Carte>
        <aside className="stack" aria-label="Options et messages de l'opération">
          <Carte aria-labelledby="t-options">
            <CarteEnTete>
              <CarteTitre id="t-options">Options</CarteTitre>
            </CarteEnTete>
            <Champ>
              <Libelle className="check" htmlFor="op-impression">
                <Case className="switch" id="op-impression" checked={values.Int_Impression === 'true'} onChange={(event) => change('Int_Impression', String(event.target.checked))} />
                Impression de l'opération
              </Libelle>
            </Champ>
            <Champ>
              <Libelle htmlFor="op-debut">Date de début</Libelle>
              <Saisie id="op-debut" type="date" value={values.SaiDATE_DEBUT ?? ''} onChange={(event) => change('SaiDATE_DEBUT', event.target.value)} />
            </Champ>
          </Carte>
          <details className="fold">
            <summary>Messages des contrôles de l'opération</summary>
            <div className="fold__body">
              <ul className="list">
                <li className="list__item">
                  <Badge ton="info">Question</Badge>
                  <span className="list__main">
                    <strong>Confirmez-vous la suppression de la ligne N° : [n°] Produit : [code produit] Quantité : [quantité] ?</strong>
                    <small>Enlever · avant de retirer la ligne choisie</small>
                  </span>
                </li>
                {MESSAGES_CONTROLES.map((controle) => (
                  <li key={controle.texte} className="list__item">
                    <Badge ton="alerte">Contrôle</Badge>
                    <span className="list__main">
                      <strong>{controle.texte}</strong>
                      <small>{`Ouverture, Ajouter, Enlever, Valider · ${controle.quand}`}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
          <details className="fold">
            <summary>Messages des paramètres à l'ouverture</summary>
            <div className="fold__body">
              <ul className="list">
                {MESSAGES_PARAMETRES.map((parametre) => (
                  <li key={parametre.texte} className="list__item">
                    <Badge ton="danger">Erreur</Badge>
                    <span className="list__main">
                      <strong>{parametre.texte}</strong>
                      <small>{`Ouverture · ${parametre.quand}`}</small>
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
          <CarteTitre id="t-lignes">Produits relogés en sortie</CarteTitre>
          <Badge>{pluriel(lignes.length, 'ligne', 'lignes')}</Badge>
        </CarteEnTete>
        <div className="toolbar">
          <a className="btn btn--small" href="#/liste-des-produits" onClick={() => ajouter()}>
            <Icone nom="plus" />
            Ajouter un produit
          </a>
          <span className="spacer"></span>
          <Bouton variante="danger" taille="petit" aria-describedby="lignes-aide" onClick={() => enlever()}>
            <Icone nom="trash" />
            Enlever la ligne
          </Bouton>
        </div>
        <Aide id="lignes-aide">« Enlever la ligne » retire la ligne sélectionnée, après confirmation. Un relogement sortie n'a que des produits en sortie.</Aide>
        <ZoneTableau>
          <Tableau>
            <caption>Lignes du relogement sortie (produits en sortie)</caption>
            <thead>
              <tr>
                <th scope="col">Sens</th>
                <th scope="col">
                  <span>Produit</span>
                  <br />
                  <small>Code · Famille · Capacité bouteille</small>
                </th>
                <th scope="col">
                  <span>Produit douane</span>
                  <br />
                  <small>Catégorie</small>
                </th>
                <th scope="col">
                  <span>Type de droit</span>
                  <br />
                  <small>Circulation · Sécurité sociale</small>
                </th>
                <th scope="col" className="table__num">Degré</th>
                <th scope="col" className="table__num">
                  <span>Qté</span>
                  <br />
                  <small>Unité · Unité de stockage 1</small>
                </th>
                <th scope="col" className="table__num">Volume</th>
                <th scope="col" className="table__num">
                  <span>Qté piquette</span>
                  <br />
                  <small>Unité piquette · code</small>
                </th>
                <th scope="col" className="table__num">
                  <span>Stock</span>
                  <br />
                  <small>Stock piquette</small>
                </th>
                <th scope="col" className="table__num">Alcool puissance</th>
              </tr>
            </thead>
            <tbody>
              {lignes.map((ligne, index) => (
                <tr
                  key={`${texte(ligne.IDOPERATIONS_LIGNES)}-${index}`}
                  className={index === selection ? 'is-selected' : undefined}
                  aria-selected={index === selection}
                  tabIndex={0}
                  onClick={() => setSelection(index)}
                  onKeyDown={(event) => selectionnerAuClavier(event, index)}
                >
                  <td>
                    <Badge>Sortie</Badge>
                  </td>
                  <td>
                    <div className="cell-main">
                      <Icone nom="tag" />
                      <span>
                        <strong>{texte(ligne.LIBELLE_PRODUIT)}</strong>
                        <small>{`${texte(ligne.CODE_PRODUIT)} · ${texte(ligne.LIBELLE_FAMILLE)} · ${valeurNombre(ligne.CAPACITE_BOUTEILLE, 2)} l`}</small>
                      </span>
                    </div>
                  </td>
                  <td>
                    <span>{texte(ligne.LIBELLE_PRODUIT_DOUANE)}</span>
                    <br />
                    <small className="muted">{texte(ligne.CODE_CATEGORIE_PRODUIT)}</small>
                  </td>
                  <td>
                    <span>{texte(ligne.LIBELLE_TYPE_DROIT)}</span>
                    <br />
                    <small className="muted">{`${valeurMontant(ligne.DROIT_CIRCULATION)} · ${valeurMontant(ligne.DROIT_SECU)}`}</small>
                  </td>
                  <td className="table__num">
                    <Saisie inputMode="decimal" aria-label={`Degré d'alcool en % vol., ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.DEGRE)} onChange={(event) => changerLigne(index, 'DEGRE', event.target.value)} />
                  </td>
                  <td className="table__num">
                    <Saisie inputMode="decimal" aria-label={`Quantité, ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.QTE)} onChange={(event) => changerLigne(index, 'QTE', event.target.value)} />
                    <br />
                    <small className="muted">{`${texte(ligne.LIBELLE_UNITE_1)} · ${texte(ligne.CODE_UNITE_1)}`}</small>
                  </td>
                  <td className="table__num">
                    <Saisie inputMode="decimal" aria-label={`Volume, ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.VOLUME)} onChange={(event) => changerLigne(index, 'VOLUME', event.target.value)} />
                  </td>
                  <td className="table__num">
                    <Saisie
                      inputMode="decimal"
                      aria-label={`Quantité piquette, ligne ${texte(ligne.LIBELLE_PRODUIT)}`}
                      // QTE_PIQUETTE › Entrée dans le champ : sans unité piquette (IDUNITES_STOCKAGES_2 < 1), saisie refusée.
                      readOnly={identifiant(ligne.IDUNITES_STOCKAGES_2) < 1}
                      value={texte(ligne.QTE_PIQUETTE)}
                      onChange={(event) => changerLigne(index, 'QTE_PIQUETTE', event.target.value)}
                    />
                    <br />
                    <small className="muted">{`${texte(ligne.LIBELLE_UNITE_2)} · ${texte(ligne.CODE_UNITE_2)}`}</small>
                  </td>
                  <td className="table__num">
                    <span>{`${valeurNombre(ligne.QTE_EN_STOCK, 2)} ${texte(ligne.LIBELLE_UNITE_1)}`}</span>
                    <br />
                    <small className="muted">{`piquette ${valeurNombre(ligne.QTE_PIQUETTE_EN_STOCK, 2)} ${texte(ligne.LIBELLE_UNITE_2)}`}</small>
                  </td>
                  <td className="table__num">
                    <strong>{`${valeurNombre(ligne.ALCOOL_PUISSANCE, 2)} hl AP`}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        <details className="fold">
          <summary>Identifiants techniques des lignes</summary>
          <div className="fold__body">
            <ZoneTableau>
              <Tableau>
                <caption>Identifiants des lignes du relogement sortie</caption>
                <thead>
                  <tr>
                    <th scope="col">Ligne</th>
                    <th scope="col" className="table__num">Ligne d'opération</th>
                    <th scope="col" className="table__num">En-tête</th>
                    <th scope="col" className="table__num">Produit</th>
                    <th scope="col" className="table__num">Produit douane</th>
                    <th scope="col" className="table__num">Catégorie</th>
                    <th scope="col" className="table__num">Type de droit</th>
                    <th scope="col" className="table__num">Unité 1</th>
                    <th scope="col" className="table__num">Unité 2</th>
                    <th scope="col" className="table__num">Famille</th>
                  </tr>
                </thead>
                <tbody>
                  {lignes.map((ligne, index) => (
                    <tr key={`${texte(ligne.IDOPERATIONS_LIGNES)}-${index}`}>
                      <th scope="row">{texte(ligne.LIBELLE_PRODUIT)}</th>
                      <td className="table__num">{texte(ligne.IDOPERATIONS_LIGNES)}</td>
                      <td className="table__num">{texte(ligne.IDOPERATIONS_ENTETES)}</td>
                      <td className="table__num">{texte(ligne.IDPRODUITS)}</td>
                      <td className="table__num">{texte(ligne.IDPRODUITS_DOUANES)}</td>
                      <td className="table__num">{texte(ligne.ID_CATEGORIE_PRODUIT)}</td>
                      <td className="table__num">{texte(ligne.IDTYPES_DROITS)}</td>
                      <td className="table__num">{texte(ligne.IDUNITES_STOCKAGES_1)}</td>
                      <td className="table__num">{texte(ligne.IDUNITES_STOCKAGES_2)}</td>
                      <td className="table__num">{texte(ligne.IDFAMILLES_PRODUITS)}</td>
                    </tr>
                  ))}
                </tbody>
              </Tableau>
            </ZoneTableau>
          </div>
        </details>
      </Carte>
      <CartePied>
        <span className="muted">Lignes</span>
        <Montant>{formatNombre(lignes.length)}</Montant>
        <span className="spacer"></span>
        <Bouton variante="principal" onClick={() => valider()}>
          <Icone nom="check" />
          Valider l'opération
        </Bouton>
        <Bouton onClick={() => fermerAction()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      <Message texte={message} ton={tonMessage} />
      {question && (
        <QuestionOuiNon question={question.question} detail={question.detail} danger={question.danger} onOui={question.onOui} onNon={() => setQuestion(null)} />
      )}
    </div>
  );
}
