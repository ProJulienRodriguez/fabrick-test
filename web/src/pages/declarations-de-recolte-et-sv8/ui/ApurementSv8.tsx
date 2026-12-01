// Écran construit sur sa maquette (docs/maquettes/fen_apurementsv8.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type MouseEvent } from 'react';
import {
  alcoolObtenuGateway,
  type AlcoolObtenu,
  type ApporteurApurementSv8,
  type DemandeControleApurementSv8,
  type ElementControleApurementSv8,
  type FeuApurementSv8,
  type LectureApurementSv8,
  type LigneControleApurement,
  type TransfertApurementSv8,
} from '../../../entities/alcool-obtenu';
import { apportTransfertRepartitionGateway } from '../../../entities/apport-transfert-repartition';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { societeGateway } from '../../../entities/societe';
import {
  LECTURE_VIDE,
  cleLigne,
  couleurFeu,
  elementsDuFeu,
  recupererTransfertsModifies,
  texteInfoAlcoolObtenu,
  transfertsAEnregistrer,
  transfertsDeLaLigne,
  transmettreApurement,
} from '../model/apurement';
import {
  Aide,
  Avatar,
  Badge,
  Choix,
  Montant,
  Bouton,
  BarreOutils,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  CelluleTitre,
  CaseLibellee,
  Case,
  Champ,
  Espace,
  FilAriane,
  GroupeBoutons,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  MenuDeroulant,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, navigate, ouvrir } from '../../../shared/router';
import { Message, QuestionOuiNon, formatNombre } from '../../../shared/ui';
import ApurSv8ModifTransfert from './ApurSv8ModifTransfert';
import './declarations-de-recolte-et-sv8.css';

/**
 * Apurement SV8 (page `#/apurement-sv8`, lot L10), fenêtre d'origine sur le modèle Modele_Traitement_Mere
 * (docs/origine/fen_apurementsv8.md, docs/specs/fen_apurementsv8.md). Opérations serveur : CONTRAT-LOT.md.
 *
 * Règles d'origine tenues par le serveur (le message s'affiche tel quel) :
 * - controles_champs → POST /alcool_obtenu/controler-apurement-sv8 : [DEC-R6] à [DEC-R35], et [COM-R3], [COM-R4],
 *   [COM-R5], [COM-R7] pour la lecture des bornes Apports[ApurementSV8] CtrlPrctMinALCP / CtrlPrctMaxALCP.
 *   Règle d'origine : [DEC-R6] … [DEC-R35] — voir la table de CONTRAT-LOT.md (feu, niveau, message).
 * - Enreg_AlcoolObtenu → POST /alcool_obtenu/enregistrer-apurement-sv8 :
 *   Règle d'origine : [DEC-R36] si PAS monApurement:bAlcoolObtenuModifie() → « Aucune modification n'a été effectuée sur l'alcool obtenu »
 *   Règle d'origine : [COM-R11] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → « [22] »
 * - Enreg_Transferts → POST /apport_transfert_repartition/enregistrer :
 *   Règle d'origine : [DEC-R37] si PAS monApurement:bTransfertsModifies() → « Aucune modification n'a été effectuée sur les transferts »
 * - Enreg_AffectationObtenu → POST /alcool_obtenu/enregistrer-affectation-sv8 :
 *   Règle d'origine : [DEC-R44] si PAS monApurement:bAffectationlObtenuModifie() → « Aucune modification n'a été effectuée sur la répartition de l'alcool obtenu »
 *
 * - Initialiser_Ecran → GET /alcool_obtenu/apurement-sv8?idSiteTravail= (Charger_Objet, Charger_DonnesGlobales) :
 *   lignes par site × M/L/V, apporteurs et transferts calculés par le serveur ; ces listes sont envoyées au contrôle.
 *   Colonnes de la maquette absentes de la lecture (total apports analysé / non analysé, transferts entrée / sortie,
 *   Kg / HL des apports, degré moyen) : laissées vides, à ajouter à la lecture si l'atelier métier les confirme.
 *
 * À reprendre (aucune opération serveur dans CONTRAT-LOT.md ni openapi.json) :
 * - Affectations en mémoire de l'origine : Affecter_Degre, Affecter_AlcoolObtenu (OkPourAffecterAlcoolObtenu,
 *   [COM-R13], [COM-R14]), Affecter_transferts, Ajuster_SV8Apporteur, AffectationVolumeAlcObtenu (degré recalculé à la
 *   saisie de l'alcool obtenu), Enregistre_Degres, Enregistre_AjustementSV8 ([COM-R12]).
 * - Demande_Autorisation(3, …) avant chaque affectation ([COM-R6]) : fournie par la connexion (lot L19).
 * - Site de travail (paramètre nIdSiteDistillerieTravail) : la page s'ouvre sans paramètre, donc « tous les sites » (0).
 */

/** Site de travail (nIdSiteDistillerieTravail) : la page s'ouvre sans paramètre, donc « tous les sites ». */
const ID_SITE_TRAVAIL = 0;

/** Types M/L/V de l'origine, libellés de la maquette. */
const TYPES_MLV: Record<string, string> = { M: 'M · Marcs', L: 'L · Lies', V: 'V · Vins' };

/** Feux de l'origine, un par volet d'onglet (ONG_Assistant[1] à [5]), et le feu de la fenêtre. */
const CONTROLES: ReadonlyArray<{ id: string; feu: FeuApurementSv8; titre: string }> = [
  { id: 'ctrl-1', feu: 'AlcoolObtenu', titre: '1 · Alcool obtenu' },
  { id: 'ctrl-2', feu: 'Transferts', titre: '2 · Lien apports / transports' },
  { id: 'ctrl-3', feu: 'Degre', titre: '3 · Degré' },
  { id: 'ctrl-4', feu: 'RepartitionObtenu', titre: "4 · Affectation de l'alcool obtenu" },
  { id: 'ctrl-5', feu: 'CtrlSV8', titre: '5 · Contrôle SV8 par apporteur' },
  { id: 'ctrl-6', feu: 'Global', titre: '6 · Validation' },
];

