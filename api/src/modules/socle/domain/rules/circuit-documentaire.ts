import { BusinessError } from '../../../../core/errors/business-error';
import type { GedAutorisationUtilisateur, GedCircuit, ReferentielGed, ResponsableGed, TypeDocumentGed } from '../ged-circuit';

/*
 * Règles du circuit documentaire (Tab circuit doc, Circuit du document, Fonctions_Internes). Fonctions pures :
 * l'utilisateur, le référentiel, les lignes lues et la date du jour sont reçus en paramètre.
 * Les règles d'origine n'ont pas d'identifiant de règle ([XXX-Rn]) dans les documents : elles sont repérées par
 * leur procédure d'origine.
 */

/** Statuts d'une étape (GED_CIRCUIT.STATUTS, RADFichierVersEcran). */
export const STATUT_NON_VALIDE = 0;
export const STATUT_VALIDE = 1;
export const STATUT_REFUSE = 2;
export const STATUT_ARCHIVE = 3;

/** Identifiant lu : une liaison « aucun » (NULL en base) vaut 0, comme un lien vide HFSQL. */
export function identifiant(valeur: number | string | null | undefined): number {
  const nombre = Number(valeur ?? 0);
  return Number.isFinite(nombre) ? nombre : 0;
}

/** Tab circuit doc.RADFichierVersEcran : libellé du statut (« selon sdGED_CIRCUIT.STATUTS »). */
export function libelleStatut(statut: number | null | undefined): string {
  switch (statut) {
    case STATUT_NON_VALIDE:
      return 'Non validé';
    case STATUT_VALIDE:
      return 'Validé';
    case STATUT_REFUSE:
      return 'Refusé';
    case STATUT_ARCHIVE:
      return 'Archivé';
    default:
      return 'Inconnu';
  }
}

/** Étapes d'un objet dans l'ordre d'affichage d'origine (« Order By NOLIG »), l'identifiant départageant les égalités. */
export function etapesOrdonnees(etapes: readonly GedCircuit[]): GedCircuit[] {
  return [...etapes].sort(
    (a, b) => identifiant(a.NOLIG) - identifiant(b.NOLIG) || identifiant(a.IDGED_CIRCUIT) - identifiant(b.IDGED_CIRCUIT),
  );
}

/**
 * Comparaison « ~= » de WinDev (égalité souple) : sans tenir compte de la casse ni des espaces de début et de fin.
 * Déduction : la documentation du langage n'est pas dans l'espace.
 */
function egaliteSouple(a: string, b: string): boolean {
  return a.trim().toLocaleLowerCase('fr') === b.trim().toLocaleLowerCase('fr');
}

/** Fonctions_Internes.Renvoie_ID_Responsable : responsable dont le code ou le libellé vaut (~=) l'utilisateur, sinon 0. */
export function idResponsable(responsables: readonly ResponsableGed[], utilisateur: string): number {
  const trouve = responsables.find((r) => egaliteSouple(r.code, utilisateur) || egaliteSouple(r.libelle, utilisateur));
  return trouve?.id ?? 0;
}

/** TableauCherche(tTabTypesDocs, tcLinéairePremier, "sTable", sFichier) : type de document de la table, s'il y en a un. */
export function typeDocumentDeLaTable(types: readonly TypeDocumentGed[], fichier: string): TypeDocumentGed | undefined {
  return types.find((type) => type.table === fichier);
}

/** Utilisateur de la session pour les règles : gsUtilisateur (vide sans session) et gbSuperviseur. */
export interface UtilisateurGed {
  login: string;
  superviseur: boolean;
}

/** « si gsUtilisateur<>"" et gbSuperviseur=faux » : seul ce cas est soumis à la gestion des utilisateurs. */
function soumisAuxDroits(utilisateur: UtilisateurGed): boolean {
  return utilisateur.login !== '' && !utilisateur.superviseur;
}

