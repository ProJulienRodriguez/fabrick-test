// Écran construit sur sa maquette (docs/maquettes/table_cccavet4.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { cccavet4Gateway, type Cccavet4 } from '../../../entities/cccavet4';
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
import { Dialogue, Message, MessagesEcran, Pagination, QuestionOuiNon, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  construireLignesRib,
  correspondARechercheRib,
  initialesRib,
  libelleNombreComptes,
  parApporteurCroissant,
  texteRib,
  type LigneRibIban,
} from '../model/liste-rib-iban';

/**
 * Liste des RIB/IBAN (page `#/liste-des-rib-iban`, lot L5 — Apporteurs), fenêtre d'origine Liste des RIB/IBAN sur le
 * modèle Modele_Table_Mere (docs/origine/table_cccavet4.md).
 *
 * Données : `GET /cccavet4` ; la colonne « Apporteur » (RAISON_SOCIALE de Req_Table_CCCAVET4) est lue par la ressource
 * des apporteurs ; la « Somme » est le nombre de comptes affichés, calculé par l'écran.
 *
 * À reprendre :
 * - Filtre reçu à l'ouverture (`nIDAPPORTEURS`, `sEnregSelectionnesRecus`, `P_ID_IN`) : la page ne reçoit aucune
 *   valeur de ses appelants (Sélection rapide %1 « Sélection RIB », Fiche virement) ; la liste s'ouvre sans filtre.
 * - Contrôles des paramètres d'affichage à l'ouverture et à l'ouverture de la fiche ([COM-R3], [COM-R4], [COM-R5],
 *   [COM-R7] et contrôles de valeur de paramètre) : procédures du socle (paramètres d'affichage, DEC-28), aucune
 *   opération au contrat.
 * - Volet « Sélections » (Table_Select) : absent de la maquette ; « Garder » restreint la liste aux lignes choisies
 *   jusqu'à « Tout Voir » (les deux étapes de l'origine se font sur la liste), comme la liste des apporteurs.
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 * - Sécurisation des exports (RGPD_SECURISE_EXPORT) : sans export de table dans la page.
 *
 * Ouverture de la fiche (`MDIOuvre_OU_Active`) : la fiche RIB/IBAN s'ouvre en dialogue au-dessus de la liste, avec
 * le mode (« Création », « Modif », « Visu ») et l'identifiant de la première ligne choisie (`IDCCCAVET4`, que la fiche
 * lit) ; les identifiants choisis (`Genere_Filtre(Vrai)`, séparés par « | ») suivent dans `ids`. À sa fermeture, la
 * liste est relue (`Set_Refresh_Sur_Focus`).
 * Sélection multiple de la table d'origine : clic sur la ligne (la seule choisie), Ctrl+clic (ajoute ou retire),
 * Ctrl+A (toutes les lignes affichées) ; double-clic : « Consulter » (Fin d'initialisation de la fenêtre).
 */

type Ton = 'info' | 'succes' | 'erreur';

interface Avis {
  texte: string;
  ton: Ton;
}

/** Question d'origine [APP2-R24] (« Passer » / « Ne pas passer »), posée avant d'ouvrir beaucoup de fiches. */
interface QuestionLongue {
  action: string;
  texte: string;
  onPasser: () => void;
}

type ModeFiche = 'Création' | 'Modif' | 'Visu';

const PAGE = 'liste-des-rib-iban';
const FICHE = 'liste-des-rib-iban-fiche';
const LIGNES_PAR_PAGE = 50;
const SEUIL_LIGNES_NOMBREUSES = 1000;
const AUCUNE_SELECTION = 'Aucune ligne sélectionnée dans la liste en cours';
const QUESTION_SUPPRESSION = 'Confirmez vous la suppression des lignes sélectionnées ?';
const SUPPRESSION_REFUSEE = 'La suppression a été refusé.';

