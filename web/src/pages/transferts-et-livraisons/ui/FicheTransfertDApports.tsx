// Écran construit sur sa maquette (docs/maquettes/fiche_apport_transfert.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import {
  apportTransfertGateway,
  type ApportTransfert,
  type DrapeauxEnregistrement,
  type FeuTransfert,
  type ProduitsDisponibles,
  type TransfertSaisi,
} from '../../../entities/apport-transfert';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { transporteursGateway, type Transporteurs } from '../../../entities/transporteurs';
import { vitiRecettesDouanesGateway, type VitiRecettesDouanes } from '../../../entities/viti-recettes-douanes';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import {
  Aide,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  ElementListe,
  Espace,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  ListeElements,
  MenuDeroulant,
  Montant,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { Dialogue, EnTetePage, FilArianePage, Message, QuestionOuiNon, dateIso, formatDate, formatDateHeure, formatNombre } from '../../../shared/ui';
import './liste-des-transferts-d-apports.css';
import { lireNombre, texteNombre } from '../model/nombre';

/**
 * Écran d'origine Fiche transfert d'apports (« Fiche transfert d'apports »), lot L1 — Transferts et livraisons.
 *
 * Ouverte par son adresse (la liste des transferts y navigue sans valeurs), la fiche est en création.
 * « Premier », « Précédent », « Suivant », « Dernier » parcourent les transferts enregistrés (déduction : la
 * liste ne transmet pas sa sélection, la sélection parcourue est donc l'ensemble des transferts, par numéro).
 *
 * Règles d'origine (Actualiser_Feux, Controle_Fiche_Local) : portées par le serveur
 * (`POST /apport_transfert/controler`, `/creer`, `/:id/modifier`, CONTRAT-LOT.md) ; l'écran affiche les feux et
 * le message de l'API tels quels :
 * - [TRA-R1] « Libellé obligatoire! » ; [TRA-R2] « Type d'apport  obligatoire! » ; [TRA-R3] « Date du transfert
 *   incorrecte » ; [TRA-R4] « Site d'origine obligatoire! » ; [TRA-R5] « Site de destination obligatoire! » ;
 *   [TRA-R6] « Les sites d'origine et de destination doivent être différents » ; [TRA-R7] « Produit obligatoire! » ;
 * - [TRA-R8] « Produit non autorisé pour ce type d'apport! » ; [TRA-R9] « Poids net obligatoire! » ; [TRA-R10]
 *   « Le poids saisi est supérieur au poids disponible pour ce produit! » (débloquable) ; [TRA-R11] « Volume
 *   obligatoire! » ; [TRA-R12] « Le volume saisi est supérieur au volume disponible pour ce produit! » (débloquable) ;
 * - [TRA-R13] « Degré obligatoire! » ; [TRA-R14] « Alcool puissance obligatoire! » (produit liquide) ;
 * - [TRA-R15] « N° de timbre absent » et [TRA-R16] « N° d'accompagnement absent » (feux orange).
 * - En création, la date de départ reçoit la date et l'heure du jour et le libellé est proposé (RADAffiche_Local,
 *   GereLibelle, rappelée à chaque modification de la date et au choix d'un produit) : [TRA-R1] ne s'allume
 *   qu'avec un libellé vidé après ces choix, [TRA-R3] qu'avec une date vidée ou illisible (décision du référent,
 *   option a, qualifiée selon DEC-22).
 * - Modification : question de la liaison à l'apurement SV8 (Validation_Local l. 23), posée par `QuestionOuiNon`,
 *   « Non » par défaut ; sur « Non », la saisie reprend.
 *
 * À reprendre :
 * - [COM-R48] à [COM-R106], [COM-R3] à [COM-R5] : contrôles de l'opération de relogement générée
 *   (`MonOperation:Controle_Operation`), appliqués seulement si `Transfert_Avec_Relogement_Prod()` est vrai ; le
 *   module production est lu inactif (CONTRAT-LOT.md) et `controler` ne les renvoie pas.
 * - « Génération du relogement entrée » : visible seulement avec le relogement automatique (bOpProdAuto,
 *   RADAffiche_Local), lu inactif : l'interrupteur reste masqué et n'est pas enregistré.
 * - Recalcul de l'alcool pur et du degré à la sortie des champs (CalculerAlcool, Calculerdegre, avec leurs
 *   questions) : calcul absent du contrat ; règle métier qui ne s'écrit pas dans l'écran.
 * - Grisage du poids et du volume selon le type de produit (Gere_Affichage_Champ, Degrise_Grise_Champ) : code de
 *   Degrise_Grise_Champ absent de l'espace ; les aides sous les champs disent l'obligation.
 * - Impression automatique après l'enregistrement (`Int_Impression`, Lance_Edition « AP-TR-001 ») et lecture du
 *   paramètre « Dossier[Préférences] » / « OpImpAuto » : aucun port d'impression ni de paramètre au contrat.
 * - « Imprimer la fiche » : la fiche n'a pas d'impression propre ; l'origine affiche `Variables.sEnCoursDev`,
 *   texte absent de l'espace.
 * - « Fermer » (Fermer → Annulation → Annulation_Local, consigne de l'équipe) : sans modification, ou en
 *   consultation, la fiche se ferme et revient à l'écran précédent (gclFiche:Annulation, Terminaison). En création ou en
 *   modification avec une saisie de l'utilisateur (GP_CHAMP..Modifié), question à trois choix : Valider
 *   (Validation_Local), Ne pas valider (fiche marquée non modifiée, puis fermeture), Retourner sur la fiche
 *   (RepriseSaisie). Textes `MsgConfirmeModification1/2` absents de l'espace : texte provisoire de l'équipe
 *   « Voulez-vous enregistrer les modifications : <titre de la fiche> ? », à revoir par l'équipe métier.
 * - « Modifier (Ctrl+M) » : blocage de l'enregistrement du poste (Bloque_Enregistrement, [COM-R9], [COM-R10],
 *   [COM-R19] à [COM-R22]) sans équivalent web ; la concurrence relève du serveur (DEC-26).
 * - « Détail des messages » : la page du socle ne reçoit pas les feux de la fiche (page, pas un dialogue).
 * - « Déverrouiller les erreurs bloquantes » n'est pas grisé sans feu débloquable (Presence_Deverouillables).
 * - Raccourcis clavier F5, Ctrl+M et Insert des boutons d'origine.
 */

type Valeurs = Record<string, string>;
type Mode = 'creation' | 'visu' | 'modif';
type TonMessage = 'info' | 'succes' | 'erreur';

interface Question {
  question: string;
  detail?: string;
  onOui: () => void;
  onNon: () => void;
}

/** Valeurs reprises par la création suivante (RADApres_Enregistrement, puis RADAffiche_Local). */
interface Cascade {
  type: string;
  origine: string;
  destination: string;
}

const PAGE = 'fiche-transfert-d-apports';
const LIBELLE_PAR_DEFAUT = 'Transfert d’apports';
const DATE_ISO = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?$/;
const DATE_FR = /^(\d{2})\/(\d{2})\/(\d{4})(?: (\d{2}):(\d{2})(?::(\d{2}))?)?$/;
const AUCUN_DISPONIBLE: ProduitsDisponibles = { connu: false, elements: [] };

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

/** Identifiant choisi dans une liste ; absent sans choix (contrôlé « ≤ 0 » par le serveur). */
function identifiant(valeur: unknown): number | undefined {
  const lu = nombre(valeur);
  return lu === undefined || lu === 0 ? undefined : lu;
}

function composerDateHeure(annee: string, mois: string, jour: string, heure?: string, minute?: string, seconde?: string): string {
  return `${annee}-${mois}-${jour}T${heure ?? '00'}:${minute ?? '00'}:${seconde ?? '00'}`;
}

/** Date et heure saisies (« JJ/MM/AAAA HH:MM » ou « AAAA-MM-JJTHH:MM ») pour l'API ; `undefined` si illisibles. */
function dateHeureApi(saisie: string | undefined): string | undefined {
  const lue = (saisie ?? '').trim();
  const iso = DATE_ISO.exec(lue);
  if (iso) return composerDateHeure(iso[1], iso[2], iso[3], iso[4], iso[5], iso[6]);
  const fr = DATE_FR.exec(lue);
  if (fr) return composerDateHeure(fr[3], fr[2], fr[1], fr[4], fr[5], fr[6]);
  return undefined;
}

/**
 * Date facture saisie (« JJ/MM/AAAA », comme les autres dates de la fiche, ou « AAAA-MM-JJ ») envoyée à l'API en
 * « AAAA-MM-JJ », comme avant ; absente si vide ; une saisie illisible est transmise telle quelle et l'API la refuse.
 */
function dateFactureApi(saisie: string | undefined): string | undefined {
  const lue = (saisie ?? '').trim();
  if (lue === '') return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(lue)) return lue;
  return dateIso(lue) || lue;
}

