// Écran sans maquette propre : structure de la fenêtre d'origine (docs/specs/table_contacts.md), style de la liste RIB/IBAN.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { apporteursContactsGateway, type ApporteursContacts } from '../../../entities/apporteurs-contacts';
import { contactFonctionGateway, type ContactFonction } from '../../../entities/contact-fonction';
import { contactsGateway, type Contacts } from '../../../entities/contacts';
import {
  Avatar,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  CelluleTitre,
  Espace,
  FilAriane,
  Icone,
  MenuDeroulant,
  Montant,
  Pile,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Dialogue, Message, MessagesEcran, Pagination, QuestionOuiNon, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  construireLignesContacts,
  correspondARechercheContact,
  initialesContact,
  libelleNombreContacts,
  parNomPrenom,
  texteContact,
  texteInterrupteur,
  type LigneContact,
} from '../model/liste-contacts';

/**
 * Liste des contacts (page `#/liste-des-contacts`, lot L5 — Apporteurs), fenêtre d'origine Liste des contacts sur le
 * modèle Modele_Table_Mere (docs/origine/table_contacts.md).
 *
 * Données : `GET /contacts` (ressource de son module) ; CODE et LIBELLE de la fonction (Req_Table_CONTACTS) par
 * `/contact_fonction` ; « Code apporteur » et « Raison Sociale » (Table — Événement 21) par `/apporteurs_contacts` et
 * `/apporteurs`. La « Somme » est le nombre de contacts affichés, calculé par l'écran.
 *
 * À reprendre :
 * - Filtre reçu à l'ouverture (`P_ID_IN`, `sEnreg_Filtre_A_Ouverture`) : la page ne reçoit aucune valeur de ses
 *   appelants ; la liste s'ouvre sans filtre.
 * - Contrôles des paramètres d'affichage à l'ouverture et à l'ouverture de la fiche ([COM-R3], [COM-R4], [COM-R5],
 *   [COM-R7] et contrôles de valeur de paramètre) : procédures du socle (paramètres d'affichage, DEC-28), lot L0.
 * - Volet « Sélections » (Table_Select) : « Garder » restreint la liste aux lignes choisies jusqu'à « Tout Voir »,
 *   comme la liste des RIB/IBAN.
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 * - Sécurisation des exports (bSecurise_Export, RGPD_SECURISE_EXPORT) : sans export de table dans la page.
 * - Libellé du pays (combo chargée sur Tables_Memoires.tTab_Pays par « sCode ») : la colonne affiche le code enregistré.
 *
 * Ouverture de la fiche (`MDIOuvre_OU_Active`) : la fiche contact s'ouvre en dialogue au-dessus de la liste, avec le
 * mode (« Création », « Modif », « Visu ») et l'identifiant de la première ligne choisie (`IDCONTACTS`) ; les
 * identifiants choisis (`Genere_Filtre(Vrai)`, séparés par « | ») suivent dans `ids`. À sa fermeture, la liste est
 * relue (`Set_Refresh_Sur_Focus`).
 * Sélection multiple de la table d'origine : clic (la seule choisie), Ctrl+clic (ajoute ou retire), Ctrl+A (toutes
 * les lignes affichées) ; double-clic : « Consulter » (Fin d'initialisation de la fenêtre).
 */

type Ton = 'info' | 'succes' | 'erreur';

interface Avis {
  texte: string;
  ton: Ton;
}

/** Question d'origine [APP2-R58] (« Passer » / « Ne pas passer »), posée avant d'ouvrir beaucoup de fiches. */
interface QuestionLongue {
  action: string;
  texte: string;
  onPasser: () => void;
}

type ModeFiche = 'Création' | 'Modif' | 'Visu';

const PAGE = 'liste-des-contacts';
const FICHE = 'liste-des-contacts-fiche';
const LIGNES_PAR_PAGE = 50;
const SEUIL_LIGNES_NOMBREUSES = 1000;
const AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';
const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
const SUPPRESSION_REFUSEE = 'La suppression a été refusé.';

