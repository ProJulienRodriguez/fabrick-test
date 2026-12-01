// Écran construit d'après sa maquette (page Opération de régularisation) : balisage de la zone principale, branché.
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
import { Message, QuestionOuiNon, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';

/**
 * Écran d'origine Opération de régularisation (« Opération de régularisation »), lot L2 — Opérations de cave.
 *
 * Valeurs d'ouverture de l'écran d'origine : `IDOPERATIONS_ENTETES` (0 : création, sinon modification),
 * lues par `useValeursDialogue` ; ouverte par son adresse, la page est en création.
 *
 * Structure d'origine : deux tableaux, les produits régularisés en entrée et ceux régularisés en sortie,
 * chacun avec son « Ajouter » (liste des produits) et son « Enlever ».
 *
 * Règles d'origine (contrôle de l'opération, `Cl_Operation_Generique.Controle_Operation`) : portées par le
 * serveur (`POST /operations_entetes/controler` et `/valider`, CONTRAT-LOT.md) ; l'écran affiche les feux
 * et le message de l'API tel quel. Celles qui concernent une régularisation (type d'opération 9) :
 * - [COM-R48] « Date de l'opération non valide » ; [COM-R49] « D.R.M de [mois] [année] déjà déposée » ;
 *   [COM-R50] « Heure de l'opération non valide » ; [COM-R51] « Libelle de l'opération non saisi » ;
 *   [COM-R52] « Type de l'opération non défini » ; [COM-R53] « Site apporteur non saisi » ;
 * - [COM-R92] « Aucun produits saisi » (ni ligne en entrée ni ligne en sortie).
 * Les règles [COM-R54] à [COM-R91] et [COM-R93] à [COM-R106] portent sur les autres types d'opération : le
 * même contrôle serveur les applique, elles ne peuvent pas se déclencher sur une régularisation.
 * Lecture des paramètres ([COM-R3], [COM-R4], [COM-R5], [COM-R11]) et suppression de l'opération modifiée
 * ([COM-R107], [COM-R108], [COM-R6]) : serveur, à la validation.
 *
 * À reprendre :
 * - sélection des produits (« Ajouter un produit en entrée / en sortie » › liste des produits,
 *   `Menu_PRODUITS_Modal`) : la page « Liste des produits » (lot L14) ne rend pas encore la sélection à son
 *   appelant ; la construction de la ligne (`Ajoute_Ligne_Operation`, `Renvoyer_Ligne_Operation` : produit
 *   douane, type de droit, unités, stock, alcool pur) est dans la classe de ligne, dont le code est absent (DEC-11).
 * - recalcul de l'alcool puissance, du degré et de la quantité d'une ligne à la sortie des champs
 *   (`MAJ_ALCOOL_PUISSANCE`, `MAJ_ALCOOL_PUISSANCE_SORTIE`, `MAJ_DEGRE`, `MAJ_QTE`, `MAJ_DEGRE_SORTIE`,
 *   `MAJ_QTEE_SORTIE`) et du stock au changement de site (`MAJ_STOCK`) : classe de ligne absente (DEC-11).
 * - retrait d'une ligne (`Supprimer_Ligne_Operation`) : classe d'opération absente ; la ligne est retirée de
 *   la saisie, l'opération n'étant écrite qu'à la validation.
 * - libellé proposé à l'ouverture (`sCodeOperation + " du " + date`) : code du type d'opération lu dans une
 *   table mémoire absente du contrat.
 * - impression automatique (`Int_Impression`, paramètre « OpImpAuto ») : lecture du paramètre et impression
 *   non disponibles au contrat (CONTRAT-LOT.md, « Pas encore fait »).
 * - filtre par défaut des sites apporteurs (`sFiltre_SITES_DISTILLERIES_Defaut`) : valeur absente du code fourni.
 * - campagne affichée dans le cartouche de la maquette : aucune donnée de l'écran d'origine ne la porte.
 * - « Déverrouiller les erreurs bloquantes » (`Debloquer_TousFeuxRouge`) : le contrôle du serveur ne renvoie
 *   pas les feux déblocables ; l'action recalcule les feux.
 * - « Détail des messages » : la page du socle ne reçoit ses messages qu'ouverte en dialogue ; ouverte par
 *   son adresse, elle ne reçoit pas les feux de l'opération.
 * - après la validation d'une création, l'origine rouvre une nouvelle régularisation (`RAD_FERME`, fenêtre
 *   MDI) ; la page se ferme, comme le dit la spécification.
 * - modification : paramètre `bSansEnregistrement_Operation_Supprimé` sans équivalent au contrat.
 */

/** Type d'opération « régularisation » (constante `nOperation_Regularisation`, CONTRAT-LOT.md). */
const TYPE_REGULARISATION = 9;

type Ligne = Record<string, unknown>;
type Sens = 'entree' | 'sortie';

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

/** Quantité suivie de son unité ; vide sans quantité. */
function quantiteUnite(valeur: unknown, unite: unknown): string {
  const quantite = valeurNombre(valeur, 2);
  return quantite === '' ? '' : `${quantite} ${texte(unite)}`.trim();
}

/** Alcool puissance affiché ; vide tant qu'il n'est pas connu. */
function alcoolPuissance(valeur: unknown): string {
  const quantite = valeurNombre(valeur, 2);
  return quantite === '' ? '' : `${quantite} hl AP`;
}

/** Date et heure du jour, au format « AAAA-MM-JJTHH:MM » : `gdate + HeureSys()` à l'origine. */
function maintenant(): string {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

/**
 * Le champ date-heure d'origine `SaiDateHEURE` (« Date de l'opération : ») est saisi en deux parties,
 * date (`SaiDateHEURE_DATE`) et heure (`SaiDateHEURE_HEURE`), recomposées pour l'API.
 */
function partiesDateHeure(dateHeure: string): Record<string, string> {
  return { SaiDateHEURE_DATE: dateHeure.slice(0, 10), SaiDateHEURE_HEURE: dateHeure.slice(11, 16) };
}

/** Ouverture : date de l'opération et date de début au jour et à l'heure (`SaiDATE_DEBUT = dDateHeure`). */
function valeursInitiales(): Record<string, string> {
  const dateHeure = maintenant();
  return { ...partiesDateHeure(dateHeure), SaiDATE_DEBUT: dateHeure.slice(0, 10), Int_Impression: 'false' };
}

/**
 * Date-heure « AAAA-MM-JJTHH:MM » recomposée ; vide sans date. Une heure vide vaut 00:00, comme une partie
 * heure non saisie à l'origine (refusée par [COM-R50] « Heure de l'opération non valide »).
 */
function dateHeureSaisie(values: Record<string, string>): string {
  const date = values.SaiDateHEURE_DATE ?? '';
  if (date === '') return '';
  const heure = values.SaiDateHEURE_HEURE ?? '';
  return `${date}T${heure === '' ? '00:00' : heure}`;
}

/** Date de l'opération pour l'API (secondes ajoutées à la saisie « AAAA-MM-JJTHH:MM ») ; absente si vide. */
function dateMouvement(saisie: string | undefined): string | undefined {
  if (!saisie) return undefined;
  return saisie.length === 16 ? `${saisie}:00` : saisie;
}

/** Colonnes descriptives d'une ligne transmises à la validation (colonnes de OPERATIONS_LIGNES). */
function colonnesLigne(ligne: Ligne): LigneOperationSaisie {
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
    DEGRE: nombre(ligne.DEGRE),
  };
}

/** Ligne régularisée en entrée transmise à la validation (`ALCOOL_PUISSANCE` : alcool en entrée). */
function ligneEntreeSaisie(ligne: Ligne): LigneOperationSaisie {
  return {
    ...colonnesLigne(ligne),
    PRODUIT_ENTREE: true,
    QTE_ENTREE: nombre(ligne.QTE),
    QTE_PIQUETTE_ENTREE: nombre(ligne.QTE_PIQUETTE),
    QTE_ALCOOL_ENTREE: nombre(ligne.ALCOOL_PUISSANCE),
  };
}

/** Ligne régularisée en sortie transmise à la validation (`ALCOOL_PUISSANCE_SORTIE` : alcool en sortie). */
function ligneSortieSaisie(ligne: Ligne): LigneOperationSaisie {
  return {
    ...colonnesLigne(ligne),
    PRODUIT_ENTREE: false,
    QTE_SORTIE: nombre(ligne.QTE),
    QTE_PIQUETTE_SORTIE: nombre(ligne.QTE_PIQUETTE),
    QTE_ALCOOL_SORTIE: nombre(ligne.ALCOOL_PUISSANCE_SORTIE),
  };
}

/**
 * Ligne enregistrée affichée dans son tableau (`Charge_operation`).
 * Déduction : quantités et alcool d'une ligne en entrée sont ses colonnes `*_ENTREE`, d'une ligne en
 * sortie ses colonnes `*_SORTIE`.
 */
function ligneAffichee(ligne: OperationsLignes, sens: Sens, produits: Produits[]): Ligne {
  const produit = produits.find((p) => p.IDPRODUITS === ligne.IDPRODUITS);
  const enEntree = sens === 'entree';
  return {
    ...ligne,
    CODE_PRODUIT: produit?.CODE_PRODUIT ?? '',
    DEGRE: texte(ligne.DEGRE),
    QTE: texte(enEntree ? ligne.QTE_ENTREE : ligne.QTE_SORTIE),
    QTE_PIQUETTE: texte(enEntree ? ligne.QTE_PIQUETTE_ENTREE : ligne.QTE_PIQUETTE_SORTIE),
    ...(enEntree ? { ALCOOL_PUISSANCE: ligne.QTE_ALCOOL_ENTREE } : { ALCOOL_PUISSANCE_SORTIE: ligne.QTE_ALCOOL_SORTIE }),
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

function libelleLignes(nombreLignes: number): string {
  return pluriel(nombreLignes, 'ligne', 'lignes');
}

export default function OperationDeRegularisation() {
  const [values, setValues] = useState<Record<string, string>>(valeursInitiales);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'succes' | 'erreur'>('erreur');
  const [question, setQuestion] = useState<Question | null>(null);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [sousEntrepositaires, setSousEntrepositaires] = useState<SousEntrepositaires[]>([]);
  const [entrees, setEntrees] = useState<Ligne[]>([]);
  const [sorties, setSorties] = useState<Ligne[]>([]);
  const [selectionEntree, setSelectionEntree] = useState(-1);
  const [selectionSortie, setSelectionSortie] = useState(-1);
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

  // Ouverture : sites et sous entrepositaires (`Charge_Combo_Sur_Table`).
  useEffect(() => {
    sitesPort.list().then(setSites).catch(afficherErreur);
    sousEntrepositairesPort.list().then(setSousEntrepositaires).catch(afficherErreur);
  }, []);

  // Ouverture en modification (`Charge_operation`) : en-tête, lignes en entrée et lignes en sortie.
  useEffect(() => {
    if (idOperation === 0) return;
    Promise.all([operations.list(), operationsLignes.list(), produitsPort.list()])
      .then(([entetes, toutesLignes, listeProduits]) => {
        const entete = entetes.find((e) => e.IDOPERATIONS_ENTETES === idOperation);
        if (!entete) return;
        const lignesOperation = toutesLignes.filter((l) => l.IDOPERATIONS_ENTETES === idOperation);
        setValues((current) => ({
          ...current,
          Sai_LIBELLE_OPERATION: texte(entete.LIBELLE_OPERATION),
          SaiDATE_DEBUT: texte(entete.DATE_DEBUT).slice(0, 10),
          ...partiesDateHeure(texte(entete.DATE_MVT).slice(0, 16)),
          IDSITES_DISTILLERIES: texte(entete.IDSITES_DISTILLERIES),
          IDSOUS_ENTREPOSITAIRES: texte(entete.IDSOUS_ENTREPOSITAIRES),
        }));
        setEntrees(lignesOperation.filter((l) => l.PRODUIT_ENTREE === true).map((l) => ligneAffichee(l, 'entree', listeProduits)));
        setSorties(lignesOperation.filter((l) => l.PRODUIT_ENTREE !== true).map((l) => ligneAffichee(l, 'sortie', listeProduits)));
      })
      .catch(afficherErreur);
  }, [idOperation]);

  const site = sites.find((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const sousEntrepositaire = sousEntrepositaires.find((s) => texte(s.IDSOUS_ENTREPOSITAIRES) === values.IDSOUS_ENTREPOSITAIRES);
  // Sous entrepositaires du site choisi (filtre « IDSITES_DISTILLERIES = site » de l'origine).
  const sousEntrepositairesDuSite = sousEntrepositaires.filter((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const toutesLignes: Array<{ sens: Sens; ligne: Ligne }> = [
    ...entrees.map((ligne) => ({ sens: 'entree' as const, ligne })),
    ...sorties.map((ligne) => ({ sens: 'sortie' as const, ligne })),
  ];

  function operationSaisie(): OperationSaisie {
    return {
      entete: {
        ...(idOperation === 0 ? {} : { IDOPERATIONS_ENTETES: idOperation }),
        IDTYPE_OPERATION: TYPE_REGULARISATION,
        DATE_MVT: dateMouvement(dateHeureSaisie(values)),
        DATE_DEBUT: values.SaiDATE_DEBUT || undefined,
        LIBELLE_OPERATION: values.Sai_LIBELLE_OPERATION ?? '',
        IDSITES_DISTILLERIES: identifiant(values.IDSITES_DISTILLERIES),
        LIBELLE_SITE: site?.LIBELLE,
        IDSOUS_ENTREPOSITAIRES: identifiant(values.IDSOUS_ENTREPOSITAIRES),
        LIBELLE_SOUS_ENTREPOSITAIRE: sousEntrepositaire?.LIBELLE,
      },
      lignesEntrees: entrees.map(ligneEntreeSaisie),
      lignesSorties: sorties.map(ligneSortieSaisie),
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
  }, [values, entrees, sorties, sites, sousEntrepositaires]);

  function changerSite(valeur: string) {
    // Le site rechargé, la liste des sous entrepositaires est celle du nouveau site.
    setValues((current) => ({ ...current, IDSITES_DISTILLERIES: valeur, IDSOUS_ENTREPOSITAIRES: '' }));
  }

  function changerLigne(sens: Sens, index: number, colonne: string, valeur: string) {
    const modifier = (courantes: Ligne[]) => courantes.map((ligne, i) => (i === index ? { ...ligne, [colonne]: valeur } : ligne));
    if (sens === 'entree') setEntrees(modifier);
    else setSorties(modifier);
  }

  function selectionner(sens: Sens, index: number) {
    if (sens === 'entree') setSelectionEntree(index);
    else setSelectionSortie(index);
  }

  function selectionnerAuClavier(event: KeyboardEvent<HTMLTableRowElement>, sens: Sens, index: number) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectionner(sens, index);
    }
  }

  function ajouter() {
    // À reprendre : appel Ajouter_Selection_Entree — la liste des produits (lot L14) ne rend pas encore les
    // produits choisis ; ajout des lignes en entrée puis contrôle des feux au retour.
    navigate("liste-des-produits");
  }

  function ajouter2() {
    // À reprendre : appel Ajouter_Selection_Sortie — même raison ; ajout des lignes en sortie.
    navigate("liste-des-produits");
  }

  /**
   * `Supprimer_Selection_Entree` / `_Sortie` : sans ligne sélectionnée dans le tableau, rien n'est fait ;
   * sinon la question d'origine est posée, « Annuler » ne fait rien.
   */
  function demanderRetrait(sens: Sens) {
    const lignes = sens === 'entree' ? entrees : sorties;
    const index = sens === 'entree' ? selectionEntree : selectionSortie;
    if (index < 0 || index >= lignes.length) return;
    const ligne = lignes[index];
    setQuestion({
      question: `Confirmez-vous la suppression de la ligne N° : ${index + 1} Produit : ${texte(ligne.CODE_PRODUIT)} Quantité : ${texte(ligne.QTE)}`,
      danger: true,
      onOui: () => retirerLigne(sens, index),
    });
  }

  function retirerLigne(sens: Sens, index: number) {
    setQuestion(null);
    if (sens === 'entree') {
      setEntrees((courantes) => sansLigne(courantes, index));
      setSelectionEntree(-1);
    } else {
      setSorties((courantes) => sansLigne(courantes, index));
      setSelectionSortie(-1);
    }
  }

  function enlever() {
    // Règle d'origine : [OPE-R1] « Confirmez-vous la suppression de la ligne N° : %1 Produit : %2 Quantité : %3 »
    // (tableau des produits en entrée).
    demanderRetrait('entree');
  }

  function enlever2() {
    // Règle d'origine : [OPE-R5] « Confirmez-vous la suppression de la ligne N° : %1 Produit : %2 Quantité : %3 »
    // (tableau des produits en sortie).
    demanderRetrait('sortie');
  }

  function terminer(operation: OperationValidee) {
    // Message d'origine : Info("Opération de " + Minuscule(sCodeOperation) + " validée."), puis fermeture.
    setTonMessage('succes');
    setMessage(`Opération de ${texte(operation.entete.CODE_TYPE_MOUVEMENT).toLowerCase()} validée.`);
    fermer(idOperation === 0);
  }

  /**
   * `RAD_VALIDE` : le serveur contrôle les feux ([OPE-R2] : un feu rouge refuse, message du premier feu),
   * demande la confirmation des avertissements, puis [OPE-R3] « Confirmez-vous la validation de
   * l'opération ? » ; en modification, [OPE-R4] il supprime l'opération (stocks remis) avant de la
   * réenregistrer ([COM-R107], [COM-R108], [COM-R6]).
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
    // `ferme(MaFenêtre, faux)`.
    fermer(false);
  }

  function btnDetail() {
    // À reprendre : transmission des feux à « Détail des messages » (page du socle, pas un dialogue).
    navigate("detail-des-messages");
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
  const enTete = [
    idOperation === 0 ? 'Nouvelle opération' : 'Modification de l\'opération',
    site?.LIBELLE,
    formatDateHeure(dateHeureSaisie(values)),
  ].filter((partie) => partie !== undefined && partie !== '');

  /** Tableau d'un sens (entrée ou sortie), colonnes de la maquette. */
  function tableauLignes(sens: Sens) {
    const lignes = sens === 'entree' ? entrees : sorties;
    const selection = sens === 'entree' ? selectionEntree : selectionSortie;
    const libelleSens = sens === 'entree' ? 'entrée' : 'sortie';
    const colonneAlcool = sens === 'entree' ? 'ALCOOL_PUISSANCE' : 'ALCOOL_PUISSANCE_SORTIE';
    return (
      <ZoneTableau>
        <Tableau>
          <caption>
            {`Lignes de la régularisation en ${libelleSens}`}
          </caption>
          <thead>
            <tr>
              <th scope="col">
                Sens
              </th>
              <th scope="col">
                <span>
                  Produit
                </span>
                <br />
                <small>
                  <span>
                    Code
                  </span>
                  {" · "}
                  <span>
                    Famille
                  </span>
                  {" · "}
                  <span>
                    Capacité bouteille
                  </span>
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
                  <span>
                    Circulation
                  </span>
                  {" · "}
                  <span>
                    Sécurité sociale
                  </span>
                </small>
              </th>
              <th scope="col" className="table__num">
                Degré
              </th>
              <th scope="col" className="table__num">
                <span>
                  Qté
                </span>
                <br />
                <small>
                  <span>
                    Unité
                  </span>
                  {" · "}
                  <span>
                    Unité de stockage 1
                  </span>
                </small>
              </th>
              <th scope="col" className="table__num">
                <span>
                  Qté piquette
                </span>
                <br />
                <small>
                  <span>
                    Unité piquette
                  </span>
                  {" · "}
                  <span>
                    code
                  </span>
                </small>
              </th>
              <th scope="col" className="table__num">
                <span>
                  Stock
                </span>
                <br />
                <small>
                  Stock piquette
                </small>
              </th>
              <th scope="col" className="table__num">
                Alcool puissance
              </th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((ligne, index) => (
              <tr
                key={`${texte(ligne.IDOPERATIONS_LIGNES)}-${index}`}
                className={index === selection ? 'is-selected' : undefined}
                aria-selected={index === selection}
                tabIndex={0}
                onClick={() => selectionner(sens, index)}
                onKeyDown={(event) => selectionnerAuClavier(event, sens, index)}
              >
                <td>
                  {sens === 'entree' ? (
                    <Badge ton="info">
                      Entrée
                    </Badge>
                  ) : (
                    <Badge>
                      Sortie
                    </Badge>
                  )}
                </td>
                <td>
                  <div className="cell-main">
                    <Icone nom="tag" />
                    <span>
                      <strong>
                        {texte(ligne.LIBELLE_PRODUIT)}
                      </strong>
                      <small>
                        <span>
                          {texte(ligne.CODE_PRODUIT)}
                        </span>
                        {" · "}
                        <span>
                          {texte(ligne.LIBELLE_FAMILLE)}
                        </span>
                        {" · "}
                        <span>
                          {quantiteUnite(ligne.CAPACITE_BOUTEILLE, 'l')}
                        </span>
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
                    <span>
                      {valeurMontant(ligne.DROIT_CIRCULATION)}
                    </span>
                    {" · "}
                    <span>
                      {valeurMontant(ligne.DROIT_SECU)}
                    </span>
                  </small>
                </td>
                <td className="table__num">
                  <Saisie inputMode="decimal" aria-label={`Degré d'alcool en % vol., ${libelleSens} ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.DEGRE)} onChange={(event) => changerLigne(sens, index, "DEGRE", event.target.value)} />
                </td>
                <td className="table__num">
                  <Saisie inputMode="decimal" aria-label={`Quantité, ${libelleSens} ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.QTE)} onChange={(event) => changerLigne(sens, index, "QTE", event.target.value)} />
                  <br />
                  <small className="muted">
                    <span>
                      {texte(ligne.LIBELLE_UNITE_1)}
                    </span>
                    {" · "}
                    <span>
                      {texte(ligne.CODE_UNITE_1)}
                    </span>
                  </small>
                </td>
                <td className="table__num">
                  <Saisie inputMode="decimal" aria-label={`Quantité piquette, ${libelleSens} ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.QTE_PIQUETTE)} onChange={(event) => changerLigne(sens, index, "QTE_PIQUETTE", event.target.value)} />
                  <br />
                  <small className="muted">
                    <span>
                      {texte(ligne.LIBELLE_UNITE_2)}
                    </span>
                    {" · "}
                    <span>
                      {texte(ligne.CODE_UNITE_2)}
                    </span>
                  </small>
                </td>
                <td className="table__num">
                  <span>
                    {quantiteUnite(ligne.QTE_EN_STOCK, ligne.LIBELLE_UNITE_1)}
                  </span>
                  <br />
                  <small className="muted">
                    {`piquette ${quantiteUnite(ligne.QTE_PIQUETTE_EN_STOCK, ligne.LIBELLE_UNITE_2)}`}
                  </small>
                </td>
                <td className="table__num">
                  <strong>
                    {alcoolPuissance(ligne[colonneAlcool])}
                  </strong>
                </td>
              </tr>
            ))}
          </tbody>
        </Tableau>
      </ZoneTableau>
    );
  }

  return (
    <div className="stack" data-page="operation-de-regularisation">
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">
          Accueil
        </a>
        <a href="#/historique-des-operations">
          Historique des opérations
        </a>
        <span aria-current="page">
          Opération de régularisation
        </span>
      </nav>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Opération de régularisation
          </h1>
          <p className="page-subtitle">
            Correction des stocks : produits régularisés en entrée et en sortie.
          </p>
        </div>
      </div>
      <div className="card card--accent">
        <CarteEnTete>
          <CarteTitre>
            Régularisation de stock
          </CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>
          {enTete.join(' · ')}
        </CarteSousTitre>
      </div>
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
          <details className="menu">
            <summary className="btn btn--ghost btn--small">
              Plus d'actions
            </summary>
            <div className="menu__list">
              <a className="btn" href="#/operation-de-regularisation" aria-describedby="t-controles" onClick={() => deverrouillerLesErreursBloquantes()}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </div>
          </details>
        </div>
      </Carte>
      <Aide>
        Les champs marqués * sont obligatoires.
      </Aide>
      <div className="grid-main">
        <Carte aria-labelledby="t-entete">
          <CarteEnTete>
            <CarteTitre id="t-entete">
              En-tête de l'opération
            </CarteTitre>
          </CarteEnTete>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="op-date">
                Date de l'opération
              </Libelle>
              <Saisie id="op-date" type="date" aria-required="true" aria-describedby="op-date-aide" value={values["SaiDateHEURE_DATE"] ?? ''} onChange={(event) => change("SaiDateHEURE_DATE", event.target.value)} />
              <Aide id="op-date-aide">
                Date et heure valides, dans un mois dont la DRM n'est pas encore déposée.
              </Aide>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-heure">
                Heure de l'opération
              </Libelle>
              <Saisie id="op-heure" type="time" aria-required="true" aria-describedby="op-date-aide" value={values["SaiDateHEURE_HEURE"] ?? ''} onChange={(event) => change("SaiDateHEURE_HEURE", event.target.value)} />
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-libelle">
                Libellé de l'opération
              </Libelle>
              <Saisie id="op-libelle" aria-required="true" value={values["Sai_LIBELLE_OPERATION"] ?? ''} onChange={(event) => change("Sai_LIBELLE_OPERATION", event.target.value)} />
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="op-site">
                Site apporteur
              </Libelle>
              <Liste id="op-site" aria-required="true" value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => changerSite(event.target.value)}>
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
              <Liste id="op-se" value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)}>
                <option value="">—</option>
                {sousEntrepositairesDuSite.map((s) => (
                  <option key={texte(s.IDSOUS_ENTREPOSITAIRES)} value={texte(s.IDSOUS_ENTREPOSITAIRES)}>
                    {texte(s.LIBELLE)}
                  </option>
                ))}
              </Liste>
            </Champ>
          </GrilleFormulaire>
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
                <Case className="switch" id="op-impression" checked={values["Int_Impression"] === 'true'} onChange={(event) => change("Int_Impression", String(event.target.checked))} />
                Impression de l'opération
              </Libelle>
            </Champ>
            <Champ>
              <Libelle htmlFor="op-debut">
                Date de début
              </Libelle>
              <Saisie id="op-debut" type="date" value={values["SaiDATE_DEBUT"] ?? ''} onChange={(event) => change("SaiDATE_DEBUT", event.target.value)} />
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
                      Confirmez-vous la suppression de la ligne N° : [n°] Produit : [code produit] Quantité : [quantité] ?
                    </strong>
                    <small>
                      Enlever (entrées ou sorties) · avant de retirer la ligne choisie
                    </small>
                  </span>
                </li>
                {[
                  ["Date de l'opération non valide", 'date absente ou incorrecte'],
                  ['D.R.M de [mois] [année] déjà déposée', 'la DRM du mois de l\'opération est déposée'],
                  ["Heure de l'opération non valide", 'heure absente ou à 00:00'],
                  ["Libellé de l'opération non saisi", 'libellé vide'],
                  ["Type de l'opération non défini", 'type d\'opération absent'],
                  ['Site apporteur non saisi', 'aucun site choisi'],
                  ['Aucun produit saisi', 'ni ligne en entrée ni ligne en sortie'],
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
                        {`Ouverture, Ajouter, Enlever, Valider · ${cas}`}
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
      <Aide>
        Une régularisation porte au moins une ligne, en entrée ou en sortie. « Enlever la ligne » retire la ligne sélectionnée de son tableau, après confirmation.
      </Aide>
      <Carte id="lignes-entree" aria-labelledby="t-entrees">
        <CarteEnTete>
          <CarteTitre id="t-entrees">
            Produits en entrée
          </CarteTitre>
          <Badge>
            {libelleLignes(entrees.length)}
          </Badge>
        </CarteEnTete>
        <div className="toolbar">
          <a className="btn btn--small" href="#/liste-des-produits" aria-describedby="t-entrees" onClick={() => ajouter()}>
            <Icone nom="plus" />
            Ajouter un produit en entrée
          </a>
          <span className="spacer"></span>
          <Bouton variante="danger" taille="petit" aria-describedby="t-entrees" onClick={() => enlever()}>
            <Icone nom="trash" />
            Enlever la ligne
          </Bouton>
        </div>
        {tableauLignes('entree')}
      </Carte>
      <Carte id="lignes-sortie" aria-labelledby="t-sorties">
        <CarteEnTete>
          <CarteTitre id="t-sorties">
            Produits en sortie
          </CarteTitre>
          <Badge>
            {libelleLignes(sorties.length)}
          </Badge>
        </CarteEnTete>
        <div className="toolbar">
          <a className="btn btn--small" href="#/liste-des-produits" aria-describedby="t-sorties" onClick={() => ajouter2()}>
            <Icone nom="plus" />
            Ajouter un produit en sortie
          </a>
          <span className="spacer"></span>
          <Bouton variante="danger" taille="petit" aria-describedby="t-sorties" onClick={() => enlever2()}>
            <Icone nom="trash" />
            Enlever la ligne
          </Bouton>
        </div>
        {tableauLignes('sortie')}
      </Carte>
      <details className="fold">
        <summary>
          Identifiants techniques des lignes
        </summary>
        <div className="fold__body">
          <ZoneTableau>
            <Tableau>
              <caption>
                Identifiants des lignes de la régularisation
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    Ligne
                  </th>
                  <th scope="col" className="table__num">
                    Ligne d'opération
                  </th>
                  <th scope="col" className="table__num">
                    En-tête
                  </th>
                  <th scope="col" className="table__num">
                    Produit
                  </th>
                  <th scope="col" className="table__num">
                    Produit douane
                  </th>
                  <th scope="col" className="table__num">
                    Catégorie
                  </th>
                  <th scope="col" className="table__num">
                    Type de droit
                  </th>
                  <th scope="col" className="table__num">
                    Unité 1
                  </th>
                  <th scope="col" className="table__num">
                    Unité 2
                  </th>
                  <th scope="col" className="table__num">
                    Famille
                  </th>
                </tr>
              </thead>
              <tbody>
                {toutesLignes.map(({ sens, ligne }, index) => (
                  <tr key={`${sens}-${texte(ligne.IDOPERATIONS_LIGNES)}-${index}`}>
                    <th scope="row">
                      {`${sens === 'entree' ? 'Entrée' : 'Sortie'} · ${texte(ligne.LIBELLE_PRODUIT)}`}
                    </th>
                    <td className="table__num">
                      {texte(ligne.IDOPERATIONS_LIGNES)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.IDOPERATIONS_ENTETES)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.IDPRODUITS)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.IDPRODUITS_DOUANES)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.ID_CATEGORIE_PRODUIT)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.IDTYPES_DROITS)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.IDUNITES_STOCKAGES_1)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.IDUNITES_STOCKAGES_2)}
                    </td>
                    <td className="table__num">
                      {texte(ligne.IDFAMILLES_PRODUITS)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </div>
      </details>
      <CartePied>
        <span className="muted">
          Lignes en entrée
        </span>
        <Montant>
          {formatNombre(entrees.length)}
        </Montant>
        <span className="muted">
          Lignes en sortie
        </span>
        <Montant>
          {formatNombre(sorties.length)}
        </Montant>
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
        <QuestionOuiNon
          question={question.question}
          detail={question.detail}
          danger={question.danger}
          onOui={question.onOui}
          onNon={() => setQuestion(null)}
        />
      )}
    </div>
  );
}