/** Messages d'origine de la liste (docs/specs/table_cccavet4.md, docs/origine/table_cccavet4.md). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUNE_SELECTION, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  {
    nature: 'Question',
    texte: 'Vous avez demandé à passer en modification sur [nombre] fiche(s). Cette opération peut être relativement longue.',
    contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus',
  },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : [détail]`, contexte: "Supprimer (Suppr) · la base refuse la suppression d'une ligne ; la suppression s'arrête" },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: "Ouverture, Nouveau, Modifier, Consulter · paramètre d'affichage mal nommé" },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture, Nouveau, Modifier, Consulter · même cas' },
  { nature: 'Contrôle', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture, Nouveau, Modifier, Consulter · paramètre inconnu' },
];

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreComptes(nombre: number): string {
  return libelleNombreComptes(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: LigneRibIban;
  choisie: boolean;
  onChoisir: (ligne: LigneRibIban, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (ligne: LigneRibIban) => void;
}

/** Une ligne du tableau : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir. */
function LigneListeRib({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const r: Cccavet4 = ligne.rib;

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
          <Avatar>{initialesRib(ligne)}</Avatar>
          <span>
            <strong>{ligne.apporteur}</strong>
            <small>
              <span>{texteRib(r.T4RIBTITU)}</span> · <span>{texteRib(r.T4RIBNO)}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{texteRib(r.T4RIBNOMBANQ)}</span>
        <br />
        <small className="muted">{texteRib(r.T4RIBADRBANQ)}</small>
      </td>
      <td>
        <span>{texteRib(r.T4IBANCodePays)}</span> · <span>{texteRib(r.T4IBANCle)}</span>
        <br />
        <small className="muted">{texteRib(r.T4IBANBBAN)}</small>
      </td>
      <td>
        <span>{texteRib(r.T4BICCodeBANQ)}</span> · <span>{texteRib(r.T4BICCodeIsoPays)}</span>
        <br />
        <small className="muted">
          <span>{texteRib(r.T4BICLocalisation)}</span> · <span>{texteRib(r.T4BICBranchCode)}</span>
        </small>
      </td>
      <td>
        <span>{texteRib(r.T4RUM)}</span>
        <br />
        <small className="muted">
          <span>{formatDate(r.T4RUMDATE)}</span> · <span>{r.T4FRST ? 'premier prélèvement' : 'pas de premier prélèvement'}</span>
        </small>
      </td>
      <td className="table__num muted">{ligne.id}</td>
    </tr>
  );
}