/** Messages d'origine de la liste (docs/specs/table_contacts.md, docs/origine/table_contacts.md). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUNE_SELECTION, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  {
    nature: 'Question',
    texte: 'Vous avez demandé à passer en modification sur [nombre] fiche(s). Cette opération peut être relativement longue.',
    contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus',
  },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : [détail]`, contexte: "Supprimer (Suppr) · la base refuse la suppression d'une ligne ; la suppression s'arrête" },
];

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreContacts(nombre: number): string {
  return libelleNombreContacts(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: LigneContact;
  choisie: boolean;
  onChoisir: (ligne: LigneContact, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (ligne: LigneContact) => void;
}

/** Une ligne du tableau : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir. */
function LigneListeContact({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const c: Contacts = ligne.contact;

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onChoisir(ligne, event.ctrlKey || event.metaKey);
    }
  }

  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={(event) => onChoisir(ligne, event.ctrlKey || event.metaKey)}
      onDoubleClick={() => onConsulter(ligne)}
      onKeyDown={auClavier}
    >
      <td>
        <CelluleTitre>
          <Avatar>{initialesContact(ligne)}</Avatar>
          <span>
            <strong>
              <span>{texteContact(c.NOM)}</span> <span>{texteContact(c.PRENOM)}</span>
            </strong>
            <small>
              <span>{ligne.codeFonction}</span> · <span>{ligne.fonction}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{texteContact(c.TELEPHONE1)}</span> · <span>{texteContact(c.TELEPHONE2)}</span>
        <br />
        <small className="muted">{texteContact(c.TELEPHONEPORTABLE)}</small>
      </td>
      <td>
        <span>{texteContact(c.ADRESSEEMAIL)}</span>
        <br />
        <small className="muted">
          <span>{`Emailing : ${texteInterrupteur(c.ENVOI_EMAILING)}`}</span> · <span>{`Invitation AG : ${texteInterrupteur(c.INVITATIONAG)}`}</span>
        </small>
      </td>
      <td>
        <span>{ligne.codeApporteur}</span>
        <br />
        <small className="muted">{ligne.raisonSociale}</small>
      </td>
      <td>
        <span>{texteContact(c.ADRESSE1)}</span> <span>{texteContact(c.ADRESSE2)}</span>
        <br />
        <small className="muted">
          <span>{texteContact(c.CODEPOSTAL)}</span> <span>{texteContact(c.VILLE)}</span> · <span>{texteContact(c.PAYS)}</span>
        </small>
      </td>
      <td>
        <span>{texteContact(c.NUM_MANDAT)}</span>
        <br />
        <small className="muted">{texteContact(c.OBSERVATIONS)}</small>
      </td>
      <td className="table__num muted">{ligne.id}</td>
    </tr>
  );
}