/** Autorisations « TYPE_AUTORISATION=1 » d'un type de document. */
function autorisationsDuType(autorisations: readonly GedAutorisationUtilisateur[], typeDocument: number): GedAutorisationUtilisateur[] {
  return autorisations.filter((a) => identifiant(a.TYPE_DOCUMENT) === typeDocument && identifiant(a.TYPE_AUTORISATION) === 1);
}

/**
 * Fonctions_Internes.Controle_Droit_Utilisateur_Circuit_Documentaire(sFichier) :
 * - sans utilisateur, ou superviseur : vrai ;
 * - table sans type de document : vrai (« la table recu n'est pas connue ») ;
 * - aucune autorisation (TYPE_AUTORISATION=1) sur le type : vrai ;
 * - sinon vrai seulement si l'utilisateur est un responsable autorisé sur ce type.
 */
export function droitCircuitDocumentaire(
  utilisateur: UtilisateurGed,
  fichier: string,
  referentiel: ReferentielGed,
  autorisations: readonly GedAutorisationUtilisateur[],
): boolean {
  if (!soumisAuxDroits(utilisateur)) return true;
  const type = typeDocumentDeLaTable(referentiel.typesDocuments, fichier);
  if (!type) return true;
  const duType = autorisationsDuType(autorisations, type.id);
  if (duType.length === 0) return true;
  const responsable = idResponsable(referentiel.responsables, utilisateur.login);
  if (responsable <= 0) return false;
  return duType.some((a) => identifiant(a.IDTA_RESPONSABLE) === responsable);
}

/** État des boutons « Nouveau », « Supprimer », « Modifier... » de Tab circuit doc. */
export interface BoutonsCircuit {
  nouveau: boolean;
  supprimer: boolean;
  modifier: boolean;
}

/** Contexte de Tab circuit doc.Controle_Boutons. */
export interface ContexteBoutonsCircuit {
  /** GED_OBJET.Archive (faux sans objet). */
  archive: boolean;
  superviseur: boolean;
  /** Controle_Droit_Utilisateur_Circuit_Documentaire(sFichier). */
  droit: boolean;
  /** TableOccurrence(TABLE_GED_CIRCUIT). */
  nombreEtapes: number;
  /** TableSelect = TableOccurrence : l'étape choisie est la dernière de la liste. */
  derniereChoisie: boolean;
}

/**
 * Tab circuit doc.Controle_Boutons :
 * - objet archivé et pas superviseur, ou pas de droit sur le circuit : les trois boutons grisés ;
 * - « Modifier... » grisé si l'étape choisie n'est pas la dernière (hors superviseur) ou si la liste est vide ;
 * - « Supprimer » grisé si la liste est vide.
 */
export function etatBoutonsCircuit(contexte: ContexteBoutonsCircuit): BoutonsCircuit {
  const actifs = !(contexte.archive && !contexte.superviseur) && contexte.droit;
  const modifierRestreint = (!contexte.derniereChoisie && !contexte.superviseur) || contexte.nombreEtapes === 0;
  return {
    nouveau: actifs,
    supprimer: actifs && contexte.nombreEtapes > 0,
    modifier: actifs && !modifierRestreint,
  };
}

/**
 * Message de la cible, ABSENT de l'origine : à l'origine le bouton est grisé (Controle_Boutons) ; le serveur
 * refuse la même action demandée directement.
 */
export const MESSAGE_ACTION_CIRCUIT_INTERDITE = 'Action non autorisée sur le circuit de ce document.';

/** Refuse (403) l'action dont le bouton est grisé par Controle_Boutons. */
export function verifierActionCircuitPermise(permise: boolean): void {
  if (!permise) throw new BusinessError('forbidden', MESSAGE_ACTION_CIRCUIT_INTERDITE);
}

/**
 * Tab circuit doc.Controle_Object_ICS (l. 21) : « si nNumEnr=0 » après la validation de la fiche appelante →
 * « Numéro d'enregistrement de la table : [sFichier] invalide ».
 */
