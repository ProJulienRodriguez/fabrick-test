// Écran converti du prototype (page Opération de dilution alcoolique) : balisage du prototype validé, branché.
import { useEffect, useState, type KeyboardEvent } from 'react';
import {
  operationsEntetesGateway,
  type FeuOperation,
  type LigneOperationSaisie,
  type OperationSaisie,
  type OperationValidee,
} from '../../../entities/operations-entetes';
import { operationsLignesGateway, type OperationsLignes } from '../../../entities/operations-lignes';
import { stocksProduitsGateway, type StocksProduits } from '../../../entities/stocks-produits';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway, type SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { produitsDouanesGateway, type ProduitsDouanes } from '../../../entities/produits-douanes';
import { cuvesGateway, type Cuves } from '../../../entities/cuves';
import { unitesStockagesGateway, type UnitesStockages } from '../../../entities/unites-stockages';
import { useGateway } from '../../../shared/di';
import { fermer, navigate, useValeursDialogue } from '../../../shared/router';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Champ, GrilleFormulaire, Icone, Libelle, Liste, Montant, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import { EnTetePage, FilArianePage, Message, QuestionOuiNon, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';
import { CATEGORIE_PRODUIT_MATIERE_PREMIERE, produitsDeCategorie } from '../model/categories-produits';

/**
 * Écran d'origine Opération de dilution alcoolique (« Opération de dilution alcoolique »), lot L2 —
 * Opérations de cave.
 *
 * Valeurs d'ouverture de l'écran d'origine : `IDOPERATIONS_ENTETES` (0 : création, sinon modification),
 * lues par `useValeursDialogue` ; ouverte par son adresse, la page est en création.
 *
 * Structure d'origine : le produit obtenu (la ligne en entrée, une seule) se saisit dans « Saisie du
 * produit » (produit, cuve, degré, quantité, piquette) ; les produits consommés (lignes en sortie) sont
 * ajoutés au tableau par « Ajouter un produit ». Le tableau montre les deux, comme le prototype.
 *
 * Règles d'origine (contrôle de l'opération, `Cl_Operation_Generique.Controle_Operation`) : portées par le
 * serveur (`POST /operations_entetes/controler` et `/valider`, CONTRAT-LOT.md) ; l'écran affiche les feux
 * et le message de l'API tel quel. Celles qui concernent une dilution (type d'opération 7) :
 * - [COM-R48] « Date de l'opération non valide » ; [COM-R49] « D.R.M de [mois] [année] déjà déposée » ;
 *   [COM-R50] « Heure de l'opération non valide » ; [COM-R51] « Libelle de l'opération non saisi » ;
 *   [COM-R52] « Type de l'opération non défini » ; [COM-R53] « Site apporteur non saisi » ;
 * - [COM-R86] « Aucun produits en entrée » ; [COM-R87] « Aucun produits en sortie » ;
 *   [COM-R88] « Numéro de timbre non saisi ».
 * Les règles [COM-R54] à [COM-R85] et [COM-R89] à [COM-R106] portent sur les autres types d'opération : le
 * même contrôle serveur les applique, elles ne peuvent pas se déclencher sur une dilution.
 * Lecture des paramètres ([COM-R3], [COM-R4], [COM-R5], [COM-R11]) et suppression de l'opération modifiée
 * ([COM-R107], [COM-R108], [COM-R6]) : serveur, à la validation.
 *
 * À reprendre :
 * - sélection des produits consommés (« Ajouter un produit » › liste des produits, `Menu_PRODUITS_Modal`) :
 *   la page « Liste des produits » (lot L14) ne rend pas encore la sélection à son appelant ; la construction
 *   de la ligne (`Ajoute_Ligne_Operation`, `Renvoyer_Ligne_Operation` : produit douane, type de droit,
 *   unités, stock, alcool pur) est dans la classe de ligne, dont le code est absent (DEC-11).
 * - ligne du produit obtenu : produit douane, catégorie, type de droit, droits et alcool pur sont calculés
 *   par la classe de ligne (absente, DEC-11) ; l'écran transmet produit, cuve, degré et quantités. Unités et
 *   stock sont lus (déduction) dans les unités de stockage du produit et dans STOCKS_PRODUITS (produit, site,
 *   sous entrepositaire).
 * - liste des produits (`Charge_Combo_Produits`) : produits qui ont un produit douane, unité piquette
 *   renseignée, actifs, triés par libellé ; la catégorie « matière première » se lit sur le produit douane
 *   (`PRODUITS_DOUANES.ID_CATEGORIE_PRODUIT`), mais la valeur de `nCategorieProduit_Matiere_Premiere` est
 *   absente du code fourni (DEC-11) : tant que `CATEGORIE_PRODUIT_MATIERE_PREMIERE` (model/categories-produits.ts)
 *   est indéfinie, ce filtre ne s'applique pas.
 * - recalcul de l'alcool puissance et du degré d'une ligne à la sortie des champs (`MAJ_ALCOOL_PUISSANCE`,
 *   `MAJ_DEGRE`, message « Le degré a été mis à jour suite à modification de l'alcool puissance ») : classe
 *   de ligne absente (DEC-11).
 * - libellé proposé à l'ouverture (`sCodeOperation + " du " + date`) : code du type d'opération lu dans une
 *   table mémoire absente du contrat.
 * - impression automatique (`Int_Impression`, paramètre « OpImpAuto ») : lecture du paramètre et impression
 *   non disponibles au contrat (CONTRAT-LOT.md, « Pas encore fait »).
 * - filtre par défaut des sites apporteurs (`sFiltre_SITES_DISTILLERIES_Defaut`) : valeur absente du code fourni.
 * - campagne affichée dans le cartouche du prototype : aucune donnée de l'écran d'origine ne la porte.
 * - « Déverrouiller les erreurs bloquantes » (`Debloquer_TousFeuxRouge`) : le contrôle du serveur ne renvoie
 *   pas les feux déblocables ; l'action recalcule les feux.
 * - « Détail des messages » : la page du socle ne reçoit ses messages qu'ouverte en dialogue ; ouverte par
 *   son adresse, elle ne reçoit pas les feux de l'opération.
 * - après la validation d'une création, l'origine rouvre une nouvelle dilution (`RAD_FERME`, fenêtre MDI) ;
 *   la page se ferme, comme le dit la spécification.
 * - modification : paramètre `bSansEnregistrement_Operation_Supprimé` sans équivalent au contrat.
 */

/** Type d'opération « dilution alcoolique » (constante `nOperation_Dilution_alcoolique`, CONTRAT-LOT.md). */
const TYPE_DILUTION = 7;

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

/** Ouverture : date de l'opération et date de début au jour et à l'heure (`SaiDATE_DEBUT = dDateHeure`). */
function valeursInitiales(): Record<string, string> {
  const dateHeure = maintenant();
  return { ...partiesDateHeure(dateHeure), SaiDATE_DEBUT: dateHeure.slice(0, 10), Int_Impression: 'false' };
}

/**
 * Le champ date-heure d'origine `SaiDateHEURE` (« Date de l'opération : ») est saisi en deux parties,
 * date (`SaiDateHEURE_DATE`) et heure (`SaiDateHEURE_HEURE`), recomposées pour l'API.
 */
function partiesDateHeure(dateHeure: string): Record<string, string> {
  return { SaiDateHEURE_DATE: dateHeure.slice(0, 10), SaiDateHEURE_HEURE: dateHeure.slice(11, 16) };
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
    IDCUVES: ligne.IDCUVES,
  };
}

