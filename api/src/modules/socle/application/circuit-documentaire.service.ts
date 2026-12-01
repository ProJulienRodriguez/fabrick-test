import { Inject, Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { ClockPort } from '../../../core/time/clock';
import type { GedAutorisationUtilisateur, GedCircuit, GedObjet, ReferentielGed } from '../domain/ged-circuit';
import {
  codesDeLEtape,
  droitCircuitDocumentaire,
  etapeSuivante,
  etapesOrdonnees,
  etatBoutonsCircuit,
  etatChampsFiche,
  identifiant,
  idResponsable,
  libelleObjet,
  libelleStatut,
  MESSAGE_ETAPE_SUPPRIMEE,
  MESSAGE_OBJET_INTROUVABLE,
  MESSAGE_OBJET_NON_CREE,
  objetArchive,
  QUESTION_SUPPRESSION_ETAPE,
  typeDocumentDeLaTable,
  valeursProposeesCreation,
  valeursProposeesModification,
  verifierActionCircuitPermise,
  verifierArchivage,
  verifierDocumentLisible,
  verifierNumeroEnregistrement,
  verifierSaisieEtape,
  type BoutonsCircuit,
  type EtatChampsFiche,
  type ModeFicheEtape,
  type UtilisateurGed,
} from '../domain/rules/circuit-documentaire';
import {
  GedAutorisationUtilisateurRepository,
  GedCircuitRepository,
  GedDocRepository,
  GedObjetRepository,
} from './ports/ged.repository';
import { ReferentielGedPort } from './ports/referentiel-ged.port';
import { REGLAGES_GED, type ReglagesGed } from './reglages-ged';

/** Étape affichée dans la liste de Tab circuit doc (COL_STATUTS_LIB). */
export type EtapeAffichee = GedCircuit & { STATUTS_LIB: string };

/** Lecture de l'onglet « Circuit du document » d'un enregistrement. */
export interface CircuitDuDocument {
  objet: GedObjet | null;
  etapes: EtapeAffichee[];
  /** Boutons quand la dernière étape est choisie (Controle_Boutons). */
  boutons: BoutonsCircuit;
  /** Vrai si « Modifier... » ne vaut que pour la dernière étape (utilisateur non superviseur). */
  modificationLimiteeALaDerniere: boolean;
}

/** Lecture de la fiche Circuit du document. */
export interface FicheEtape {
  etape: GedCircuit;
  /** LIB_OBJET. */
  libelleObjet: string;
  etatChamps: EtatChampsFiche;
}

/** Réponse d'un enregistrement ou d'une suppression : étape suivante créée et message d'information d'origine. */
export interface SuiteDuCircuit {
  etape?: GedCircuit;
  nouvelleEtape?: GedCircuit;
  message?: string;
}

/** Enregistrement de la table suivie (paramètres de Init_Circuit_Doc). */
export interface EnregistrementSuivi {
  fichier: string;
  numeroEnr: number;
  libelleObjet: string;
}

/** Contexte des règles : utilisateur de la session, référentiel et autorisations. */
interface ContexteCircuit {
  utilisateur: UtilisateurGed;
  referentiel: ReferentielGed;
  autorisations: GedAutorisationUtilisateur[];
}

/**
 * Circuit documentaire (Agate) : onglet Tab circuit doc et fiche Circuit du document (CONTRAT.md). Les règles sont dans
 * domain/rules/circuit-documentaire.ts.
 *
 * Règles d'origine non traduites :
 * - Tab circuit doc.Controle_Object_ICS (l. 21) : ExécuteTraitement(sProcedure_Validation_Fiche_Appelante)
 *   enregistre d'abord la fiche appelante. À reprendre : c'est l'écran appelant (son lot) qui enregistre sa fiche
 *   avant d'appeler POST /api/ged_circuit/objet ; seul le contrôle du numéro obtenu est traduit.
 * - NOUVEAU (Clic) : sProcedure_PDF_Fiche_Appelante puis AjouteDoc, et AjouteDoc « Aucun type de document n'a été
 *   associé à la table : [sFichier]dans Agate ». À reprendre : le PDF est produit par la fiche appelante
 *   (ExécuteTraitement, procédure inconnue de ce lot) ; sans PDF, l'origine n'appelle pas AjouteDoc.
 * - RADBloque « L'enregistrement est en cours de modification sur un autre poste. » et le déblocage
 *   (RADDebloque, [COM-R251], [COM-R252]) : blocage d'enregistrement HFSQL du poste, hors périmètre (DECISIONS.md,
 *   « Fonctionnalités propres à WinDev écartées par l'agent front du lot L0 »).
 * - SUPPRIME (Clic) « [HErreurInfo()] » sur HErreurIntegrite() : le refus de la base devient une erreur de
 *   saisie du cœur (refus-base.ts), sans détail technique.
 * - Affiche_Doc « Impossible d'ouvrir le document info mémo : … » (LanceAppliAssociée) : ouverture par
 *   l'application du poste, remplacée par le téléchargement du navigateur.
 * - ExécuteTraitement(sFenetreMere + ".RAD_VALIDE") après chaque action : revalidation de la fiche appelante,
 *   à faire par l'écran appelant.
 */
@Injectable()
export class CircuitDocumentaireService {
  constructor(
    private readonly etapes: GedCircuitRepository,
    private readonly objets: GedObjetRepository,
    private readonly documents: GedDocRepository,
    private readonly autorisations: GedAutorisationUtilisateurRepository,
    private readonly referentiel: ReferentielGedPort,
    private readonly transaction: TransactionPort,
    private readonly horloge: ClockPort,
    @Inject(REGLAGES_GED) private readonly reglages: ReglagesGed,
  ) {}

  /** Tab circuit doc : Init_Circuit_Doc puis RADFichierVersEcran et Controle_Boutons. */
  async consulter(enregistrement: Omit<EnregistrementSuivi, 'libelleObjet'>, login?: string): Promise<CircuitDuDocument> {
    const contexte = await this.contexte(login);
    const objet = await this.objetDe(enregistrement.fichier, enregistrement.numeroEnr);
    const etapes = objet ? etapesOrdonnees(await this.etapesDe(identifiant(objet.IDObject_ICS))) : [];
    const boutons = this.boutons(contexte, enregistrement.fichier, objet, etapes.length, true);
    return {
      objet: objet ?? null,
      etapes: etapes.map((e) => ({ ...e, STATUTS_LIB: libelleStatut(e.STATUTS) })),
      boutons,
      modificationLimiteeALaDerniere: !contexte.utilisateur.superviseur,
    };
  }

  /**
   * Tab circuit doc.Controle_Object_ICS (avant « Nouveau ») : numéro d'enregistrement contrôlé, puis objet
   * retrouvé (GET_idObjet) ou créé (fichier, libellé, numéro, application, société).
   */
  async preparerObjet(enregistrement: EnregistrementSuivi, login?: string): Promise<GedObjet> {
    verifierNumeroEnregistrement(enregistrement.numeroEnr, enregistrement.fichier);
    const contexte = await this.contexte(login);
    const existant = await this.objetDe(enregistrement.fichier, enregistrement.numeroEnr);
    const nombre = existant ? (await this.etapesDe(identifiant(existant.IDObject_ICS))).length : 0;
    verifierActionCircuitPermise(this.boutons(contexte, enregistrement.fichier, existant, nombre, true).nouveau);
    if (existant) return existant;
    return this.creerObjet(enregistrement);
  }

  /** Tab circuit doc.Valide_Object_ICS (fermeture) : libellé de l'objet mis à jour s'il existe. */
  async validerLibelleObjet(idObjet: string, libelle: string): Promise<GedObjet | undefined> {
    const objet = await this.objets.findOne(idObjet);
    if (!objet) return undefined;
    return this.objets.update(idObjet, { Libelle_objet: libelle });
  }

  /** Circuit du document.RAD_AFFICHE et Controle_Utilisateur : valeurs proposées et état des champs. */
  async fiche(mode: ModeFicheEtape, cible: { idObjet: number; idDoc?: number; idEtape?: string }, login?: string): Promise<FicheEtape> {
    const contexte = await this.contexte(login);
    const objet = await this.objetExistant(cible.idObjet);
    const aujourdhui = this.aujourdhui();
    const responsable = this.responsableDe(contexte);
    const etape =
      mode === 'Création'
        ? valeursProposeesCreation(cible.idObjet, cible.idDoc ?? 0, await this.etapesDe(cible.idObjet), aujourdhui, contexte.utilisateur, contexte.referentiel)
        : valeursProposeesModification(await this.etapeExistante(cible.idEtape ?? ''), responsable, aujourdhui);
    return {
      etape,
      libelleObjet: libelleObjet(contexte.referentiel.typesDocuments, objet.fichier ?? '', objet.Libelle_objet ?? ''),
      etatChamps: etatChampsFiche(mode, contexte.utilisateur, responsable, etape),
    };
  }

  /** NOUVEAU (Clic) → Circuit du document « Création » → OK (RAD_CONTROLE, Controle_Archivage, RAD_VALIDE). */
  async creerEtape(saisie: GedCircuit, login?: string): Promise<SuiteDuCircuit> {
    const contexte = await this.contexte(login);
    const idObjet = identifiant(saisie.IDObject_ICS);
    const objet = await this.objetExistant(idObjet);
    const existantes = await this.etapesDe(idObjet);
    verifierActionCircuitPermise(this.boutons(contexte, objet.fichier ?? '', objet, existantes.length, true).nouveau);
    const max = existantes.reduce((plus, e) => Math.max(plus, identifiant(e.NOLIG)), 0);
    const etape: GedCircuit = { STATUTS: 0, ...saisie, NOLIG: saisie.NOLIG ?? max + 1, IDObject_ICS: idObjet };
    this.controlerSaisie(etape, objet, existantes, contexte);
    return this.transaction.executer(async () => {
      const enregistree = await this.etapes.create({ ...etape, ...codesDeLEtape(etape, contexte.referentiel) });
      return this.suite(idObjet, enregistree);
    });
  }

  /** MODIFIER (Clic) → Circuit du document « Modif » → OK. */
  async modifierEtape(id: string, saisie: GedCircuit, login?: string): Promise<SuiteDuCircuit> {
    const contexte = await this.contexte(login);
    const actuelle = await this.etapeExistante(id);
    const idObjet = identifiant(actuelle.IDObject_ICS);
    const objet = await this.objetExistant(idObjet);
    const existantes = etapesOrdonnees(await this.etapesDe(idObjet));
    const derniere = existantes[existantes.length - 1];
    const estLaDerniere = identifiant(derniere?.IDGED_CIRCUIT) === identifiant(actuelle.IDGED_CIRCUIT);
    verifierActionCircuitPermise(this.boutons(contexte, objet.fichier ?? '', objet, existantes.length, estLaDerniere).modifier);
    const etape: GedCircuit = { ...actuelle, ...saisie, IDGED_CIRCUIT: actuelle.IDGED_CIRCUIT, IDObject_ICS: idObjet };
    this.controlerSaisie(etape, objet, existantes, contexte);
    return this.transaction.executer(async () => {
      const enregistree = await this.etapes.update(id, { ...etape, ...codesDeLEtape(etape, contexte.referentiel) });
      if (!enregistree) throw new BusinessError('not_found', MESSAGE_ETAPE_SUPPRIMEE);
      return this.suite(idObjet, enregistree);
    });
  }

  /** SUPPRIME (Clic) : confirmation, suppression, Controle_Nouvelle_Etape_A_Creer et MAj_Objet_ICS_Archive. */
  async supprimerEtape(id: string, confirme: boolean, login?: string): Promise<SuiteDuCircuit> {
    const contexte = await this.contexte(login);
    const actuelle = await this.etapeExistante(id);
    const idObjet = identifiant(actuelle.IDObject_ICS);
    const objet = await this.objetExistant(idObjet);
    const nombre = (await this.etapesDe(idObjet)).length;
    verifierActionCircuitPermise(this.boutons(contexte, objet.fichier ?? '', objet, nombre, true).supprimer);
    exigerConfirmation(confirme, QUESTION_SUPPRESSION_ETAPE);
    return this.transaction.executer(async () => {
      if (!(await this.etapes.remove(id))) throw new BusinessError('not_found', MESSAGE_ETAPE_SUPPRIMEE);
      const nouvelle = await this.creerEtapeSuivante(idObjet);
      await this.majArchive(idObjet);
      return { nouvelleEtape: nouvelle?.etape, message: nouvelle?.message };
    });
  }

  /** COL_Trombone (Clic) → Fonctions_Internes.Affiche_Doc : contenu du document et nom d'origine (temp<IDDoc>.<ext>). */
  async contenuDocument(idDoc: string): Promise<{ nom: string; contenu: Uint8Array }> {
    const document = await this.documents.findOne(idDoc);
    const contenu = verifierDocumentLisible(document !== undefined, document?.Doc_binaire);
    return { nom: `temp${identifiant(document?.IDDoc)}.${document?.Extension_doc ?? ''}`, contenu };
  }

  /** RAD_CONTROLE puis Controle_Archivage (déduction : appliqué à l'enregistrement, l'origine le fait au choix du statut). */
  private controlerSaisie(etape: GedCircuit, objet: GedObjet, existantes: readonly GedCircuit[], contexte: ContexteCircuit): void {
    verifierSaisieEtape(etape);
    verifierArchivage({
      statut: identifiant(etape.STATUTS),
      typeDocument: typeDocumentDeLaTable(contexte.referentiel.typesDocuments, objet.fichier ?? ''),
      etapes: existantes,
      responsableDestination: identifiant(etape.IDTA_RESPONSABLE_DESTINATION),
      autorisations: contexte.autorisations,
    });
  }

  /**
   * Circuit du document.RAD_VALIDE après l'écriture : Controle_Nouvelle_Etape_A_Creer, MAj_Objet_ICS_Archive, puis
   * GED_DOC.Suivi = Vrai pour GED_CIRCUIT.IDDoc. Le tampon GED_CIRCUIT est alors celui de l'étape créée s'il y en a
   * une (hajoute), sinon celui de l'étape enregistrée.
   */
  private async suite(idObjet: number, enregistree: GedCircuit): Promise<SuiteDuCircuit> {
    const nouvelle = await this.creerEtapeSuivante(idObjet);
    await this.majArchive(idObjet);
    const idDoc = identifiant((nouvelle?.etape ?? enregistree).IDDoc);
    if (idDoc > 0 && (await this.documents.findOne(String(idDoc)))) await this.documents.update(String(idDoc), { Suivi: true });
    return { etape: enregistree, nouvelleEtape: nouvelle?.etape, message: nouvelle?.message };
  }

  private async creerEtapeSuivante(idObjet: number): Promise<{ etape: GedCircuit; message: string } | undefined> {
    const suivante = etapeSuivante(await this.etapesDe(idObjet), this.aujourdhui());
    if (!suivante) return undefined;
    return { etape: await this.etapes.create(suivante.etape), message: suivante.message };
  }

  private async majArchive(idObjet: number): Promise<void> {
    if (await this.objets.findOne(String(idObjet))) {
      await this.objets.update(String(idObjet), { Archive: objetArchive(await this.etapesDe(idObjet)) });
    }
  }

  private async creerObjet(enregistrement: EnregistrementSuivi): Promise<GedObjet> {
    try {
      return await this.objets.create({
        fichier: enregistrement.fichier,
        Libelle_objet: enregistrement.libelleObjet,
        numero_enr: enregistrement.numeroEnr,
        Application: this.reglages.application,
        Societe: this.reglages.societe,
        Archive: false,
      });
    } catch (erreur) {
      if (erreur instanceof BusinessError && erreur.category === 'invalid') throw new BusinessError('invalid', MESSAGE_OBJET_NON_CREE);
      throw erreur;
    }
  }

  private boutons(contexte: ContexteCircuit, fichier: string, objet: GedObjet | undefined, nombre: number, derniere: boolean): BoutonsCircuit {
    return etatBoutonsCircuit({
      archive: objet?.Archive === true,
      superviseur: contexte.utilisateur.superviseur,
      droit: droitCircuitDocumentaire(contexte.utilisateur, fichier, contexte.referentiel, contexte.autorisations),
      nombreEtapes: nombre,
      derniereChoisie: derniere,
    });
  }

  private async contexte(login?: string): Promise<ContexteCircuit> {
    const identifiantSession = login ?? '';
    const superviseur = identifiantSession === '' ? false : await this.referentiel.estSuperviseur(identifiantSession);
    return {
      utilisateur: { login: identifiantSession, superviseur },
      referentiel: await this.referentiel.referentiel(),
      autorisations: await this.autorisations.findAll(),
    };
  }

  private responsableDe(contexte: ContexteCircuit): number {
    const { login, superviseur } = contexte.utilisateur;
    return login !== '' && !superviseur ? idResponsable(contexte.referentiel.responsables, login) : 0;
  }

  /** Agate.GET_idObjet : objet de la table et du numéro (et de l'application et de la société si elles sont réglées). */
  private async objetDe(fichier: string, numeroEnr: number): Promise<GedObjet | undefined> {
    if (numeroEnr < 1) return undefined;
    const { application, societe } = this.reglages;
    return (await this.objets.findAll()).find(
      (o) =>
        o.fichier === fichier &&
        identifiant(o.numero_enr) === numeroEnr &&
        (application === undefined || o.Application === application) &&
        (societe === undefined || o.Societe === societe),
    );
  }

  private async objetExistant(idObjet: number): Promise<GedObjet> {
    const objet = idObjet > 0 ? await this.objets.findOne(String(idObjet)) : undefined;
    if (!objet) throw new BusinessError('not_found', MESSAGE_OBJET_INTROUVABLE);
    return objet;
  }

  private async etapeExistante(id: string): Promise<GedCircuit> {
    const etape = await this.etapes.findOne(id);
    if (!etape) throw new BusinessError('not_found', MESSAGE_ETAPE_SUPPRIMEE);
    return etape;
  }

  private async etapesDe(idObjet: number): Promise<GedCircuit[]> {
    return (await this.etapes.findAll()).filter((e) => identifiant(e.IDObject_ICS) === idObjet);
  }

  /**
   * Renvoie_Date() : date du jour (une date WinDev non affectée vaut la date du jour). À reprendre : gsVariableDate
   * (date de travail désignée par le projet), inconnue.
   */
  private aujourdhui(): string {
    const maintenant = this.horloge.now();
    const deux = (n: number): string => String(n).padStart(2, '0');
    return `${maintenant.getFullYear()}-${deux(maintenant.getMonth() + 1)}-${deux(maintenant.getDate())}`;
  }
}