export function verifierNumeroEnregistrement(numeroEnr: number, fichier: string): void {
  if (numeroEnr === 0) throw new BusinessError('invalid', `Numéro d'enregistrement de la table : ${fichier} invalide`);
}

/** Controle_Object_ICS (l. 39) / AjouteDoc : « SI PAS HAjoute(GED_OBJET) » → « Impossible de créer l'objet ». */
export const MESSAGE_OBJET_NON_CREE = "Impossible de créer l'objet";

/** RADBloque : « si pas (HEtat()=HEtatActif) » → « L'enregistrement vient d'être supprimé par un autre poste. » */
export const MESSAGE_ETAPE_SUPPRIMEE = "L'enregistrement vient d'être supprimé par un autre poste.";

/** SUPPRIME (Clic) : ouinon(non, "Voulez-vous supprimer l'enregistrement ?"). */
export const QUESTION_SUPPRESSION_ETAPE = "Voulez-vous supprimer l'enregistrement ?";

/** Circuit du document.RAD_AFFICHE : objet introuvable → « Enregistrement source introuvable ! ». */
export const MESSAGE_OBJET_INTROUVABLE = 'Enregistrement source introuvable !';

/** Fonctions_Internes.Affiche_Doc : « SI PAS HTrouve(GED_DOC) » → « Document introuvable ». */
export const MESSAGE_DOCUMENT_INTROUVABLE = 'Document introuvable';

/** Fonctions_Internes.Affiche_Doc : « SI PAS HExtraitMémo(GED_DOC, Doc_binaire, …) » → « Impossible de récupérer le document ». */
export const MESSAGE_DOCUMENT_ILLISIBLE = 'Impossible de récupérer le document';

/** Affiche_Doc : document absent (introuvable) ou sans contenu binaire (impossible à extraire). */
export function verifierDocumentLisible(trouve: boolean, contenu: Uint8Array | null | undefined): Uint8Array {
  if (!trouve) throw new BusinessError('not_found', MESSAGE_DOCUMENT_INTROUVABLE);
  if (!contenu || contenu.length === 0) throw new BusinessError('invalid', MESSAGE_DOCUMENT_ILLISIBLE);
  return contenu;
}

const DATE_AAAA_MM_JJ = /^(\d{4})-(\d{2})-(\d{2})$/;