export default function ListeDesContacts() {
  const contactsPort = useGateway(contactsGateway);
  const fonctionsPort = useGateway(contactFonctionGateway);
  const liaisonsPort = useGateway(apporteursContactsGateway);
  const apporteursPort = useGateway(apporteursGateway);

  const [contacts, setContacts] = useState<Contacts[]>([]);
  const [fonctions, setFonctions] = useState<ContactFonction[]>([]);
  const [liaisons, setLiaisons] = useState<ApporteursContacts[]>([]);
  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [choisies, setChoisies] = useState<ReadonlySet<number>>(new Set());
  /** Lignes gardées (« Garder ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<ReadonlySet<number> | null>(null);
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [page, setPage] = useState(0);
  const [avis, setAvis] = useState<Avis | null>(null);
  const [questionSuppression, setQuestionSuppression] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<QuestionLongue | null>(null);
  /** Première lecture terminée (réussie ou non) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [chargee, setChargee] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  function afficher(texteAvis: string, ton: Ton) {
    setAvis({ texte: texteAvis, ton });
  }

  /** Origine (RAD_AFFICHE) : requête de la liste, relue à l'ouverture, après suppression, au retour de la fiche et par « Tout Voir ». */
  async function charger() {
    try {
      const [lus, liens] = await Promise.all([contactsPort.list(), liaisonsPort.list()]);
      setContacts(lus);
      setLiaisons(liens);
    } catch (cause) {
      afficher(messageErreur(cause), 'erreur');
    } finally {
      setChargee(true);
    }
  }

  useEffect(() => {
    void charger();
    fonctionsPort
      .list()
      .then(setFonctions)
      .catch((cause: unknown) => afficher(messageErreur(cause), 'erreur'));
    apporteursPort
      .list()
      .then(setApporteurs)
      .catch((cause: unknown) => afficher(messageErreur(cause), 'erreur'));
  }, []);

  const lignes = [...construireLignesContacts(contacts, fonctions, liaisons, apporteurs)].sort(parNomPrenom);
  const affichees = lignes.filter((l) => (gardees === null || gardees.has(l.id)) && correspondARechercheContact(l, recherche));
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const selection = affichees.filter((l) => choisies.has(l.id));

  /** Ctrl+A : toutes les lignes affichées (toutes pages) sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setChoisies(new Set(affichees.map((l) => l.id)));
  }

  function choisir(ligne: LigneContact, ajout: boolean) {
    setChoisies((courant) => {
      if (!ajout) return new Set([ligne.id]);
      const suivant = new Set(courant);
      if (suivant.has(ligne.id)) suivant.delete(ligne.id);
      else suivant.add(ligne.id);
      return suivant;
    });
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une
   * fiche déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: ModeFiche, ids: number[]) {
    if (ficheOuverte) return;
    const valeurs: Record<string, unknown> = { mode, ids: ids.map(String).join('|') };
    if (ids.length > 0) valeurs.IDCONTACTS = ids[0];
    ouvrir(FICHE, valeurs, (retour) => {
      void charger();
      // La fiche rend la ligne enregistrée : l'écriture a réussi.
      if (retour) afficher('Enregistré.', 'succes');
    });
  }

  /**
   * Origine (`Ouvre_Fiche("Modif" / "Visu")`) : sans ligne choisie, message ; à partir de 1 000 lignes, question.
   * Règle d'origine : [APP2-R57] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R58] 1 000 lignes sélectionnées ou plus → question « Vous avez demandé à passer en
   * modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » ; « Passer » ouvre la
   * fiche, « Ne pas passer » arrête (`RETOUR`).
   * En modification, `BDD.Controle_Avant_Modifications(CONTACTS, …, 2)` ne porte aucune règle pour CONTACTS
   * (docs/origine/procedures.md : cas PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES seulement) : la
   * fiche s'ouvre dans le mode demandé.
   */
  function ouvrirFiche(mode: ModeFiche, action: string, ids: number[]) {
    const nombre = ids.length;
    if (nombre === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    if (nombre >= SEUIL_LIGNES_NOMBREUSES) {
      setQuestionLongue({
        action,
        texte: `Vous avez demandé à passer en modification sur ${formatNombre(nombre)} fiche(s). Cette opération peut être relativement longue.`,
        onPasser: () => afficherFiche(mode, ids),
      });
      return;
    }
    afficherFiche(mode, ids);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirFiche('Modif', 'Modifier (Ctrl+M)', selection.map((l) => l.id));
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirFiche('Visu', 'Consulter', selection.map((l) => l.id));
  }

  /** Double-clic sur une ligne : « Consulter » (Fin d'initialisation de la fenêtre). */
  function consulterLaLigne(ligne: LigneContact) {
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Visu', 'Consulter', [ligne.id]);
  }

  /**
   * Origine (`Ouvre_Fiche("Création")`) : la fiche s'ouvre en création au-dessus de la liste, qui reste affichée.
   * Règle d'origine : [APP2-R56] `BDD.Controle_Avant_Modifications(sNomFic, "", 1)` faux → la saisie reprend ; pour
   * CONTACTS, ce contrôle ne porte aucune règle (procedures.md, Controle_Avant_Modifications), il n'interrompt donc
   * jamais la création.
   * Règle d'origine : [COM-R1] / [COM-R2] contrôles des seuls transferts d'apports en suppression
   * (`sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3`) : sans effet sur la création d'un contact.
   * Règle d'origine : [COM-R6] la demande de mot de passe de ce contrôle ne vise que la suppression des préfactures :
   * sans effet ici.
   */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setAvis(null);
    afficherFiche('Création', []);
  }

  /**
   * Suppression par le port, ligne à ligne ; au premier refus, le message d'origine (`Info("La suppression a été
   * refusé.", "", "Détail technique du refus :", …)`) avec le détail de l'API, et arrêt (`sortir`) ; la liste est
   * relue (RAD_AFFICHE).
   */
  async function supprimerLignes(ids: number[]) {
    setQuestionSuppression(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await contactsPort.remove(String(id));
      } catch (cause) {
        refus = cause;
        break;
      }
    }
    setChoisies(new Set());
    await charger();
    if (refus === null) afficher('Enregistré.', 'succes');
    else afficher(`${SUPPRESSION_REFUSEE} Détail technique du refus : ${messageErreur(refus)}`, 'erreur');
  }

  /**
   * Origine (`Supprimer`) : liste vide, rien (`EstVide`) ; sans ligne choisie, message ; sinon confirmation
   * (`Dialogue("%1", "Confirmez vous la suppression des lignes sélectionnées ?", "Supprimer")`), puis suppression de
   * chaque ligne et relecture de la liste.
   * Règle d'origine : [APP2-R59] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R60] `BDD.Controle_Avant_Modifications(CONTACTS, sFiltre, 3)` faux → la suppression
   * s'arrête ; ce contrôle ne porte aucune règle pour CONTACTS (procedures.md) : la suppression se poursuit, la base
   * refuse au besoin (contact lié à un apporteur : message de refus affiché).
   * À reprendre : [COM-R9], [COM-R10] blocage de l'enregistrement du poste (Bloque_Enregistrement) : sans équivalent
   * web, la concurrence relève du serveur (DEC-26).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (selection.length === 0) {
      afficher(AUCUNE_SELECTION, 'erreur');
      return;
    }
    setAvis(null);
    setQuestionSuppression(selection.map((l) => l.id));
  }

  /** Origine (`Imprimer`, `FAAExécute(faaImprimeEtatSurTable)`) : impression de la liste affichée, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (`Garder`) : les lignes choisies sont gardées ; la liste n'affiche plus qu'elles jusqu'à « Tout Voir ». */
  function garder() {
    if (selection.length === 0) return;
    setGardees(new Set(selection.map((l) => l.id)));
    setPage(0);
  }

  /** Origine (`ToutVoir`) : filtre retiré (`TableDésactiveFiltre`, `sEnreg_Filtre_A_Ouverture=""`), liste relue. */
  function toutVoir() {
    setGardees(null);
    setRecherche('');
    setSaisieRecherche('');
    setPage(0);
    void charger();
  }

  /**
   * Origine (`BtnOK`) : rend les identifiants choisis (`Genere_Filtre(Vrai)`, séparés par « | ») à l'appelant.
   * Le bouton n'est visible qu'en ouverture modale (`bOuvertureModale`) : la page ne l'est jamais (DEC-30) ; depuis
   * la fiche apporteur, le choix des contacts passe par le dialogue de sélection du socle.
   */
  function selectionner() {
    if (selection.length === 0) return;
    fermer(selection.map((l) => String(l.id)).join('|'));
  }

  /** Origine (`Fermer`, `ferme(MaFenêtre)`) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  const debut = affichees.length === 0 ? 0 : pageCourante * LIGNES_PAR_PAGE + 1;
  const fin = pageCourante * LIGNES_PAR_PAGE + lignesPage.length;

  return (
    <div data-page={chargee ? PAGE : undefined} aria-busy={!chargee}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des contacts</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des contacts</h1>
          <p className="page-subtitle">Contacts des apporteurs : fonction, téléphones, adresse et apporteur lié.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Pile>
        <Carte aria-labelledby="t-liste-contacts">
          <CarteEnTete>
            <CarteTitre id="t-liste-contacts">Contacts</CarteTitre>
            <Badge>{`${nombreContacts(affichees.length)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher un contact">
            <Saisie
              className="search"
              type="search"
              id="contacts-recherche"
              aria-label="Rechercher par nom, fonction ou apporteur"
              placeholder="Nom, fonction ou apporteur"
              value={saisieRecherche}
              onChange={(event) => setSaisieRecherche(event.target.value)}
            />
            <Bouton
              variante="fantome"
              taille="petit"
              onClick={() => {
                setRecherche(saisieRecherche);
                setPage(0);
              }}
            >
              <Icone nom="search" />
              Rechercher
            </Bouton>
            <Espace />
            <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
              <Icone nom="refresh" />
              Tout Voir
            </Bouton>
          </BarreOutils>
          <BarreOutils>
            <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Insert" onClick={nouveau}>
              <Icone nom="plus" />
              Nouveau (Inser)
            </a>
            <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Control+M" onClick={modifier}>
              <Icone nom="edit" />
              Modifier (Ctrl+M)
            </a>
            <a className="btn btn--ghost btn--small" href={`#/${PAGE}`} onClick={consulter}>
              <Icone nom="file" />
              Consulter
            </a>
            <Espace />
            {/* Menu déplié à l'ouverture : ses entrées restent des boutons directs, comme à l'origine. */}
            <MenuDeroulant libelle="Plus d'actions" open>
              <Bouton aria-keyshortcuts="Control+P" onClick={imprimer}>
                <Icone nom="print" />
                Imprimer (Ctrl+P)
              </Bouton>
              <Bouton aria-keyshortcuts="Control+G" onClick={garder}>
                <Icone nom="filter" />
                Garder (Ctrl+G)
              </Bouton>
            </MenuDeroulant>
            <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={supprimer}>
              <Icone nom="trash" />
              Supprimer (Suppr)
            </Bouton>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>Contacts des apporteurs</caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort="ascending">
                    <span>Nom</span> <span>Prénom</span>
                    <br />
                    <small>
                      <span>Code fonction</span> · <span>Fonction</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Téléphone 1</span> · <span>Téléphone 2</span>
                    <br />
                    <small>Téléphone Portable</small>
                  </th>
                  <th scope="col">
                    <span>EMail</span>
                    <br />
                    <small>
                      <span>Envoi par Emailing</span> · <span>Invitation AG</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Code apporteur</span>
                    <br />
                    <small>Raison Sociale</small>
                  </th>
                  <th scope="col">
                    <span>Adresse 1</span> <span>Adresse 2</span>
                    <br />
                    <small>
                      <span>Code postal</span> <span>Ville</span> · <span>Pays</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Matricule</span>
                    <br />
                    <small>Observations</small>
                  </th>
                  <th scope="col" className="table__num">
                    Identifiant de CONTACTS
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignesPage.map((ligne) => (
                  <LigneListeContact
                    key={ligne.id}
                    ligne={ligne}
                    choisie={choisies.has(ligne.id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisir}
                    onConsulter={consulterLaLigne}
                  />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {affichees.length === 0 && <Vide>Aucun contact à afficher.</Vide>}
          <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
        </Carte>
        <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
      </Pile>
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreContacts(affichees.length)}</strong>
        </Montant>
        <Espace />
        <Bouton variante="principal" hidden onClick={selectionner}>
          <Icone nom="check" />
          Sélectionner
        </Bouton>
        <Bouton onClick={fermerLaListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {questionLongue && (
        <Dialogue
          titre={questionLongue.action}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestionLongue(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setQuestionLongue(null)}>
                Ne pas passer
              </Bouton>
              <Bouton
                variante="principal"
                onClick={() => {
                  setQuestionLongue(null);
                  questionLongue.onPasser();
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          <Message texte={questionLongue.texte} ton="avertissement" />
        </Dialogue>
      )}
      {questionSuppression && (
        <QuestionOuiNon question={QUESTION_SUPPRESSION} danger onOui={() => void supprimerLignes(questionSuppression)} onNon={() => setQuestionSuppression(null)} />
      )}
    </div>
  );
}
