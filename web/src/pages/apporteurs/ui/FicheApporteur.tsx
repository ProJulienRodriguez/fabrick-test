import { memo, useEffect, useMemo, useState, type MouseEvent, type ReactNode } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { apporteursContactsGateway, type ApporteursContacts } from '../../../entities/apporteurs-contacts';
import { cccavet4Gateway, type Cccavet4 } from '../../../entities/cccavet4';
import { contactFonctionGateway } from '../../../entities/contact-fonction';
import { contactsGateway, type Contacts } from '../../../entities/contacts';
import { courtiersGateway } from '../../../entities/courtiers';
import { depotsGateway } from '../../../entities/depots';
import { distillerieApporteuseGateway } from '../../../entities/distillerie-apporteuse';
import { emailingDetailGateway, type EmailingDetail } from '../../../entities/emailing-detail';
import { emailingEnteteGateway, type EmailingEntete } from '../../../entities/emailing-entete';
import { modeReglementGateway } from '../../../entities/mode-reglement';
import { partsCodemvtGateway } from '../../../entities/parts-codemvt';
import { partsHistoriqueMvtGateway, type PartsHistoriqueMvt } from '../../../entities/parts-historique-mvt';
import { partsTypesGateway } from '../../../entities/parts-types';
import { paysGateway } from '../../../entities/pays';
import { prefacturesEntetesGateway, type PrefacturesEntetes } from '../../../entities/prefactures-entetes';
import { racineComptableGateway } from '../../../entities/racine-comptable';
import { secteurGateway } from '../../../entities/secteur';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { transporteursGateway } from '../../../entities/transporteurs';
import { typeApporteurGateway, type TypeApporteur } from '../../../entities/type-apporteur';
import { vitiCommunesGateway } from '../../../entities/viti-communes';
import { zoneViticoleGateway } from '../../../entities/zone-viticole';
import {
  Avatar,
  Badge,
  Bouton,
  Bulle,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  CelluleTitre,
  Champ,
  Choix,
  ElementListe,
  Espace,
  Etiquette,
  FilAriane,
  GrilleFormulaire,
  Grille,
  GroupeBoutons,
  GroupePuces,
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
  SectionFormulaire,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useValeursDialogue } from '../../../shared/router';
import {
  ChampListe,
  ChampSaisie,
  ChampZoneTexte,
  Dialogue,
  DialogueSelection,
  EtatOuiNon,
  MentionObligatoire,
  Message,
  QuestionOuiNon,
  formatDate,
  formatDateHeure,
  formatMontant,
  formatNombre,
  type OptionListe,
} from '../../../shared/ui';
import { optionsVilles, useCodesPostaux, villeUnique } from '../model/codes-postaux';
import {
  CHAMPS_EXPLOITATION,
  MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR,
  champsObligatoiresManquantsApporteur,
  completerExploitation,
  controleMatricule,
  copierApporteurDansExploitation,
  deverrouillerMessages,
  exploitationDifferente,
  feuAffiche,
  type MessageFeu,
} from '../model/fiche-apporteur';
import { ficheEnLectureSeule, lireOuvertureFicheApporteur, parcoursApresCreation, parcoursFicheApporteur, type ModeFicheApporteur } from '../model/ouverture-fiche-apporteur';
// Menus « Plus d'actions » toujours ouverts, liste en position statique (DECISIONS : « Plus d'actions » toujours ouvert).
import './liste-des-apporteurs.css';

/**
 * Fiche Apporteur (page `#/fiche-apporteur`, lot L5 — Apporteurs). Ouverte depuis la liste des apporteurs, elle
 * reçoit le mode (« Création », « Modif » ou « Visu ») et les identifiants choisis (`ids`, séparés par « | ») :
 * elle s'ouvre sur le premier et ne parcourt que ceux-là, dans l'ordre reçu (filtre de la classe de fiche).
 * Ouverte par son adresse, elle est, comme à l'origine (mode « Modif » et filtre vide par défaut), sur le
 * premier apporteur, et se parcourt par Premier, Précédent, Suivant et Dernier. Les listes de la fiche
 * (contacts, e-mailing, parts sociales, RIB/IBAN, récapitulatif, apports, préfactures) sont cachées en
 * création, comme les onglets d'origine.
 */

type Mode = ModeFicheApporteur;
type Options = Record<string, OptionListe[]>;

interface QuestionEnCours {
  texte: string;
  danger: boolean;
  repondre: (oui: boolean) => void;
}

/** Sélection de la ligne de chaque liste (identifiant de la ligne). */
interface Selection {
  contact?: number;
  mouvement?: number;
  iban?: number;
  emailing?: number;
}

const QUESTION_COPIE = "Confirmez-vous la copie des champs de l'apporteur dans les champs de l'exploitation ?";
const QUESTION_EXPLOITATION =
  "Les champs de exploitation sont différents de ceux de l'apporteur. Désirez-vous copier les champ de l'apporteur dans les champs de l'exploitation ?";

function nombre(valeur: string): number | undefined {
  const n = Number(valeur);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

function texteDe(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

/** Valeurs proposées d'une liste chargée : identifiant et libellé (colonnes de l'origine). */
function versOptions(lignes: readonly unknown[], id: string, libelle: (ligne: Record<string, unknown>) => string): OptionListe[] {
  return lignes.map((brute) => {
    const ligne = brute as Record<string, unknown>;
    return { valeur: texteDe(ligne[id]), libelle: libelle(ligne) };
  });
}

const libelleSimple = (colonne: string) => (ligne: Record<string, unknown>) => texteDe(ligne[colonne]);

function libelleDe(options: readonly OptionListe[] | undefined, valeur: unknown): string {
  return options?.find((option) => option.valeur === texteDe(valeur))?.libelle ?? '';
}

function initiales(nom: string | undefined, prenom: string | undefined): string {
  return `${(prenom ?? '').charAt(0)}${(nom ?? '').charAt(0)}`.toUpperCase();
}

/** Corps envoyé à l'API : la fiche, sans identifiant ni date de mise à jour. */
function corpsDeLaFiche(fiche: Apporteurs): Record<string, unknown> {
  const corps: Record<string, unknown> = { ...fiche };
  delete corps.IDAPPORTEURS;
  delete corps.DATEHEURE_MODIFICATION;
  delete corps.DATE_CREATION;
  return corps;
}

/** Lien d'action d'une liste (rôle de lien du prototype), qui déclenche l'action sans changer d'adresse. */
function LienActionApporteur({ icone, fantome, describedby, onAction, children }: Readonly<{ icone: string; fantome?: boolean; describedby?: string; onAction: () => void; children: ReactNode }>) {
  const agir = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onAction();
  };
  return (
    <a className={fantome ? 'btn btn--ghost btn--small' : 'btn btn--small'} href="#/fiche-apporteur" aria-describedby={describedby} onClick={agir}>
      <Icone nom={icone} />
      {children}
    </a>
  );
}

/** Interrupteur de la fiche : case dans son libellé, allumée ou éteinte. */
function InterrupteurApporteur({ id, libelle, valeur, pleineLargeur, disabled, onChange }: Readonly<{ id: string; libelle: string; valeur: boolean | undefined; pleineLargeur?: boolean; disabled?: boolean; onChange: (valeur: boolean) => void }>) {
  return (
    <Champ pleineLargeur={pleineLargeur}>
      <Libelle className="check" htmlFor={id}>
        <Case id={id} className={valeur ? 'switch' : 'switch switch--off'} checked={valeur === true} disabled={disabled} onChange={(event) => onChange(event.target.checked)} /> {libelle}
      </Libelle>
    </Champ>
  );
}

interface ListeFicheProps {
  id: string;
  libelle: string;
  obligatoire?: boolean;
  optionVide: string;
  options: OptionListe[] | undefined;
  valeur: string;
  /** Consultation : la liste n'est pas modifiable. */
  disabled?: boolean;
  /** Valeur choisie ; la fonction reçue au premier affichage reste celle appelée (elle ne dépend d'aucun état). */
  onChoix: (valeur: string) => void;
}

const AUCUNE_OPTION: OptionListe[] = [];

/**
 * Liste de la fiche (combo d'origine) : ses valeurs, parfois plus de mille (sites, communes, zones…), ne sont toutes
 * présentes qu'à l'approche du pointeur ou au focus ; avant, seule la valeur choisie l'est. La liste n'est redessinée
 * que si sa valeur ou ses valeurs proposées changent : une saisie ailleurs dans la fiche ne la reconstruit pas.
 */
const ListeFiche = memo(
  function ListeFiche({ id, libelle, obligatoire, optionVide, options, valeur, disabled, onChoix }: Readonly<ListeFicheProps>) {
    const [deployee, setDeployee] = useState(false);
    const toutes = options ?? AUCUNE_OPTION;
    const affichees = useMemo(() => (deployee ? toutes : toutes.filter((option) => option.valeur === valeur)), [deployee, toutes, valeur]);
    const deployer = () => {
      if (!deployee) setDeployee(true);
    };
    return (
      <ChampListe
        id={id}
        libelle={libelle}
        obligatoire={obligatoire}
        optionVide={optionVide}
        options={affichees}
        value={valeur}
        disabled={disabled}
        onChange={(event) => onChoix(event.target.value)}
        onFocus={deployer}
        onPointerEnter={deployer}
        onMouseDown={deployer}
      />
    );
  },
  (avant, apres) =>
    avant.id === apres.id &&
    avant.libelle === apres.libelle &&
    avant.obligatoire === apres.obligatoire &&
    avant.optionVide === apres.optionVide &&
    avant.options === apres.options &&
    avant.valeur === apres.valeur &&
    avant.disabled === apres.disabled,
);

/** Ligne sélectionnable d'un tableau (clic ou clavier). */
function LigneApporteur({ choisie, onChoisir, children }: Readonly<{ choisie: boolean; onChoisir: () => void; children: ReactNode }>) {
  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={onChoisir}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onChoisir();
        }
      }}
    >
      {children}
    </tr>
  );
}

