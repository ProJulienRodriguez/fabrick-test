// Écran construit d'après sa maquette (page Opération de vente) et la structure des autres opérations du lot.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import {
  operationsEntetesGateway,
  type FeuOperation,
  type LigneOperationSaisie,
  type OperationSaisie,
  type OperationValidee,
} from '../../../entities/operations-entetes';
import { operationsLignesGateway, type OperationsLignes } from '../../../entities/operations-lignes';
import { clientsGateway, type Clients } from '../../../entities/clients';
import { transporteursGateway, type Transporteurs } from '../../../entities/transporteurs';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway, type SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { useGateway } from '../../../shared/di';
import { fermer, navigate, useValeursDialogue } from '../../../shared/router';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Champ, GrilleFormulaire, Icone, Libelle, Liste, Montant, Saisie, Tableau, ZoneTableau, ZoneTexte } from '../../../shared/ds';
import { EnTetePage, FilArianePage, Message, QuestionOuiNon, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';
import { PARCOURS, TYPES_SORTIE, regieVisible, typesRegiePourSortie } from '../model/vente';

/**
 * Écran d'origine Opération de vente (« Opération de vente »), lot L2 — Opérations de cave.
 *
 * Valeurs d'ouverture de l'écran d'origine : `IDOPERATIONS_ENTETES` (0 : création, sinon modification),
 * lues par `useValeursDialogue` ; ouverte par son adresse, la page est en création.
 *
 * Règles d'origine (contrôle de l'opération, `Cl_Operation_Generique.Controle_Operation`) : portées par le
 * serveur (`POST /operations_entetes/controler` et `/valider`, CONTRAT-LOT.md) ; l'écran affiche les feux
 * et le message de l'API tel quel. Celles qui concernent une vente (type d'opération 11) :
 * - [COM-R48] « Date de l'opération non valide » ; [COM-R49] « D.R.M de [mois] [année] déjà déposée » ;
 *   [COM-R50] « Heure de l'opération non valide » ; [COM-R51] « Libelle de l'opération non saisi » ;
 *   [COM-R52] « Type de l'opération non défini » ; [COM-R53] « Site apporteur non saisi » ;
 * - [COM-R100] « Présence de produits en entrée non autorisé en vente/CF » ; [COM-R101] « Aucun produits en
 *   sortie » ; [COM-R102] « Client obligatoire en vente/CF » ; [COM-R103] « Numéro de timbre non saisi » et
 *   [COM-R104] « Numéro d'accompagnement non saisi » (ni timbre ni n° d'accompagnement) ; [COM-R105] « Type
 *   de sortie non saisi » ; [COM-R106] « Type de régie non saisi ».
 * Les règles [COM-R54] à [COM-R99] portent sur les autres types d'opération : le même contrôle serveur les
 * applique, elles ne peuvent pas se déclencher sur une vente.
 * Lecture des paramètres ([COM-R3], [COM-R4], [COM-R5], [COM-R11]) et suppression de l'opération modifiée
 * ([COM-R107], [COM-R108], [COM-R6]) : serveur, à la validation.
 *
 * À reprendre :
 * - listes « Type de sortie » et « Type de régie » et affichage de « Régie » (régies 1 à 4) : hypothèse
 *   provisoire (registre), à remplacer par Tables_Memoires.wdg (model/vente.ts).
 * - « Régie » grisé sans le module de dématérialisation DCA (`Gestion_Granit.Module_Actif`) : lecture des
 *   modules actifs absente du contrat ; le lien n'est pas grisé.
 * - « Dématérialisation DAE / DSA » (`Dematerialisation_DAE_DSAE`) : préparation du document (n° d'ordre par
 *   compteur DAE/DSAE, société, client, transporteur, produits, nomenclature) et ouverture du composant DTI+
 *   absentes de `openapi.json` et de CONTRAT-LOT.md.
 * - sélection des produits (« Ajouter un produit » › liste des produits, `Menu_PRODUITS_Modal`) : la page
 *   « Liste des produits » (lot L14) ne rend pas encore la sélection à son appelant ; la construction de la
 *   ligne (`Ajoute_Ligne_Operation`, `Renvoyer_Ligne_Operation`) est dans la classe de ligne, absente (DEC-11).
 * - recalcul de l'alcool livré, du stock, du volume et du degré d'une ligne (`MAJ_ALCOOL_PUISSANCE`,
 *   `MAJ_STOCK`, `Modifie_*_Operation_Ligne`) : classe de ligne absente (DEC-11).
 * - conversion entre « Délai en heures » et « ou délai en jours » (`DELAI_HEURES`, `DELAI_JOURS` de la
 *   classe d'opération) : code absent ; les deux valeurs saisies sont transmises.
 * - impression automatique (`Int_Impression`, paramètre « OpImpAuto ») : lecture du paramètre et impression
 *   non disponibles au contrat (CONTRAT-LOT.md, « Pas encore fait »).
 * - filtre par défaut des sites apporteurs (`sFiltre_SITES_DISTILLERIES_Defaut`) : valeur absente du code fourni.
 * - « Déverrouiller les erreurs bloquantes » (`Debloquer_TousFeuxRouge`) : le contrôle du serveur ne renvoie
 *   pas les feux déblocables ; l'action recalcule les feux.
 * - « Détail des messages » : la page du socle ne reçoit ses messages qu'ouverte en dialogue.
 * - après la validation d'une création, l'origine rouvre une nouvelle opération de vente (`RAD_FERME`,
 *   fenêtre MDI) ; la page se ferme.
 * - modification : paramètre `bSansEnregistrement_Operation_Supprimé` sans équivalent au contrat.
 */

/** Type d'opération « vente » (constante `nOperation_Vente`, CONTRAT-LOT.md). */
const TYPE_VENTE = 11;

type Ligne = Record<string, unknown>;

interface Question {
  question: string;
  detail?: string;
  danger?: boolean;
  onOui: () => void;
  onNon?: () => void;
}

interface DrapeauxValidation {
  confirmeAvertissements?: boolean;
  confirme?: boolean;
}

interface MessageListe {
  ton: 'info' | 'alerte' | 'danger';
  type: string;
  texte: string;
  quand: string;
}

const QUAND_CONTROLE = 'Ouverture, Ajouter, Enlever, Valider';

/** Messages des contrôles de l'opération (repli d'aide de la maquette). */
const MESSAGES_CONTROLES: readonly MessageListe[] = [
  { ton: 'info', type: 'Question', texte: 'Confirmez-vous la suppression de la ligne N° : [n°] Produit : [code produit] Quantité : [quantité] ?', quand: 'Enlever · avant de retirer la ligne choisie' },
  { ton: 'alerte', type: 'Contrôle', texte: "Date de l'opération non valide", quand: `${QUAND_CONTROLE} · date absente ou incorrecte` },
  { ton: 'alerte', type: 'Contrôle', texte: 'D.R.M de [mois] [année] déjà déposée', quand: `${QUAND_CONTROLE} · la DRM du mois de l'opération est déposée` },
  { ton: 'alerte', type: 'Contrôle', texte: "Heure de l'opération non valide", quand: `${QUAND_CONTROLE} · heure absente ou à 00:00` },
  { ton: 'alerte', type: 'Contrôle', texte: "Libellé de l'opération non saisi", quand: `${QUAND_CONTROLE} · libellé vide` },
  { ton: 'alerte', type: 'Contrôle', texte: "Type de l'opération non défini", quand: `${QUAND_CONTROLE} · type d'opération absent` },
  { ton: 'alerte', type: 'Contrôle', texte: 'Site apporteur non saisi', quand: `${QUAND_CONTROLE} · aucun site choisi` },
  { ton: 'alerte', type: 'Contrôle', texte: 'Présence de produits en entrée non autorisée en vente/CF', quand: `${QUAND_CONTROLE} · une ligne en entrée` },
  { ton: 'alerte', type: 'Contrôle', texte: 'Aucun produit en sortie', quand: `${QUAND_CONTROLE} · aucune ligne en sortie` },
  { ton: 'alerte', type: 'Contrôle', texte: 'Client obligatoire en vente/CF', quand: `${QUAND_CONTROLE} · aucun client choisi` },
  { ton: 'alerte', type: 'Contrôle', texte: 'Numéro de timbre non saisi', quand: `${QUAND_CONTROLE} · ni timbre ni n° d'accompagnement` },
  { ton: 'alerte', type: 'Contrôle', texte: "Numéro d'accompagnement non saisi", quand: `${QUAND_CONTROLE} · ni timbre ni n° d'accompagnement` },
  { ton: 'alerte', type: 'Contrôle', texte: 'Type de sortie non saisi', quand: `${QUAND_CONTROLE} · aucun type de sortie choisi` },
  { ton: 'alerte', type: 'Contrôle', texte: 'Type de régie non saisi', quand: `${QUAND_CONTROLE} · aucun type de régie choisi` },
];

const PRECEDE = '(le message peut être précédé de « Famille : [famille] Clé : [clé] »)';

/** Messages des paramètres à l'ouverture (repli d'aide de la maquette). */
const MESSAGES_PARAMETRES: readonly MessageListe[] = [
  { ton: 'danger', type: 'Erreur', texte: 'La famille doit être comprise entre 0 et 50 caractères', quand: `Ouverture · famille du paramètre vide ou de plus de 50 caractères ${PRECEDE}` },
  { ton: 'danger', type: 'Erreur', texte: 'La clé doit être comprise entre 0 et 50 caractères', quand: `Ouverture · clé du paramètre vide ou de plus de 50 caractères ${PRECEDE}` },
  { ton: 'danger', type: 'Erreur', texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères', quand: 'Ouverture · valeur du paramètre de plus de 255 caractères' },
  { ton: 'danger', type: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", quand: 'Ouverture · paramètre inconnu des définitions' },
  { ton: 'danger', type: 'Erreur', texte: 'Le paramètre [titre] doit être un booléen (0,1)', quand: "Ouverture · paramètre booléen d'une autre valeur que 0 ou 1" },
  { ton: 'danger', type: 'Erreur', texte: 'Le paramètre [titre] doit être numérique', quand: 'Ouverture · paramètre numérique non numérique' },
  { ton: 'danger', type: 'Erreur', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', quand: 'Ouverture · trop de décimales' },
  { ton: 'danger', type: 'Erreur', texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', quand: 'Ouverture · valeur numérique ou date sous la borne minimum' },
  { ton: 'danger', type: 'Erreur', texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', quand: 'Ouverture · valeur numérique ou date au-dessus de la borne maximum' },
  { ton: 'danger', type: 'Erreur', texte: 'Le paramètre [titre] doit être une date', quand: "Ouverture · paramètre date dont la valeur n'est pas une date" },
];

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

/** Entier saisi (délais) ; `undefined` pour une saisie vide ou non entière. */
function entier(valeur: unknown): number | undefined {
  const lu = nombre(valeur);
  return lu !== undefined && Number.isInteger(lu) ? lu : undefined;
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

/**
 * Le champ date-heure d'origine `SaiDateHEURE` (« Date de l'opération : ») est saisi en deux parties,
 * date (`SaiDateHEURE_DATE`) et heure (`SaiDateHEURE_HEURE`), recomposées pour l'API.
 */
function partiesDateHeure(dateHeure: string): Record<string, string> {
  return { SaiDateHEURE_DATE: dateHeure.slice(0, 10), SaiDateHEURE_HEURE: dateHeure.slice(11, 16) };
}

function valeursInitiales(): Record<string, string> {
  const dateHeure = maintenant();
  // `SaiDATE_DEBUT = dDateHeure` à l'ouverture ; la date de régie (DCA) reste vide jusqu'à « Régie ».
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

/** Heure saisie « HH:MM » pour l'API (« HH:MM:SS ») ; absente si vide. */
function heureApi(saisie: string | undefined): string | undefined {
  if (!saisie) return undefined;
  return saisie.length === 5 ? `${saisie}:00` : saisie;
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
    PRODUIT_ENTREE: false,
    DEGRE: nombre(ligne.DEGRE),
    VOLUME: nombre(ligne.VOLUME),
    QTE_SORTIE: nombre(ligne.QTE),
    QTE_PIQUETTE_SORTIE: nombre(ligne.QTE_PIQUETTE),
    QTE_ALCOOL_SORTIE: nombre(ligne.ALCOOL_PUISSANCE),
  };
}

/**
 * Ligne enregistrée affichée dans le tableau (`Charge_operation`) : quantités de sortie de la vente.
 * Déduction : l'alcool livré d'une ligne de sortie est sa quantité d'alcool en sortie.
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

function MessagesAide({ messages }: Readonly<{ messages: readonly MessageListe[] }>) {
  return (
    <ul className="list">
      {messages.map((m) => (
        <li key={m.texte} className="list__item">
          <Badge ton={m.ton}>
            {m.type}
          </Badge>
          <span className="list__main">
            <strong>
              {m.texte}
            </strong>
            <small>
              {m.quand}
            </small>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** En-tête de l'opération lu à l'ouverture en modification (`Charge_operation`). */
function valeursEntete(entete: Record<string, unknown>): Record<string, string> {
  const champs = [
    'IDSITES_DISTILLERIES', 'IDSOUS_ENTREPOSITAIRES', 'IDCLIENTS', 'IDDESTINATAIRE', 'IDTYPE_SORTIE', 'IDTYPE_REGIE',
    'POINT_SORTIE_CEE', 'IDTRANSPORTEURS', 'IMMATRICULATION', 'PARCOURS', 'NUM_FACTURE', 'NUM_PLOMB',
    'TRANSPORT_COMMENTAIRE', 'DELAI_HEURES', 'DELAI_JOURS', 'DCANOOR', 'NUM_TIMBRE', 'NUM_DOC_ACCOMPAGNEMENT',
  ];
  const lues: Record<string, string> = Object.fromEntries(champs.map((champ) => [champ, texte(entete[champ])]));
  return {
    ...lues,
    Sai_LIBELLE_OPERATION: texte(entete.LIBELLE_OPERATION),
    SaiDATE_DEBUT: texte(entete.DATE_DEBUT).slice(0, 10),
    ...partiesDateHeure(texte(entete.DATE_MVT).slice(0, 16)),
    HEURE_DEPART: texte(entete.HEURE_DEPART).slice(0, 5),
    DCADATE: texte(entete.DCADATE).slice(0, 10),
  };
}

/**
 * Écran d'origine Opération de vente (« Opération de vente »), lot L2 — Opérations de cave.
 */
export default function OperationDeVente() {
  const [values, setValues] = useState<Record<string, string>>(valeursInitiales);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'succes' | 'erreur'>('erreur');
  const [question, setQuestion] = useState<Question | null>(null);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [sousEntrepositaires, setSousEntrepositaires] = useState<SousEntrepositaires[]>([]);
  const [clients, setClients] = useState<Clients[]>([]);
  const [transporteurs, setTransporteurs] = useState<Transporteurs[]>([]);
  const [lignes, setLignes] = useState<Ligne[]>([]);
  const [selection, setSelection] = useState(-1);
  const [feux, setFeux] = useState<FeuOperation[] | null>(null);
  /** Plan 2 de l'origine (régie) : section repliable « Régie : transport et accompagnement ». */
  const [regieOuverte, setRegieOuverte] = useState(false);
  const operations = useGateway(operationsEntetesGateway);
  const operationsLignes = useGateway(operationsLignesGateway);
  const clientsPort = useGateway(clientsGateway);
  const transporteursPort = useGateway(transporteursGateway);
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

  // Ouverture : sites, sous entrepositaires, clients (client et destinataire) et transporteurs
  // (`Charge_Combo_Sur_Table`) ; transporteurs triés par raison sociale.
  useEffect(() => {
    sitesPort.list().then(setSites).catch(afficherErreur);
    sousEntrepositairesPort.list().then(setSousEntrepositaires).catch(afficherErreur);
    clientsPort.list().then(setClients).catch(afficherErreur);
    transporteursPort
      .list()
      .then((lus) => setTransporteurs([...lus].sort((a, b) => texte(a.RAISON_SOCIALE).localeCompare(texte(b.RAISON_SOCIALE), 'fr'))))
      .catch(afficherErreur);
  }, []);

  // Ouverture en modification (`Charge_operation`) : en-tête et lignes de l'opération.
  useEffect(() => {
    if (idOperation === 0) return;
    Promise.all([operations.list(), operationsLignes.list(), produitsPort.list()])
      .then(([entetes, toutesLignes, produits]) => {
        const entete = entetes.find((e) => e.IDOPERATIONS_ENTETES === idOperation);
        if (!entete) return;
        setValues((current) => ({ ...current, ...valeursEntete(entete as Record<string, unknown>) }));
        setLignes(toutesLignes.filter((l) => l.IDOPERATIONS_ENTETES === idOperation).map((l) => ligneAffichee(l, produits)));
      })
      .catch(afficherErreur);
  }, [idOperation]);

  const site = sites.find((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const client = clients.find((c) => texte(c.IDCLIENTS) === values.IDCLIENTS);
  const destinataire = clients.find((c) => texte(c.IDCLIENTS) === values.IDDESTINATAIRE);
  const transporteur = transporteurs.find((t) => texte(t.IDTRANSPORTEURS) === values.IDTRANSPORTEURS);
  const sousEntrepositaire = sousEntrepositaires.find((s) => texte(s.IDSOUS_ENTREPOSITAIRES) === values.IDSOUS_ENTREPOSITAIRES);
  // Sous entrepositaires du site choisi (filtre « IDSITES_DISTILLERIES = site » de l'origine).
  const sousEntrepositairesDuSite = sousEntrepositaires.filter((s) => texte(s.IDSITES_DISTILLERIES) === values.IDSITES_DISTILLERIES);
  const typesRegie = typesRegiePourSortie(identifiant(values.IDTYPE_SORTIE));

  function enteteRegie(): Record<string, unknown> {
    return {
      IDTYPE_SORTIE: identifiant(values.IDTYPE_SORTIE),
      IDTYPE_REGIE: identifiant(values.IDTYPE_REGIE),
      IDTRANSPORTEURS: identifiant(values.IDTRANSPORTEURS),
      RAISON_SOCIALE_TRANSPORTEUR: transporteur?.RAISON_SOCIALE,
      IMMATRICULATION: values.IMMATRICULATION ?? '',
      PARCOURS: values.PARCOURS ?? '',
      NUM_PLOMB: values.NUM_PLOMB ?? '',
      DELAI_HEURES: entier(values.DELAI_HEURES),
      DELAI_JOURS: entier(values.DELAI_JOURS),
      HEURE_DEPART: heureApi(values.HEURE_DEPART),
      POINT_SORTIE_CEE: values.POINT_SORTIE_CEE ?? '',
      TRANSPORT_COMMENTAIRE: values.TRANSPORT_COMMENTAIRE ?? '',
      NUM_FACTURE: values.NUM_FACTURE ?? '',
      DCADATE: values.DCADATE || undefined,
      DCANOOR: values.DCANOOR ?? '',
      IDDESTINATAIRE: identifiant(values.IDDESTINATAIRE),
      RAISON_SOCIALE_DESTINATAIRE: destinataire?.RAISON_SOCIALE,
    };
  }

  function operationSaisie(): OperationSaisie {
    return {
      entete: {
        ...(idOperation === 0 ? {} : { IDOPERATIONS_ENTETES: idOperation }),
        IDTYPE_OPERATION: TYPE_VENTE,
        DATE_MVT: dateMouvement(dateHeureSaisie(values)),
        DATE_DEBUT: values.SaiDATE_DEBUT || undefined,
        LIBELLE_OPERATION: values.Sai_LIBELLE_OPERATION ?? '',
        IDSITES_DISTILLERIES: identifiant(values.IDSITES_DISTILLERIES),
        LIBELLE_SITE: site?.LIBELLE,
        IDSOUS_ENTREPOSITAIRES: identifiant(values.IDSOUS_ENTREPOSITAIRES),
        LIBELLE_SOUS_ENTREPOSITAIRE: sousEntrepositaire?.LIBELLE,
        IDCLIENTS: identifiant(values.IDCLIENTS),
        RAISON_SOCIALE_CLIENT: client?.RAISON_SOCIALE,
        NUM_TIMBRE: values.NUM_TIMBRE ?? '',
        NUM_DOC_ACCOMPAGNEMENT: values.NUM_DOC_ACCOMPAGNEMENT ?? '',
        ...enteteRegie(),
      },
      // Une vente n'a que des produits en sortie.
      lignesEntrees: [],
      lignesSorties: lignes.map(ligneSaisie),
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
  }, [values, lignes, sites, clients, transporteurs, sousEntrepositaires]);

  function changerSite(valeur: string) {
    // Le site rechargé, la liste des sous entrepositaires est celle du nouveau site.
    setValues((current) => ({ ...current, IDSITES_DISTILLERIES: valeur, IDSOUS_ENTREPOSITAIRES: '' }));
  }

  function changerTypeSortie(valeur: string) {
    // Sélection de « Type de sortie » : la liste des types de régie est rechargée et aucun n'est choisi
    // (`ListeSelectMoins(IDTYPE_REGIE)`, `MonOperation:IDTYPE_REGIE(0)`).
    setValues((current) => ({ ...current, IDTYPE_SORTIE: valeur, IDTYPE_REGIE: '' }));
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
    // produits choisis ; ajout des lignes puis contrôle des feux au retour.
    navigate("liste-des-produits");
  }

  function retirerLigne(index: number) {
    setQuestion(null);
    setLignes((courantes) => sansLigne(courantes, index));
    setSelection(-1);
  }

  function enlever() {
    // `Supprimer_Selection` : sans ligne sélectionnée, rien n'est fait.
    if (selection < 0 || selection >= lignes.length) return;
    const ligne = lignes[selection];
    const index = selection;
    // Règle d'origine : [OPE-R6] « Confirmez-vous la suppression de la ligne N° : %1 Produit : %2 Quantité : %3 » ;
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
   * `RAD_VALIDE` : le serveur contrôle les feux ([OPE-R7] : un feu rouge refuse, message du premier feu),
   * demande la confirmation des avertissements, puis [OPE-R8] « Confirmez-vous la validation de
   * l'opération ? » ; en modification, [OPE-R9] il supprime l'opération (stocks remis) avant de la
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
    fermer();
  }

  function afficherRegie(dcaDate?: string) {
    setQuestion(null);
    if (dcaDate !== undefined) change('DCADATE', dcaDate);
    // `MaFenêtre..plan = 2` : la section « Régie » s'ouvre et reçoit le focus.
    setRegieOuverte(true);
    window.setTimeout(() => document.getElementById('t-regie')?.scrollIntoView({ block: 'start' }), 0);
  }

  /**
   * « Régie » : sans date de régie valide, elle prend la date de l'opération ; si elle en diffère, la question
   * d'origine propose de l'aligner (« Non » par défaut). La section « Régie » s'affiche ensuite.
   */
  function regie(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const dateOperation = values.SaiDateHEURE_DATE ?? '';
    const dcaDate = values.DCADATE ?? '';
    if (dcaDate === '') {
      afficherRegie(dateOperation);
      return;
    }
    if (dcaDate === dateOperation) {
      afficherRegie();
      return;
    }
    setQuestion({
      question: "La date d'opération est différente de la date de régie.",
      detail: "Voulez-vous mettre la date de régie égale à la date d'opération ?",
      onOui: () => afficherRegie(dateOperation),
      onNon: () => afficherRegie(),
    });
  }

  function retour() {
    // `MaFenêtre..plan = 1` : la section « Régie » se replie et le focus revient sur « Régie ».
    setRegieOuverte(false);
    document.getElementById('lien-regie')?.focus();
  }

  function dematerialisation(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    // À reprendre : appel MonOperation:Dematerialisation_DAE_DSAE — préparation du document DAE / DSA et
    // ouverture du composant DTI+ absentes de openapi.json et de CONTRAT-LOT.md ; au retour, l'origine
    // recopie NUM_DOC_ACCOMPAGNEMENT et DCANOOR de l'opération.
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
    idOperation === 0 ? 'Nouvelle opération' : "Modification de l'opération",
    site?.LIBELLE,
    formatDateHeure(dateHeureSaisie(values)),
    client?.RAISON_SOCIALE,
  ].filter((partie) => partie !== undefined && partie !== '');

  return (
      <div className="stack" data-page="operation-de-vente">
        <FilArianePage
          etapes={[
            { libelle: 'Accueil', route: 'ecran-principal' },
            { libelle: 'Historique des opérations', route: 'historique-des-operations' },
            { libelle: 'Opération de vente' },
          ]}
        />
        <EnTetePage
          titre="Opération de vente"
          sousTitre="Sortie de produits vers un client : client, type de sortie et de régie, transport et document d'accompagnement."
        />
        <div className="card card--accent">
          <CarteEnTete>
            <CarteTitre>
              Vente d'eau-de-vie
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
                <a className="btn" href="#/operation-de-vente" aria-describedby="t-controles" onClick={() => deverrouillerLesErreursBloquantes()}>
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
                <div className="form-section">
                  Client et régie
                </div>
                <Champ pleineLargeur>
                  <Libelle obligatoire htmlFor="op-client">
                    Client
                  </Libelle>
                  <Liste id="op-client" aria-required="true" value={values["IDCLIENTS"] ?? ''} onChange={(event) => change("IDCLIENTS", event.target.value)}>
                    <option value="">—</option>
                    {clients.map((c) => (
                      <option key={texte(c.IDCLIENTS)} value={texte(c.IDCLIENTS)}>
                        {texte(c.RAISON_SOCIALE)}
                      </option>
                    ))}
                  </Liste>
                </Champ>
                <Champ>
                  <Libelle obligatoire htmlFor="op-type-sortie">
                    Type de sortie
                  </Libelle>
                  <Liste id="op-type-sortie" aria-required="true" value={values["IDTYPE_SORTIE"] ?? ''} onChange={(event) => changerTypeSortie(event.target.value)}>
                    <option value="">—</option>
                    {TYPES_SORTIE.map((t) => (
                      <option key={t.valeur} value={t.valeur}>
                        {t.libelle}
                      </option>
                    ))}
                  </Liste>
                </Champ>
                <Champ>
                  <Libelle obligatoire htmlFor="op-type-regie">
                    Type de régie
                  </Libelle>
                  <Liste id="op-type-regie" aria-required="true" value={values["IDTYPE_REGIE"] ?? ''} onChange={(event) => change("IDTYPE_REGIE", event.target.value)}>
                    <option value="">—</option>
                    {typesRegie.map((t) => (
                      <option key={t.valeur} value={t.valeur}>
                        {t.libelle}
                      </option>
                    ))}
                  </Liste>
                </Champ>
                <div className="form-section">
                  Document d'accompagnement
                </div>
                <Champ>
                  <Libelle htmlFor="op-timbre">
                    Numéro de timbre
                  </Libelle>
                  <Saisie id="op-timbre" aria-describedby="op-doc-aide" value={values["NUM_TIMBRE"] ?? ''} onChange={(event) => change("NUM_TIMBRE", event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="op-dae">
                    N° d'accompagnement
                  </Libelle>
                  <Saisie id="op-dae" aria-describedby="op-doc-aide" value={values["NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
                </Champ>
                <Aide className="field--full" id="op-doc-aide">
                  Au moins l'un des deux est obligatoire : numéro de timbre ou n° d'accompagnement.
                </Aide>
              </GrilleFormulaire>
              <div className="row">
                <span className="spacer"></span>
                {/* `controles_champs` : « Régie » visible pour les régies DAE carburation, DAE sortie bouche, DSAE et demi-tarif. */}
                {regieVisible(identifiant(values.IDTYPE_REGIE)) && (
                  <a className="btn btn--small" id="lien-regie" href="#/operation-de-vente" aria-describedby="regie-aide" onClick={(event) => regie(event)}>
                    <Icone nom="transfer" />
                    Régie : transport et accompagnement
                  </a>
                )}
              </div>
              <Aide id="regie-aide">
                Ouvre la section « Régie » : transport, destinataire, facture, DCA et dématérialisation.
              </Aide>
            </Carte>
            <details className="fold" id="regie" open={regieOuverte} onToggle={(event) => setRegieOuverte(event.currentTarget.open)}>
              <summary>
                <h2 className="card__title" id="t-regie">
                  Régie : transport et accompagnement
                </h2>
              </summary>
              <div className="fold__body">
                <GrilleFormulaire>
                  <div className="form-section">
                    Transport
                  </div>
                  <Champ>
                    <Libelle htmlFor="rg-transporteur">
                      Transporteur
                    </Libelle>
                    <Liste id="rg-transporteur" value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)}>
                      <option value="">—</option>
                      {transporteurs.map((t) => (
                        <option key={texte(t.IDTRANSPORTEURS)} value={texte(t.IDTRANSPORTEURS)}>
                          {texte(t.RAISON_SOCIALE)}
                        </option>
                      ))}
                    </Liste>
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-immat">
                      Immatriculation
                    </Libelle>
                    <Saisie id="rg-immat" value={values["IMMATRICULATION"] ?? ''} onChange={(event) => change("IMMATRICULATION", event.target.value)} />
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-parcours">
                      Parcours
                    </Libelle>
                    <Liste id="rg-parcours" value={values["PARCOURS"] ?? ''} onChange={(event) => change("PARCOURS", event.target.value)}>
                      <option value="">—</option>
                      {PARCOURS.map((p) => (
                        <option key={p.valeur} value={p.valeur}>
                          {p.libelle}
                        </option>
                      ))}
                    </Liste>
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-plomb">
                      Numéro de plomb
                    </Libelle>
                    <Saisie id="rg-plomb" value={values["NUM_PLOMB"] ?? ''} onChange={(event) => change("NUM_PLOMB", event.target.value)} />
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-delai-h">
                      Délai en heures
                    </Libelle>
                    <Saisie id="rg-delai-h" inputMode="numeric" aria-describedby="rg-delai-aide" value={values["DELAI_HEURES"] ?? ''} onChange={(event) => change("DELAI_HEURES", event.target.value)} />
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-delai-j">
                      ou délai en jours
                    </Libelle>
                    <Saisie id="rg-delai-j" inputMode="numeric" aria-describedby="rg-delai-aide" value={values["DELAI_JOURS"] ?? ''} onChange={(event) => change("DELAI_JOURS", event.target.value)} />
                  </Champ>
                  <Aide className="field--full" id="rg-delai-aide">
                    Le délai de transport se saisit en heures ou en jours.
                  </Aide>
                  <Champ>
                    <Libelle htmlFor="rg-depart">
                      Heure de départ
                    </Libelle>
                    <Saisie id="rg-depart" type="time" value={values["HEURE_DEPART"] ?? ''} onChange={(event) => change("HEURE_DEPART", event.target.value)} />
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-cee">
                      Point de sortie CEE
                    </Libelle>
                    <Saisie id="rg-cee" value={values["POINT_SORTIE_CEE"] ?? ''} onChange={(event) => change("POINT_SORTIE_CEE", event.target.value)} />
                  </Champ>
                  <Champ pleineLargeur>
                    <Libelle htmlFor="rg-comment">
                      Autre précision concernant le transport
                    </Libelle>
                    <ZoneTexte id="rg-comment" value={values["TRANSPORT_COMMENTAIRE"] ?? ''} onChange={(event) => change("TRANSPORT_COMMENTAIRE", event.target.value)} />
                  </Champ>
                  <div className="form-section">
                    Destinataire et facture
                  </div>
                  <Champ pleineLargeur>
                    <Libelle htmlFor="rg-dest">
                      Destinataire
                    </Libelle>
                    <Liste id="rg-dest" value={values["IDDESTINATAIRE"] ?? ''} onChange={(event) => change("IDDESTINATAIRE", event.target.value)}>
                      <option value="">—</option>
                      {clients.map((c) => (
                        <option key={texte(c.IDCLIENTS)} value={texte(c.IDCLIENTS)}>
                          {texte(c.RAISON_SOCIALE)}
                        </option>
                      ))}
                    </Liste>
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-facture">
                      N° facture
                    </Libelle>
                    <Saisie id="rg-facture" value={values["NUM_FACTURE"] ?? ''} onChange={(event) => change("NUM_FACTURE", event.target.value)} />
                  </Champ>
                  <div className="form-section">
                    DCA
                  </div>
                  <Champ>
                    <Libelle htmlFor="rg-dca-date">
                      Date
                    </Libelle>
                    <Saisie id="rg-dca-date" type="date" value={values["DCADATE"] ?? ''} onChange={(event) => change("DCADATE", event.target.value)} />
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="rg-dca-ordre">
                      N° ordre
                    </Libelle>
                    <Saisie id="rg-dca-ordre" value={values["DCANOOR"] ?? ''} onChange={(event) => change("DCANOOR", event.target.value)} />
                  </Champ>
                </GrilleFormulaire>
                <div className="row">
                  <Bouton taille="petit" onClick={() => retour()}>
                    Retour
                  </Bouton>
                  <span className="spacer"></span>
                  <a className="btn btn--small" href="#/operation-de-vente" aria-describedby="t-regie" onClick={(event) => dematerialisation(event)}>
                    <Icone nom="upload" />
                    Dématérialisation DAE / DSA
                  </a>
                </div>
              </div>
            </details>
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
                <MessagesAide messages={MESSAGES_CONTROLES} />
              </div>
            </details>
            <details className="fold">
              <summary>
                Messages des paramètres à l'ouverture
              </summary>
              <div className="fold__body">
                <MessagesAide messages={MESSAGES_PARAMETRES} />
              </div>
            </details>
          </aside>
        </div>
        <Carte id="lignes" aria-labelledby="t-lignes">
          <CarteEnTete>
            <CarteTitre id="t-lignes">
              Produits vendus
            </CarteTitre>
            <Badge>
              {pluriel(lignes.length, 'ligne', 'lignes')}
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
            « Enlever la ligne » retire la ligne sélectionnée, après confirmation. Une vente n'a que des produits en sortie.
          </Aide>
          <ZoneTableau>
            <Tableau>
              <caption>
                Lignes de la vente (produits en sortie)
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
                      <span>Code</span>
                      {" · "}
                      <span>Famille</span>
                      {" · "}
                      <span>Capacité bouteille</span>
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
                      <span>Circulation</span>
                      {" · "}
                      <span>Sécurité sociale</span>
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
                      <span>Unité</span>
                      {" · "}
                      <span>Unité de stockage 1</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    Volume
                  </th>
                  <th scope="col" className="table__num">
                    <span>
                      Qté piquette
                    </span>
                    <br />
                    <small>
                      <span>Unité piquette</span>
                      {" · "}
                      <span>code</span>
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
                    Alcool livré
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
                            <span>{texte(ligne.CODE_PRODUIT)}</span>
                            {" · "}
                            <span>{texte(ligne.LIBELLE_FAMILLE)}</span>
                            {" · "}
                            <span>{`${valeurNombre(ligne.CAPACITE_BOUTEILLE, 2)} l`}</span>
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
                        <span>{valeurMontant(ligne.DROIT_CIRCULATION)}</span>
                        {" · "}
                        <span>{valeurMontant(ligne.DROIT_SECU)}</span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Degré d'alcool en % vol., ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.DEGRE)} onChange={(event) => changerLigne(index, "DEGRE", event.target.value)} />
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Quantité, ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.QTE)} onChange={(event) => changerLigne(index, "QTE", event.target.value)} />
                      <br />
                      <small className="muted">
                        <span>{texte(ligne.LIBELLE_UNITE_1)}</span>
                        {" · "}
                        <span>{texte(ligne.CODE_UNITE_1)}</span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Saisie inputMode="decimal" aria-label={`Volume, ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.VOLUME)} onChange={(event) => changerLigne(index, "VOLUME", event.target.value)} />
                    </td>
                    <td className="table__num">
                      {/* `QTE_PIQUETTE` (entrée dans le champ) : sans unité piquette, la saisie est refusée. */}
                      <Saisie inputMode="decimal" readOnly={identifiant(ligne.IDUNITES_STOCKAGES_2) < 1} aria-label={`Quantité piquette, ligne ${texte(ligne.LIBELLE_PRODUIT)}`} value={texte(ligne.QTE_PIQUETTE)} onChange={(event) => changerLigne(index, "QTE_PIQUETTE", event.target.value)} />
                      <br />
                      <small className="muted">
                        <span>{texte(ligne.LIBELLE_UNITE_2)}</span>
                        {" · "}
                        <span>{texte(ligne.CODE_UNITE_2)}</span>
                      </small>
                    </td>
                    <td className="table__num">
                      <span>
                        {`${valeurNombre(ligne.QTE_EN_STOCK, 2)} ${texte(ligne.LIBELLE_UNITE_1)}`}
                      </span>
                      <br />
                      <small className="muted">
                        {`piquette ${valeurNombre(ligne.QTE_PIQUETTE_EN_STOCK, 2)} ${texte(ligne.LIBELLE_UNITE_2)}`}
                      </small>
                    </td>
                    <td className="table__num">
                      <strong>
                        {`${valeurNombre(ligne.ALCOOL_PUISSANCE, 2)} hl AP`}
                      </strong>
                    </td>
                  </tr>
                ))}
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
                    Identifiants des lignes de la vente
                  </caption>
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
          <span className="muted">
            Lignes
          </span>
          <Montant>
            {formatNombre(lignes.length)}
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
            onNon={question.onNon ?? (() => setQuestion(null))}
          />
        )}
      </div>
  );
}