/** DateValide : date AAAA-MM-JJ existante au calendrier. */
export function dateValide(valeur: string | null | undefined): boolean {
  const morceaux = DATE_AAAA_MM_JJ.exec(valeur ?? '');
  if (!morceaux) return false;
  const [annee, mois, jour] = [Number(morceaux[1]), Number(morceaux[2]), Number(morceaux[3])];
  if (mois < 1 || mois > 12 || jour < 1) return false;
  const bissextile = (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
  const joursDuMois = [31, bissextile ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return jour <= joursDuMois[mois - 1];
}

/**
 * Messages de la cible, ABSENTS de l'origine : RAD_CONTROLE ouvre la combo vide (ComboOuvre) sans message ; le
 * serveur refuse la même saisie en nommant le champ (libellé de l'écran).
 */
export const MESSAGES_COMBO_OBLIGATOIRE = {
  IDTA_SERVICE_ORIGINE: "Service d'origine obligatoire",
  IDTA_RESPONSABLE_ORIGINE: "Responsable d'origine obligatoire",
  IDTA_SERVICE_DESTINATION: 'Service de destination obligatoire',
  IDTA_RESPONSABLE_DESTINATION: 'Responsable de destination obligatoire',
} as const;

/**
 * Circuit du document.RAD_CONTROLE, dans l'ordre d'origine : service d'origine, responsable d'origine, service de
 * destination, responsable de destination (ListeSelect < 1), puis « Date de demande obligatoire ».
 */
export function verifierSaisieEtape(etape: GedCircuit): void {
  for (const champ of Object.keys(MESSAGES_COMBO_OBLIGATOIRE) as Array<keyof typeof MESSAGES_COMBO_OBLIGATOIRE>) {
    if (identifiant(etape[champ]) < 1) throw new BusinessError('invalid', MESSAGES_COMBO_OBLIGATOIRE[champ]);
  }
  if (!dateValide(etape.DATE_DEMANDE)) throw new BusinessError('invalid', 'Date de demande obligatoire');
}

/** Contexte de Circuit du document.Controle_Archivage. */
export interface ContexteArchivage {
  /** CMB_STATUTS choisi. */
  statut: number;
  /** Type de document de GED_OBJET.fichier (absent : pas de contrôle). */
  typeDocument: TypeDocumentGed | undefined;
  /** Étapes enregistrées de l'objet (la requête lit celles de STATUTS=1). */
  etapes: readonly GedCircuit[];
  /** CMB_IDTA_RESPONSABLE_DESTINATION : responsable en cours qui choisit l'archivage. */
  responsableDestination: number;
  autorisations: readonly GedAutorisationUtilisateur[];
}

/**
 * Circuit du document.Controle_Archivage : « pour archiver il faut que touts les utilisateurs obligatoires dans le circuit
 * de doc aient validé leur étape ». Statut 3 : les responsables ACCORD_OBLIGATOIRE=1 (TYPE_AUTORISATION=1) du type
 * de document qui ne sont ni destinataires d'une étape validée ni le responsable en cours →
 * « Les responsables suivant n'ont pas validé le circuit documentaire : ↵[RESPONSABLE]↵… ».
 */
export function verifierArchivage(contexte: ContexteArchivage): void {
  if (contexte.statut !== STATUT_ARCHIVE || !contexte.typeDocument) return;
  const validateurs = new Set(
    contexte.etapes.filter((e) => identifiant(e.STATUTS) === STATUT_VALIDE).map((e) => identifiant(e.IDTA_RESPONSABLE_DESTINATION)),
  );
  if (contexte.responsableDestination > 0) validateurs.add(contexte.responsableDestination);
  const manquants = autorisationsDuType(contexte.autorisations, contexte.typeDocument.id)
    .filter((a) => identifiant(Number(a.ACCORD_OBLIGATOIRE)) === 1 && !validateurs.has(identifiant(a.IDTA_RESPONSABLE)))
    .map((a) => a.RESPONSABLE ?? '');
  if (manquants.length > 0) {
    throw new BusinessError('invalid', `Les responsables suivant n'ont pas validé le circuit documentaire : \n${manquants.join('\n')}`);
  }
}

/** Circuit du document.RAD_ECRAN_VERS_FICHIER : codes de service et de responsable recopiés du référentiel (vides sinon). */
export function codesDeLEtape(etape: GedCircuit, referentiel: ReferentielGed): Pick<
  GedCircuit,
  'SERVICE_ORIGINE' | 'RESPONSABLE_ORIGINE' | 'SERVICE_DESTINATION' | 'RESPONSABLE_DESTINATION'
> {
  const service = (id: number | null | undefined): string => referentiel.services.find((s) => s.id === identifiant(id))?.code ?? '';
  const responsable = (id: number | null | undefined): string =>
    referentiel.responsables.find((r) => r.id === identifiant(id))?.code ?? '';
  return {
    SERVICE_ORIGINE: service(etape.IDTA_SERVICE_ORIGINE),
    RESPONSABLE_ORIGINE: responsable(etape.IDTA_RESPONSABLE_ORIGINE),
    SERVICE_DESTINATION: service(etape.IDTA_SERVICE_DESTINATION),
    RESPONSABLE_DESTINATION: responsable(etape.IDTA_RESPONSABLE_DESTINATION),
  };
}

/** Fonctions_Internes.MAj_Objet_ICS_Archive : l'objet est archivé s'il a au moins une étape au statut 3. */
export function objetArchive(etapes: readonly GedCircuit[]): boolean {
  return etapes.some((e) => identifiant(e.STATUTS) === STATUT_ARCHIVE);
}

export const MESSAGE_NOUVELLE_ETAPE_APRES_VALIDATION =
  'Suite à la validation de la dernière étape du circuit documentaire, une nouvelle étape a été crée.';
export const MESSAGE_NOUVELLE_ETAPE_APRES_REFUS =
  'Suite au refus de la dernière étape du circuit documentaire, une nouvelle étape a été crée.';

/** Étape à créer après la dernière, avec le message d'information d'origine. */
export interface EtapeSuivante {
  etape: GedCircuit;
  message: string;
}

/** DATE_DEMANDE de l'étape suivante : DATE_RECEPTION de la précédente, ou Renvoie_Date() si elle n'est pas valide. */
function dateDeDemandeSuivante(precedente: GedCircuit, aujourdhui: string): string {
  return dateValide(precedente.DATE_RECEPTION) ? (precedente.DATE_RECEPTION as string) : aujourdhui;
}

/**
 * Fonctions_Internes.Controle_Nouvelle_Etape_A_Creer : d'après la dernière étape (« Order By NOLIG Desc ») :
 * - validée (1) : nouvelle étape NOLIG+1, origine = destination de la précédente, même document ;
 * - refusée (2) : nouvelle étape NOLIG+1, origine et destination inversées, sans document ;
 * - autre statut : rien.
 * À reprendre : pour une étape validée, l'origine régénère d'abord le PDF de la fiche appelante
 * (Gestion_Agate.Genere_Pdf, source absente) et l'attache par AjouteDoc ; sans PDF, elle garde le document de la
 * dernière étape (sdGED_CIRCUIT.IDDoc), seul cas traduit.
 */
export function etapeSuivante(etapes: readonly GedCircuit[], aujourdhui: string): EtapeSuivante | undefined {
  const ordonnees = etapesOrdonnees(etapes);
  const derniere = ordonnees[ordonnees.length - 1];
  if (!derniere) return undefined;
  const statut = identifiant(derniere.STATUTS);
  const commun: GedCircuit = {
    IDObject_ICS: derniere.IDObject_ICS,
    NOLIG: identifiant(derniere.NOLIG) + 1,
    IDTA_SERVICE_ORIGINE: derniere.IDTA_SERVICE_DESTINATION,
    SERVICE_ORIGINE: derniere.SERVICE_DESTINATION,
    IDTA_RESPONSABLE_ORIGINE: derniere.IDTA_RESPONSABLE_DESTINATION,
    RESPONSABLE_ORIGINE: derniere.RESPONSABLE_DESTINATION,
    DATE_DEMANDE: dateDeDemandeSuivante(derniere, aujourdhui),
  };
  if (statut === STATUT_VALIDE) {
    return { etape: { ...commun, IDDoc: derniere.IDDoc }, message: MESSAGE_NOUVELLE_ETAPE_APRES_VALIDATION };
  }
  if (statut === STATUT_REFUSE) {
    return {
      etape: {
        ...commun,
        IDTA_SERVICE_DESTINATION: derniere.IDTA_SERVICE_ORIGINE,
        SERVICE_DESTINATION: derniere.SERVICE_ORIGINE,
        IDTA_RESPONSABLE_DESTINATION: derniere.IDTA_RESPONSABLE_ORIGINE,
        RESPONSABLE_DESTINATION: derniere.RESPONSABLE_ORIGINE,
      },
      message: MESSAGE_NOUVELLE_ETAPE_APRES_REFUS,
    };
  }
  return undefined;
}

/** Mode d'ouverture de la fiche Circuit du document. */
export type ModeFicheEtape = 'Création' | 'Modif';

/** État des champs de Circuit du document (vrai = actif). */
export interface EtatChampsFiche {
  /** CMB_IDTA_SERVICE_ORIGINE et CMB_IDTA_RESPONSABLE_ORIGINE. */
  combosOrigine: boolean;
  /** GR_ORIGINE. */
  groupeOrigine: boolean;
  /** GR_DESTINATION. */
  groupeDestination: boolean;
  /** SAI_COMMENTAIRE et CMOD_DOC. */
  commentaireEtDocument: boolean;
  /** SAI_DATE_RECEPTION et CMB_STATUTS. */
  receptionEtStatut: boolean;
}

/**
 * Circuit du document.Controle_Utilisateur : tout est actif, sauf pour un utilisateur (non superviseur) reconnu comme
 * responsable :
 * - combos d'origine grisées dès qu'un responsable d'origine est renseigné ;
 * - Création : réception et statut grisés ;
 * - Modif : origine active pour le responsable d'origine (ou sans responsable d'origine), destination active pour
 *   le responsable de destination ou d'origine (ou sans responsable de destination) ; commentaire et document
 *   grisés si les deux groupes le sont.
 */
export function etatChampsFiche(mode: ModeFicheEtape, utilisateur: UtilisateurGed, responsable: number, etape: GedCircuit): EtatChampsFiche {
  const tout: EtatChampsFiche = { combosOrigine: true, groupeOrigine: true, groupeDestination: true, commentaireEtDocument: true, receptionEtStatut: true };
  if (!soumisAuxDroits(utilisateur) || responsable === 0) return tout;
  const origine = identifiant(etape.IDTA_RESPONSABLE_ORIGINE);
  const destination = identifiant(etape.IDTA_RESPONSABLE_DESTINATION);
  const combosOrigine = origine <= 0;
  if (mode === 'Création') return { ...tout, combosOrigine, receptionEtStatut: false };
  const groupeOrigine = responsable === origine || origine <= 0;
  const groupeDestination = responsable === destination || responsable === origine || destination <= 0;
  return { ...tout, combosOrigine, groupeOrigine, groupeDestination, commentaireEtDocument: groupeOrigine || groupeDestination };
}

/**
 * Circuit du document.RAD_AFFICHE, mode « Création » : NOLIG = Max(NOLIG)+1, date de demande du jour, document reçu,
 * et, pour un utilisateur (non superviseur) reconnu comme responsable, son identifiant et son service en origine.
 */
export function valeursProposeesCreation(
  idObjet: number,
  idDoc: number,
  etapes: readonly GedCircuit[],
  aujourdhui: string,
  utilisateur: UtilisateurGed,
  referentiel: ReferentielGed,
): GedCircuit {
  const max = etapes.reduce((plus, e) => Math.max(plus, identifiant(e.NOLIG)), 0);
  const proposees: GedCircuit = { IDObject_ICS: idObjet, IDDoc: idDoc, DATE_DEMANDE: aujourdhui, NOLIG: max + 1, STATUTS: STATUT_NON_VALIDE };
  if (!soumisAuxDroits(utilisateur)) return proposees;
  const responsable = idResponsable(referentiel.responsables, utilisateur.login);
  if (responsable <= 0) return proposees;
  const fiche = referentiel.responsables.find((r) => r.id === responsable);
  return { ...proposees, IDTA_RESPONSABLE_ORIGINE: responsable, ...(fiche ? { IDTA_SERVICE_ORIGINE: fiche.idService } : {}) };
}

/**
 * Circuit du document.RAD_AFFICHE, autre mode : la date de réception est proposée (Renvoie_Date) si elle n'est pas valide
 * et que l'utilisateur est le responsable de destination ou n'est pas reconnu (identifiant 0).
 */
export function valeursProposeesModification(etape: GedCircuit, responsable: number, aujourdhui: string): GedCircuit {
  const concerne = responsable === identifiant(etape.IDTA_RESPONSABLE_DESTINATION) || responsable === 0;
  return concerne && !dateValide(etape.DATE_RECEPTION) ? { ...etape, DATE_RECEPTION: aujourdhui } : { ...etape };
}

/** Circuit du document.RAD_AFFICHE : LIB_OBJET = libellé du type de document + " : " (s'il existe) + libellé de l'objet. */
export function libelleObjet(types: readonly TypeDocumentGed[], fichier: string, libelle: string): string {
  const type = typeDocumentDeLaTable(types, fichier);
  const prefixe = type ? type.libelle + ' : ' : '';
  return prefixe + libelle;
}