export default function ListeDesRibIban() {
  const cccavet4 = useGateway(cccavet4Gateway);
  const apporteursPort = useGateway(apporteursGateway);

  const [ribs, setRibs] = useState<Cccavet4[]>([]);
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
  /**
   * Première lecture terminée (RIB et apporteurs, réussie ou non) : la page ne s'annonce (`data-page`) qu'avec ses
   * lignes, déjà triées par apporteur (même modèle que la liste des contacts).
   */
  const [chargee, setChargee] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  function afficher(texteAvis: string, ton: Ton) {
    setAvis({ texte: texteAvis, ton });
  }

  /** Origine (RAD_AFFICHE) : requête de la liste, relue à l'ouverture, après suppression, au retour de la fiche et par « Tout Voir ». */
  async function charger() {
    try {
      setRibs(await cccavet4.list());
    } catch (cause) {
      afficher(messageErreur(cause), 'erreur');
    }
  }

  useEffect(() => {
    const lectureApporteurs = apporteursPort
      .list()
      .then(setApporteurs)
      .catch((cause: unknown) => afficher(messageErreur(cause), 'erreur'));
    void Promise.all([charger(), lectureApporteurs]).finally(() => setChargee(true));
  }, []);

  const lignes = [...construireLignesRib(ribs, apporteurs)].sort(parApporteurCroissant);
  const affichees = lignes.filter((l) => (gardees === null || gardees.has(l.id)) && correspondARechercheRib(l, recherche));
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const selection = affichees.filter((l) => choisies.has(l.id));

  /** Ctrl+A : toutes les lignes affichées (toutes pages) sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setChoisies(new Set(affichees.map((l) => l.id)));
  }

  function choisir(ligne: LigneRibIban, ajout: boolean) {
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
   * À reprendre : la fiche RIB/IBAN n'affiche que la première ligne choisie (pas de parcours du filtre reçu).
   */
  function afficherFiche(mode: ModeFiche, ids: number[]) {
    if (ficheOuverte) return;
    const valeurs: Record<string, unknown> = { mode, ids: ids.map(String).join('|') };
    if (ids.length > 0) valeurs.IDCCCAVET4 = ids[0];
    ouvrir(FICHE, valeurs, () => void charger());
  }

  /**
   * Origine (`Ouvre_Fiche("Modif" / "Visu")`) : sans ligne choisie, message ; à partir de 1 000 lignes, question.
   * Règle d'origine : [APP2-R23] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R24] 1 000 lignes sélectionnées ou plus → question « Vous avez demandé à passer en
   * modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » ; « Passer » ouvre la
   * fiche, « Ne pas passer » arrête (`RETOUR`).
   * En modification, `BDD.Controle_Avant_Modifications(CCCAVET4, …, 2)` ne porte aucune règle pour CCCAVET4
   * (docs/origine/procedures.md, Controle_Avant_Modifications : aucun cas CCCAVET4) : la fiche s'ouvre dans le mode demandé.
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
  function consulterLaLigne(ligne: LigneRibIban) {
    setChoisies(new Set([ligne.id]));
    ouvrirFiche('Visu', 'Consulter', [ligne.id]);
  }

  /**
   * Origine (`Ouvre_Fiche("Création")`) : la fiche s'ouvre en création au-dessus de la liste, qui reste affichée.
   * Règle d'origine : [APP2-R22] `BDD.Controle_Avant_Modifications(sNomFic, "", 1)` faux → la saisie reprend ; pour
   * CCCAVET4, ce contrôle ne porte aucune règle (procedures.md, Controle_Avant_Modifications : cas PARTS_HISTORIQUE_MVT,
   * APPORT_TRANSFERT et PREFACTURES_ENTETES seulement), il n'interrompt donc jamais la création.
   * Règle d'origine : [COM-R1] / [COM-R2] contrôles des seuls transferts d'apports en suppression
   * (`sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3`) : sans effet sur la création d'un RIB.
   * Règle d'origine : [COM-R6] la demande de mot de passe de ce contrôle ne vise que la suppression des préfactures :
   * sans effet ici.
   */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setAvis(null);
    afficherFiche('Création', []);
  }

  /**
   * Suppression par le port, ligne à ligne ; au premier refus, le message d'origine avec le détail de l'API, et
   * arrêt (`sortir`) ; la liste est relue (RAD_AFFICHE).
   */
  async function supprimerLignes(ids: number[]) {
    setQuestionSuppression(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await cccavet4.remove(String(id));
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
   * Origine (`Supprimer`) : liste vide, rien (`EstVide`) ; sans ligne choisie, message ; sinon confirmation, puis
   * suppression de chaque ligne et relecture de la liste.
   * Règle d'origine : [APP2-R25] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R26] `BDD.Controle_Avant_Modifications(CCCAVET4, sFiltre, 3)` faux → la suppression
   * s'arrête ; ce contrôle ne porte aucune règle pour CCCAVET4 (procedures.md) : la suppression se poursuit, le serveur
   * refuse au besoin (message affiché tel quel).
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
   * Le bouton n'est visible qu'en ouverture modale (`bOuvertureModale`) : la page ne l'est jamais (DEC-30).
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
        <span aria-current="page">Liste des RIB/IBAN</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des RIB/IBAN</h1>
          <p className="page-subtitle">Coordonnées bancaires des apporteurs : RIB, IBAN, BIC et mandat de prélèvement.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Pile>
        <Carte aria-labelledby="t-liste">
          <CarteEnTete>
            <CarteTitre id="t-liste">RIB/IBAN des apporteurs</CarteTitre>
            <Badge>{`${nombreComptes(affichees.length)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher un RIB">
            <Saisie
              className="search"
              type="search"
              id="rib-recherche"
              aria-label="Rechercher par apporteur, titulaire ou banque"
              placeholder="Apporteur, titulaire ou banque"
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
            {/* Menu de la maquette déplié à l'ouverture : ses entrées restent des boutons directs, comme à l'origine. */}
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
              <caption>Coordonnées bancaires des apporteurs</caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort="ascending">
                    <span>Apporteur</span>
                    <br />
                    <small>
                      <span>Titulaire du compte</span> · <span>N°</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Nom banque</span>
                    <br />
                    <small>Adresse banque</small>
                  </th>
                  <th scope="col">
                    <span>IBAN : code pays</span> · <span>clé</span>
                    <br />
                    <small>BBAN</small>
                  </th>
                  <th scope="col">
                    <span>BIC : code banque</span> · <span>code pays</span>
                    <br />
                    <small>
                      <span>Localisation</span> · <span>Branch code</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>RUM</span>
                    <br />
                    <small>
                      <span>Date RUM</span> · <span>First</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    Id auto
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignesPage.map((ligne) => (
                  <LigneListeRib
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
          {affichees.length === 0 && <Vide>Aucun RIB/IBAN à afficher.</Vide>}
          <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
        </Carte>
        <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
      </Pile>
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreComptes(affichees.length)}</strong>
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