export default function FicheApporteur() {
  const apporteursPort = useGateway(apporteursGateway);
  const liaisonsPort = useGateway(apporteursContactsGateway);
  const ibansPort = useGateway(cccavet4Gateway);
  const contactsPort = useGateway(contactsGateway);
  const fonctionsPort = useGateway(contactFonctionGateway);
  const typesPort = useGateway(typeApporteurGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const distilleriesPort = useGateway(distillerieApporteuseGateway);
  const communesPort = useGateway(vitiCommunesGateway);
  const secteursPort = useGateway(secteurGateway);
  const racinesPort = useGateway(racineComptableGateway);
  const transporteursPort = useGateway(transporteursGateway);
  const modesPort = useGateway(modeReglementGateway);
  const zonesPort = useGateway(zoneViticoleGateway);
  const depotsPort = useGateway(depotsGateway);
  const courtiersPort = useGateway(courtiersGateway);
  const paysPort = useGateway(paysGateway);
  const emailingsPort = useGateway(emailingDetailGateway);
  const entetesPort = useGateway(emailingEnteteGateway);
  const mouvementsPort = useGateway(partsHistoriqueMvtGateway);
  const codesMvtPort = useGateway(partsCodemvtGateway);
  const typesPartsPort = useGateway(partsTypesGateway);
  const prefacturesPort = useGateway(prefacturesEntetesGateway);
  // Valeurs reçues de la liste des apporteurs (MaFenêtre(sModeOuverture, sFiltre)), lues une fois à l'ouverture.
  const valeursOuverture = useValeursDialogue();
  const [ouverture] = useState(() => lireOuvertureFicheApporteur(valeursOuverture));

  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  /** Filtre de la classe de fiche (sFiltre) : apporteurs parcourus, dans l'ordre reçu ; null, tous. */
  const [filtre, setFiltre] = useState<number[] | null>(ouverture.ids);
  /** Liste des apporteurs lue (ou en erreur) : la fiche ne s'affiche qu'une fois son apporteur connu. */
  const [lue, setLue] = useState(false);
  /** Première fiche affichée (RADAffiche_Local passé une fois). */
  const [ouverte, setOuverte] = useState(false);
  const [types, setTypes] = useState<TypeApporteur[]>([]);
  const [options, setOptions] = useState<Options>({});
  const [rang, setRang] = useState(0);
  const [mode, setMode] = useState<Mode>(ouverture.mode);
  const [fiche, setFiche] = useState<Apporteurs>({});
  const [apporteurModifie, setApporteurModifie] = useState(false);
  /** Fiche modifiée depuis son affichage (GP_CHAMP..Modifié) : « Fermer » pose alors la question d'enregistrement. */
  const [ficheModifiee, setFicheModifiee] = useState(false);
  const [questionFermeture, setQuestionFermeture] = useState(false);
  const [feux, setFeux] = useState<MessageFeu[]>([]);
  const [contacts, setContacts] = useState<Contacts[]>([]);
  const [liaisons, setLiaisons] = useState<ApporteursContacts[]>([]);
  const [ibans, setIbans] = useState<Cccavet4[]>([]);
  const [emailings, setEmailings] = useState<EmailingDetail[]>([]);
  const [entetes, setEntetes] = useState<EmailingEntete[]>([]);
  const [mouvements, setMouvements] = useState<PartsHistoriqueMvt[]>([]);
  const [prefactures, setPrefactures] = useState<PrefacturesEntetes[] | null>(null);
  const [selection, setSelection] = useState<Selection>({});
  const [selectionPrefacture, setSelectionPrefacture] = useState<number | undefined>();
  const [selAnnule, setSelAnnule] = useState(1);
  const [selCampagne, setSelCampagne] = useState(1);
  const [selTypePrefacture, setSelTypePrefacture] = useState(3);
  const [choixContacts, setChoixContacts] = useState<number[] | null>(null);
  const [question, setQuestion] = useState<QuestionEnCours | null>(null);
  const [erreur, setErreur] = useState('');
  const [info, setInfo] = useState('');
  const codesPostaux = useCodesPostaux(setErreur);
  // Valeurs des listes calculées une fois par chargement, pas à chaque saisie.
  const optionsTypes = useMemo(() => versOptions(types, 'IDTYPE_APPORTEUR', libelleSimple('LIBELLE')), [types]);
  const groupements = useMemo(() => groupementsDe(apporteurs, types), [apporteurs, types]);
  const { parcours } = useMemo(() => parcoursFicheApporteur(apporteurs, filtre), [apporteurs, filtre]);
  /**
   * Consultation (« Visu ») : champs non modifiables, OK (F5) sans écriture. De même si aucun des apporteurs
   * demandés n'est dans la liste lue : la fiche s'affiche vide, au lieu d'un chargement sans fin.
   * À reprendre : texte du message de la classe de fiche pour un filtre sans enregistrement (code d'origine
   * absent, DEC-11) ; aucun message n'est inventé.
   */
  const lectureSeule = ficheEnLectureSeule(mode, filtre, parcours.length, lue);

  const signaler = (cause: Error) => setErreur(cause.message);
  const idApporteur = mode !== 'Création' ? fiche.IDAPPORTEURS : undefined;

  // Ouverture : apporteurs (fiche et groupements) et valeurs des listes de la fiche (Déclarations globales).
  useEffect(() => {
    apporteursPort
      .list()
      .then(setApporteurs)
      .catch(signaler)
      .finally(() => setLue(true));
    typesPort.list().then(setTypes).catch(signaler);
    contactsPort.list().then(setContacts).catch(signaler);
    emailingsPort.list().then(setEmailings).catch(signaler);
    entetesPort.list().then(setEntetes).catch(signaler);
    mouvementsPort.list().then(setMouvements).catch(signaler);
    const sources: Array<[string, () => Promise<unknown[]>, string, (ligne: Record<string, unknown>) => string]> = [
      ['sites', () => sitesPort.list(), 'IDSITES_DISTILLERIES', libelleSimple('LIBELLE')],
      ['distilleries', () => distilleriesPort.list(), 'IDDISTILLERIE_APPORTEUSE', libelleSimple('LIBELLE')],
      ['communes', () => communesPort.list(), 'IDVITI_COMMUNES', (l) => `${texteDe(l.CODE)} · ${texteDe(l.NOM)}`],
      ['secteurs', () => secteursPort.list(), 'IDSECTEUR', libelleSimple('LIBELLE')],
      ['racines', () => racinesPort.list(), 'IDRACINE_COMPTABLE', libelleSimple('LIBELLE')],
      ['transporteurs', () => transporteursPort.list(), 'IDTRANSPORTEURS', libelleSimple('RAISON_SOCIALE')],
      ['modes', () => modesPort.list(), 'IDMODE_REGLEMENT', libelleSimple('LIBELLE')],
      ['zones', () => zonesPort.list(), 'IDZONE_VITICOLE', libelleSimple('LIBELLE')],
      ['depots', () => depotsPort.list(), 'IDDEPOTS', libelleSimple('LIBELLE')],
      ['courtiers', () => courtiersPort.list(), 'IDCOURTIERS', libelleSimple('RAISON_SOCIALE')],
      ['pays', () => paysPort.list(), 'IDPAYS', libelleSimple('Libelle')],
      ['fonctions', () => fonctionsPort.list(), 'IDCONTACT_FONCTION', libelleSimple('LIBELLE')],
      ['codesMvt', () => codesMvtPort.list(), 'IDPARTS_CODEMVT', libelleSimple('LIBELLE')],
      ['typesParts', () => typesPartsPort.list(), 'IDPARTS_TYPE', libelleSimple('LIBELLE')],
    ];
    for (const [cle, charger, id, libelle] of sources) {
      charger()
        .then((lignes) => setOptions((courantes) => ({ ...courantes, [cle]: versOptions(lignes, id, libelle) })))
        .catch(signaler);
    }
  }, []);

  // RADAffiche_Local : la fiche affichée suit l'apporteur parcouru ; feux recalculés.
  // Les apporteurs parcourus sont ceux du filtre reçu (Genere_Filtre de la liste), dans l'ordre reçu.
  useEffect(() => {
    if (mode === 'Création') return;
    const courant = parcours[rang];
    if (!courant) return;
    setFiche({ ...courant });
    setApporteurModifie(false);
    setFicheModifiee(false);
    setFeux(listeFeux(courant, apporteurs, []));
    setOuverte(true);
  }, [parcours, rang, mode]);

  // Maj_Onglet_Local : contacts et IBAN de l'apporteur affiché.
  useEffect(() => {
    if (idApporteur === undefined) return;
    chargerContacts(idApporteur);
    chargerIbans(idApporteur);
  }, [idApporteur]);

  function chargerContacts(id: number) {
    liaisonsPort
      .deLApporteur(id)
      .then((lignes) => {
        setLiaisons(lignes);
        setSelection((courante) => ({ ...courante, contact: lignes[0]?.IDAPPORTEURS_CONTACTS }));
      })
      .catch(signaler);
  }

  function chargerIbans(id: number) {
    ibansPort
      .deLApporteur(id)
      .then((lignes) => {
        setIbans(lignes);
        setSelection((courante) => ({ ...courante, iban: lignes[0]?.IDCCCAVET4 }));
      })
      .catch(signaler);
  }

  function chargerMouvements() {
    mouvementsPort.list().then(setMouvements).catch(signaler);
  }

  function chargerPrefactures() {
    if (prefactures !== null) return;
    setPrefactures([]);
    prefacturesPort.list().then(setPrefactures).catch(signaler);
  }

  function listeFeux(courante: Apporteurs, tous: readonly Apporteurs[], precedents: readonly MessageFeu[]): MessageFeu[] {
    const matricule = controleMatricule(courante, tous);
    if (!matricule) return [];
    const deja = precedents.find((m) => m.cle === matricule.cle);
    return [{ ...matricule, debloque: deja?.debloque ?? false }];
  }

  const demander = (texte: string, danger = false) => new Promise<boolean>((repondre) => setQuestion({ texte, danger, repondre }));
  const repondre = (oui: boolean) => {
    const enCours = question;
    setQuestion(null);
    enCours?.repondre(oui);
  };

  const effacerMessages = () => {
    setErreur('');
    setInfo('');
  };

  function changer<K extends keyof Apporteurs>(nom: K, valeur: Apporteurs[K]) {
    setFiche((courante) => ({ ...courante, [nom]: valeur }));
    setFicheModifiee(true);
    if (CHAMPS_EXPLOITATION.some(([apporteur]) => apporteur === nom)) setApporteurModifie(true);
  }

  /** MAj_Champs_Exploitation, en sortie d'un champ de l'apporteur. */
  const quitter = (nom: keyof Apporteurs) => {
    if (!lectureSeule) setFiche((courante) => completerExploitation(courante, nom));
  };

  function changerCodePostal(champCp: 'CODEPOSTAL' | 'CODEPOSTALE', champVille: 'VILLE' | 'VILLEE', valeur: string) {
    codesPostaux.charger();
    const seule = villeUnique(codesPostaux.codes, valeur);
    changer(champCp, valeur);
    changer(champVille, seule?.CodePostal === valeur ? seule.Ville : '');
  }

  // ——— Navigation entre fiches (Premier, Précédent, Suivant, Dernier de la classe de fiche) ———
  // Le parcours se limite aux apporteurs du filtre reçu (tous sans filtre), en modification comme en consultation.
  const aller = (suivant: number) => {
    if (mode === 'Création' || parcours.length === 0) return;
    effacerMessages();
    setRang(Math.min(Math.max(suivant, 0), parcours.length - 1));
  };

  // ——— État des contrôles ———
  /** Actualiser_Feux : contrôles de la fiche recalculés (les erreurs déverrouillées le restent). */
  function actualiser() {
    setFeux((precedents) => listeFeux(fiche, apporteurs, precedents));
  }

  function deverrouiller() {
    // Debloquer_TousFeuxRouge puis Gerer_Allumage_Feux.
    setFeux((precedents) => deverrouillerMessages(precedents));
  }

  // ——— Exploitation ———
  async function copierExploitation() {
    // Règle d'origine : [APP2-R38] « Ne pas confirmer » : rien n'est copié.
    if (await demander(QUESTION_COPIE)) setFiche((courante) => copierApporteurDansExploitation(courante));
  }

  function atgp() {
    // Composant_DematFacture.menu_OuvrePPF : choix de l'adresse électronique de facturation (SIRET et adresse actuelle transmis).
    ouvrir('liste-adresse-electronique-de-facturation', { siret: fiche.NUM_SIRET ?? '', adresse: fiche.AdresseElectronique ?? '' }, (retour) => {
      const adresse = texteDe(retour).replace(/\s/g, '');
      if (adresse !== '') changer('AdresseElectronique', adresse);
    });
  }

  // ——— Contacts ———
  function ajouterContacts() {
    // Ajouter_Selection : rien sans apporteur enregistré ; Menu_CONTACTS_Modal : choix dans la liste des contacts.
    if (idApporteur === undefined) return;
    effacerMessages();
    setChoixContacts([]);
  }

  async function associerContacts(rangs: number[]) {
    setChoixContacts(null);
    if (idApporteur === undefined) return;
    const ids = rangs.map((r) => contacts[r]?.IDCONTACTS).filter((id): id is number => id !== undefined);
    if (ids.length === 0) return;
    try {
      // Ajouter_Selection_P1_3 : un contact déjà associé n'est pas ajouté une seconde fois (porté par le serveur).
      await liaisonsPort.associer(idApporteur, ids);
      setInfo('Enregistré.');
      chargerContacts(idApporteur);
    } catch (cause) {
      signaler(cause as Error);
    }
  }

  function contactChoisi(): ApporteursContacts | undefined {
    return liaisons.find((ligne) => ligne.IDAPPORTEURS_CONTACTS === selection.contact);
  }

  function modifierContact() {
    // Modifier_Selection_P1_3 : fiche du contact sélectionné, en modification.
    const liaison = contactChoisi();
    if (!liaison || idApporteur === undefined) return;
    const id = idApporteur;
    ouvrir('liste-des-contacts-fiche', { mode: 'Modif', IDCONTACTS: liaison.IDCONTACTS }, (retour) => {
      if (retour) setInfo('Enregistré.');
      contactsPort.list().then(setContacts).catch(signaler);
      chargerContacts(id);
    });
  }

  function creerContact() {
    // Menu_CONTACTS_MDI(2) : fiche contact en création.
    ouvrir('liste-des-contacts-fiche', { mode: 'Création' }, (retour) => {
      if (retour) setInfo('Enregistré.');
      contactsPort.list().then(setContacts).catch(signaler);
    });
  }

  async function enleverContact() {
    const liaison = contactChoisi();
    if (!liaison?.IDAPPORTEURS_CONTACTS || idApporteur === undefined) return;
    // Règle d'origine : [APP2-R39] « Non » : le contact reste associé.
    if (!(await demander('Dissocier ce contact de l\'apporteur ?', true))) return;
    try {
      await liaisonsPort.supprimer(String(liaison.IDAPPORTEURS_CONTACTS));
      setInfo('Enregistré.');
      chargerContacts(idApporteur);
    } catch (cause) {
      signaler(cause as Error);
    }
  }

  // ——— Parts sociales ———
  function ouvrirMouvement(modeFiche: 'Création' | 'Modif' | 'Visu') {
    // Ajouter_Selection_P1_6, Modifier_Selection_P1_6, Visualiser_Selection_P1_6 : fiche du mouvement de part sociale.
    if (idApporteur === undefined) return;
    if (modeFiche !== 'Création' && selection.mouvement === undefined) return;
    const valeurs = modeFiche === 'Création' ? { mode: modeFiche, IDAPPORTEURS: idApporteur } : { mode: modeFiche, IDPARTS_HISTORIQUE: selection.mouvement };
    ouvrir('liste-de-l-historique-des-parts-fiche', valeurs, chargerMouvements);
  }

  async function supprimerMouvement() {
    if (selection.mouvement === undefined) return;
    // Règle d'origine : [APP2-R40] « Non » : le mouvement est gardé.
    if (!(await demander('Supprimer ce mouvement de part sociale ?', true))) return;
    // Règles d'origine : [COM-R37] « La sélection possède des mouvements de contrepartie\nSuppression impossible »,
    // [COM-R38] « La sélection possède des mouvements validés\nSuppression impossible » et [COM-R6] (accès protégé)
    // de BDD.Controle_Avant_Modifications, avant la suppression.
    // À reprendre : suppression de PARTS_HISTORIQUE_MVT par une opération du propriétaire (lot L11) qui porte
    // ces contrôles ; aucune n'existe dans les contrats (openapi.json, CONTRAT-LOT.md).
  }

  // ——— RIB / IBAN ———
  function ouvrirIban(modeFiche: 'Création' | 'Modif' | 'Visu') {
    // Ajouter_Selection_P1_7, Modifier_Selection_P1_7, Visualiser_Selection_P1_7 : fiche RIB/IBAN (Menu_CCCAVET4_MDI).
    if (idApporteur === undefined) return;
    if (modeFiche !== 'Création' && selection.iban === undefined) return;
    const id = idApporteur;
    const valeurs = modeFiche === 'Création' ? { mode: modeFiche, IDAPPORTEURS: id } : { mode: modeFiche, IDCCCAVET4: selection.iban };
    ouvrir('liste-des-rib-iban-fiche', valeurs, (retour) => {
      if (retour) setInfo('Enregistré.');
      chargerIbans(id);
    });
  }

  async function supprimerIban() {
    if (selection.iban === undefined || idApporteur === undefined) return;
    // Règle d'origine : [APP2-R41] « Non » : l'IBAN est gardé.
    if (!(await demander('Supprimer cet IBAN ?', true))) return;
    try {
      await ibansPort.supprimer(String(selection.iban));
      setInfo('Enregistré.');
      chargerIbans(idApporteur);
    } catch (cause) {
      signaler(cause as Error);
    }
  }

  // ——— E-mailing ———
  function ouvrirPieceJointe(ligne: EmailingDetail) {
    // P_J : la pièce jointe du courriel s'ouvre (fichier PDF) ; équivalent web : nouvel onglet du navigateur.
    // Règle d'origine [APP2-R42] (fichier temporaire du poste) : sans objet dans l'application web.
    // HInfoMémo(EMAILING_DETAIL, PIECEJOINTE) = "" : rien ne s'ouvre.
    if (!aUnePieceJointe(ligne.PIECEJOINTE)) return;
    try {
      // Règle d'origine [APP2-R43] : pièce jointe illisible → message d'erreur du système, tel quel.
      const octets = octetsDe(ligne.PIECEJOINTE);
      const adresse = URL.createObjectURL(new Blob([octets], { type: 'application/pdf' }));
      window.open(adresse, '_blank', 'noopener');
    } catch (cause) {
      signaler(cause as Error);
    }
  }

  // ——— Pied de la fiche ———
  /**
   * Validation_Local : si l'adresse de l'apporteur a changé et diffère de celle de l'exploitation, la
   * copie est proposée ; puis contrôle des feux (Controle_Fiche_Local : un feu rouge refuse) et
   * enregistrement par la surface du propriétaire d'APPORTEURS.
   */
  async function enregistrer(): Promise<boolean> {
    // Consultation (ou apporteur demandé introuvable) : aucune écriture.
    if (lectureSeule) return false;
    effacerMessages();
    let aEnregistrer = fiche;
    if (apporteurModifie && exploitationDifferente(fiche) && (await demander(QUESTION_EXPLOITATION))) {
      aEnregistrer = copierApporteurDansExploitation(fiche);
      setFiche(aEnregistrer);
    }
    const controles = listeFeux(aEnregistrer, apporteurs, feux);
    setFeux(controles);
    if (feuAffiche(controles) === 'rouge') return false;
    // Controle_Fiche_Local : champs obligatoires (code, raison sociale, type, pays, ville, code postal).
    // À reprendre : contrôle à porter par POST /api/apporteurs/creer et /:id/modifier (lot L10, DEC-26) ;
    // l'écriture passe en attendant par les opérations génériques du port.
    if (champsObligatoiresManquantsApporteur(aEnregistrer).length > 0) {
      setErreur(MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR);
      return false;
    }
    try {
      const corps = corpsDeLaFiche(aEnregistrer);
      const ligne = mode === 'Création' || aEnregistrer.IDAPPORTEURS === undefined ? await apporteursPort.create(corps) : await apporteursPort.update(String(aEnregistrer.IDAPPORTEURS), corps);
      setApporteurs((tous) => (mode === 'Création' ? [...tous, ligne] : tous.map((a) => (a.IDAPPORTEURS === ligne.IDAPPORTEURS ? ligne : a))));
      if (mode === 'Création') {
        setMode('Modif');
        // L'apporteur créé rejoint les apporteurs parcourus (à la fin du filtre reçu, s'il y en a un).
        const suite = parcoursApresCreation(filtre, ligne.IDAPPORTEURS, apporteurs.length);
        setFiltre(suite.filtre);
        setRang(suite.rang);
      }
      setApporteurModifie(false);
      setFicheModifiee(false);
      setInfo('Enregistré.');
      return true;
    } catch (cause) {
      signaler(cause as Error);
      return false;
    }
  }

  async function nouveauIns() {
    // Validation_Creation_Cascade : la fiche est enregistrée (sauf en consultation), puis une fiche vierge s'ouvre en création.
    if (!lectureSeule && !(await enregistrer())) return;
    effacerMessages();
    setMode('Création');
    setFiche({});
    setFeux([]);
    setApporteurModifie(false);
    setFicheModifiee(false);
  }

  /**
   * Fermer (Fermer → Annulation → gclFiche:Annulation → Terminaison, décision de l'équipe
   * « Fermer » des fiches du modèle, lots L4 et L1) : sans modification, la fiche se ferme et revient à
   * l'écran précédent ; fiche modifiée, la question d'enregistrement propose Valider, Ne pas valider ou
   * Retourner sur la fiche. À reprendre : textes MsgConfirmeModification1/2 absents de l'espace (texte
   * provisoire de l'équipe).
   */
  function fermerAction() {
    if (!lectureSeule && ficheModifiee) {
      setQuestionFermeture(true);
      return;
    }
    fermer();
  }

  /** Choix 1 « Valider » : Validation_Local, puis fermeture si l'enregistrement réussit. */
  async function fermetureValider() {
    setQuestionFermeture(false);
    if (await enregistrer()) fermer();
  }

  /** Choix 2 « Ne pas valider » : la fiche est marquée non modifiée, puis fermée. */
  function fermetureSansValider() {
    setQuestionFermeture(false);
    setFicheModifiee(false);
    fermer();
  }

  function modifierCtrlM() {
    // Modifier (Passer_En_Modif) : la fiche consultée passe en modification ; déjà en modification, rien à faire.
    setMode((courant) => (courant === 'Visu' ? 'Modif' : courant));
    // À reprendre : message d'information de la classe de fiche (code d'origine absent, DEC-11).
  }

  /** OK (F5) : enregistrement ; en consultation, aucune écriture et la fiche se ferme (comme la Fiche RIB/IBAN). */
  function okF5() {
    if (lectureSeule) {
      fermer();
      return;
    }
    void enregistrer();
  }

  function imprimer() {
    // RADImprime_Local puis Lance_Edition("AP_FA_001") ; équivalent web : impression du navigateur.
    // À reprendre : question d'enregistrement préalable (texte de la classe de fiche absent, DEC-11) et
    // état d'origine de la fiche (port « produire un document », DEC-16).
    window.print();
  }

  const feu = feuAffiche(feux);
  const titre = mode === 'Création' || fiche.IDAPPORTEURS === undefined ? 'Fiche Apporteur' : `Apporteur ${fiche.CODE_APPORTEUR ?? ''} · ${fiche.RAISON_SOCIALE ?? ''}`;
  const site = libelleDe(options.sites, fiche.IDSITES_DISTILLERIES);
  const emailingsApporteur = emailings.filter((ligne) => ligne.IDAPPORTEURS === idApporteur);
  // Ligne courante de la table des courriels : celle choisie, sinon la première (comme la table d'origine).
  const emailingChoisi = emailingsApporteur.find((ligne) => ligne.IDEMAILING_DETAIL === selection.emailing) ?? emailingsApporteur[0];
  // En consultation, chaque champ est non modifiable (saisies en lecture seule, listes et cases grisées).
  const saisie = (nom: keyof Apporteurs) => ({
    value: texteDe(fiche[nom]),
    readOnly: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(nom, event.target.value as never),
  });
  const liste = (nom: keyof Apporteurs) => ({
    value: texteDe(fiche[nom]),
    disabled: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(nom, nombre(event.target.value) as never),
  });
  const date = (nom: keyof Apporteurs) => ({
    type: 'date',
    value: texteDe(fiche[nom]).slice(0, 10),
    readOnly: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(nom, event.target.value as never),
  });
  const listeFiche = (nom: keyof Apporteurs) => ({
    valeur: texteDe(fiche[nom]),
    disabled: lectureSeule,
    onChoix: (valeur: string) => changer(nom, nombre(valeur) as never),
  });
  const interrupteur = (nom: keyof Apporteurs) => ({ valeur: fiche[nom] === true, disabled: lectureSeule, onChange: (valeur: boolean) => changer(nom, valeur as never) });
  const aller_a = (cible: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById(cible)?.scrollIntoView();
  };

  // Ouverture (RADAffiche_Local) : la fiche s'affiche une fois l'apporteur parcouru chargé ; avant, ses
  // actions (Ajouter_Selection…) ne trouveraient pas d'apporteur enregistré et resteraient sans effet.
  // L'attente cesse dès que la liste est lue si aucun apporteur demandé n'y figure (fiche vide, jamais un chargement
  // sans fin) ; une erreur de lecture s'affiche dans `.message`.
  const enAttente = !lue || (!ouverte && mode !== 'Création' && parcours.length > 0);
  if (enAttente) return <p className="muted">Chargement de la fiche apporteur…</p>;

  return (
    <>
      {/* La question en cours précède la page : son texte est le premier de l'écran, avant la liste repliée des messages de la fiche. */}
      {question && <QuestionOuiNon question={question.texte} danger={question.danger} onOui={() => repondre(true)} onNon={() => repondre(false)} />}
      {questionFermeture && (
        <Dialogue
          titre={`Voulez-vous enregistrer les modifications : ${titre} ?`}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestionFermeture(false)}
          actions={
            <>
              <Bouton variante="principal" onClick={() => void fermetureValider()}>
                Valider
              </Bouton>
              <Bouton onClick={fermetureSansValider}>Ne pas valider</Bouton>
              <Bouton onClick={() => setQuestionFermeture(false)}>Retourner sur la fiche</Bouton>
            </>
          }
        />
      )}
      <div data-page="fiche-apporteur">
        <FilAriane aria-label="Fil d'Ariane">
          <a href="#/">Accueil</a>
          <a href="#/liste-des-apporteurs">Liste des apporteurs</a>
          <span aria-current="page">{mode !== 'Création' ? `${fiche.CODE_APPORTEUR ?? ''} · ${fiche.RAISON_SOCIALE ?? ''}` : 'Fiche Apporteur'}</span>
        </FilAriane>
        <div className="page-header">
          <div>
            <h1 className="page-title">{titre}</h1>
            <p className="page-subtitle">Identité, exploitation, fiscalité, contacts, parts sociales, IBAN, apports et préfactures de l'apporteur.</p>
          </div>
          {/* À reprendre : solde des parts sociales (Gestion_Parts_Sociales.Renvoi_Solde_Parts_Sociales, lot L11), absent des contrats. */}
        </div>
        <Pile>
          <Carte accent>
            <CarteEnTete>
              <CarteTitre>{fiche.RAISON_SOCIALE ?? 'Fiche Apporteur'}</CarteTitre>
              <Espace />
              <Bulle icone="search" role="img" aria-label="Œil" />
            </CarteEnTete>
            <CarteSousTitre>
              {[fiche.CODE_APPORTEUR ? `Apporteur ${fiche.CODE_APPORTEUR}` : '', libelleDe(optionsTypes, fiche.IDTYPE_APPORTEUR), fiche.DATE_ADHESION ? `adhérent depuis le ${formatDate(fiche.DATE_ADHESION)}` : '', site, libelleDe(options.secteurs, fiche.IDSECTEUR)]
                .filter((part) => part !== '')
                .join(' · ')}
            </CarteSousTitre>
          </Carte>
          <nav className="toolbar" aria-label="Rubriques de la fiche">
            <GroupePuces>
              {[
                ['fa-saisie', 'Fiche'],
                ['fa-contacts', 'Contacts'],
                ['fa-emailing', 'E-mailing'],
                ['fa-parts', 'Parts sociales'],
                ['fa-iban', 'RIB / IBAN'],
                ['fa-recap', 'Récapitulatif des apports'],
                ['fa-apports', 'Apports'],
                ['fa-prefactures', 'Préfactures'],
              ].map(([cible, libelle]) => (
                <a key={cible} className="chip" href="#/fiche-apporteur" onClick={aller_a(cible)}>
                  {libelle}
                </a>
              ))}
            </GroupePuces>
          </nav>
          <Carte id="etat-controles" aria-labelledby="t-controles">
            <CarteEnTete>
              <CarteTitre id="t-controles">État des contrôles</CarteTitre>
              <CarteSousTitre>Feux des règles métier de l'apporteur</CarteSousTitre>
            </CarteEnTete>
            <Ligne>
              <Badge ton={feu === 'rouge' ? 'danger' : undefined}>
                {feu === 'rouge' && <Point />}
                {feu === 'rouge' ? 'Erreur bloquante' : "Pas d'erreur bloquante"}
              </Badge>
              <Badge ton={feu === 'orange' ? 'alerte' : undefined}>
                {feu === 'orange' && <Point />}
                {feu === 'orange' ? 'Alerte à vérifier' : "Pas d'alerte"}
              </Badge>
              <Badge ton={feu === 'vert' ? 'succes' : undefined}>
                {feu === 'vert' && <Point />}
                {feu === 'vert' ? 'Conforme' : 'Pas encore conforme'}
              </Badge>
              <Espace />
              <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
                <Icone nom="info" />
                Détail des messages
              </a>
              <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
                <Icone nom="refresh" />
                Actualiser
              </Bouton>
              {/* « Plus d'actions » toujours ouvert (décision de l'équipe sur le bouton de déverrouillage). */}
              <MenuDeroulant className="ap-menu" libelle="Plus d'actions" open>
                {/* À reprendre : grisage d'origine par Presence_Deverouillables, non appliqué comme pour la saisie de texte
                    (décision de l'équipe : le bouton n'est jamais grisé) ; sans erreur déverrouillable, le clic ne change rien. */}
                <a
                  className="btn"
                  href="#/fiche-apporteur"
                  aria-describedby="t-controles"
                  onClick={(event) => {
                    event.preventDefault();
                    deverrouiller();
                  }}
                >
                  <Icone nom="lock" />
                  Déverrouiller les erreurs bloquantes
                </a>
              </MenuDeroulant>
            </Ligne>
            {feux.map((element) => (
              <Message key={element.cle} texte={element.message} ton={feuAffiche([element]) === 'rouge' ? 'erreur' : 'avertissement'} />
            ))}
          </Carte>
          <Grille colonnes="principale">
            <Carte id="fa-saisie" aria-labelledby="t-saisie">
              <CarteEnTete>
                <CarteTitre id="t-saisie">Fiche de l'apporteur</CarteTitre>
                <Espace />
                <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                  <Bouton variante="fantome" taille="petit" onClick={() => aller(0)}>
                    Premier
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" onClick={() => aller(rang - 1)}>
                    Précédent
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" onClick={() => aller(rang + 1)}>
                    Suivant
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" onClick={() => aller(parcours.length - 1)}>
                    Dernier
                  </Bouton>
                </GroupeBoutons>
              </CarteEnTete>
              <MentionObligatoire />
              <GrilleFormulaire>
                <SectionFormulaire>Identification</SectionFormulaire>
                <ChampSaisie id="fa-code" libelle="Code" obligatoire {...saisie('CODE_APPORTEUR')} />
                <ChampSaisie id="fa-rs" libelle="Raison sociale" obligatoire {...saisie('RAISON_SOCIALE')} />
                {/* À reprendre : MAJ_Champ (groupement grisé et vidé pour les types cave, groupement et individuel) : identifiants de ces types (Gestion_Apporteurs) absents. */}
                <ListeFiche id="fa-type" libelle="Type" obligatoire optionVide="" options={optionsTypes} {...listeFiche('IDTYPE_APPORTEUR')} />
                <ChampSaisie id="fa-naissance" libelle="Date de naissance" {...date('DATENAISSANCE')} />
                <ChampSaisie id="fa-nom" libelle="Nom" {...saisie('NOM')} onBlur={() => quitter('NOM')} />
                <ChampSaisie id="fa-prenom" libelle="Prénom" {...saisie('PRENOM')} />
                <InterrupteurApporteur id="fa-adherent" libelle="Adhérent" {...interrupteur('ADHERENT')} />
                <InterrupteurApporteur id="fa-inactif" libelle="Apporteur inactif" {...interrupteur('EST_INACTIF')} />
                <SectionFormulaire>Rattachement</SectionFormulaire>
                <ListeFiche id="fa-site" libelle="Site apporteur" optionVide="" options={options.sites} {...listeFiche('IDSITES_DISTILLERIES')} />
                <ListeFiche id="fa-distillerie" libelle="Distillerie apporteuse" optionVide="" options={options.distilleries} {...listeFiche('IDDISTILLERIE_APPORTEUSE')} />
                <ListeFiche id="fa-groupement" libelle="Groupement" optionVide="Aucun groupement" options={groupements} {...listeFiche('IDAPPORTEURS_GROUPEMENT')} />
                <InterrupteurApporteur id="fa-horsgp" libelle="Apporteur faisant partie d'un groupement mais apportant en direct et en totalité" {...interrupteur('APPORTEUR_HORSGROUPEMENT')} />
                {/* À reprendre : à la sélection d'une zone, la fiche est enregistrée et le SV8 de l'apporteur remis à zéro (FI_DR.RAZ_SV8_APPORTEUR, lot SV8). */}
                <ListeFiche id="fa-zone" libelle="Zone viticole" optionVide="" options={options.zones} {...listeFiche('IDZONE_VITICOLE')} />
                <ListeFiche id="fa-secteur" libelle="Secteur" optionVide="" options={options.secteurs} {...listeFiche('IDSECTEUR')} />
                <ListeFiche id="fa-commune" libelle="Commune de déclaration" optionVide="" options={options.communes} {...listeFiche('IDVITI_COMMUNES')} />
                <ChampSaisie id="fa-cvi" libelle="N° CVI (EVV)" {...saisie('NOCVI_EVV')} />
                <SectionFormulaire>Adresse et coordonnées</SectionFormulaire>
                <ChampSaisie id="fa-adr1" libelle="Adresse 1" {...saisie('ADRESSE1')} onBlur={() => quitter('ADRESSE1')} />
                <ChampSaisie id="fa-adr2" libelle="Adresse 2" {...saisie('ADRESSE2')} onBlur={() => quitter('ADRESSE2')} />
                <Champ pleineLargeur>
                  <p className="label required" id="fa-cpville">
                    CP et ville
                  </p>
                  <Ligne>
                    {/* Libellé-bouton d'origine : aucun effet connu dans le code (BTN_Lien sans traitement). */}
                    <Bouton variante="fantome" taille="petit" aria-describedby="fa-cpville">
                      <Icone nom="search" />
                      CP et ville
                    </Bouton>
                    <Saisie
                      inputMode="numeric"
                      aria-label="Code postal"
                      aria-required="true"
                      readOnly={lectureSeule}
                      value={texteDe(fiche.CODEPOSTAL)}
                      onFocus={codesPostaux.charger}
                      onChange={(event) => changerCodePostal('CODEPOSTAL', 'VILLE', event.target.value)}
                      onBlur={() => quitter('CODEPOSTAL')}
                    />
                    <Liste aria-label="Ville" aria-required="true" disabled={lectureSeule} value={texteDe(fiche.VILLE)} onFocus={codesPostaux.charger} onChange={(event) => changer('VILLE', event.target.value)} onBlur={() => quitter('VILLE')}>
                      <option value=""></option>
                      {optionsVilles(codesPostaux.codes, texteDe(fiche.CODEPOSTAL), texteDe(fiche.VILLE)).map((option) => (
                        <option key={option.valeur} value={option.valeur}>
                          {option.libelle}
                        </option>
                      ))}
                    </Liste>
                  </Ligne>
                </Champ>
                <ListeFiche id="fa-pays" libelle="Pays" obligatoire optionVide="" options={options.pays} {...listeFiche('IDPAYS')} />
                {/* À reprendre : valeurs de l'adresse de communication (table en mémoire Tables_Memoires.tTab_ADRESSE_COMMUNICATION, absente). */}
                <ChampListe
                  id="fa-com"
                  libelle="Adresse de communication"
                  optionVide=""
                  options={fiche.ADRESSE_COMMUNICATION ? [{ valeur: String(fiche.ADRESSE_COMMUNICATION), libelle: String(fiche.ADRESSE_COMMUNICATION) }] : []}
                  {...liste('ADRESSE_COMMUNICATION')}
                />
                <ChampSaisie id="fa-tel1" libelle="Téléphone 1" type="tel" {...saisie('TELEPHONE1')} onBlur={() => quitter('TELEPHONE1')} />
                <ChampSaisie id="fa-tel2" libelle="Téléphone 2" type="tel" {...saisie('TELEPHONE2')} onBlur={() => quitter('TELEPHONE2')} />
                <ChampSaisie id="fa-port" libelle="Téléphone portable" type="tel" {...saisie('TELEPHONEPORTABLE')} onBlur={() => quitter('TELEPHONEPORTABLE')} />
                <ChampSaisie id="fa-fax" libelle="Télécopie" type="tel" {...saisie('TELECOPIE')} onBlur={() => quitter('TELECOPIE')} />
                <ChampSaisie id="fa-mail" libelle="E-mail" {...saisie('ADRESSEEMAIL')} onBlur={() => quitter('ADRESSEEMAIL')} />
                <ChampSaisie id="fa-site-web" libelle="Site internet" {...saisie('ADRESSESITE')} onBlur={() => quitter('ADRESSESITE')} />
                <InterrupteurApporteur id="fa-emailing" libelle="Envoi par e-mailing à l'adresse de l'apporteur" pleineLargeur {...interrupteur('ENVOI_EMAILING')} />
                <SectionFormulaire>Exploitation</SectionFormulaire>
                <Champ pleineLargeur>
                  <Ligne>
                    <span className="muted" id="fa-copie-aide">
                      Reprend l'adresse et les coordonnées de l'apporteur, après confirmation.
                    </span>
                    <Espace />
                    <Bouton variante="fantome" taille="petit" aria-describedby="fa-copie-aide" disabled={lectureSeule} onClick={() => void copierExploitation()}>
                      <Icone nom="transfer" />
                      Copier les informations de l'apporteur dans l'exploitation
                    </Bouton>
                  </Ligne>
                </Champ>
                <ChampSaisie id="fa-nome" libelle="Nom de l'exploitation" pleineLargeur {...saisie('NOME')} />
                <ChampSaisie id="fa-adr1e" libelle="Adresse 1" {...saisie('ADRESSE1E')} />
                <ChampSaisie id="fa-adr2e" libelle="Adresse 2" {...saisie('ADRESSE2E')} />
                <Champ pleineLargeur>
                  <p className="label" id="fa-cpville-e">
                    CP et ville de l'exploitation
                  </p>
                  <Ligne>
                    <Bouton variante="fantome" taille="petit" aria-describedby="fa-cpville-e">
                      <Icone nom="search" />
                      CP et ville
                    </Bouton>
                    <Saisie
                      inputMode="numeric"
                      aria-label="Code postal de l'exploitation"
                      readOnly={lectureSeule}
                      value={texteDe(fiche.CODEPOSTALE)}
                      onFocus={codesPostaux.charger}
                      onChange={(event) => changerCodePostal('CODEPOSTALE', 'VILLEE', event.target.value)}
                    />
                    <Liste aria-label="Ville de l'exploitation" disabled={lectureSeule} value={texteDe(fiche.VILLEE)} onFocus={codesPostaux.charger} onChange={(event) => changer('VILLEE', event.target.value)}>
                      <option value=""></option>
                      {optionsVilles(codesPostaux.codes, texteDe(fiche.CODEPOSTALE), texteDe(fiche.VILLEE)).map((option) => (
                        <option key={option.valeur} value={option.valeur}>
                          {option.libelle}
                        </option>
                      ))}
                    </Liste>
                  </Ligne>
                </Champ>
                <ChampSaisie id="fa-tel1e" libelle="Téléphone 1" type="tel" {...saisie('TELEPHONE1E')} />
                <ChampSaisie id="fa-tel2e" libelle="Téléphone 2" type="tel" {...saisie('TELEPHONE2E')} />
                <ChampSaisie id="fa-porte" libelle="Téléphone portable" type="tel" {...saisie('TELEPHONEPORTABLEE')} />
                <ChampSaisie id="fa-faxe" libelle="Télécopie" type="tel" {...saisie('TELECOPIEE')} />
                <ChampSaisie id="fa-maile" libelle="E-mail" {...saisie('ADRESSEEMAILE')} />
                <ChampSaisie id="fa-sitee" libelle="Site internet" {...saisie('ADRESSESITEE')} />
                <InterrupteurApporteur id="fa-emailinge" libelle="Envoi par e-mailing à l'adresse de l'exploitation" pleineLargeur {...interrupteur('ENVOI_EMAILINGE')} />
                <SectionFormulaire>Fiscalité et numéros réglementaires</SectionFormulaire>
                <InterrupteurApporteur id="fa-tva-assuj" libelle="Assujetti à la TVA" pleineLargeur {...interrupteur('ASSUJETTITVA')} />
                <ChampSaisie id="fa-tva" libelle="Numéro TVA" {...saisie('NUM_TVA')} />
                <ChampSaisie id="fa-accise" libelle="Numéro d'accise" {...saisie('NUM_ACCISE')} />
                <ChampSaisie id="fa-bouilleur" libelle="Numéro bouilleur de cru" {...saisie('NUM_BOUILLEUR')} />
                <ChampSaisie id="fa-siret" libelle="Numéro de SIRET" {...saisie('NUM_SIRET')} />
                <ChampSaisie id="fa-rcs" libelle="Registre du commerce" {...saisie('REGISTRE_COMMERCE')} />
                <ChampSaisie id="fa-sie" libelle="Lieu service des impôts" {...saisie('LIEU_SERVICE_IMPOTS')} />
                <Champ pleineLargeur>
                  <Libelle htmlFor="fa-aef">Adresse électronique de facturation</Libelle>
                  <Ligne>
                    <Saisie id="fa-aef" aria-describedby="fa-aef-aide" {...saisie('AdresseElectronique')} />
                    <Bouton variante="fantome" taille="petit" aria-describedby="fa-aef-aide" disabled={lectureSeule} onClick={atgp}>
                      <Icone nom="search" />
                      @ATGP
                    </Bouton>
                  </Ligne>
                  <p className="hint" id="fa-aef-aide">
                    Choisie dans l'annuaire des adresses de facturation électronique.
                  </p>
                </Champ>
                <SectionFormulaire>Comptabilité et règlement</SectionFormulaire>
                <ListeFiche id="fa-racine" libelle="Racine comptable" optionVide="" options={options.racines} {...listeFiche('IDRACINE_COMPTABLE')} />
                <ChampSaisie id="fa-cpt" libelle="Numéro de compte comptable" {...saisie('NUM_CPT')} />
                <ListeFiche id="fa-reglement" libelle="Mode de règlement" optionVide="" options={options.modes} {...listeFiche('IDMODE_REGLEMENT')} />
                <InterrupteurApporteur id="fa-mandat" libelle="Mandat de facturation" {...interrupteur('MANDAT')} />
                <ChampSaisie id="fa-date-mandat" libelle="Date du mandat" {...date('DATE_MANDAT')} />
                <ChampSaisie id="fa-matricule" libelle="Matricule" {...saisie('NUM_MANDAT')} onBlur={actualiser} />
                <InterrupteurApporteur id="fa-rente" libelle="Rente" {...interrupteur('RENTE')} />
                <InterrupteurApporteur id="fa-demi" libelle="Demi-tarif" {...interrupteur('DEMITARIF')} />
                <SectionFormulaire>Apports et transport</SectionFormulaire>
                <InterrupteurApporteur id="fa-marc" libelle="Apporteur de marc" {...interrupteur('APPORTEUR_MARC')} />
                <InterrupteurApporteur id="fa-lies" libelle="Apporteur de lies" {...interrupteur('APPORTEUR_LIES')} />
                <InterrupteurApporteur id="fa-partiel" libelle="Apporteur partiel" {...interrupteur('APPORTEUR_PARTIEL')} />
                <InterrupteurApporteur id="fa-enrich" libelle="Enrichissement" {...interrupteur('ENRICHISSEMENT')} />
                <InterrupteurApporteur id="fa-transp-adh" libelle="Transport adhérent" {...interrupteur('TRANSPORT_ADHERENT')} />
                <ListeFiche id="fa-transporteur" libelle="Transporteur" optionVide="" options={options.transporteurs} {...listeFiche('IDTRANSPORTEURS')} />
                <ListeFiche id="fa-depot" libelle="Dépôt" optionVide="" options={options.depots} {...listeFiche('IDDEPOTS')} />
                <ListeFiche id="fa-courtier" libelle="Courtier" optionVide="Aucun courtier" options={options.courtiers} {...listeFiche('IDCOURTIERS')} />
                <SectionFormulaire>Adhésion et observations</SectionFormulaire>
                {/* À reprendre : en sortie de la date d'adhésion, recalcul proposé de la fin d'engagement (CalculeDate_Fin_Engagement, code absent). */}
                <ChampSaisie id="fa-adhesion" libelle="Date d'adhésion" {...date('DATE_ADHESION')} />
                <ChampSaisie id="fa-fin" libelle="Date de fin d'engagement" {...date('DATE_FIN_ENGAGEMENT')} />
                <ChampZoneTexte id="fa-obs" libelle="Observations" pleineLargeur readOnly={lectureSeule} value={texteDe(fiche.OBSERVATIONS)} onChange={(event) => changer('OBSERVATIONS', event.target.value)} />
              </GrilleFormulaire>
            </Carte>
            <aside className="stack" aria-label="Informations sur l'apporteur">
              <Carte aria-labelledby="t-resume">
                <CarteEnTete>
                  <CarteTitre id="t-resume">En bref</CarteTitre>
                </CarteEnTete>
                <Grille colonnes={2}>
                  <div>
                    <Etiquette>Code</Etiquette>
                    <p>{fiche.CODE_APPORTEUR ?? ''}</p>
                  </div>
                  <div>
                    <Etiquette>Site</Etiquette>
                    <p>{site}</p>
                  </div>
                  {/* À reprendre : contrat en cours et dernier apport (requêtes d'origine absentes des contrats). */}
                  <div>
                    <Etiquette>Contrat en cours</Etiquette>
                    <p></p>
                  </div>
                  <div>
                    <Etiquette>Dernier apport</Etiquette>
                    <p>
                      <a href="#/fiche-apporteur" onClick={aller_a('fa-apports')}>
                        voir les apports
                      </a>
                    </p>
                  </div>
                </Grille>
              </Carte>
              <Repli titre="Données techniques">
                <ChampSaisie id="fa-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
              </Repli>
              <Repli titre="Messages de la fiche">
                <ListeElements>
                  {MESSAGES_FICHE.map(([nature, ton, texte, contexte]) => (
                    <ElementListe key={texte}>
                      <Badge ton={ton}>{nature}</Badge>
                      <span className="list__main">
                        <strong>{texte}</strong>
                        <small>{contexte}</small>
                      </span>
                    </ElementListe>
                  ))}
                </ListeElements>
              </Repli>
            </aside>
          </Grille>

          {mode !== 'Création' && (
            <>
              <Repli id="fa-contacts" open titre={<h2 className="card__title" id="t-contacts">Contacts de l'apporteur</h2>}>
                <div className="toolbar">
                  <LienActionApporteur icone="plus" describedby="t-contacts" onAction={ajouterContacts}>
                    Ajouter un contact existant
                  </LienActionApporteur>
                  <LienActionApporteur icone="edit" describedby="t-contacts" onAction={modifierContact}>
                    Modifier
                  </LienActionApporteur>
                  <LienActionApporteur icone="user" fantome onAction={creerContact}>
                    Création d'un contact
                  </LienActionApporteur>
                  <Espace />
                  {/* Grisé tant qu'aucun contact n'est choisi (liste encore en chargement ou vide) : comme la table
                      d'origine, qui n'a pas de ligne sélectionnée ; un clic trop tôt ne fait plus rien sans le dire. */}
                  <Bouton variante="danger" taille="petit" aria-describedby="fa-contacts-aide" disabled={contactChoisi() === undefined} onClick={() => void enleverContact()}>
                    <Icone nom="trash" />
                    Enlever le contact
                  </Bouton>
                </div>
                <p className="hint" id="fa-contacts-aide">
                  « Enlever le contact » dissocie le contact sélectionné de l'apporteur, après confirmation ; la fiche du contact est conservée.
                </p>
                <ZoneTableau>
                  <Tableau>
                    <caption>Contacts liés à {fiche.RAISON_SOCIALE ?? "l'apporteur"}</caption>
                    <thead>
                      <tr>
                        <th scope="col">
                          Nom Prénom
                          <br />
                          <small>Fonction</small>
                        </th>
                        <th scope="col">
                          Téléphone 1
                          <br />
                          <small>Téléphone 2 · Portable</small>
                        </th>
                        <th scope="col">Email</th>
                        <th scope="col">
                          Adresse 1
                          <br />
                          <small>Adresse 2 · Code postal Ville · Pays</small>
                        </th>
                        <th scope="col">Matricule</th>
                        <th scope="col">Invitation AG</th>
                        <th scope="col">Observations</th>
                        <th scope="col" className="table__num">
                          Identifiant du lien
                          <br />
                          <small>Apporteur · Contact</small>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {liaisons.map((liaison) => {
                        const contact = contacts.find((c) => c.IDCONTACTS === liaison.IDCONTACTS) ?? {};
                        return (
                          <LigneApporteur
                            key={liaison.IDAPPORTEURS_CONTACTS}
                            choisie={selection.contact === liaison.IDAPPORTEURS_CONTACTS}
                            onChoisir={() => setSelection((courante) => ({ ...courante, contact: liaison.IDAPPORTEURS_CONTACTS }))}
                          >
                            <td>
                              <CelluleTitre>
                                <Avatar>{initiales(contact.NOM, contact.PRENOM)}</Avatar>
                                <span>
                                  <strong>
                                    {contact.NOM ?? ''} {contact.PRENOM ?? ''}
                                  </strong>
                                  <small>{libelleDe(options.fonctions, contact.IDCONTACT_FONCTION)}</small>
                                </span>
                              </CelluleTitre>
                            </td>
                            <td>
                              {contact.TELEPHONE1 ?? ''}
                              <br />
                              <small className="muted">
                                {contact.TELEPHONE2 ?? ''} · {contact.TELEPHONEPORTABLE ?? ''}
                              </small>
                            </td>
                            <td>{contact.ADRESSEEMAIL ?? ''}</td>
                            <td>
                              {contact.ADRESSE1 ?? ''}
                              <br />
                              <small className="muted">
                                {contact.ADRESSE2 ?? ''} · {contact.CODEPOSTAL ?? ''} {contact.VILLE ?? ''} · {contact.PAYS ?? ''}
                              </small>
                            </td>
                            <td>{contact.NUM_MANDAT ?? ''}</td>
                            <td>
                              <EtatOuiNon valeur={contact.INVITATIONAG} />
                            </td>
                            <td>{contact.OBSERVATIONS ?? ''}</td>
                            <td className="table__num muted">
                              {liaison.IDAPPORTEURS_CONTACTS}
                              <br />
                              <small>
                                {liaison.IDAPPORTEURS} · {liaison.IDCONTACTS}
                              </small>
                            </td>
                          </LigneApporteur>
                        );
                      })}
                    </tbody>
                  </Tableau>
                </ZoneTableau>
              </Repli>

              <Repli id="fa-emailing" open titre={<h2 className="card__title" id="t-emailing">Courriels envoyés (e-mailing)</h2>}>
                {/* Colonne-bouton P_J d'origine : elle agit sur la ligne courante de la table ; équivalent web, une action sur la ligne sélectionnée. */}
                <div className="toolbar">
                  <Espace />
                  <Bouton variante="fantome" taille="petit" aria-describedby="fa-emailing-aide" onClick={() => emailingChoisi && ouvrirPieceJointe(emailingChoisi)}>
                    <Icone nom="file" />
                    P.J.
                  </Bouton>
                </div>
                <p className="hint" id="fa-emailing-aide">
                  « P.J. » ouvre la pièce jointe envoyée avec le courriel de la ligne sélectionnée.
                </p>
                <ZoneTableau>
                  <Tableau>
                    <caption>Envois de courriels adressés à l'apporteur</caption>
                    <thead>
                      <tr>
                        <th scope="col">
                          Date
                          <br />
                          <small>Heure</small>
                        </th>
                        <th scope="col">
                          Libellé
                          <br />
                          <small>Objet du mail</small>
                        </th>
                        <th scope="col">
                          Adresse email
                          <br />
                          <small>Adresse email 2 · Adresse email 3</small>
                        </th>
                        <th scope="col">Envoi par courrier</th>
                        <th scope="col" className="table__num">
                          Identifiant
                        </th>
                        <th scope="col">Pièce jointe</th>
                      </tr>
                    </thead>
                    <tbody>
                      {emailingsApporteur.map((ligne) => {
                          const entete = entetes.find((e) => e.IDEMAILING_ENTETE === ligne.IDEMAILING_ENTETE) ?? {};
                          return (
                            <LigneApporteur
                              key={ligne.IDEMAILING_DETAIL}
                              choisie={emailingChoisi?.IDEMAILING_DETAIL === ligne.IDEMAILING_DETAIL}
                              onChoisir={() => setSelection((courante) => ({ ...courante, emailing: ligne.IDEMAILING_DETAIL }))}
                            >
                              <td>
                                {formatDate(entete.DATE)}
                                <br />
                                <small className="muted">{entete.HEURE ?? ''}</small>
                              </td>
                              <td>
                                <strong>{entete.LIBELLE ?? ''}</strong>
                                <br />
                                <small className="muted">{entete.OBJETDUMAIL ?? ''}</small>
                              </td>
                              <td>
                                {ligne.ADRESSEEMAIL ?? ''}
                                <br />
                                <small className="muted">
                                  {ligne.ADRESSEEMAIL2 ?? ''} · {ligne.ADRESSEEMAIL3 ?? ''}
                                </small>
                              </td>
                              <td>
                                <EtatOuiNon valeur={ligne.ENVOIPARCOURRIER} />
                              </td>
                              <td className="table__num muted">{ligne.IDEMAILING_DETAIL}</td>
                              <td>
                                <EtatOuiNon valeur={aUnePieceJointe(ligne.PIECEJOINTE)} />
                              </td>
                            </LigneApporteur>
                          );
                        })}
                    </tbody>
                  </Tableau>
                </ZoneTableau>
              </Repli>

              <Repli id="fa-parts" open titre={<h2 className="card__title" id="t-parts">Parts sociales</h2>}>
                <div className="toolbar">
                  <LienActionApporteur icone="plus" describedby="t-parts" onAction={() => ouvrirMouvement('Création')}>
                    Ajouter un mouvement
                  </LienActionApporteur>
                  <LienActionApporteur icone="edit" describedby="t-parts" onAction={() => ouvrirMouvement('Modif')}>
                    Modifier
                  </LienActionApporteur>
                  <LienActionApporteur icone="file" fantome describedby="t-parts" onAction={() => ouvrirMouvement('Visu')}>
                    Consulter
                  </LienActionApporteur>
                  <Espace />
                  <Bouton variante="danger" taille="petit" aria-describedby="fa-parts-aide" onClick={() => void supprimerMouvement()}>
                    <Icone nom="trash" />
                    Supprimer le mouvement
                  </Bouton>
                </div>
                <p className="hint" id="fa-parts-aide">
                  Suppression après confirmation ; impossible pour un mouvement validé ou de contrepartie (n° d'ordre terminé par 2). Le solde des parts figure en pied de page.
                </p>
                <ZoneTableau>
                  <Tableau>
                    <caption>Mouvements de parts sociales de l'apporteur</caption>
                    <thead>
                      <tr>
                        <th scope="col">
                          Date Mvt
                          <br />
                          <small>Campagne</small>
                        </th>
                        <th scope="col">
                          N° d'ordre
                          <br />
                          <small>N° de folio</small>
                        </th>
                        <th scope="col">
                          Parts
                          <br />
                          <small>Type Mvt</small>
                        </th>
                        <th scope="col">
                          Code apporteur
                          <br />
                          <small>Raison sociale</small>
                        </th>
                        <th scope="col">
                          Contre partie
                          <br />
                          <small>Code apporteur</small>
                        </th>
                        <th scope="col" className="table__num">
                          Débit
                        </th>
                        <th scope="col" className="table__num">
                          Crédit
                        </th>
                        <th scope="col">
                          Libellé
                          <br />
                          <small>Observation</small>
                        </th>
                        <th scope="col">Validé</th>
                        <th scope="col" className="table__num">
                          Identifiant
                          <br />
                          <small>Code mvt · Type · Apporteur · Apporteurs en contrepartie</small>
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {mouvements
                        .filter((ligne) => ligne.IDAPPORTEURS === idApporteur)
                        .map((ligne) => {
                          const contrepartie = apporteurs.find((a) => a.IDAPPORTEURS === ligne.IDAPPORTEURS_CONTREPARTIE);
                          return (
                            <LigneApporteur
                              key={ligne.IDPARTS_HISTORIQUE}
                              choisie={selection.mouvement === ligne.IDPARTS_HISTORIQUE}
                              onChoisir={() => setSelection((courante) => ({ ...courante, mouvement: ligne.IDPARTS_HISTORIQUE }))}
                            >
                              <td>
                                {formatDate(ligne.DATE_MVT)}
                                <br />
                                <small className="muted">{ligne.CAMPAGNE ?? ''}</small>
                              </td>
                              <td>
                                {ligne.NUM_ORDRE ?? ''}
                                <br />
                                <small className="muted">{ligne.NUM_FOLIO ?? ''}</small>
                              </td>
                              <td>
                                {libelleDe(options.codesMvt, ligne.IDPARTS_CODEMVT)}
                                <br />
                                <small className="muted">{libelleDe(options.typesParts, ligne.IDPARTS_TYPE)}</small>
                              </td>
                              <td>
                                {fiche.CODE_APPORTEUR ?? ''}
                                <br />
                                <small className="muted">{fiche.RAISON_SOCIALE ?? ''}</small>
                              </td>
                              <td>
                                {contrepartie?.RAISON_SOCIALE ?? ''}
                                <br />
                                <small className="muted">{contrepartie?.CODE_APPORTEUR ?? ''}</small>
                              </td>
                              <td className="table__num">{formatNombre(ligne.DEBIT)}</td>
                              <td className="table__num">{formatNombre(ligne.CREDIT)}</td>
                              <td>
                                {ligne.LIBELLE ?? ''}
                                <br />
                                <small className="muted">{ligne.OBSERVATION ?? ''}</small>
                              </td>
                              <td>{ligne.MOUVEMENT_VALIDE ? <Badge ton="succes"><Point />Validé</Badge> : <Badge>Non validé</Badge>}</td>
                              <td className="table__num muted">
                                {ligne.IDPARTS_HISTORIQUE}
                                <br />
                                <small>
                                  {ligne.IDPARTS_CODEMVT} · {ligne.IDPARTS_TYPE} · {ligne.IDAPPORTEURS} · {ligne.IDAPPORTEURS_CONTREPARTIE ?? 0}
                                </small>
                              </td>
                            </LigneApporteur>
                          );
                        })}
                    </tbody>
                  </Tableau>
                </ZoneTableau>
              </Repli>

              <Repli id="fa-iban" open titre={<h2 className="card__title" id="t-iban">RIB / IBAN</h2>}>
                <div className="toolbar">
                  <LienActionApporteur icone="plus" describedby="t-iban" onAction={() => ouvrirIban('Création')}>
                    Ajouter un IBAN
                  </LienActionApporteur>
                  <LienActionApporteur icone="edit" describedby="t-iban" onAction={() => ouvrirIban('Modif')}>
                    Modifier
                  </LienActionApporteur>
                  <LienActionApporteur icone="file" fantome describedby="t-iban" onAction={() => ouvrirIban('Visu')}>
                    Consulter
                  </LienActionApporteur>
                  <Espace />
                  <Bouton variante="danger" taille="petit" aria-describedby="t-iban" onClick={() => void supprimerIban()}>
                    <Icone nom="trash" />
                    Supprimer l'IBAN
                  </Bouton>
                </div>
                <ZoneTableau>
                  <Tableau>
                    <caption>Coordonnées bancaires de l'apporteur</caption>
                    <thead>
                      <tr>
                        <th scope="col" className="table__num">
                          N°
                        </th>
                        <th scope="col">Titulaire du compte</th>
                        <th scope="col">
                          Nom Banque
                          <br />
                          <small>Adresse Banque</small>
                        </th>
                        <th scope="col">
                          IBAN
                          <br />
                          <small>Code Pays · Clé · BBAN</small>
                        </th>
                        <th scope="col">
                          BIC
                          <br />
                          <small>Code banque · Code Pays · Localisation · Branch Code</small>
                        </th>
                        <th scope="col">
                          RUM
                          <br />
                          <small>Date RUM · FIRST</small>
                        </th>
                        <th scope="col" className="table__num">
                          Id Auto
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {ibans.map((ligne) => (
                        <LigneApporteur key={ligne.IDCCCAVET4} choisie={selection.iban === ligne.IDCCCAVET4} onChoisir={() => setSelection((courante) => ({ ...courante, iban: ligne.IDCCCAVET4 }))}>
                          <td className="table__num">{ligne.T4RIBNO ?? ''}</td>
                          <td>{ligne.T4RIBTITU ?? ''}</td>
                          <td>
                            {ligne.T4RIBNOMBANQ ?? ''}
                            <br />
                            <small className="muted">{ligne.T4RIBADRBANQ ?? ''}</small>
                          </td>
                          <td>
                            {ligne.T4IBANCodePays ?? ''} {ligne.T4IBANCle ?? ''} {ligne.T4IBANBBAN ?? ''}
                          </td>
                          <td>
                            {ligne.T4BICCodeBANQ ?? ''} {ligne.T4BICCodeIsoPays ?? ''} {ligne.T4BICLocalisation ?? ''} {ligne.T4BICBranchCode ?? ''}
                          </td>
                          <td>
                            {ligne.T4RUM ?? ''}
                            <br />
                            <small className="muted">
                              {formatDate(ligne.T4RUMDATE)} · {ligne.T4FRST ? 'premier prélèvement' : 'pas de premier prélèvement'}
                            </small>
                          </td>
                          <td className="table__num muted">{ligne.IDCCCAVET4}</td>
                        </LigneApporteur>
                      ))}
                    </tbody>
                  </Tableau>
                </ZoneTableau>
              </Repli>

              <Repli id="fa-recap" titre={<h2 className="card__title" id="t-recap">Récapitulatif des apports par campagne</h2>}>
                <p className="hint">D° : degré moyen en % vol. ; AP : alcool pur en hl AP. Les écarts sont signés.</p>
                {/* À reprendre : récapitulatif (REQ_RecapApport, Req_Somme_SV8, Req_BonLivraison_somme, campagne en cours) : aucune lecture dans les contrats. */}
                <ZoneTableau>
                  <Tableau>
                    <caption>Récapitulatif des apports de l'apporteur, par campagne et contrat</caption>
                    <thead>
                      <tr>
                        <th scope="col">
                          Campagne
                          <br />
                          <small>Type apport · Zone · N° de contrat · Courtier</small>
                        </th>
                        <th scope="col" className="table__num">
                          Poids net Marcs
                          <br />
                          <small>D° Marcs · Alcool Marc</small>
                        </th>
                        <th scope="col" className="table__num">
                          Volume lies
                          <br />
                          <small>D° Lies · Alcool lies</small>
                        </th>
                        <th scope="col" className="table__num">
                          Volume Vin
                          <br />
                          <small>D° Vins · Alcool Vin</small>
                        </th>
                        <th scope="col" className="table__num">
                          Volume autres (fluides)
                          <br />
                          <small>D° · Alcool</small>
                        </th>
                        <th scope="col" className="table__num">
                          Poids autres (solides)
                          <br />
                          <small>D° · Alcool</small>
                        </th>
                        <th scope="col" className="table__num">
                          Alcool total
                          <br />
                          <small>Nombre · Volume total · D° Moyen total · Poids total</small>
                        </th>
                        <th scope="col" className="table__num">
                          Alcool SV8
                          <br />
                          <small>Volume DR · Rdt kg/hl · % lies</small>
                        </th>
                        <th scope="col" className="table__num">
                          Alc. Obtenu
                          <br />
                          <small>Diff. Alcool - SV8 · Diff. obtenu - SV8 · Poids bon de livraison</small>
                        </th>
                        <th scope="col" className="table__num">
                          Identifiants
                          <br />
                          <small>Type · Apporteur · Zone</small>
                        </th>
                      </tr>
                    </thead>
                    <tbody></tbody>
                  </Tableau>
                </ZoneTableau>
              </Repli>

              <Repli id="fa-apports" titre={<h2 className="card__title" id="t-apports">Apports de l'apporteur</h2>}>
                <div className="toolbar" role="group" aria-label="Filtrer les apports">
                  <fieldset className="field">
                    <legend className="label">Apports affichés</legend>
                    {(
                      [
                        [1, 'Non annulés'],
                        [2, 'Annulés'],
                        [3, 'Tous'],
                      ] as const
                    ).map(([valeur, libelle]) => (
                      <label key={valeur} className="check">
                        <Choix name="fa-annule" checked={selAnnule === valeur} onChange={() => setSelAnnule(valeur)} /> {libelle}
                      </label>
                    ))}
                  </fieldset>
                </div>
                {/* ActualiserDetail_Apports : les apports sont ceux de la ligne choisie du récapitulatif ; sans elle, aucun (P_ID_IN = -1). */}
                <ZoneTableau>
                  <Tableau>
                    <caption>Apports de la ligne choisie du récapitulatif</caption>
                    <thead>
                      <tr>
                        <th scope="col">
                          N° apport
                          <br />
                          <small>Date</small>
                        </th>
                        <th scope="col">
                          Campagne
                          <br />
                          <small>Site</small>
                        </th>
                        <th scope="col">
                          Type apport
                          <br />
                          <small>N° contrat</small>
                        </th>
                        <th scope="col">
                          Produit
                          <br />
                          <small>Type M L V A · Type vin · Zone viti</small>
                        </th>
                        <th scope="col" className="table__num">
                          Poids Net
                          <br />
                          <small>Poids brut · Tare</small>
                        </th>
                        <th scope="col" className="table__num">
                          Volume
                        </th>
                        <th scope="col" className="table__num">
                          Degré
                          <br />
                          <small>Degré Analyse</small>
                        </th>
                        <th scope="col" className="table__num">
                          Alcool pur
                        </th>
                        <th scope="col">
                          Facturé ou soldé (Numéro Facture)
                          <br />
                          <small>Apport annulé</small>
                        </th>
                        <th scope="col" className="table__actions">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody></tbody>
                  </Tableau>
                </ZoneTableau>
              </Repli>

              <Repli
                id="fa-prefactures"
                titre={<h2 className="card__title" id="t-prefactures">Préfactures de l'apporteur</h2>}
                onToggle={(event) => {
                  if (event.currentTarget.open) chargerPrefactures();
                }}
              >
                <div className="toolbar" role="group" aria-label="Filtrer les préfactures">
                  {/* À reprendre : filtres d'origine (campagne en cours du socle, P_EST_FACTURE) : ni la campagne en cours ni l'état facturé ne sont lus par cet écran. */}
                  <fieldset className="field">
                    <legend className="label">Campagne</legend>
                    {(
                      [
                        [1, 'Campagne en cours'],
                        [2, 'Toutes les campagnes'],
                      ] as const
                    ).map(([valeur, libelle]) => (
                      <label key={valeur} className="check">
                        <Choix name="fa-pf-campagne" checked={selCampagne === valeur} onChange={() => setSelCampagne(valeur)} /> {libelle}
                      </label>
                    ))}
                  </fieldset>
                  <fieldset className="field">
                    <legend className="label">Type de préfacture</legend>
                    {(
                      [
                        [3, 'Tous les types'],
                        [1, "Préfactures d'apports"],
                        [2, 'Avances sur contrat'],
                      ] as const
                    ).map(([valeur, libelle]) => (
                      <label key={valeur} className="check">
                        <Choix name="fa-pf-type" checked={selTypePrefacture === valeur} onChange={() => setSelTypePrefacture(valeur)} /> {libelle}
                      </label>
                    ))}
                  </fieldset>
                </div>
                <ZoneTableau>
                  <Tableau>
                    <caption>Préfactures de l'apporteur</caption>
                    <thead>
                      <tr>
                        <th scope="col">
                          N° préfacture
                          <br />
                          <small>Date</small>
                        </th>
                        <th scope="col">
                          N° facture
                          <br />
                          <small>Date facture</small>
                        </th>
                        <th scope="col">
                          Type
                          <br />
                          <small>Type de préfacture</small>
                        </th>
                        <th scope="col">
                          Campagne
                          <br />
                          <small>N° Contrat</small>
                        </th>
                        <th scope="col" className="table__num">
                          Montant H.T
                        </th>
                        <th scope="col" className="table__num">
                          Montant T.V.A
                        </th>
                        <th scope="col" className="table__num">
                          Montant T.T.C
                        </th>
                        <th scope="col">
                          Payée
                          <br />
                          <small>Exportée en compta</small>
                        </th>
                        <th scope="col" className="table__actions">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {(prefactures ?? [])
                        .filter((ligne) => ligne.IDAPPORTEURS === idApporteur)
                        .map((ligne) => (
                          <LigneApporteur key={ligne.IDPREFACTURES_ENTETES} choisie={selectionPrefacture === ligne.IDPREFACTURES_ENTETES} onChoisir={() => setSelectionPrefacture(ligne.IDPREFACTURES_ENTETES)}>
                            <td>
                              <strong id={`fa-pf-${ligne.IDPREFACTURES_ENTETES ?? ''}`}>{ligne.NUM_PREFACTURE ?? ''}</strong>
                              <br />
                              <small className="muted">{formatDate(ligne.DATE_PREFACTURE)}</small>
                            </td>
                            {/* À reprendre : n° et date de facture, libellé du type, n° de contrat, payée et exportée (colonnes de la requête d'origine absentes du modèle). */}
                            <td></td>
                            <td>
                              <br />
                              <small className="muted">{ligne.TYPE ?? ''}</small>
                            </td>
                            <td>{ligne.CAMPAGNE ?? ''}</td>
                            <td className="table__num">{formatMontant(ligne.MONTANT_HT)}</td>
                            <td className="table__num">{formatMontant(ligne.MONTANT_TVA)}</td>
                            <td className="table__num">
                              <strong>{formatMontant(ligne.MONTANT_TTC)}</strong>
                            </td>
                            <td></td>
                            <td className="table__actions">
                              <a className="btn btn--ghost btn--small" href="#/fiche-apporteur" aria-describedby={`fa-pf-${ligne.IDPREFACTURES_ENTETES ?? ''}`} onClick={aller_a('fa-detail-prefacture')}>
                                <Icone nom="info" />
                                Voir le détail
                              </a>
                            </td>
                          </LigneApporteur>
                        ))}
                    </tbody>
                  </Tableau>
                </ZoneTableau>
                <DetailPrefactureApporteur ligne={(prefactures ?? []).find((l) => l.IDPREFACTURES_ENTETES === selectionPrefacture)} />
              </Repli>
            </>
          )}
        </Pile>
        <CartePied>
          {/* À reprendre : solde et valorisation des parts sociales (Gestion_Parts_Sociales.Renvoi_Solde_Parts_Sociales, lot L11). */}
          <span className="muted">Parts sociales</span>
          <Montant></Montant>
          <span className="muted">Valorisation</span>
          <Montant></Montant>
          <Espace />
          <Bouton variante="principal" aria-keyshortcuts="F5" onClick={okF5}>
            <Icone nom="check" />
            OK (F5)
          </Bouton>
          <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </Bouton>
          <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
            <Icone nom="plus" />
            Nouveau (Ins.)
          </Bouton>
          <MenuDeroulant className="ap-menu" libelle="Plus d'actions" open>
            <Bouton onClick={imprimer}>
              <Icone nom="print" />
              Imprimer la fiche
            </Bouton>
          </MenuDeroulant>
          <Bouton onClick={fermerAction}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
        <Message texte={erreur} ton="erreur" />
        <Message texte={erreur === '' ? info : ''} ton="succes" />
      </div>
      {choixContacts !== null && (
        <DialogueSelection
          ecran="liste-des-contacts"
          titre="Liste des contacts"
          multiple
          colonnes={[
            { nom: 'NOM', libelle: 'Nom' },
            { nom: 'PRENOM', libelle: 'Prénom' },
            { nom: 'TELEPHONE1', libelle: 'Téléphone 1' },
            { nom: 'ADRESSEEMAIL', libelle: 'Email' },
          ]}
          lignes={contacts as Array<Record<string, unknown>>}
          selection={choixContacts}
          onSelection={setChoixContacts}
          onFermer={() => setChoixContacts(null)}
          actions={[
            { nom: 'selectionner', libelle: 'Sélectionner', principal: true, onClick: () => void associerContacts(choixContacts) },
            { nom: 'fermer', libelle: 'Fermer', onClick: () => setChoixContacts(null) },
          ]}
        />
      )}
    </>
  );
}

/**
 * Octets d'une pièce jointe (mémo binaire PIECEJOINTE, BYTEA) telle que l'API la rend : octets sérialisés
 * (`{ type: 'Buffer', data: [...] }`, lecture en base) ou texte en base 64 (saisie par l'API en mémoire). Un texte
 * qui n'est pas du base 64 lève l'erreur du navigateur, affichée telle quelle [APP2-R43].
 */
function octetsDe(contenu: unknown): Uint8Array<ArrayBuffer> {
  if (typeof contenu === 'string') return new Uint8Array(Array.from(atob(contenu), (c) => c.charCodeAt(0)));
  const data = typeof contenu === 'object' && contenu !== null ? (contenu as { data?: unknown }).data : undefined;
  return new Uint8Array(Array.isArray(data) ? data.map((octet) => Number(octet)) : []);
}

/** HInfoMémo(EMAILING_DETAIL, PIECEJOINTE) <> "" : le courriel a une pièce jointe. */
function aUnePieceJointe(contenu: unknown): boolean {
  if (typeof contenu === 'string') return contenu !== '';
  const data = typeof contenu === 'object' && contenu !== null ? (contenu as { data?: unknown }).data : undefined;
  return Array.isArray(data) && data.length > 0;
}

/** Groupements proposés (Charge_Combo_Groupement) : apporteurs d'un type de traitement 1 ou 3, par raison sociale. */
function groupementsDe(apporteurs: readonly Apporteurs[], types: readonly TypeApporteur[]): OptionListe[] {
  const typesGroupement = new Set(types.filter((t) => t.TYPE_TRAITEMENT === 1 || t.TYPE_TRAITEMENT === 3).map((t) => t.IDTYPE_APPORTEUR));
  return [...apporteurs]
    .filter((a) => typesGroupement.has(a.IDTYPE_APPORTEUR))
    .sort((a, b) => (a.RAISON_SOCIALE ?? '').localeCompare(b.RAISON_SOCIALE ?? ''))
    .map((a) => ({ valeur: String(a.IDAPPORTEURS), libelle: a.RAISON_SOCIALE ?? '' }));
}

/** Détail de la préfacture choisie : destinataire, textes et identifiants. */
function DetailPrefactureApporteur({ ligne }: Readonly<{ ligne: PrefacturesEntetes | undefined }>) {
  if (!ligne) return null;
  const valeur = (libelle: string, contenu: ReactNode) => (
    <div key={libelle}>
      <Etiquette>{libelle}</Etiquette>
      <p>{contenu}</p>
    </div>
  );
  return (
    <section className="stack" id="fa-detail-prefacture" aria-labelledby="t-detail-prefacture">
      <Carte accent>
        <CarteEnTete>
          <h3 className="card__title" id="t-detail-prefacture">
            Préfacture n° {ligne.NUM_PREFACTURE ?? ''}
          </h3>
        </CarteEnTete>
        <CarteSousTitre>
          {formatDate(ligne.DATE_PREFACTURE)} · {formatMontant(ligne.MONTANT_TTC)} TTC · ligne sélectionnée
        </CarteSousTitre>
      </Carte>
      <Repli open titre={<h4 className="card__title">Destinataire</h4>}>
        <Grille colonnes={4}>
          {valeur('Nom', ligne.NOM ?? '')}
          {valeur('Prénom', ligne.PRENOM ?? '')}
          {valeur('Adresse 1', ligne.ADRESSE1 ?? '')}
          {valeur('Adresse 2', ligne.ADRESSE2 ?? '')}
          {valeur('Code postal', ligne.CODEPOSTAL ?? '')}
          {valeur('Ville', ligne.VILLE ?? '')}
        </Grille>
      </Repli>
      {/* À reprendre : ventilation par taux de TVA (Req_TVA_Par_Prefacture_et_TAUX), absente des contrats. */}
      <Repli titre={<h4 className="card__title">Textes de la préfacture</h4>}>
        <Grille colonnes={2}>
          {valeur('Texte entête', ligne.TEXTE_ENTETE ?? '')}
          {valeur('Texte de pied', ligne.TEXTE_PIED ?? '')}
        </Grille>
      </Repli>
      <Repli titre={<h4 className="card__title">Identifiants techniques</h4>}>
        <Grille colonnes={4}>
          {valeur('Préfacture', ligne.IDPREFACTURES_ENTETES ?? '')}
          {valeur('Contrat', ligne.IDCONTRAT ?? '')}
        </Grille>
      </Repli>
    </section>
  );
}

/** Messages de la fiche (questions, contrôles et erreurs d'origine), présentés par la maquette. */
const MESSAGES_FICHE: ReadonlyArray<readonly ['Question' | 'Contrôle' | 'Erreur', 'info' | 'alerte' | 'danger', string, string]> = [
  ['Question', 'info', QUESTION_COPIE, "Copier les informations de l'apporteur dans l'exploitation · avant la copie"],
  ['Question', 'info', "Dissocier ce contact de l'apporteur ?", 'Enlever le contact · avant de retirer le lien'],
  ['Question', 'info', 'Supprimer ce mouvement de part sociale ?', 'Supprimer le mouvement · avant la suppression'],
  ['Contrôle', 'alerte', 'La sélection possède des mouvements de contrepartie. Suppression impossible', "Supprimer le mouvement · un n° d'ordre sélectionné se termine par 2"],
  ['Contrôle', 'alerte', 'La sélection possède des mouvements validés. Suppression impossible', 'Supprimer le mouvement · un mouvement sélectionné est validé'],
  ['Question', 'info', 'Supprimer cet IBAN ?', "Supprimer l'IBAN · avant la suppression"],
  ['Erreur', 'danger', 'Accès protégé niveau [niveau] refusé.', "Enlever, Supprimer · mot de passe d'un niveau insuffisant"],
  ['Erreur', 'danger', '[message d\'erreur du système]', 'P.J. · pièce jointe impossible à ouvrir'],
  ['Contrôle', 'alerte', 'La famille doit être comprise entre 0 et 50 caractères', "Ouverture, Création d'un contact · paramètre mal nommé"],
  ['Contrôle', 'alerte', 'La clé doit être comprise entre 0 et 50 caractères', "Ouverture, Création d'un contact · même cas"],
  ['Contrôle', 'alerte', "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", "Ouverture, Création d'un contact · paramètre inconnu"],
  ['Erreur', 'danger', 'Erreur grave interceptée : le traitement est interrompu (fin ou relance du programme)', 'Ouverture de la fiche'],
];