/** Ligne en sortie (produit consommé) transmise à la validation. */
function ligneSortieSaisie(ligne: Ligne): LigneOperationSaisie {
  return {
    ...colonnesLigne(ligne),
    PRODUIT_ENTREE: false,
    DEGRE: nombre(ligne.DEGRE),
    QTE_SORTIE: nombre(ligne.QTE),
    QTE_PIQUETTE_SORTIE: nombre(ligne.QTE_PIQUETTE),
    QTE_ALCOOL_SORTIE: nombre(ligne.ALCOOL_PUISSANCE),
  };
}

/** Ligne en entrée (produit obtenu) transmise à la validation, depuis « Saisie du produit ». */
function ligneEntreeSaisie(ligne: Ligne): LigneOperationSaisie {
  return {
    ...colonnesLigne(ligne),
    ...(ligne.IDOPERATIONS_LIGNES === undefined ? {} : { IDOPERATIONS_LIGNES: ligne.IDOPERATIONS_LIGNES }),
    PRODUIT_ENTREE: true,
    DEGRE: nombre(ligne.DEGRE),
    QTE_ENTREE: nombre(ligne.QTE),
    QTE_PIQUETTE_ENTREE: nombre(ligne.QTE_PIQUETTE),
  };
}

/**
 * Ligne en sortie enregistrée affichée dans le tableau (`Charge_operation`).
 * Déduction : l'alcool puissance d'une ligne en sortie est sa quantité d'alcool en sortie.
 */