/** Ligne de la synthèse par site et par type (Table_tabDetailMLVSite) : ligne lue, saisie et sélection. */
interface LigneSynthese {
  cle: string;
  idSite: number;
  libelleSite: string;
  typeMLV: string;
  source: LigneControleApurement;
  obtenu: string;
  degre?: number;
  degreNonArrondi?: number;
  modifie: boolean;
  selectionnee: boolean;
}

type Ton = 'info' | 'succes' | 'erreur';

/** Ton d'un message de feu selon son niveau (Ajouter_Element : 0 vert, 1 orange, 2 rouge). */
const TON_NIVEAU: Record<number, 'succes' | 'avertissement' | 'erreur'> = { 0: 'succes', 1: 'avertissement', 2: 'erreur' };

interface Question {
  texte: string;
  detail: string;
}

/**
 * Lignes de la synthèse : lignes calculées par la lecture de l'apurement, complétées du degré obtenu des lignes
 * ALCOOL_OBTENU de la campagne en cours (même site, même type).
 */
function lignesSynthese(lues: LigneControleApurement[], obtenus: AlcoolObtenu[], campagne: number | undefined): LigneSynthese[] {
  const degres = new Map<string, AlcoolObtenu>(
    obtenus
      .filter((ligne) => campagne === undefined || ligne.CAMPAGNE === campagne)
      .map((ligne) => [cleLigne({ IDSITES_DISTILLERIES: ligne.IDSITES_DISTILLERIES ?? 0, TypeMLV: ligne.TypeMLV ?? '' }), ligne]),
  );
  return lues.map((ligne) => {
    const cle = cleLigne(ligne);
    const obtenu = degres.get(cle);
    return {
      cle,
      idSite: ligne.IDSITES_DISTILLERIES,
      libelleSite: ligne.libelleSite,
      typeMLV: ligne.TypeMLV,
      source: ligne,
      obtenu: ligne.HLAlcoolObtenu === undefined ? '' : String(ligne.HLAlcoolObtenu),
      degre: obtenu?.DegreObtenu,
      degreNonArrondi: obtenu?.DegreObtenuNonarrondi,
      modifie: false,
      selectionnee: false,
    };
  });
}

/** Valeur d'une ligne lue, affichée (vide si absente). */
function valeur(ligne: LigneSynthese, champ: keyof LigneControleApurement, decimales?: number): string {
  const brut = ligne.source[champ];
  return typeof brut === 'number' || typeof brut === 'string' ? formatNombre(brut, decimales) : '';
}

/** Signe d'un écart à la SV8, dit par le texte et la classe (pas par la couleur seule). */
function signe(valeurBrute: number | string | undefined): 'plus' | 'moins' | undefined {
  const lu = Number(valeurBrute ?? 0);
  if (lu > 0) return 'plus';
  if (lu < 0) return 'moins';
  return undefined;
}

function nombreSaisi(valeur: string): number | string | undefined {
  return valeur.trim() === '' ? undefined : valeur.trim();
}

function BadgesFeu({ couleur }: Readonly<{ couleur: 'rouge' | 'orange' | 'vert' }>) {
  return (
    <Ligne>
      {couleur === 'rouge' ? (
        <Badge ton="danger"><Point />Erreur bloquante</Badge>
      ) : (
        <Badge>Pas d'erreur bloquante</Badge>
      )}
      {couleur === 'orange' ? (
        <Badge ton="alerte"><Point />Alerte à vérifier</Badge>
      ) : (
        <Badge>Pas d'alerte</Badge>
      )}
      {couleur === 'vert' ? (
        <Badge ton="succes"><Point />Conforme</Badge>
      ) : (
        <Badge>Non validé</Badge>
      )}
    </Ligne>
  );
}