/** Date et heure du jour « AAAA-MM-JJTHH:MM » : `gdate + HeureSys()` à l'origine. */
function maintenant(): string {
  const date = new Date();
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}

function memeTexte(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

/** GereLibelle : « Transfert d’apports[ de <produit affiché>][ du JJ/MM/AAAA] ». */
function libelleTheorique(produit: string | undefined, dateSaisie: string | undefined): string {
  let libelle = LIBELLE_PAR_DEFAUT;
  if (produit) libelle = `${libelle} de ${produit}`;
  const date = dateHeureApi(dateSaisie);
  if (date) libelle = `${libelle} du ${formatDate(date)}`;
  return libelle;
}

/** Fiche en création (RADAffiche_Local) : date au jour et à l'heure, impression cochée, sites et type repris. */
function valeursCreation(cascade?: Cascade): Valeurs {
  return {
    SAI_DATE_MVT: formatDateHeure(maintenant()),
    CMB_IDAPPORT_TYPE: cascade?.type ?? '',
    CMB_SiteOrigine: cascade?.origine ?? '',
    CMB_SiteDestination: cascade?.destination ?? '',
    Int_Impression: 'true',
    Int_GENERATION_RELOGEMENT_ENTREE: 'false',
    FLAGFACTURETRANSPORTEUR: 'false',
  };
}

/** Champs de la fiche depuis un transfert enregistré (liaisons de l'écran d'origine). */
function valeursDepuis(transfert: ApportTransfert, impression: string): Valeurs {
  return {
    CMB_IDAPPORT_TYPE: texte(transfert.IDAPPORT_TYPE),
    CMB_SiteOrigine: texte(transfert.IDSITES_DISTILLERIES_ORIGINE),
    CMB_SiteDestination: texte(transfert.IDSITES_DISTILLERIES_DESTINATION),
    CMB_Transporteur: texte(transfert.IDTRANSPORTEURS),
    CMB_Recette: texte(transfert.IDVITI_RECETTES_DOUANES),
    CMB_Produits: texte(transfert.IDPRODUITS),
    SAI_DATE_MVT: formatDateHeure(transfert.DATE_MVT),
    SAI_LIBELLE: texte(transfert.LIBELLE),
    SAI_NUM_TIMBRE: texte(transfert.NUM_TIMBRE),
    SAI_NUM_DOC_ACCOMPAGNEMENT: texte(transfert.NUM_DOC_ACCOMPAGNEMENT),
    // Décimaux servis en chaîne par l'API (« 10.500000 ») : saisis tels que lus (« 10.5 »).
    SAI_POIDSNET: texteNombre(transfert.POIDSNET),
    SAI_VOLUME: texteNombre(transfert.VOLUME),
    SAI_Degre: texteNombre(transfert.DEGRE),
    SAI_ALCP: texteNombre(transfert.ALCP),
    OBSERVATION: texte(transfert.OBSERVATION),
    NUM_TICKET: texte(transfert.NUM_TICKET),
    DATE_ARRIVEE: formatDateHeure(transfert.DATE_ARRIVEE),
    FLAGFACTURETRANSPORTEUR: String(Boolean(transfert.FLAGFACTURETRANSPORTEUR)),
    NUMFACTURETRANSPORTEUR: texte(transfert.NUMFACTURETRANSPORTEUR),
    DATEFACTURETRANSPORTEUR: formatDate(texte(transfert.DATEFACTURETRANSPORTEUR)),
    FicheMere_DateMaj: formatDateHeure(transfert.DATEHEURE_MODIFICATION),
    Int_Impression: impression,
    Int_GENERATION_RELOGEMENT_ENTREE: String(texte(transfert.IDOPERATIONS_ENTETES_ENTREE) !== '' && transfert.IDOPERATIONS_ENTETES_ENTREE !== 0),
  };
}

/** Corps envoyé au contrôle et à l'enregistrement (mêmes noms que la ressource). */
function transfertSaisi(valeurs: Valeurs, idTransfert: number | undefined): TransfertSaisi {
  return {
    ...(idTransfert === undefined ? {} : { IDAPPORT_TRANSFERT: idTransfert }),
    IDAPPORT_TYPE: identifiant(valeurs.CMB_IDAPPORT_TYPE),
    IDSITES_DISTILLERIES_ORIGINE: identifiant(valeurs.CMB_SiteOrigine),
    IDSITES_DISTILLERIES_DESTINATION: identifiant(valeurs.CMB_SiteDestination),
    IDTRANSPORTEURS: identifiant(valeurs.CMB_Transporteur),
    IDVITI_RECETTES_DOUANES: identifiant(valeurs.CMB_Recette),
    IDPRODUITS: identifiant(valeurs.CMB_Produits),
    DATE_MVT: dateHeureApi(valeurs.SAI_DATE_MVT),
    LIBELLE: valeurs.SAI_LIBELLE ?? '',
    NUM_TIMBRE: valeurs.SAI_NUM_TIMBRE ?? '',
    NUM_DOC_ACCOMPAGNEMENT: valeurs.SAI_NUM_DOC_ACCOMPAGNEMENT ?? '',
    POIDSNET: nombre(valeurs.SAI_POIDSNET) ?? 0,
    VOLUME: nombre(valeurs.SAI_VOLUME) ?? 0,
    DEGRE: nombre(valeurs.SAI_Degre) ?? 0,
    ALCP: nombre(valeurs.SAI_ALCP) ?? 0,
    OBSERVATION: valeurs.OBSERVATION ?? '',
    NUM_TICKET: valeurs.NUM_TICKET ?? '',
    DATE_ARRIVEE: dateHeureApi(valeurs.DATE_ARRIVEE),
    FLAGFACTURETRANSPORTEUR: valeurs.FLAGFACTURETRANSPORTEUR === 'true',
    NUMFACTURETRANSPORTEUR: valeurs.NUMFACTURETRANSPORTEUR ?? '',
    DATEFACTURETRANSPORTEUR: dateFactureApi(valeurs.DATEFACTURETRANSPORTEUR),
  };
}

/** Produit liquide : ni marc (« M ») ni autre solide (« S »), type vide compris (Renvoyer_Produit_Est_un_Liquide). */
function estUnLiquide(typeMLV: string | undefined): boolean {
  return typeMLV !== 'M' && typeMLV !== 'S';
}

function parLibelle<T extends { LIBELLE?: string }>(a: T, b: T): number {
  return texte(a.LIBELLE).localeCompare(texte(b.LIBELLE), 'fr');
}

function parNumero(a: ApportTransfert, b: ApportTransfert): number {
  return (a.IDAPPORT_TRANSFERT ?? 0) - (b.IDAPPORT_TRANSFERT ?? 0);
}

function pluriel(nombreElements: number, singulier: string, plurielTexte: string): string {
  return `${formatNombre(nombreElements)} ${nombreElements > 1 ? plurielTexte : singulier}`;
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Question d'origine reçue de l'API, sur plusieurs lignes : la première est la question. */
function decouperQuestion(question: string): { question: string; detail?: string } {
  const [premiere, ...suite] = question.split(/\r?\n/);
  const detail = suite.join(' ').trim();
  return { question: premiere, detail: detail === '' ? undefined : detail };
}

/** Un feu levé par « Déverrouiller les erreurs bloquantes » ne bloque plus (Debloquer_TousFeuxRouge). */
function estDebloque(feu: FeuTransfert, deverrouille: boolean): boolean {
  return feu.niveau === 2 && feu.deblocable && deverrouille;
}

interface EtatFeux {
  bloquantes: string;
  alertes: string;
  global: { ton: 'succes' | 'alerte' | 'danger'; libelle: string } | null;
}

/** Feux tricolores de la fiche (Gerer_Allumage_Feux) ; sans réponse du contrôle, aucun feu n'est affirmé. */
function etatFeux(feux: FeuTransfert[] | null, deverrouille: boolean): EtatFeux {
  if (feux === null) {
    return { bloquantes: 'Erreurs bloquantes non contrôlées', alertes: 'Alertes non contrôlées', global: null };
  }
  const rouges = feux.filter((feu) => feu.niveau === 2 && !estDebloque(feu, deverrouille)).length;
  const oranges = feux.filter((feu) => feu.niveau === 1).length;
  let global: EtatFeux['global'] = { ton: 'succes', libelle: 'Conforme' };
  if (oranges > 0) global = { ton: 'alerte', libelle: 'Alerte' };
  if (rouges > 0) global = { ton: 'danger', libelle: 'Erreur bloquante' };
  return {
    bloquantes: rouges === 0 ? "Pas d'erreur bloquante" : pluriel(rouges, 'erreur bloquante', 'erreurs bloquantes'),
    alertes: oranges === 0 ? "Pas d'alerte" : pluriel(oranges, 'alerte', 'alertes'),
    global,
  };
}

/** Badge d'un feu de la liste : la nature est écrite, pas seulement portée par la couleur. */
function badgeFeu(feu: FeuTransfert, deverrouille: boolean): { ton: 'danger' | 'alerte' | 'info'; libelle: string } {
  if (estDebloque(feu, deverrouille)) return { ton: 'info', libelle: 'Déverrouillée' };
  if (feu.niveau === 2) return { ton: 'danger', libelle: 'Erreur bloquante' };
  return { ton: 'alerte', libelle: 'Alerte' };
}

export default function FicheTransfertDApports() {
  const [values, setValues] = useState<Valeurs>(() => valeursCreation());
  /** Dernier libellé proposé par la fiche (sLibelleProgramme). */
  const [libelleProgramme, setLibelleProgramme] = useState('');
  const [mode, setMode] = useState<Mode>('creation');
  const [transferts, setTransferts] = useState<ApportTransfert[]>([]);
  /** Rang du transfert affiché dans la sélection parcourue (1 au premier) ; 0 en création. */
  const [position, setPosition] = useState(0);
  const [courant, setCourant] = useState<ApportTransfert | null>(null);
  const [feux, setFeux] = useState<FeuTransfert[] | null>(null);
  const [deverrouille, setDeverrouille] = useState(false);
  const [disponibles, setDisponibles] = useState<ProduitsDisponibles>(AUCUN_DISPONIBLE);
  const [types, setTypes] = useState<ApportType[]>([]);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [transporteurs, setTransporteurs] = useState<Transporteurs[]>([]);
  const [recettes, setRecettes] = useState<VitiRecettesDouanes[]>([]);
  const [produits, setProduits] = useState<Produits[]>([]);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<TonMessage>('erreur');
  const [question, setQuestion] = useState<Question | null>(null);
  /** GP_CHAMP..Modifié : vrai après une saisie de l'utilisateur (pas après une valeur posée par la fiche). */
  const [modifie, setModifie] = useState(false);
  /** Question d'Annulation_Local, ouverte par « Fermer » sur une fiche modifiée. */
  const [questionFermeture, setQuestionFermeture] = useState(false);
  /** Compteur des fiches affichées (ouverture, parcours, création suivante) : relance GereLibelle. */
  const [affichage, setAffichage] = useState(0);
  const transfertsPort = useGateway(apportTransfertGateway);
  const typesPort = useGateway(apportTypeGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const transporteursPort = useGateway(transporteursGateway);
  const recettesPort = useGateway(vitiRecettesDouanesGateway);
  const produitsPort = useGateway(produitsGateway);

  const idCourant = mode === 'creation' ? undefined : courant?.IDAPPORT_TRANSFERT;

  function afficher(texteMessage: string, ton: TonMessage) {
    setTonMessage(ton);
    setMessage(texteMessage);
  }

  function afficherErreur(cause: unknown) {
    afficher(messageErreur(cause), 'erreur');
  }

  function chargerTransferts() {
    transfertsPort
      .list()
      .then((lus) => setTransferts([...lus].sort(parNumero)))
      .catch(afficherErreur);
  }

  // Ouverture : listes de la fiche (Combos.Charge_Combo_Sur_Table, triées sur le libellé) et transferts parcourus.
  useEffect(() => {
    typesPort.list().then((lus) => setTypes([...lus].sort(parLibelle))).catch(afficherErreur);
    sitesPort.list().then((lus) => setSites([...lus].sort(parLibelle))).catch(afficherErreur);
    transporteursPort
      .list()
      .then((lus) => setTransporteurs([...lus].sort((a, b) => texte(a.RAISON_SOCIALE).localeCompare(texte(b.RAISON_SOCIALE), 'fr'))))
      .catch(afficherErreur);
    recettesPort.list().then((lus) => setRecettes([...lus].sort(parLibelle))).catch(afficherErreur);
    // Produits dont le type (TypeMLV) est renseigné.
    produitsPort
      .list()
      .then((lus) => setProduits(lus.filter((p) => texte(p.TypeMLV).trim() !== '').sort(parLibelle)))
      .catch(afficherErreur);
    chargerTransferts();
  }, []);

  const produit = produits.find((p) => texte(p.IDPRODUITS) === values.CMB_Produits);
  const liquide = estUnLiquide(produit?.TypeMLV);

  /** GereLibelle : propose le libellé tant qu'il est vide ou égal au dernier libellé proposé. */
  function appliquerAvecLibelle(suivantes: Valeurs, programme: string) {
    const produitChoisi = produits.find((p) => texte(p.IDPRODUITS) === suivantes.CMB_Produits);
    const actuel = suivantes.SAI_LIBELLE ?? '';
    if (actuel !== '' && !memeTexte(actuel, programme)) {
      setValues(suivantes);
      return;
    }
    const theorique = libelleTheorique(produitChoisi?.LIBELLE, suivantes.SAI_DATE_MVT);
    setLibelleProgramme(theorique);
    setValues({ ...suivantes, SAI_LIBELLE: theorique });
  }

  // Ouverture et fiche affichée (RADAffiche_Local) : libellé proposé, une fois les produits lus.
  useEffect(() => {
    appliquerAvecLibelle(values, libelleProgramme);
  }, [produits, affichage]);

  const change = (name: string, value: string) => {
    setModifie(true);
    setValues((current) => ({ ...current, [name]: value }));
  };

  /** Date de départ, à chaque modification : libellé proposé (GereLibelle). */
  function changerDate(valeur: string) {
    setModifie(true);
    appliquerAvecLibelle({ ...values, SAI_DATE_MVT: valeur }, libelleProgramme);
  }

  /** Choix du produit (Selection_produit) : libellé proposé, feux recalculés. */
  function choisirProduit(valeur: string) {
    setModifie(true);
    appliquerAvecLibelle({ ...values, CMB_Produits: valeur }, libelleProgramme);
  }

  // Produits disponibles (Actualiser_tableProduitsDispo) : à l'ouverture, au choix du type d'apport ou du site d'origine.
  useEffect(() => {
    transfertsPort
      .produitsDisponibles({
        idApportType: identifiant(values.CMB_IDAPPORT_TYPE),
        idSiteOrigine: identifiant(values.CMB_SiteOrigine),
        idTransfert: idCourant,
      })
      .then(setDisponibles)
      .catch((cause: unknown) => {
        setDisponibles(AUCUN_DISPONIBLE);
        afficherErreur(cause);
      });
  }, [values.CMB_IDAPPORT_TYPE, values.CMB_SiteOrigine, idCourant]);

  /** Actualiser_Feux : feux recalculés par le contrôle du serveur, sans écriture. */
  async function controler() {
    try {
      setFeux(await transfertsPort.controler(transfertSaisi(values, idCourant)));
    } catch (cause) {
      setFeux(null);
      afficherErreur(cause);
    }
  }

  // À l'ouverture et à chaque changement de la saisie (sortie des champs et choix des listes à l'origine).
  useEffect(() => {
    const minuterie = window.setTimeout(() => void controler(), 300);
    return () => window.clearTimeout(minuterie);
  }, [values, idCourant]);

  /** Fiche affichée en consultation : un transfert enregistré. */
  function afficherTransfert(transfert: ApportTransfert, rang: number, modeSuivant: Mode) {
    setCourant(transfert);
    setPosition(rang);
    setMode(modeSuivant);
    setModifie(false);
    setDeverrouille(false);
    setLibelleProgramme('');
    setValues(valeursDepuis(transfert, values.Int_Impression ?? 'true'));
    setAffichage((rang) => rang + 1);
  }

  /** Premier, Precedent, Suivant, Dernier : parcours de la sélection (déduction : tous les transferts). */
  function allerA(rang: number) {
    if (transferts.length === 0) return;
    const borne = Math.min(Math.max(rang, 1), transferts.length);
    afficherTransfert(transferts[borne - 1], borne, mode === 'modif' ? 'modif' : 'visu');
  }

  /** Nouvelle fiche en création, avec les valeurs reprises du transfert enregistré (saisie en cascade). */
  function nouvelleCreation(cascade?: Cascade) {
    setCourant(null);
    setPosition(0);
    setMode('creation');
    setModifie(false);
    setDeverrouille(false);
    setLibelleProgramme('');
    setFeux(null);
    setValues(valeursCreation(cascade));
    setAffichage((rang) => rang + 1);
  }

  /**
   * Enregistrement (gclFiche:Validation) : le serveur rejoue les feux ; le premier feu rouge refuse (400, message
   * du feu) ; un feu débloquable non levé répond 409 ; en modification, la question SV8 vient d'abord.
   */
  async function enregistrer(drapeaux: DrapeauxEnregistrement): Promise<ApportTransfert | null> {
    const saisie = transfertSaisi(values, idCourant);
    const complets = { ...drapeaux, deverrouille: drapeaux.deverrouille || deverrouille };
    const resultat =
      idCourant === undefined ? await transfertsPort.creer(saisie, complets) : await transfertsPort.modifier(String(idCourant), saisie, complets);
    if (resultat.statut === 'enregistre') return resultat.transfert;
    if (resultat.statut === 'deverrouillage_requis') {
      // Feu rouge débloquable : la fiche reste bloquée tant qu'il n'est pas déverrouillé.
      afficher(resultat.message, 'erreur');
      return null;
    }
    return new Promise((resoudre) => poserQuestionSv8(resultat.question, complets, resoudre));
  }

  /** Question de la liaison SV8 : sur « Oui », la même demande repart avec `confirme`. */
  function poserQuestionSv8(texteQuestion: string, drapeaux: DrapeauxEnregistrement, resoudre: (transfert: ApportTransfert | null) => void) {
    const echec = (cause: unknown) => {
      afficherErreur(cause);
      resoudre(null);
    };
    setQuestion({
      ...decouperQuestion(texteQuestion),
      onOui: () => {
        setQuestion(null);
        enregistrer({ ...drapeaux, confirme: true }).then(resoudre).catch(echec);
      },
      // Sur « Non », la saisie reprend (RepriseSaisie) : rien n'est enregistré.
      onNon: () => {
        setQuestion(null);
        resoudre(null);
      },
    });
  }

  async function okF5() {
    // Validation_Local puis gclFiche:Validation : enregistrement, puis la fiche se ferme.
    setMessage('');
    try {
      const enregistre = await enregistrer({});
      if (!enregistre) return;
      afficher('Enregistré.', 'succes');
      fermer(true);
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  async function nouveauIns() {
    // Validation_Creation_Cascade : enregistrement, puis une nouvelle fiche reprend le type et les sites.
    setMessage('');
    try {
      const enregistre = await enregistrer({});
      if (!enregistre) return;
      afficher('Enregistré.', 'succes');
      chargerTransferts();
      nouvelleCreation({
        type: texte(enregistre.IDAPPORT_TYPE) || (values.CMB_IDAPPORT_TYPE ?? ''),
        origine: texte(enregistre.IDSITES_DISTILLERIES_ORIGINE) || (values.CMB_SiteOrigine ?? ''),
        destination: texte(enregistre.IDSITES_DISTILLERIES_DESTINATION) || (values.CMB_SiteDestination ?? ''),
      });
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  function fermerAction() {
    // Annulation_Local : question seulement en création ou en modification, sur une fiche modifiée.
    if (mode !== 'visu' && modifie) {
      setQuestionFermeture(true);
      return;
    }
    // gclFiche:Annulation, Terminaison : la fiche se ferme et revient à l'écran précédent.
    fermer();
  }

  /** Choix 1 « Valider » : Validation_Local (enregistrement, puis fermeture si réussi). */
  function fermetureValider() {
    setQuestionFermeture(false);
    void okF5();
  }

  /** Choix 2 « Ne pas valider » : gp_champ..Modifié = faux, puis gclFiche:Annulation. */
  function fermetureSansValider() {
    setQuestionFermeture(false);
    setModifie(false);
    fermer();
  }

  /** Choix 3 « Retourner sur la fiche » : RepriseSaisie, la fiche reste ouverte. */
  function fermetureRetour() {
    setQuestionFermeture(false);
  }

  function modifierCtrlM() {
    // Passer_En_Modif : seulement sur un transfert affiché de la sélection.
    if (position > 0 && courant) setMode('modif');
  }

  function actualiser() {
    // Actualiser_Feux(vrai) : les feux déverrouillés sont aussi purgés (Purger_Elements(bRAZ)).
    setDeverrouille(false);
    void controler();
  }

  function deverrouillerLesErreursBloquantes(event: MouseEvent<HTMLAnchorElement>) {
    // Debloquer_TousFeuxRouge puis Gerer_Allumage_Feux.
    event.preventDefault();
    setDeverrouille(true);
  }

  function imprimer() {
    // À reprendre : RADImprime sans impression propre à la fiche ; texte `Variables.sEnCoursDev` absent de l'espace.
  }

  /** Ligne du tableau des produits disponibles (Table_REQ_ProduitsPoidsVolumeDispo) : choisit le produit. */
  function choisirDisponible(idProduit: unknown) {
    if (mode === 'visu') return;
    choisirProduit(texte(idProduit));
  }

  function choisirAuClavier(event: KeyboardEvent<HTMLTableRowElement>, idProduit: unknown) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      choisirDisponible(idProduit);
    }
  }

  const etat = etatFeux(feux, deverrouille);
  const numero = courant?.IDAPPORT_TRANSFERT;
  const libelle = values.SAI_LIBELLE ?? '';
  const titre = numero === undefined ? "Fiche transfert d'apports" : [`Transfert n° ${numero}`, libelle].filter(Boolean).join(' · ');
  const type = types.find((t) => texte(t.IDAPPORT_TYPE) === values.CMB_IDAPPORT_TYPE);
  const siteOrigine = sites.find((s) => texte(s.IDSITES_DISTILLERIES) === values.CMB_SiteOrigine);
  const volume = nombre(values.SAI_VOLUME);
  const degre = nombre(values.SAI_Degre);
  const alcoolPur = nombre(values.SAI_ALCP);
  const dateDepart = formatDate(dateHeureApi(values.SAI_DATE_MVT));
  const cartouche = [
    numero === undefined ? 'Nouveau transfert' : `Transfert n° ${numero}`,
    type?.LIBELLE,
    dateDepart ? `départ le ${dateDepart}` : undefined,
    volume === undefined ? undefined : `${formatNombre(volume, 2)} hl`,
    degre === undefined ? undefined : `à ${formatNombre(degre, 2)} % vol.`,
    courant?.CAMPAGNE ? `campagne ${courant.CAMPAGNE}` : undefined,
  ].filter((partie) => partie !== undefined && partie !== '');
  const debutSelection = position <= 1;
  const finSelection = position === 0 ? false : position >= transferts.length;
  const lieuDisponible = siteOrigine?.LIBELLE ? ` à ${siteOrigine.LIBELLE}` : '';

  return (
    <div data-page={PAGE}>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: "Liste des transferts d'apports", route: 'liste-des-transferts-d-apports' }, { libelle: numero === undefined ? "Fiche transfert d'apports" : `Transfert n° ${numero}` }]} />
      <EnTetePage
        titre={titre}
        sousTitre="Transfert d'apports entre deux sites : produit transféré, quantités, document d'accompagnement, arrivée et facture du transporteur."
        valeur={alcoolPur === undefined ? undefined : `${formatNombre(alcoolPur, 2)} hl AP`}
      />
      <Pile id="fiche">
        <div className="card card--accent">
          <CarteEnTete>
            <CarteTitre>{libelle || LIBELLE_PAR_DEFAUT}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>{cartouche.join(' · ')}</CarteSousTitre>
        </div>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier du transfert</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            <Badge>{etat.bloquantes}</Badge>
            <Badge>{etat.alertes}</Badge>
            {etat.global && (
              <Badge ton={etat.global.ton}>
                <Point />
                {etat.global.libelle}
              </Badge>
            )}
            <Espace />
            {/* À reprendre : les feux de la fiche ne sont pas transmis à la page « Détail des messages ». */}
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => actualiser()}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            {/* La liste dépliée reste dans le flux (liste-des-transferts-d-apports.css) : elle ne recouvre rien. */}
            <MenuDeroulant libelle="Plus d'actions" open className="module-menu">
              <a className="btn" href={`#/${PAGE}`} aria-describedby="t-controles" onClick={(event) => deverrouillerLesErreursBloquantes(event)}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
          {feux && feux.length > 0 && (
            <ListeElements aria-label="Messages des contrôles">
              {feux.map((feu, rang) => {
                const badge = badgeFeu(feu, deverrouille);
                return (
                  <ElementListe key={`${feu.cle}-${rang}`}>
                    <Badge ton={badge.ton}>{badge.libelle}</Badge>
                    <span className="list__main">
                      <strong>{feu.message}</strong>
                    </span>
                  </ElementListe>
                );
              })}
            </ListeElements>
          )}
        </Carte>
        <div className="grid-main">
          <Carte aria-labelledby="t-saisie">
            <CarteEnTete>
              <CarteTitre id="t-saisie">Fiche du transfert</CarteTitre>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les transferts">
                <Bouton variante="fantome" taille="petit" disabled={position > 0 && debutSelection} onClick={() => allerA(1)}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" disabled={position > 0 && debutSelection} onClick={() => allerA(position - 1)}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" disabled={finSelection} onClick={() => allerA(position + 1)}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" disabled={finSelection} onClick={() => allerA(transferts.length)}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <Aide>Les champs marqués * sont obligatoires.</Aide>
            <GrilleFormulaire>
              <div className="form-section">Transfert</div>
              <Champ>
                <Libelle obligatoire htmlFor="ft-date">
                  Date de départ
                </Libelle>
                <Saisie id="ft-date" aria-required="true" aria-describedby="ft-date-aide" placeholder="JJ/MM/AAAA HH:MM" value={values.SAI_DATE_MVT ?? ''} onChange={(event) => changerDate(event.target.value)} />
                <Aide id="ft-date-aide">Date et heure valides (JJ/MM/AAAA HH:MM), dans un mois dont la DRM n'est pas encore déposée.</Aide>
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="ft-type">
                  Type d'apport
                </Libelle>
                <Liste id="ft-type" aria-required="true" value={values.CMB_IDAPPORT_TYPE ?? ''} onChange={(event) => change('CMB_IDAPPORT_TYPE', event.target.value)}>
                  <option value="">—</option>
                  {types.map((t) => (
                    <option key={texte(t.IDAPPORT_TYPE)} value={texte(t.IDAPPORT_TYPE)}>
                      {texte(t.LIBELLE)}
                    </option>
                  ))}
                </Liste>
              </Champ>
              <Champ pleineLargeur>
                <Libelle obligatoire htmlFor="ft-libelle">
                  Libellé
                </Libelle>
                <Saisie id="ft-libelle" aria-required="true" maxLength={150} value={libelle} onChange={(event) => change('SAI_LIBELLE', event.target.value)} />
              </Champ>
              <div className="form-section">Sites</div>
              <Champ>
                <Libelle obligatoire htmlFor="ft-origine">
                  Site d'origine
                </Libelle>
                <Liste id="ft-origine" aria-required="true" aria-describedby="ft-sites-aide" value={values.CMB_SiteOrigine ?? ''} onChange={(event) => change('CMB_SiteOrigine', event.target.value)}>
                  <option value="">—</option>
                  {sites.map((s) => (
                    <option key={texte(s.IDSITES_DISTILLERIES)} value={texte(s.IDSITES_DISTILLERIES)}>
                      {texte(s.LIBELLE)}
                    </option>
                  ))}
                </Liste>
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="ft-destination">
                  Site destination
                </Libelle>
                <Liste id="ft-destination" aria-required="true" aria-describedby="ft-sites-aide" value={values.CMB_SiteDestination ?? ''} onChange={(event) => change('CMB_SiteDestination', event.target.value)}>
                  <option value="">—</option>
                  {sites.map((s) => (
                    <option key={texte(s.IDSITES_DISTILLERIES)} value={texte(s.IDSITES_DISTILLERIES)}>
                      {texte(s.LIBELLE)}
                    </option>
                  ))}
                </Liste>
              </Champ>
              <Aide className="field--full" id="ft-sites-aide">
                Les sites d'origine et de destination doivent être différents.
              </Aide>
              <div className="form-section">Produit et quantités</div>
              <Champ pleineLargeur>
                <Libelle obligatoire htmlFor="ft-produit">
                  Produit
                </Libelle>
                <Liste id="ft-produit" aria-required="true" aria-describedby="ft-produit-aide" value={values.CMB_Produits ?? ''} onChange={(event) => choisirProduit(event.target.value)}>
                  <option value="">—</option>
                  {produits.map((p) => (
                    <option key={texte(p.IDPRODUITS)} value={texte(p.IDPRODUITS)}>
                      {[texte(p.CODE_PRODUIT), texte(p.LIBELLE)].filter(Boolean).join(' · ')}
                    </option>
                  ))}
                </Liste>
                <Aide id="ft-produit-aide">
                  Seuls les produits autorisés pour le type d'apport, disponibles au site d'origine (voir le tableau « Disponible au site d'origine »).
                </Aide>
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-poids">Poids net</Libelle>
                <Saisie id="ft-poids" inputMode="decimal" aria-describedby="ft-poids-aide" value={values.SAI_POIDSNET ?? ''} onChange={(event) => change('SAI_POIDSNET', event.target.value)} />
                <Aide id="ft-poids-aide">En kg. Obligatoire pour les marcs et autres solides, sans dépasser le poids disponible.</Aide>
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-volume">Volume</Libelle>
                <Saisie id="ft-volume" inputMode="decimal" aria-describedby="ft-volume-aide" value={values.SAI_VOLUME ?? ''} onChange={(event) => change('SAI_VOLUME', event.target.value)} />
                <Aide id="ft-volume-aide">En hl. Obligatoire pour les vins, lies et autres fluides, sans dépasser le volume disponible.</Aide>
              </Champ>
              <Champ>
                {/* Ecrans.Marque_Obligatoire : obligatoire pour un produit liquide. */}
                <Libelle obligatoire={liquide} htmlFor="ft-degre">
                  Degré
                </Libelle>
                <Saisie id="ft-degre" inputMode="decimal" aria-required={liquide} aria-describedby="ft-degre-aide" value={values.SAI_Degre ?? ''} onChange={(event) => change('SAI_Degre', event.target.value)} />
                <Aide id="ft-degre-aide">En % vol. Obligatoire pour un produit liquide.</Aide>
              </Champ>
              <Champ>
                <Libelle obligatoire={liquide} htmlFor="ft-alcp">
                  Alcool pur
                </Libelle>
                <Saisie id="ft-alcp" inputMode="decimal" aria-required={liquide} aria-describedby="ft-alcp-aide" value={values.SAI_ALCP ?? ''} onChange={(event) => change('SAI_ALCP', event.target.value)} />
                <Aide id="ft-alcp-aide">En hl AP. Obligatoire pour un produit liquide.</Aide>
              </Champ>
              <div className="form-section">Transport et document d'accompagnement</div>
              <Champ>
                <Libelle htmlFor="ft-transporteur">Transporteur</Libelle>
                <Liste id="ft-transporteur" value={values.CMB_Transporteur ?? ''} onChange={(event) => change('CMB_Transporteur', event.target.value)}>
                  <option value="">—</option>
                  {transporteurs.map((t) => (
                    <option key={texte(t.IDTRANSPORTEURS)} value={texte(t.IDTRANSPORTEURS)}>
                      {texte(t.RAISON_SOCIALE)}
                    </option>
                  ))}
                </Liste>
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-recette">Recette des douanes</Libelle>
                <Liste id="ft-recette" value={values.CMB_Recette ?? ''} onChange={(event) => change('CMB_Recette', event.target.value)}>
                  <option value="">—</option>
                  {recettes.map((r) => (
                    <option key={texte(r.IDVITI_RECETTES_DOUANES)} value={texte(r.IDVITI_RECETTES_DOUANES)}>
                      {texte(r.LIBELLE)}
                    </option>
                  ))}
                </Liste>
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-timbre">Numéro de timbre</Libelle>
                <Saisie id="ft-timbre" maxLength={20} value={values.SAI_NUM_TIMBRE ?? ''} onChange={(event) => change('SAI_NUM_TIMBRE', event.target.value)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-dae">Numéro d'accompagnement</Libelle>
                <Saisie id="ft-dae" maxLength={21} value={values.SAI_NUM_DOC_ACCOMPAGNEMENT ?? ''} onChange={(event) => change('SAI_NUM_DOC_ACCOMPAGNEMENT', event.target.value)} />
              </Champ>
              <div className="form-section">Arrivée</div>
              <Champ>
                <Libelle htmlFor="ft-arrivee">Date d'arrivée</Libelle>
                <Saisie id="ft-arrivee" placeholder="JJ/MM/AAAA HH:MM" value={values.DATE_ARRIVEE ?? ''} onChange={(event) => change('DATE_ARRIVEE', event.target.value)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-ticket">N° ticket</Libelle>
                <Saisie id="ft-ticket" maxLength={20} value={values.NUM_TICKET ?? ''} onChange={(event) => change('NUM_TICKET', event.target.value)} />
              </Champ>
              <div className="form-section">Facture du transporteur</div>
              <Champ pleineLargeur>
                <Libelle className="check" htmlFor="ft-facture">
                  <Case id="ft-facture" className="switch" checked={values.FLAGFACTURETRANSPORTEUR === 'true'} onChange={(event) => change('FLAGFACTURETRANSPORTEUR', String(event.target.checked))} />
                  Facture du transporteur reçue
                </Libelle>
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-num-facture">N° facture</Libelle>
                <Saisie id="ft-num-facture" maxLength={50} value={values.NUMFACTURETRANSPORTEUR ?? ''} onChange={(event) => change('NUMFACTURETRANSPORTEUR', event.target.value)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="ft-date-facture">Date facture</Libelle>
                {/* Affichée « JJ/MM/AAAA » comme les autres dates de la fiche ; envoyée « AAAA-MM-JJ » (dateFactureApi). */}
                <Saisie id="ft-date-facture" placeholder="JJ/MM/AAAA" value={values.DATEFACTURETRANSPORTEUR ?? ''} onChange={(event) => change('DATEFACTURETRANSPORTEUR', event.target.value)} />
              </Champ>
              <div className="form-section">Observation</div>
              <Champ pleineLargeur>
                <Libelle htmlFor="ft-obs">Observation</Libelle>
                <ZoneTexte id="ft-obs" value={values.OBSERVATION ?? ''} onChange={(event) => change('OBSERVATION', event.target.value)} />
              </Champ>
            </GrilleFormulaire>
          </Carte>
          <aside className="stack" aria-label="Options et disponibilités du transfert">
            <Carte aria-labelledby="t-options">
              <CarteEnTete>
                <CarteTitre id="t-options">Options</CarteTitre>
              </CarteEnTete>
              <Champ>
                <Libelle className="check" htmlFor="ft-impression">
                  <Case id="ft-impression" className="switch" checked={values.Int_Impression === 'true'} onChange={(event) => change('Int_Impression', String(event.target.checked))} />
                  Impression du transfert
                </Libelle>
              </Champ>
              {/* Visible seulement avec le relogement automatique (bOpProdAuto), lu inactif : voir « À reprendre ». */}
              <Champ hidden>
                <Libelle className="check" htmlFor="ft-relogement">
                  <Case
                    id="ft-relogement"
                    className="switch"
                    checked={values.Int_GENERATION_RELOGEMENT_ENTREE === 'true'}
                    onChange={(event) => change('Int_GENERATION_RELOGEMENT_ENTREE', String(event.target.checked))}
                  />
                  Génération du relogement entrée
                </Libelle>
              </Champ>
            </Carte>
            <Carte id="ft-disponible" aria-labelledby="t-disponible">
              <CarteEnTete>
                <CarteTitre id="t-disponible">Disponible au site d'origine</CarteTitre>
              </CarteEnTete>
              <ZoneTableau>
                <Tableau>
                  <caption>{`Produits autorisés pour le type d'apport, avec le poids et le volume disponibles${lieuDisponible}`}</caption>
                  <thead>
                    <tr>
                      <th scope="col">
                        <span>Produit</span>
                        <br />
                        <small>
                          <span>Code</span>
                          {' · '}
                          <span>Type Produit</span>
                          {' · '}
                          <span>Identifiant</span>
                        </small>
                      </th>
                      <th scope="col" className="table__num">
                        Poids (kg)
                      </th>
                      <th scope="col" className="table__num">
                        Volume
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {disponibles.elements.map((ligne) => {
                      const choisi = texte(ligne.IDPRODUITS) === values.CMB_Produits;
                      return (
                        <tr
                          key={texte(ligne.IDPRODUITS)}
                          className={choisi ? 'is-selected' : undefined}
                          aria-selected={choisi}
                          tabIndex={0}
                          onClick={() => choisirDisponible(ligne.IDPRODUITS)}
                          onKeyDown={(event) => choisirAuClavier(event, ligne.IDPRODUITS)}
                        >
                          <td>
                            <strong>{texte(ligne.LIBELLE)}</strong>
                            <br />
                            <small className="muted">
                              <span>{texte(ligne.CODE_PRODUIT)}</span>
                              {' · '}
                              <span>{texte(ligne.TypeMLV)}</span>
                              {' · '}
                              <span>{texte(ligne.IDPRODUITS)}</span>
                            </small>
                          </td>
                          <td className="table__num">{formatNombre(lireNombre(ligne.POIDSNET))}</td>
                          <td className="table__num">{lireNombre(ligne.VOLUME) === undefined ? '' : `${formatNombre(lireNombre(ligne.VOLUME), 2)} hl`}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </Tableau>
              </ZoneTableau>
              {disponibles.elements.length === 0 && <Vide>Aucun produit disponible.</Vide>}
            </Carte>
            <Repli titre="Données techniques">
              <Champ>
                <Libelle htmlFor="ft-datemaj">Date de mise à jour</Libelle>
                <Saisie id="ft-datemaj" readOnly aria-describedby="ft-datemaj-aide" value={values.FicheMere_DateMaj ?? ''} />
                <Aide id="ft-datemaj-aide">Renseignée automatiquement à l'enregistrement.</Aide>
              </Champ>
            </Repli>
          </aside>
        </div>
        <Repli titre="Messages des contrôles du transfert">
          <ListeElements>
            {[
              ['Libellé obligatoire!', 'Actualiser · libellé vide'],
              ["Type d'apport  obligatoire!", "Actualiser · aucun type d'apport choisi"],
              ['Date du transfert incorrecte', 'Actualiser · date de départ non valide'],
              ["Site d'origine obligatoire!", "Actualiser · aucun site d'origine choisi"],
              ['Site de destination obligatoire!', 'Actualiser · aucun site de destination choisi'],
              ["Les sites d'origine et de destination doivent être différents", 'Actualiser · même site des deux côtés'],
              ['Produit obligatoire!', 'Actualiser · aucun produit choisi'],
              ["Produit non autorisé pour ce type d'apport!", "Actualiser · aucun disponible pour ce produit et ce type d'apport"],
              ['Poids net obligatoire!', 'Actualiser · marcs ou autres solides sans poids'],
              ['Le poids saisi est supérieur au poids disponible pour ce produit!', 'Actualiser · marcs ou autres solides ; déverrouillable'],
              ['Volume obligatoire!', 'Actualiser · vins, lies ou autres fluides sans volume'],
              ['Le volume saisi est supérieur au volume disponible pour ce produit!', 'Actualiser · vins, lies ou autres fluides ; déverrouillable'],
              ['Degré obligatoire!', 'Actualiser · produit liquide sans degré'],
              ['Alcool puissance obligatoire!', 'Actualiser · produit liquide sans alcool pur'],
              ['N° de timbre absent', 'Actualiser · numéro de timbre vide'],
              ["N° d'accompagnement absent", "Actualiser · numéro d'accompagnement vide"],
            ].map(([texteControle, contexte]) => (
              <ElementListe key={texteControle}>
                <Badge ton="alerte">Contrôle</Badge>
                <span className="list__main">
                  <strong>{texteControle}</strong>
                  <small>{contexte}</small>
                </span>
              </ElementListe>
            ))}
            <ElementListe>
              <Badge ton="info">Question</Badge>
              <span className="list__main">
                <strong>Des éléments impactant les apports liés aux transferts dans l'apurement SV8 (site, produit, poids, volume) ont été modifiés.</strong>
                <small>OK · modification d'un transfert lié à l'apurement SV8 ; confirmation, « Non » par défaut</small>
              </span>
            </ElementListe>
          </ListeElements>
        </Repli>
      </Pile>
      <CartePied>
        <span className="muted">Volume</span>
        <Montant>{volume === undefined ? '' : `${formatNombre(volume, 2)} hl`}</Montant>
        <span className="muted">Alcool pur</span>
        <Montant>{alcoolPur === undefined ? '' : `${formatNombre(alcoolPur, 2)} hl AP`}</Montant>
        <Espace />
        {/* Maj_Fleches_Defilements : « OK » grisé en consultation. */}
        <Bouton variante="principal" disabled={mode === 'visu'} onClick={() => void okF5()}>
          <Icone nom="check" />
          OK (F5)
        </Bouton>
        <Bouton onClick={() => modifierCtrlM()}>
          <Icone nom="edit" />
          Modifier (Ctrl+M)
        </Bouton>
        <Bouton onClick={() => void nouveauIns()}>
          <Icone nom="plus" />
          Nouveau (Ins.)
        </Bouton>
        {/* La liste dépliée reste dans le flux (liste-des-transferts-d-apports.css) : elle ne recouvre rien. */}
        <MenuDeroulant libelle="Plus d'actions" open className="module-menu">
          <Bouton onClick={() => imprimer()}>
            <Icone nom="print" />
            Imprimer la fiche
          </Bouton>
        </MenuDeroulant>
        <Bouton onClick={() => fermerAction()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      <Message texte={message} ton={tonMessage} />
      {question && (
        <QuestionOuiNon question={question.question} detail={question.detail} onOui={question.onOui} onNon={question.onNon} />
      )}
      {questionFermeture && (
        <Dialogue
          titre={`Voulez-vous enregistrer les modifications : ${titre} ?`}
          icone="i-alert"
          ton="warning"
          onFermer={() => fermetureRetour()}
          actions={
            <>
              <Bouton variante="principal" onClick={() => fermetureValider()}>
                Valider
              </Bouton>
              <Bouton onClick={() => fermetureSansValider()}>Ne pas valider</Bouton>
              <Bouton onClick={() => fermetureRetour()}>Retourner sur la fiche</Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