function ligneSortieAffichee(ligne: OperationsLignes, produits: Produits[]): Ligne {
  const produit = produits.find((p) => p.IDPRODUITS === ligne.IDPRODUITS);
  return {
    ...ligne,
    CODE_PRODUIT: produit?.CODE_PRODUIT ?? '',
    QTE: texte(ligne.QTE_SORTIE),
    QTE_PIQUETTE: texte(ligne.QTE_PIQUETTE_SORTIE),
    DEGRE: texte(ligne.DEGRE),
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

function libelleLignes(nombreLignes: number): string {
  return pluriel(nombreLignes, 'ligne', 'lignes');
}

/** Libellé d'une unité de stockage ; vide sans unité. */
function libelleUnite(unites: UnitesStockages[], id: unknown): string {
  return texte(unites.find((u) => u.IDUNITES_STOCKAGES === id)?.LIBELLE);
}

/**
 * Unités et stock du produit obtenu (`Produit` › `Renvoyer_Ligne_Operation`, `MAJ_STOCK`).
 * Déduction : stock du produit sur le site et le sous entrepositaire de l'opération (STOCKS_PRODUITS).
 */
function valeursProduit(
  values: Record<string, string>,
  produits: Produits[],
  unites: UnitesStockages[],
  stocks: StocksProduits[],
): Record<string, string> {
  const produit = produits.find((p) => texte(p.IDPRODUITS) === values.Cmb_Produit);
  if (!produit) return { Sai_Unite_1: '', Sai_Unite_2: '', Sai_QTE_EN_STOCK: '', Sai_QTE_PIQUETTE_EN_STOCK: '' };
  const stock = stocks.find(
    (s) =>
      s.IDPRODUITS === produit.IDPRODUITS &&
      (s.IDSITES_DISTILLERIES ?? 0) === identifiant(values.IDSITES_DISTILLERIES) &&
      (s.IDSOUS_ENTREPOSITAIRES ?? 0) === identifiant(values.IDSOUS_ENTREPOSITAIRES),
  );
  return {
    Sai_Unite_1: libelleUnite(unites, produit.IDUNITES_STOCKAGES_1),
    Sai_Unite_2: libelleUnite(unites, produit.IDUNITES_STOCKAGES_2),
    Sai_QTE_EN_STOCK: texte(stock?.QTE),
    Sai_QTE_PIQUETTE_EN_STOCK: texte(stock?.QTE_PIQUETTE),
  };
}

/** Ligne du produit obtenu, construite depuis « Saisie du produit » ; `null` sans produit choisi. */
function ligneEntree(values: Record<string, string>, produits: Produits[], idLigne: number | undefined): Ligne | null {
  const produit = produits.find((p) => texte(p.IDPRODUITS) === values.Cmb_Produit);
  if (!produit) return null;
  return {
    IDOPERATIONS_LIGNES: idLigne,
    IDPRODUITS: produit.IDPRODUITS,
    CODE_PRODUIT: produit.CODE_PRODUIT,
    LIBELLE_PRODUIT: produit.LIBELLE,
    IDPRODUITS_DOUANES: produit.IDPRODUITS_DOUANES,
    IDUNITES_STOCKAGES_1: produit.IDUNITES_STOCKAGES_1,
    LIBELLE_UNITE_1: values.Sai_Unite_1,
    IDUNITES_STOCKAGES_2: produit.IDUNITES_STOCKAGES_2,
    LIBELLE_UNITE_2: values.Sai_Unite_2,
    IDFAMILLES_PRODUITS: produit.IDFAMILLES_PRODUITS,
    CAPACITE_BOUTEILLE: produit.CAPACITE_BOUTEILLE,
    IDCUVES: identifiant(values.IDCUVES),
    DEGRE: values["Sai_Degré"],
    QTE: values.Sai_Qte,
    QTE_PIQUETTE: values.Sai_Piquette,
    QTE_EN_STOCK: values.Sai_QTE_EN_STOCK,
    QTE_PIQUETTE_EN_STOCK: values.Sai_QTE_PIQUETTE_EN_STOCK,
  };
}

/** Champs de « Saisie du produit » remplis depuis la ligne en entrée enregistrée (`Charge_operation`). */
function saisieDepuisLigne(ligne: OperationsLignes | undefined): Record<string, string> {
  if (!ligne) return {};
  return {
    Cmb_Produit: texte(ligne.IDPRODUITS),
    IDCUVES: texte(ligne.IDCUVES),
    Sai_Qte: texte(ligne.QTE_ENTREE),
    "Sai_Degré": texte(ligne.DEGRE),
    Sai_Piquette: texte(ligne.QTE_PIQUETTE_ENTREE),
    Sai_Unite_1: texte(ligne.LIBELLE_UNITE_1),
    Sai_Unite_2: texte(ligne.LIBELLE_UNITE_2),
  };
}

export default function OperationDeDilutionAlcoolique() {
  const [values, setValues] = useState<Record<string, string>>(valeursInitiales);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'succes' | 'erreur'>('erreur');
  const [question, setQuestion] = useState<Question | null>(null);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [sousEntrepositaires, setSousEntrepositaires] = useState<SousEntrepositaires[]>([]);
  const [produits, setProduits] = useState<Produits[]>([]);
  const [produitsDouanes, setProduitsDouanes] = useState<ProduitsDouanes[]>([]);
  const [cuves, setCuves] = useState<Cuves[]>([]);
  const [unites, setUnites] = useState<UnitesStockages[]>([]);
  const [stocks, setStocks] = useState<StocksProduits[]>([]);
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [idLigneEntree, setIdLigneEntree] = useState<number | undefined>(undefined);
  const [selection, setSelection] = useState(-1);
  const [feux, setFeux] = useState<FeuOperation[] | null>(null);
  const operations = useGateway(operationsEntetesGateway);
  const operationsLignes = useGateway(operationsLignesGateway);
  const stocksPort = useGateway(stocksProduitsGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const sousEntrepositairesPort = useGateway(sousEntrepositairesGateway);
  const produitsPort = useGateway(produitsGateway);
  const produitsDouanesPort = useGateway(produitsDouanesGateway);
  const cuvesPort = useGateway(cuvesGateway);
  const unitesPort = useGateway(unitesStockagesGateway);
  const ouverture = useValeursDialogue();
  /** Opération modifiée (0 : création), paramètre `nIDOPERATIONS_ENTETES` de l'origine. */
  const idOperation = identifiant(ouverture.IDOPERATIONS_ENTETES);

  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  function afficherErreur(cause: unknown) {
    setTonMessage('erreur');
    setMessage(messageErreur(cause));
  }

  // Ouverture : sites, sous entrepositaires (`Charge_Combo_Sur_Table`), produits (`Charge_Combo_Produits`),
  // produits douanes (catégorie des produits), cuves, unités de stockage et stocks.
  useEffect(() => {
    sitesPort.list().then(setSites).catch(afficherErreur);
    sousEntrepositairesPort.list().then(setSousEntrepositaires).catch(afficherErreur);
    produitsPort.list().then(setProduits).catch(afficherErreur);
    produitsDouanesPort.list().then(setProduitsDouanes).catch(afficherErreur);
    cuvesPort.list().then(setCuves).catch(afficherErreur);
    unitesPort.list().then(setUnites).catch(afficherErreur);
    stocksPort.list().then(setStocks).catch(afficherErreur);
  }, []);

  // Ouverture en modification (`Charge_operation`) : en-tête, ligne en entrée et lignes en sortie.
  useEffect(() => {
    if (idOperation === 0) return;
    Promise.all([operations.list(), operationsLignes.list(), produitsPort.list()])
      .then(([entetes, toutesLignes, listeProduits]) => {
        const entete = entetes.find((e) => e.IDOPERATIONS_ENTETES === idOperation);
        if (!entete) return;
        const lignesOperation = toutesLignes.filter((l) => l.IDOPERATIONS_ENTETES === idOperation);
        // Les éléments de la saisie du produit sont ceux de la ligne en entrée.
        const entree = lignesOperation.find((l) => l.PRODUIT_ENTREE === true);
        setValues((current) => ({
          ...current,
          Sai_LIBELLE_OPERATION: texte(entete.LIBELLE_OPERATION),
          SaiDATE_DEBUT: texte(entete.DATE_DEBUT).slice(0, 10),
          ...partiesDateHeure(texte(entete.DATE_MVT).slice(0, 16)),
          IDSITES_DISTILLERIES: texte(entete.IDSITES_DISTILLERIES),
          IDSOUS_ENTREPOSITAIRES: texte(entete.IDSOUS_ENTREPOSITAIRES),
          NUM_TIMBRE: texte(entete.NUM_TIMBRE),
          ...saisieDepuisLigne(entree),
        }));
        setIdLigneEntree(entree?.IDOPERATIONS_LIGNES);
        setLignes(lignesOperation.filter((l) => l.PRODUIT_ENTREE !== true).map((l) => ligneSortieAffichee(l, listeProduits)));
      })
      .catch(afficherErreur);
  }, [idOperation]);

  // `Produit` (sélection), `IDSITES_DISTILLERIES` et `IDSOUS_ENTREPOSITAIRES` (`MAJ_STOCK`) : unités et
  // stock du produit obtenu.
  useEffect(() => {
    setValues((current) => ({ ...current, ...valeursProduit(current, produits, unites, stocks) }));
  }, [values.Cmb_Produit, values.IDSITES_DISTILLERIES, values.IDSOUS_ENTREPOSITAIRES, produits, unites, stocks]);

  const site = sites.find((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const sousEntrepositaire = sousEntrepositaires.find((s) => texte(s.IDSOUS_ENTREPOSITAIRES) === values.IDSOUS_ENTREPOSITAIRES);
  // Sous entrepositaires du site choisi (filtre « IDSITES_DISTILLERIES = site » de l'origine).
  const sousEntrepositairesDuSite = sousEntrepositaires.filter((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  // Cuves actives du site choisi (« IDSITES_DISTILLERIES = site AND EST_INACTIF = 0 »).
  const cuvesDuSite = cuves.filter((c) => (c.IDSITES_DISTILLERIES ?? 0) === identifiant(values.IDSITES_DISTILLERIES) && c.EST_INACTIF !== true);
  // Produits proposés (`Charge_Combo_Produits`) : produit douane de catégorie « matière première » (filtre
  // inactif tant que la catégorie est indéfinie), « IDUNITES_STOCKAGES_2 > 0 AND ESTINACTIF = 0 », par libellé.
  const produitsProposes = produitsDeCategorie(produits, produitsDouanes, CATEGORIE_PRODUIT_MATIERE_PREMIERE)
    .filter((p) => (p.IDUNITES_STOCKAGES_2 ?? 0) > 0 && p.ESTINACTIF !== true)
    .sort((a, b) => texte(a.LIBELLE).localeCompare(texte(b.LIBELLE), 'fr'));
  const entree = ligneEntree(values, produits, idLigneEntree);
  const toutesLignes = entree ? [...lignes, entree] : lignes;

  function operationSaisie(): OperationSaisie {
    return {
      entete: {
        ...(idOperation === 0 ? {} : { IDOPERATIONS_ENTETES: idOperation }),
        IDTYPE_OPERATION: TYPE_DILUTION,
        DATE_MVT: dateMouvement(dateHeureSaisie(values)),
        DATE_DEBUT: values.SaiDATE_DEBUT || undefined,
        LIBELLE_OPERATION: values.Sai_LIBELLE_OPERATION ?? '',
        IDSITES_DISTILLERIES: identifiant(values.IDSITES_DISTILLERIES),
        LIBELLE_SITE: site?.LIBELLE,
        IDSOUS_ENTREPOSITAIRES: identifiant(values.IDSOUS_ENTREPOSITAIRES),
        LIBELLE_SOUS_ENTREPOSITAIRE: sousEntrepositaire?.LIBELLE,
        NUM_TIMBRE: values.NUM_TIMBRE ?? '',
      },
      // Le produit obtenu est la ligne en entrée ; les produits consommés sont les lignes en sortie.
      lignesEntrees: entree ? [ligneEntreeSaisie(entree)] : [],
      lignesSorties: lignes.map(ligneSortieSaisie),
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

  // À l'ouverture et à chaque changement de l'en-tête, du produit ou des lignes (sortie des champs à l'origine).
  useEffect(() => {
    const minuterie = window.setTimeout(() => void controler(), 300);
    return () => window.clearTimeout(minuterie);
  }, [values, lignes, sites, sousEntrepositaires, produits]);

  function changerSite(valeur: string) {
    // Le site rechargé, les listes des sous entrepositaires et des cuves sont celles du nouveau site.
    setValues((current) => ({ ...current, IDSITES_DISTILLERIES: valeur, IDSOUS_ENTREPOSITAIRES: '', IDCUVES: '' }));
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
    navigate("liste-des-produits");
  }

  function retirerLigne(index: number) {
    setQuestion(null);
    setLignes((courantes) => sansLigne(courantes, index));
    setSelection(-1);
  }

  function enlever() {
    // `Supprimer_Selection` : sans ligne sélectionnée dans le tableau des produits consommés, rien n'est fait.
    if (selection < 0 || selection >= lignes.length) return;
    const ligne = lignes[selection];
    const index = selection;
    // Règle d'origine : [OPE-R47] « Confirmez-vous la suppression de la ligne N° : %1 Produit : %2 Quantité : %3 » ;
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
    fermer(idOperation === 0);
  }

  /**
   * `RAD_VALIDE` : le serveur contrôle les feux ([OPE-R48] : un feu rouge refuse, message du premier feu),
   * demande la confirmation des avertissements, puis [OPE-R49] « Confirmez-vous la validation de
   * l'opération ? » ; en modification, [OPE-R50] il supprime l'opération (stocks remis) avant de la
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
    values.NUM_TIMBRE ? `timbre ${values.NUM_TIMBRE}` : undefined,
  ].filter((partie) => partie !== undefined && partie !== '');

  return (
      <div className="stack" data-page="operation-de-dilution-alcoolique">
        <FilArianePage
          etapes={[
            { libelle: 'Accueil', route: 'ecran-principal' },
            { libelle: 'Historique des opérations', route: 'historique-des-operations' },
            { libelle: 'Opération de dilution alcoolique' },
          ]}
        />
        <EnTetePage
          titre="Opération de dilution alcoolique"
          sousTitre="Saisie d'une réduction : eau-de-vie consommée, produit dilué obtenu et sa cuve."
        />
        <div className="card card--accent">
          <CarteEnTete>
            <CarteTitre>
              Dilution alcoolique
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
                {""}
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
                <a className="btn" href="#/operation-de-dilution-alcoolique" aria-describedby="t-controles" onClick={() => deverrouillerLesErreursBloquantes()}>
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
          <div className="stack">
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
                <Champ>
                  <Libelle obligatoire htmlFor="op-timbre">
                    Numéro de timbre
                  </Libelle>
                  <Saisie id="op-timbre" aria-required="true" value={values["NUM_TIMBRE"] ?? ''} onChange={(event) => change("NUM_TIMBRE", event.target.value)} />
                </Champ>
              </GrilleFormulaire>
            </Carte>
            <Carte aria-labelledby="t-produit">
              <CarteEnTete>
                <CarteTitre id="t-produit">
                  Saisie du produit
                </CarteTitre>
                <CarteSousTitre>
                  Produit, degré, quantités et cuve
                </CarteSousTitre>
              </CarteEnTete>
              <GrilleFormulaire>
                <Champ>
                  <Libelle htmlFor="pr-produit">
                    Produit
                  </Libelle>
                  <Liste id="pr-produit" value={values["Cmb_Produit"] ?? ''} onChange={(event) => change("Cmb_Produit", event.target.value)}>
                    <option value="">—</option>
                    {produitsProposes.map((p) => (
                      <option key={texte(p.IDPRODUITS)} value={texte(p.IDPRODUITS)}>
                        {texte(p.LIBELLE)}
                      </option>
                    ))}
                  </Liste>
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-cuve">
                    Cuve
                  </Libelle>
                  <Liste id="pr-cuve" value={values["IDCUVES"] ?? ''} onChange={(event) => change("IDCUVES", event.target.value)}>
                    <option value="">—</option>
                    {cuvesDuSite.map((c) => (
                      <option key={texte(c.IDCUVES)} value={texte(c.IDCUVES)}>
                        {texte(c.LIBELLE)}
                      </option>
                    ))}
                  </Liste>
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-degre">
                    Degré
                  </Libelle>
                  <Saisie id="pr-degre" inputMode="decimal" aria-describedby="pr-degre-aide" value={values["Sai_Degré"] ?? ''} onChange={(event) => change("Sai_Degré", event.target.value)} />
                  <Aide id="pr-degre-aide">
                    En % vol.
                  </Aide>
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-qte">
                    Qté
                  </Libelle>
                  <Saisie id="pr-qte" inputMode="decimal" value={values["Sai_Qte"] ?? ''} onChange={(event) => change("Sai_Qte", event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-unite1">
                    Unité
                  </Libelle>
                  <Saisie id="pr-unite1" value={values["Sai_Unite_1"] ?? ''} onChange={(event) => change("Sai_Unite_1", event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-stock">
                    Stock
                  </Libelle>
                  <Saisie id="pr-stock" inputMode="decimal" value={values["Sai_QTE_EN_STOCK"] ?? ''} onChange={(event) => change("Sai_QTE_EN_STOCK", event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-piquette">
                    Qté piquette
                  </Libelle>
                  <Saisie id="pr-piquette" inputMode="decimal" value={values["Sai_Piquette"] ?? ''} onChange={(event) => change("Sai_Piquette", event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-unite2">
                    Unité piquette
                  </Libelle>
                  <Saisie id="pr-unite2" value={values["Sai_Unite_2"] ?? ''} onChange={(event) => change("Sai_Unite_2", event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="pr-stock-piq">
                    Stock piquette
                  </Libelle>
                  <Saisie id="pr-stock-piq" inputMode="decimal" value={values["Sai_QTE_PIQUETTE_EN_STOCK"] ?? ''} onChange={(event) => change("Sai_QTE_PIQUETTE_EN_STOCK", event.target.value)} />
                </Champ>
              </GrilleFormulaire>
            </Carte>
          </div>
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
                        Enlever · avant de retirer la ligne choisie
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Date de l'opération non valide
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · date absente ou incorrecte
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        D.R.M de [mois] [année] déjà déposée
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · la DRM du mois de l'opération est déposée
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Heure de l'opération non valide
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · heure absente ou à 00:00
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Libellé de l'opération non saisi
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · libellé vide
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Type de l'opération non défini
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · type d'opération absent
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Site apporteur non saisi
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · aucun site choisi
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Aucun produit en entrée
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · aucune ligne en entrée
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Aucun produit en sortie
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · aucune ligne en sortie
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Numéro de timbre non saisi
                      </strong>
                      <small>
                        Ouverture, Ajouter, Enlever, Valider · numéro de timbre vide
                      </small>
                    </span>
                  </li>
                </ul>
              </div>
            </details>
            <details className="fold">
              <summary>
                Messages des paramètres à l'ouverture
              </summary>
              <div className="fold__body">
                <ul className="list">
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        La famille doit être comprise entre 0 et 50 caractères
                      </strong>
                      <small>
                        Ouverture · famille du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        La clé doit être comprise entre 0 et 50 caractères
                      </strong>
                      <small>
                        Ouverture · clé du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères
                      </strong>
                      <small>
                        Ouverture · valeur du paramètre de plus de 255 caractères
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide
                      </strong>
                      <small>
                        Ouverture · paramètre inconnu des définitions
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le paramètre [titre] doit être un booléen (0,1)
                      </strong>
                      <small>
                        Ouverture · paramètre booléen d'une autre valeur que 0 ou 1
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le paramètre [titre] doit être numérique
                      </strong>
                      <small>
                        Ouverture · paramètre numérique non numérique
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]
                      </strong>
                      <small>
                        Ouverture · trop de décimales
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le paramètre [titre] a comme borne minimum : [borne minimum]
                      </strong>
                      <small>
                        Ouverture · valeur numérique ou date sous la borne minimum
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le paramètre [titre] a comme borne maximum : [borne maximum]
                      </strong>
                      <small>
                        Ouverture · valeur numérique ou date au-dessus de la borne maximum
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Le paramètre [titre] doit être une date
                      </strong>
                      <small>
                        Ouverture · paramètre date dont la valeur n'est pas une date
                      </small>
                    </span>
                  </li>
                </ul>
              </div>
            </details>
          </aside>
        </div>
        <Carte id="lignes" aria-labelledby="t-lignes">
          <CarteEnTete>
            <CarteTitre id="t-lignes">
              Produits de l'opération
            </CarteTitre>
            <Badge>
              {libelleLignes(toutesLignes.length)}
            </Badge>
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
          <Aide id="lignes-aide">
            « Enlever la ligne » retire la ligne sélectionnée, après confirmation. Une dilution a au moins un produit en entrée et un en sortie.
          </Aide>
          <ZoneTableau>
            <Tableau>
              <caption>
                Lignes de la dilution alcoolique (sortie : produit consommé, entrée : produit obtenu)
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
                      {" "}
                      ·
                      {" "}
                      <span>
                        Famille
                      </span>
                      {" "}
                      ·
                      {" "}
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
                      {" "}
                      ·
                      {" "}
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
                      {" "}
                      ·
                      {" "}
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
                      {" "}
                      ·
                      {" "}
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
                    onClick={() => setSelection(index)}
                    onKeyDown={(event) => selectionnerAuClavier(event, index)}
                  >
                    <td>
                      <Badge>
                        Sortie
                      </Badge>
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
                            {" "}
                            ·
                            {" "}
                            <span>
                              {texte(ligne.LIBELLE_FAMILLE)}
                            </span>
                            {" "}
                            ·
                            {" "}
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
                        {" "}
                        ·
                        {" "}
                        <span>
                          {valeurMontant(ligne.DROIT_SECU)}
                        </span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Degré d'alcool en % vol., ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.DEGRE)} onChange={(event) => changerLigne(index, "DEGRE", event.target.value)} />
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Quantité, ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.QTE)} onChange={(event) => changerLigne(index, "QTE", event.target.value)} />
                      <br />
                      <small className="muted">
                        <span>
                          {texte(ligne.LIBELLE_UNITE_1)}
                        </span>
                        {" "}
                        ·
                        {" "}
                        <span>
                          {texte(ligne.CODE_UNITE_1)}
                        </span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Quantité piquette, ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.QTE_PIQUETTE)} onChange={(event) => changerLigne(index, "QTE_PIQUETTE", event.target.value)} />
                      <br />
                      <small className="muted">
                        <span>
                          {texte(ligne.LIBELLE_UNITE_2)}
                        </span>
                        {" "}
                        ·
                        {" "}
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
                        {alcoolPuissance(ligne.ALCOOL_PUISSANCE)}
                      </strong>
                    </td>
                  </tr>
                ))}
                {entree && (
                  <tr>
                    <td>
                      <Badge ton="info">
                        Entrée
                      </Badge>
                    </td>
                    <td>
                      <div className="cell-main">
                        <Icone nom="tag" />
                        <span>
                          <strong>
                            {texte(entree.LIBELLE_PRODUIT)}
                          </strong>
                          <small>
                            <span>
                              {texte(entree.CODE_PRODUIT)}
                            </span>
                            {" "}
                            ·
                            {" "}
                            <span>
                              {texte(entree.LIBELLE_FAMILLE)}
                            </span>
                            {" "}
                            ·
                            {" "}
                            <span>
                              {quantiteUnite(entree.CAPACITE_BOUTEILLE, 'l')}
                            </span>
                          </small>
                        </span>
                      </div>
                    </td>
                    <td>
                      <span>
                        {texte(entree.LIBELLE_PRODUIT_DOUANE)}
                      </span>
                      <br />
                      <small className="muted">
                        {texte(entree.CODE_CATEGORIE_PRODUIT)}
                      </small>
                    </td>
                    <td>
                      <span>
                        {texte(entree.LIBELLE_TYPE_DROIT)}
                      </span>
                      <br />
                      <small className="muted">
                        <span>
                          {valeurMontant(entree.DROIT_CIRCULATION)}
                        </span>
                        {" "}
                        ·
                        {" "}
                        <span>
                          {valeurMontant(entree.DROIT_SECU)}
                        </span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Degré d'alcool en % vol., ligne ${texte(entree.LIBELLE_PRODUIT)}`} value={values["Sai_Degré"] ?? ''} onChange={(event) => change("Sai_Degré", event.target.value)} />
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Quantité, ligne ${texte(entree.LIBELLE_PRODUIT)}`} value={values["Sai_Qte"] ?? ''} onChange={(event) => change("Sai_Qte", event.target.value)} />
                      <br />
                      <small className="muted">
                        <span>
                          {texte(entree.LIBELLE_UNITE_1)}
                        </span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Quantité piquette, ligne ${texte(entree.LIBELLE_PRODUIT)}`} value={values["Sai_Piquette"] ?? ''} onChange={(event) => change("Sai_Piquette", event.target.value)} />
                      <br />
                      <small className="muted">
                        <span>
                          {texte(entree.LIBELLE_UNITE_2)}
                        </span>
                      </small>
                    </td>
                    <td className="table__num">
                      <span>
                        {quantiteUnite(entree.QTE_EN_STOCK, entree.LIBELLE_UNITE_1)}
                      </span>
                      <br />
                      <small className="muted">
                        {`piquette ${quantiteUnite(entree.QTE_PIQUETTE_EN_STOCK, entree.LIBELLE_UNITE_2)}`}
                      </small>
                    </td>
                    <td className="table__num">
                      <strong>
                        {alcoolPuissance(entree.ALCOOL_PUISSANCE)}
                      </strong>
                    </td>
                  </tr>
                )}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <details className="fold">
            <summary>
              Identifiants techniques des lignes
            </summary>
            <div className="fold__body">
              <ZoneTableau>
                <Tableau>
                  <caption>
                    Identifiants des lignes de la dilution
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
                    {toutesLignes.map((ligne, index) => (
                      <tr key={`${texte(ligne.IDOPERATIONS_LIGNES)}-${index}`}>
                        <th scope="row">
                          {texte(ligne.LIBELLE_PRODUIT)}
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
        </Carte>
        <CartePied>
          <span className="muted">
            Lignes
          </span>
          <Montant>
            {formatNombre(toutesLignes.length)}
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