export default function ApurementSv8() {
  const alcoolObtenu = useGateway(alcoolObtenuGateway);
  const apportTransfertRepartition = useGateway(apportTransfertRepartitionGateway);
  const sitesDistilleries = useGateway(sitesDistilleriesGateway);
  const societe = useGateway(societeGateway);

  const [lignes, setLignes] = useState<LigneSynthese[]>([]);
  const [lecture, setLecture] = useState<LectureApurementSv8>(LECTURE_VIDE);
  const [libellesSites, setLibellesSites] = useState<Map<number, string>>(new Map());
  const [apporteurChoisi, setApporteurChoisi] = useState<number | null>(null);
  const [questionAjustement, setQuestionAjustement] = useState<ApporteurApurementSv8 | null>(null);
  const [elements, setElements] = useState<ElementControleApurementSv8[]>([]);
  const [prctMin, setPrctMin] = useState('');
  const [prctMax, setPrctMax] = useState('');
  const [degre, setDegre] = useState('');
  const [affecterNonAnalyses, setAffecterNonAnalyses] = useState(false);
  const [affecterFictifs, setAffecterFictifs] = useState(false);
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<Ton>('info');
  const [question, setQuestion] = useState<Question | null>(null);
  const [questionFermeture, setQuestionFermeture] = useState(false);
  /** Transferts modifiés par la page Modification des transferts, en attente d'enregistrement (bTransfertsModifies). */
  const [transfertsModifies, setTransfertsModifies] = useState<TransfertApurementSv8[]>([]);
  /** Modification des transferts ouverte au-dessus de l'écran (fenêtre modale d'origine). */
  const [transfertsOuverts, setTransfertsOuverts] = useState(false);
  /**
   * Origine (Initialiser_Ecran à l'ouverture) : la fenêtre n'est utilisable qu'une fois l'apurement lu et contrôlé ;
   * la page ne s'annonce (`data-page`) qu'après ce premier chargement, sans quoi son message (erreur de paramètre
   * [COM-R5]) écraserait celui d'une action lancée pendant la lecture.
   */
  const [prete, setPrete] = useState(false);

  const alcoolObtenuModifie = lignes.some((ligne) => ligne.modifie);
  const infoAlcoolObtenu = texteInfoAlcoolObtenu(elements, alcoolObtenuModifie);

  function afficher(texte: string, nouveauTon: Ton) {
    setMessage(texte);
    setTon(nouveauTon);
  }

  /** controles_champs : feux calculés par le serveur ; rien n'est enregistré. */
  async function controler(
    courantes: LigneSynthese[] = lignes,
    apporteurs: ApporteurApurementSv8[] = lecture.apporteurs,
    trsModifies: boolean = transfertsModifies.length > 0,
  ) {
    const demande: DemandeControleApurementSv8 = {
      idSiteTravail: ID_SITE_TRAVAIL,
      prctMin: nombreSaisi(prctMin),
      prctMax: nombreSaisi(prctMax),
      alcoolObtenuModifie: courantes.some((ligne) => ligne.modifie),
      // Degrés : aucune modification possible dans cette page (Affecter_Degre À reprendre).
      degresModifies: false,
      transfertsModifies: trsModifies,
      lignes: courantes.map((ligne) => ({ ...ligne.source, HLAlcoolObtenu: nombreSaisi(ligne.obtenu) })),
      apporteurs: apporteurs.map((apporteur) => ({
        IDAPPORTEURS: apporteur.IDAPPORTEURS,
        RAISON_SOCIALE: apporteur.RAISON_SOCIALE,
        CODE_APPORTEUR: apporteur.CODE_APPORTEUR,
        rSV8: apporteur.rSV8,
        rDiffALCP_SV8: apporteur.rDiffALCP_SV8,
        rDiffObtenu_SV8: apporteur.rDiffObtenu_SV8,
        rAffectable: apporteur.rAffectable,
      })),
    };
    try {
      const resultat = await alcoolObtenu.controlerApurementSv8(demande);
      setElements(resultat.elements);
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
      // Bornes non saisies, lues par le serveur (Parametre_Lit d'Initialiser_Ecran) : après l'Erreur d'origine ([COM-R3],
      // [COM-R4], [COM-R5]), Parametre_Lit renvoie sa valeur par défaut "" et controles_champs se poursuit avec
      // nPrctMinALCP / nPrctMaxALCP = Val("") = 0 (docs/origine/procedures.md l. 1879-1905). L'écran envoie alors 0
      // (CONTRAT.md) ; le message d'erreur reste affiché.
      if (demande.prctMin === undefined || demande.prctMax === undefined) {
        await controlerAvecBornesParDefaut(demande);
      }
    }
  }

  async function controlerAvecBornesParDefaut(demande: DemandeControleApurementSv8) {
    try {
      const resultat = await alcoolObtenu.controlerApurementSv8({ ...demande, prctMin: demande.prctMin ?? 0, prctMax: demande.prctMax ?? 0 });
      setElements(resultat.elements);
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
  }

  /** Initialiser_Ecran(bCharger) : lecture de l'apurement (Charger_Objet) puis controles_champs. */
  async function charger() {
    try {
      const [lue, societes, sites, obtenus] = await Promise.all([alcoolObtenu.lireApurementSv8(ID_SITE_TRAVAIL), societe.list(), sitesDistilleries.list(), alcoolObtenu.list()]);
      // Retour de la Modification des transferts (DireTransfertModife) : les transferts modifiés remplacent ceux lus.
      const modifies = recupererTransfertsModifies() ?? [];
      const parId = new Map(modifies.map((transfert) => [transfert.IDAPPORT_TRANSFERT, transfert]));
      const lecturePage = { ...lue, transferts: lue.transferts.map((transfert) => parId.get(transfert.IDAPPORT_TRANSFERT) ?? transfert) };
      setLecture(lecturePage);
      setTransfertsModifies(modifies);
      setLibellesSites(new Map(sites.map((site) => [site.IDSITES_DISTILLERIES ?? 0, site.LIBELLE ?? ''])));
      const synthese = lignesSynthese(lue.lignes, obtenus, societes[0]?.CampagneEnCours);
      setLignes(synthese);
      await controler(synthese, lue.apporteurs, modifies.length > 0);
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
  }

  useEffect(() => {
    void charger().finally(() => setPrete(true));
    // Chargement à l'ouverture seulement (déclarations globales de l'origine).
  }, []);

  function changerObtenu(cle: string, valeur: string) {
    // À reprendre : COL_Degre = monApurement:AffectationVolumeAlcObtenu(…) (degré recalculé par l'objet d'apurement).
    setLignes((courantes) => courantes.map((ligne) => (ligne.cle === cle ? { ...ligne, obtenu: valeur, modifie: true } : ligne)));
  }

  function basculerSelection(cle: string) {
    setLignes((courantes) => courantes.map((ligne) => (ligne.cle === cle ? { ...ligne, selectionnee: !ligne.selectionnee } : ligne)));
  }

  const selection = lignes.filter((ligne) => ligne.selectionnee);

  /** Détail(s) : Détail des messages reçoit les éléments du feu (aucun n'est déblocable à l'origine). */
  function detail(feu: FeuApurementSv8, titre: string) {
    const gestionFeux = { elements: elementsDuFeu(elements, feu), clesDebloquees: [] };
    ouvrir('detail-des-messages', { gestionFeux, bValiderAnnule: false, sTitreFenetre: titre });
  }

  /** Déverrouiller : Debloquer_TousFeuxRouge ne lève que les éléments déblocables ; aucun ne l'est à l'origine. */
  function deverrouiller() {
    // Ajouter_Element est toujours appelé sans bDeblocable (faux par défaut) : les feux restent inchangés.
  }

  /** « Enregistrer » de la synthèse (Enreg_AlcoolObtenu), puis Initialiser_Ecran(faux). */
  async function enregistrerAlcoolObtenu() {
    try {
      await alcoolObtenu.enregistrerApurementSv8({
        lignes: lignes.map((ligne) => ({
          IDSITES_DISTILLERIES: ligne.idSite,
          TypeMLV: ligne.typeMLV,
          HLAlcoolObtenu: nombreSaisi(ligne.obtenu),
          DegreObtenu: ligne.degre,
          DegreObtenuNonarrondi: ligne.degreNonArrondi,
          modifie: ligne.modifie,
        })),
      });
      const enregistrees = lignes.map((ligne) => ({ ...ligne, modifie: false }));
      setLignes(enregistrees);
      afficher('Enregistré.', 'succes');
      await controler(enregistrees);
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
  }

  /**
   * « Enregistrer » des transferts (Enreg_Transferts) : transferts modifiés par la page Modification des transferts ;
   * sans modification, le serveur répond [DEC-R37]. Puis Initialiser_Ecran (relecture).
   * À reprendre : transferts modifiés par « Affecter les transferts » (Affecter_transferts, sans opération serveur).
   */
  async function enregistrerTransferts() {
    try {
      await apportTransfertRepartition.enregistrerTransferts({ transferts: transfertsAEnregistrer(transfertsModifies) });
      setTransfertsModifies([]);
      afficher('Enregistré.', 'succes');
      await charger();
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
  }

  /** « Enregistrer » de la répartition de l'alcool obtenu (Enreg_AffectationObtenu). */
  async function enregistrerAffectation() {
    try {
      // repartitionEffectuee : vrai après Affecter_AlcoolObtenu (À reprendre) ; le serveur répond [DEC-R44] ou 501.
      await alcoolObtenu.enregistrerAffectationSv8({
        lignes: lignes.map((ligne) => ({ IDSITES_DISTILLERIES: ligne.idSite, TypeMLV: ligne.typeMLV, repartitionEffectuee: false })),
      });
      afficher('Enregistré.', 'succes');
      await controler();
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
  }

  /** « Enregistrer » des degrés (Enreg_degres). */
  function enregistrerDegres() {
    // Règle d'origine : [DEC-R41] si PAS monApurement:bDegreModifies() → « Aucune modification n'a été effectuée sur les degrés »
    // Aucun degré n'est modifiable ici (Affecter_Degre À reprendre) : la condition est toujours vraie.
    // Règle d'origine : [COM-R12] (ZRechercheAvecBlocage dans Enregistre_Degres) — À reprendre avec l'enregistrement.
    afficher("Aucune modification n'a été effectuée sur les degrés", 'info');
  }

  /** « Enregistrer » du contrôle SV8 (Enreg_AjustementSV8). */
  function enregistrerAjustements() {
    // Règle d'origine : [DEC-R45] si PAS monApurement:bAjustementsEffectues() → « Aucun ajustement n'a été effectué »
    // Aucun ajustement n'est possible ici (Ajuster_SV8Apporteur À reprendre) : la condition est toujours vraie.
    afficher("Aucun ajustement n'a été effectué", 'info');
  }

  /** « Affecter le degré » (Affecter_Degre). */
  function affecterDegre() {
    // Règle d'origine : [DEC-R38] si Degré à appliquer = 0 → « Aucun degré n'est saisi ! »
    const valeur = Number(degre.replace(',', '.'));
    if (!Number.isFinite(valeur) || valeur === 0) {
      afficher("Aucun degré n'est saisi !", 'info');
      return;
    }
    // Règle d'origine : [DEC-R39] si TableSelect(Table_tabDetailMLVSite) <= 0 → « Aucune ligne sélectionnée »
    if (selection.length === 0) {
      afficher('Aucune ligne sélectionnée', 'info');
      return;
    }
    // Règle d'origine : [COM-R6] Demande_Autorisation(3, "Affectation du degré") → « Accès protégé niveau [n] refusé. »
    // Règle d'origine : [DEC-R40] si tabDemandes..Occurrence = 0 → « Aucune ligne affectable n'a été sélectionnée »
    // À reprendre : Demande_Autorisation (connexion), lignes affectables (apports sans degré, non analysés) et
    // monApurement:Affecter_Degre : aucune opération serveur.
  }

  /** « Affecter l'alcool obtenu » (Affecter_AlcoolObtenu). */
  function affecterAlcoolObtenu() {
    // Règle d'origine : [DEC-R42] si TableSelect(Table_tabDetailMLVSite) <= 0 → « Aucune ligne sélectionnée »
    if (selection.length === 0) {
      afficher('Aucune ligne sélectionnée', 'info');
      return;
    }
    // Règle d'origine : [COM-R6] Demande_Autorisation(3, "Affectation de l'alcool obtenu")
    // Règle d'origine : [COM-R13] si :DonneLigneDetail(…) = Null → OkPourAffecterAlcoolObtenu renvoie Faux
    // Règle d'origine : [COM-R14] si bTesterAussiDegreAZero ET m_DEGRE = 0 → CtrlApportsAffectes renvoie Faux
    // Règle d'origine : [DEC-R43] si tabDemandes..Occurrence = 0 → « Aucune ligne affectable n'a été sélectionnée »
    // À reprendre : monApurement:OkPourAffecterAlcoolObtenu et Affecter_AlcoolObtenu : aucune opération serveur.
  }

  /** « Affecter les transferts » › entrants / sortants / les deux (Affecter_Transferts). */
  function affecterTransferts(entrants: boolean, sortants: boolean) {
    const titres = [entrants ? 'entrants' : '', sortants ? 'sortants' : ''].filter(Boolean);
    // Règle d'origine : [DEC-R48] si TableSelect(Table_tabDetailMLVSite) <= 0 → « Aucune ligne sélectionnée »
    if (selection.length === 0) {
      afficher('Aucune ligne sélectionnée', 'info');
      return;
    }
    // Règle d'origine : [DEC-R49] si OuiNon("Vous allez affecter les apports aux transferts … Continuer?") <> Oui → RETOUR
    setQuestion({
      texte: `Vous allez affecter les apports aux transferts ${titres.join(' et ')} sélectionnés`,
      detail: 'Toutes les affectations existantes sur les transferts concernés vont être perdues\nContinuer?',
    });
  }

  function confirmerAffectationTransferts() {
    setQuestion(null);
    // Règle d'origine : [COM-R6] Demande_Autorisation(3, "Affectation des apports sur les transferts")
    // À reprendre : Demande_Autorisation (connexion) et monApurement:Affecter_transferts : aucune opération serveur.
  }

  /** « Ajustement de l'obtenu » et double clic sur le tableau des apporteurs (Ajuster_Apporteur). */
  function ajusterApporteur() {
    // Règle d'origine : [DEC-R46] si TableSelect(Table_tabApporteurs) <= 0 → « Aucune ligne sélectionnée »
    const choisi = lecture.apporteurs.find((apporteur) => apporteur.IDAPPORTEURS === apporteurChoisi);
    if (!choisi) {
      afficher('Aucune ligne sélectionnée', 'info');
      return;
    }
    // Règle d'origine : [DEC-R47] si rDiffALCP_SV8 < 0 ET ouinon("L'alcool puissance est inférieur au volume SV8 !", …) <> oui → RETOUR
    if (Number(choisi.rDiffALCP_SV8 ?? 0) < 0) {
      setQuestionAjustement(choisi);
      return;
    }
    ouvrirAjustement(choisi);
  }

  /**
   * monApurement:Ajuster_SV8Apporteur (docs/origine/procedures.md l. 1489-1498) : l'apporteur qui apure
   * (rDiffObtenu_SV8 > 0) est passé comme donneur, sinon comme receveur ; l'objet d'apurement est transmis.
   */
  function ouvrirAjustement(choisi: ApporteurApurementSv8) {
    setQuestionAjustement(null);
    const apure = Number(choisi.rDiffObtenu_SV8 ?? 0) > 0;
    transmettreApurement({ lecture, apporteurs: { idApure: apure ? choisi.IDAPPORTEURS : 0, idNonApure: apure ? 0 : choisi.IDAPPORTEURS } });
    navigate('ajustement-obtenu');
  }

  /** Détail trs entrée / sortie (Ajuster_Transfert) : la ligne courante de la synthèse (la première cochée, sinon la première). */
  function detailTransferts(entrants: boolean) {
    const courante = selection[0] ?? lignes[0];
    // À l'origine, le bouton est sur chaque ligne et n'est visible que si COL_NbTrsIn / COL_NbTrsOut > 0 (l. 310-311).
    // Ici, il est dans la barre d'outils (maquette) : la ligne a des transferts → ils sont transmis ; sinon, la page des
    // transferts reçoit la lecture sans choix et affiche tous les transferts (DECISIONS.md, lecture de l'apurement L10).
    const choix = courante ? { entrants, idSite: courante.idSite, typeMLV: courante.typeMLV } : null;
    if (choix && transfertsDeLaLigne(lecture.transferts, choix).length > 0) {
      transmettreApurement({ lecture, transferts: choix });
    } else {
      transmettreApurement({ lecture });
    }
    // monApurement:ModifierTransferts ouvre Fen_ApurSV8_ModifTransfert en fenêtre modale : l'Apurement reste ouvert
    // dessous, avec ses feux et ses messages, et reprend la main à la fermeture.
    setTransfertsOuverts(true);
  }

  /**
   * Retour de la Modification des transferts (fin d'Ajuster_Transfert, l. 856-859) : les transferts modifiés remplacent
   * ceux de la lecture (objet monApurementSV8 partagé à l'origine), puis TableAffiche et controles_champs.
   */
  async function retourDesTransferts() {
    setTransfertsOuverts(false);
    const rendus = recupererTransfertsModifies();
    if (!rendus) return;
    const parId = new Map(rendus.map((transfert) => [transfert.IDAPPORT_TRANSFERT, transfert]));
    const nouvelleLecture = { ...lecture, transferts: lecture.transferts.map((transfert) => parId.get(transfert.IDAPPORT_TRANSFERT) ?? transfert) };
    const modifies = [...transfertsModifies.filter((transfert) => !parId.has(transfert.IDAPPORT_TRANSFERT)), ...rendus];
    setLecture(nouvelleLecture);
    setTransfertsModifies(modifies);
    await controler(lignes, nouvelleLecture.apporteurs, modifies.length > 0);
  }

  /** Valider (RAD_VALIDE) : procédure vide à l'origine. */
  function valider() {
    // RAD_VALIDE ne contient aucun traitement (docs/origine/fen_apurementsv8.md l. 123).
  }

  /** Fermer (RAD_FERME, l. 599-603) : question si l'alcool obtenu, les degrés ou les transferts sont modifiés. */
  function fermerPage() {
    // Règle d'origine (sans identifiant) : si monApurement:EstModifie(Vrai, Vrai, Vrai) ET ouinon("Des modifications ont
    // été saisies" + rc + "Quitter sans enregistrer?") <> oui → RepriseSaisie
    if (alcoolObtenuModifie || transfertsModifies.length > 0) {
      setQuestionFermeture(true);
      return;
    }
    fermer();
  }

  /** Garde un menu déroulant ouvert : le clic sur son titre ne le replie pas. */
  function garderOuvert(event: MouseEvent<HTMLDetailsElement>) {
    if ((event.target as HTMLElement).closest('summary')) event.preventDefault();
  }

  if (!prete) return <div aria-busy="true" />;

  return (
    <>
    {transfertsOuverts && (
      <section aria-label="Modification des transferts">
        <ApurSv8ModifTransfert onFermer={() => void retourDesTransferts()} />
      </section>
    )}
    <div data-page="apurement-sv8">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Apurement SV8</span>
      </FilAriane>

      <div className="page-header">
        <div>
          <h1 className="page-title">Apurement SV8 - Tout sites</h1>
          <p className="page-subtitle">Contrôle de l'alcool apporté et de l'alcool obtenu, site par site puis apporteur par apporteur.</p>
        </div>
      </div>

      <Pile>
        <Carte aria-labelledby="titre-controles">
          <CarteEnTete>
            <CarteTitre id="titre-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier, étape par étape</CarteSousTitre>
          </CarteEnTete>
          <ZoneTableau>
            <Tableau>
              <caption>État des règles métier de l'apurement SV8</caption>
              <thead>
                <tr>
                  <th scope="col">Contrôle</th>
                  <th scope="col">État</th>
                  <th scope="col" className="table__actions">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {CONTROLES.map((controle, rang) => (
                  <tr key={controle.id}>
                    <th scope="row" id={controle.id}>
                      {controle.titre}
                    </th>
                    <td>
                      <BadgesFeu couleur={couleurFeu(elementsDuFeu(elements, controle.feu))} />
                    </td>
                    <td className="table__actions">
                      <GroupeBoutons>
                        {/* Libellés de la maquette : « Détail(s) » sur la 1re ligne, « Détail » ensuite ; noms accessibles uniques. */}
                        <a
                          className="btn btn--ghost btn--small"
                         
                          href="#/detail-des-messages"
                          aria-describedby={controle.id}
                          onClick={(event) => {
                            event.preventDefault();
                            detail(controle.feu, controle.titre);
                          }}
                        >
                          <Icone nom="info" />
                          {rang === 0 ? 'Détail(s)' : 'Détail'}
                        </a>
                        <Bouton
                          variante="fantome"
                          taille="petit"
                         
                          aria-label={rang === 0 ? undefined : `Actualiser — ${controle.titre}`}
                          aria-describedby={controle.id}
                          onClick={() => void controler()}
                        >
                          <Icone nom="refresh" />
                          Actualiser
                        </Bouton>
                        {/* « Plus d'actions » toujours ouvert (DECISIONS.md, question du lot L0 sur « Déverrouiller les erreurs bloquantes »). */}
                        <MenuDeroulant libelle="Plus d'actions" className="dr-menu" open onClick={garderOuvert}>
                          <Bouton
                           
                            aria-label={rang === 0 ? undefined : `Déverrouiller les erreurs bloquantes — ${controle.titre}`}
                            aria-describedby={controle.id}
                            onClick={deverrouiller}
                          >
                            <Icone nom="lock" />
                            Déverrouiller les erreurs bloquantes
                          </Bouton>
                        </MenuDeroulant>
                      </GroupeBoutons>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {/*
            Messages des feux (Ajouter_Element de controles_champs, [DEC-R6] à [DEC-R35]), dans l'ordre de l'origine,
            recalculés à chaque contrôle : rouge = erreur, orange = alerte, vert = information.
          */}
          <div role="group" aria-label="Messages des contrôles">
            {elements.map((element) => (
              <Message key={`${element.feu}-${element.cle}-${element.message}`} texte={element.message} ton={TON_NIVEAU[element.niveau] ?? 'info'} />
            ))}
          </div>
        </Carte>

        <Repli open titre={<h2 className="card__title" id="titre-sites">Synthèse par site</h2>}>
          <BarreOutils>
            <span className="muted" id="titre-transferts">
              Transferts
            </span>
            <a className="btn btn--ghost btn--small" href="#/apur-sv8-modif-transfert" onClick={(event) => { event.preventDefault(); detailTransferts(true); }}>
              <Icone nom="down" />
              Détail trs entrée
            </a>
            <a className="btn btn--ghost btn--small" href="#/apur-sv8-modif-transfert" onClick={(event) => { event.preventDefault(); detailTransferts(false); }}>
              <Icone nom="up" />
              Détail trs sortie
            </a>
            <MenuDeroulant libelle="Affecter les transferts" className="dr-menu" open onClick={garderOuvert}>
              <Bouton onClick={() => affecterTransferts(true, false)}>Affecter les transferts entrants</Bouton>
              <Bouton onClick={() => affecterTransferts(false, true)}>Affecter les transferts sortants</Bouton>
              <Bouton onClick={() => affecterTransferts(true, true)}>Affecter les transferts entrants et sortants</Bouton>
            </MenuDeroulant>
            <Bouton taille="petit" aria-describedby="titre-transferts" onClick={() => void enregistrerTransferts()}>
              <Icone nom="transfer" />
              Enregistrer
            </Bouton>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>Alcool apporté et alcool obtenu par site et par type (M : marcs, L : lies, V : vins)</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>Site</span>
                    <br />
                    <small>M/L/V</small>
                  </th>
                  <th scope="col" className="table__num">Alcool apporté</th>
                  <th scope="col" className="table__num">Alcool obtenu</th>
                  <th scope="col" className="table__num">
                    <span>Degré obtenu</span>
                    <br />
                    <small>D° Moyen</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Total apports</span>
                    <br />
                    <small>Analysé · Non Analysé</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Trs. Entrée</span>
                    <br />
                    <small>Kg Entrée · HL entrée · Nb trs in</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Trs. Sortie</span>
                    <br />
                    <small>Kg Sortie · HL Sortie · Nb trs out</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Kg</span>
                    <br />
                    <small>HL</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Kg Total</span>
                    <br />
                    <small>HL Total</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Sans D°</span>
                    <br />
                    <small>Nb non analysé · GP Sans D° · GP non analysé · Répartis sans D°</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((ligne) => (
                  <tr key={ligne.cle} aria-selected={ligne.selectionnee}>
                    <td>
                      <CelluleTitre>
                        <Case aria-label={`Sélectionner ${ligne.libelleSite} (${ligne.typeMLV})`} checked={ligne.selectionnee} onChange={() => basculerSelection(ligne.cle)} />
                        <Icone nom="folder" />
                        <span>
                          <strong>{ligne.libelleSite}</strong>
                          <br />
                          <small>{TYPES_MLV[ligne.typeMLV] ?? ligne.typeMLV}</small>
                        </span>
                      </CelluleTitre>
                    </td>
                    <td className="table__num"><strong>{valeur(ligne, 'ALCPTotal', 2)}</strong></td>
                    <td className="table__num">
                      <Saisie
                       
                        inputMode="decimal"
                        aria-label={`Alcool obtenu ${ligne.libelleSite} (${ligne.typeMLV})`}
                        value={ligne.obtenu}
                        onChange={(event) => changerObtenu(ligne.cle, event.target.value)}
                        onBlur={() => void controler()}
                      />
                    </td>
                    <td className="table__num">
                      <span>{formatNombre(ligne.degre)}</span>
                      <br />
                      <small className="muted"></small>
                    </td>
                    {/* Colonnes absentes de la lecture de l'apurement (voir l'en-tête) : vides. */}
                    <td className="table__num"><span></span></td>
                    <td className="table__num">
                      <span></span>
                      <br />
                      <small className="muted">{transfertsDeLaLigne(lecture.transferts, { entrants: true, idSite: ligne.idSite, typeMLV: ligne.typeMLV }).length}</small>
                    </td>
                    <td className="table__num">
                      <span></span>
                      <br />
                      <small className="muted">{transfertsDeLaLigne(lecture.transferts, { entrants: false, idSite: ligne.idSite, typeMLV: ligne.typeMLV }).length}</small>
                    </td>
                    <td className="table__num"><span></span></td>
                    <td className="table__num">
                      <span>{valeur(ligne, 'KgTotal')}</span>
                      <br />
                      <small className="muted">{valeur(ligne, 'HLTotal', 2)}</small>
                    </td>
                    <td className="table__num">
                      <span>{valeur(ligne, 'NbApportSansDegre')}</span>
                      <br />
                      <small className="muted">
                        <span>{valeur(ligne, 'NbApportNonAnalyse')}</span> · <span>{valeur(ligne, 'GPSansDeg')}</span> ·{' '}
                        <span>{valeur(ligne, 'GPNonAnalyse')}</span> · <span>{valeur(ligne, 'RepSansDeg')}</span>
                      </small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <Ligne>
            <Espace />
            <Bouton variante="principal" aria-describedby="titre-sites" onClick={() => void enregistrerAlcoolObtenu()}>
              <Icone nom="check" />
              Enregistrer
            </Bouton>
          </Ligne>
        </Repli>

        <Repli open titre={<h2 className="card__title" id="titre-degre">Affectation du degré</h2>}>
          <GrilleFormulaire>
            <Champ>
              <Libelle htmlFor="sai-degre">Degré à appliquer</Libelle>
              {/* SAI_Degre est numérique à l'origine (rDegreAAffecter est un monétaire = SAI_Degre). */}
              <Saisie id="sai-degre" type="number" step="any" inputMode="decimal" aria-describedby="sai-degre-aide" value={degre} onChange={(event) => setDegre(event.target.value)} />
              <Aide id="sai-degre-aide">En % vol.</Aide>
            </Champ>
            <Champ>
              <CaseLibellee libelle=" Affecter aussi les d° non analysés" checked={affecterNonAnalyses} onChange={(event) => setAffecterNonAnalyses(event.target.checked)} />
            </Champ>
          </GrilleFormulaire>
          <Ligne>
            <Espace />
            <Bouton variante="principal" aria-describedby="titre-degre" onClick={enregistrerDegres}>
              <Icone nom="check" />
              Enregistrer
            </Bouton>
            <Bouton onClick={affecterDegre}>
              Affecter le degré
            </Bouton>
          </Ligne>
        </Repli>

        <Repli open titre={<h2 className="card__title" id="titre-obtenu">Affectation de l'alcool obtenu</h2>}>
          <GrilleFormulaire role="group" aria-labelledby="titre-obtenu">
            <Champ>
              <Libelle htmlFor="sai-prct-min" id="lbl-prct-min">L'alcool obtenu doit être compris entre</Libelle>
              <Saisie id="sai-prct-min" inputMode="decimal" aria-describedby="prct-aide" value={prctMin} onChange={(event) => setPrctMin(event.target.value)} onBlur={() => void controler()} />
            </Champ>
            <Champ>
              <Libelle htmlFor="sai-prct-max">et</Libelle>
              <Saisie id="sai-prct-max" inputMode="decimal" aria-describedby="prct-aide" value={prctMax} onChange={(event) => setPrctMax(event.target.value)} onBlur={() => void controler()} />
            </Champ>
            <Aide className="field--full" id="prct-aide">En % de l'alcool apporté.</Aide>
            <Champ pleineLargeur>
              <CaseLibellee libelle=" Affecter aussi les d° non analysés" checked={affecterFictifs} onChange={(event) => setAffecterFictifs(event.target.checked)} />
            </Champ>
          </GrilleFormulaire>
          {/* Texte d'information de la répartition (fin de controles_champs) : masqué quand il est vide. */}
          {infoAlcoolObtenu !== '' && (
            <Aide role="status">
              {infoAlcoolObtenu
                .split('\n\n\n')
                .map((partie, indice) => (
                  <span key={partie}>
                    {indice > 0 && <br />}
                    {partie}
                  </span>
                ))}
            </Aide>
          )}
          <Ligne>
            <Espace />
            <Bouton variante="principal" aria-describedby="titre-obtenu" onClick={() => void enregistrerAffectation()}>
              <Icone nom="check" />
              Enregistrer
            </Bouton>
            <Bouton onClick={affecterAlcoolObtenu}>
              Affecter l'alcool obtenu
            </Bouton>
          </Ligne>
        </Repli>

        <Repli open titre={<h2 className="card__title" id="titre-apporteurs">Répartition par apporteur</h2>}>
          <BarreOutils>
            <a className="btn btn--ghost btn--small" href="#/ajustement-obtenu" onClick={(event) => { event.preventDefault(); ajusterApporteur(); }}>
              <Icone nom="edit" />
              Ajustement de l'obtenu
            </a>
            <a className="btn btn--ghost btn--small" href="#/ajustement-obtenu" onClick={(event) => { event.preventDefault(); ajusterApporteur(); }}>
              <Icone nom="list" />
              Table tabApporteurs
            </a>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>Alcool pur (A.P.) et alcool obtenu (A.O.) par apporteur, comparés à la SV8</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>Nom</span>
                    <br />
                    <small>Code · M IDAPPORTEURS</small>
                  </th>
                  <th scope="col">
                    <span>Site apporteur</span>
                    <br />
                    <small>CVI</small>
                  </th>
                  <th scope="col" className="table__num">SV8</th>
                  <th scope="col" className="table__num">
                    <span>A.P. Total</span>
                    <br />
                    <small>A.P. Marcs · A.P. Lies · A.P. Vin</small>
                  </th>
                  <th scope="col" className="table__num">Diff. SV8 (A.P.)</th>
                  <th scope="col" className="table__num">
                    <span>A.O. Total</span>
                    <br />
                    <small>A.O. Marcs · A.O. Lies · A.O. Vins</small>
                  </th>
                  <th scope="col" className="table__num">Diff. SV8 (A.O.)</th>
                  <th scope="col">Affectable</th>
                </tr>
              </thead>
              <tbody>
                {lecture.apporteurs.map((apporteur) => (
                  <tr key={apporteur.IDAPPORTEURS} aria-selected={apporteur.IDAPPORTEURS === apporteurChoisi}>
                    <td>
                      <CelluleTitre>
                        <Choix
                          name="apporteur-choisi"
                          aria-label={`Choisir ${apporteur.RAISON_SOCIALE}`}
                          checked={apporteur.IDAPPORTEURS === apporteurChoisi}
                          onChange={() => setApporteurChoisi(apporteur.IDAPPORTEURS)}
                        />
                        <Avatar>{apporteur.RAISON_SOCIALE.slice(0, 2).toUpperCase()}</Avatar>
                        <span>
                          <strong>{apporteur.RAISON_SOCIALE}</strong>
                          <br />
                          <small className="muted">
                            <span>{apporteur.CODE_APPORTEUR}</span> · <span>{apporteur.IDAPPORTEURS}</span>
                          </small>
                        </span>
                      </CelluleTitre>
                    </td>
                    <td>
                      <span>{libellesSites.get(apporteur.IDSITES_DISTILLERIES ?? 0) ?? ''}</span>
                      {/* CVI (m_NOCVI_EVV) : absent de la lecture de l'apurement. */}
                    </td>
                    <td className="table__num">{formatNombre(apporteur.rSV8, 2)}</td>
                    <td className="table__num">
                      <strong>{formatNombre(apporteur.rALCP_total, 2)}</strong>
                      <br />
                      <small className="muted">
                        M <span>{formatNombre(apporteur.rALCP_M, 2)}</span> · L <span>{formatNombre(apporteur.rALCP_L, 2)}</span> · V{' '}
                        <span>{formatNombre(apporteur.rALCP_V, 2)}</span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Montant signe={signe(apporteur.rDiffALCP_SV8)}>{formatNombre(apporteur.rDiffALCP_SV8, 2)}</Montant>
                    </td>
                    <td className="table__num">
                      <strong>{formatNombre(apporteur.rALCObtenu_total, 2)}</strong>
                      <br />
                      <small className="muted">
                        M <span>{formatNombre(apporteur.rALCObtenu_M, 2)}</span> · L <span>{formatNombre(apporteur.rALCObtenu_L, 2)}</span> · V{' '}
                        <span>{formatNombre(apporteur.rALCObtenu_V, 2)}</span>
                      </small>
                    </td>
                    <td className="table__num">
                      <Montant signe={signe(apporteur.rDiffObtenu_SV8)}>{formatNombre(apporteur.rDiffObtenu_SV8, 2)}</Montant>
                    </td>
                    <td>{formatNombre(apporteur.rAffectable, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <Ligne>
            <Espace />
            <Bouton variante="principal" aria-describedby="titre-apporteurs" onClick={enregistrerAjustements}>
              <Icone nom="check" />
              Enregistrer
            </Bouton>
          </Ligne>
        </Repli>
      </Pile>

      <Message texte={message} ton={ton} />

      <CartePied>
        <Espace />
        <Bouton variante="principal" onClick={valider}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={fermerPage}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>

      {questionFermeture && (
        <QuestionOuiNon
          question="Des modifications ont été saisies"
          detail="Quitter sans enregistrer?"
          onOui={() => {
            setQuestionFermeture(false);
            fermer();
          }}
          onNon={() => setQuestionFermeture(false)}
        />
      )}

      {question && <QuestionOuiNon question={question.texte} detail={question.detail} onOui={confirmerAffectationTransferts} onNon={() => setQuestion(null)} />}
      {questionAjustement && (
        <QuestionOuiNon
          question="L'alcool puissance est inférieur au volume SV8 !"
          detail={"L'apporteur ne pourra pas apurer le SV8 sans forcer l'apurement!\nProcéder tout de même à l'ajustement?"}
          onOui={() => ouvrirAjustement(questionAjustement)}
          onNon={() => setQuestionAjustement(null)}
        />
      )}
    </div>
    </>
  );
}
