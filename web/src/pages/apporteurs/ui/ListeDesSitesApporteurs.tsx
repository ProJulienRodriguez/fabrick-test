import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, CelluleTitre, Espace, FilAriane, Icone, MenuDeroulant, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import {
  BoutonSelectionner,
  Dialogue,
  DialogueMessage,
  Message,
  MessagesEcran,
  QuestionOuiNon,
  actionsQuestionGarder,
  deciderGarder,
  formatNombre,
  ONGLET_DONNEES,
  type MessageDocumente,
} from '../../../shared/ui';
import {
  AUCUNE_LIGNE_SITE,
  QUESTION_SUPPRESSION_SITE,
  SEUIL_SITES_NOMBREUX,
  SUPPRESSION_REFUSEE_SITE,
  aucunSiteChoisi,
  basculerSite,
  demandeConfirmationSites,
  idSite,
  libelleNombreSites,
  questionSitesNombreux,
  sitesChoisisDansLOrdre,
  trierSites,
  type ModeSite,
} from '../model/liste-sites-apporteurs';

/**
 * Liste des sites apporteurs (page `#/liste-des-sites-apporteurs`, modèle de liste Modele_Table_Mere), lot L5 —
 * Apporteurs. Sources : docs/specs/table_sites_distilleries.md, docs/origine/table_sites_distilleries.md, maquette
 * docs/maquettes/table_sites_distilleries.html. Requête Req_Table_SITES_DISTILLERIES (IDSITES_DISTILLERIES,
 * CODE_SITE, NUM_ACCISE, LIBELLE, CODE_APPORT) lue par le port de l'entité SITES_DISTILLERIES ; la « Somme » est le
 * nombre de sites affichés.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [APP2-R51] et [APP2-R55] BDD.Controle_Avant_Modifications(SITES_DISTILLERIES, …) : la procédure
 *   ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont la demande de mot de passe
 *   [COM-R6]) et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour SITES_DISTILLERIES elle renvoie Vrai : la
 *   création, la modification et la suppression continuent.
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue (DEC-30).
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-sites-apporteurs';
const FICHE = 'liste-des-sites-apporteurs-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_SITE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr), Garder (Ctrl+G) · aucune ligne choisie' },
  { nature: 'Question', texte: questionSitesNombreux(SEUIL_SITES_NOMBREUX), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_SITE, contexte: 'Supprimer (Suppr) · confirmation avant la suppression' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_SITE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreSites(nombre: number): string {
  return libelleNombreSites(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: SitesDistilleries;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneSite({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idSite(ligne);

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (id !== undefined && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onChoisir(id, event.ctrlKey || event.metaKey);
    }
  }

  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={(event) => id !== undefined && onChoisir(id, event.ctrlKey || event.metaKey)}
      onDoubleClick={() => id !== undefined && onConsulter(id)}
      onKeyDown={auClavier}
    >
      <td>
        <CelluleTitre>
          <Icone nom="home" />
          <span>
            <strong>{texte(ligne.CODE_SITE)}</strong>
            <small>{texte(ligne.LIBELLE)}</small>
          </span>
        </CelluleTitre>
      </td>
      <td>{texte(ligne.NUM_ACCISE)}</td>
      <td>{texte(ligne.CODE_APPORT)}</td>
      <td className="table__num muted">{texte(ligne.IDSITES_DISTILLERIES)}</td>
    </tr>
  );
}

export default function ListeDesSitesApporteurs() {
  const port = useGateway(sitesDistilleriesGateway);
  const [lignes, setLignes] = useState<SitesDistilleries[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeSite; ids: number[] } | null>(null);
  const [questionGarder, setQuestionGarder] = useState<{ question: string; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const affichees = gardees === null ? lignes : lignes.filter((ligne) => gardees.includes(idSite(ligne) ?? -1));
  const choisies = sitesChoisisDansLOrdre(affichees, selection);

  /** Origine (RAD_AFFICHE) : exécution de Req_Table_SITES_DISTILLERIES. */
  async function charger() {
    try {
      setLignes(trierSites(await port.list()));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  function choisir(id: number, ajout: boolean) {
    setSelection((courante) => basculerSite(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idSite).filter((id): id is number => id !== undefined));
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une fiche
   * déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: ModeSite, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [APP2-R52] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R53] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeSite) {
    if (aucunSiteChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_SITE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationSites(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [APP2-R51] sans effet pour SITES_DISTILLERIES (voir l'en-tête). */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    afficherFiche('Création', []);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Modif');
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Visu');
  }

  /** Double-clic sur une ligne : « Consulter » (Fin d'initialisation de la fenêtre du modèle). */
  function consulterLaLigne(id: number) {
    setSelection([id]);
    afficherFiche('Visu', [id]);
  }

  /**
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [APP2-R54] aucune ligne → message ; sinon la
   * question « Confirmez vous la suppression des lignes sélectionnées ? ».
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucunSiteChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_SITE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Oui » (« Supprimer » à l'origine) : [APP2-R55] le contrôle avant suppression renvoie Vrai pour
   * SITES_DISTILLERIES ; chaque ligne choisie est supprimée ; au premier refus, message d'origine et arrêt (`sortir`) ;
   * la liste est relue (RAD_AFFICHE).
   */
  async function confirmerSuppression() {
    const ids = suppression ?? [];
    setSuppression(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await port.remove(String(id));
      } catch (cause) {
        refus = cause;
        break;
      }
    }
    setSelection([]);
    await charger();
    if (refus === null) setAvis({ texte: 'Enregistré.', ton: 'succes' });
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_SITE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → FAAExécute(faaImprimeEtatSurTable)) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /**
   * Origine (Garder, WCP2_CWDTable.Garde_Filtre) : [COM-R320] aucune ligne → message ; [COM-R321] 1 000 lignes ou plus
   * → question ; sinon la liste n'affiche plus que les lignes choisies (RAD_AFFICHE(sFiltreIn)). Le volet « Sélections »
   * n'est pas repris : les deux étapes se font sur la liste.
   */
  function garder() {
    const decision = deciderGarder(ONGLET_DONNEES, choisies.length);
    if (decision.nature === 'erreur') {
      setAvis({ texte: decision.message, ton: 'erreur' });
      return;
    }
    setAvis(null);
    if (decision.nature === 'question') {
      setQuestionGarder({ question: decision.question, ids: choisies });
      return;
    }
    setGardees(choisies);
  }

  /** Origine (ToutVoir) : filtre retiré (TableDésactiveFiltre, sEnreg_Filtre_A_Ouverture=""), liste relue. */
  function toutVoir() {
    setGardees(null);
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis (Genere_Filtre(Vrai), séparés par « | »). */
  function selectionner() {
    if (choisies.length === 0) return;
    fermer(choisies.join('|'));
  }

  /** Origine (Fermer, ferme(MaFenêtre)) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des sites apporteurs</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des sites apporteurs</h1>
          <p className="page-subtitle">Sites de distillerie qui reçoivent les apports : coordonnées, identifiants réglementaires, rattachements et sous-entrepositaires.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-sites">
        <CarteEnTete>
          <CarteTitre id="t-liste-sites">Sites apporteurs</CarteTitre>
          <Badge>{nombreSites(affichees.length)}</Badge>
        </CarteEnTete>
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
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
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
            <caption>Sites apporteurs (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" aria-sort="ascending">
                  Code · Libellé
                </th>
                <th scope="col">Numéro d&apos;accise</th>
                <th scope="col">Code apport</th>
                <th scope="col" className="table__num">
                  Identifiant
                </th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idSite(ligne);
                return (
                  <LigneSite
                    key={texte(ligne.IDSITES_DISTILLERIES)}
                    ligne={ligne}
                    choisie={id !== undefined && selection.includes(id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisir}
                    onConsulter={consulterLaLigne}
                  />
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun site apporteur à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreSites(affichees.length)}</strong>
        </Montant>
        <Espace />
        <BoutonSelectionner visible={OUVERTURE_EN_SELECTION} onClick={selectionner} />
        <Bouton onClick={fermerLaListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {questionLongue && (
        <Dialogue
          titre={questionLongue.mode === 'Visu' ? 'Consulter' : 'Modifier (Ctrl+M)'}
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
                  const { mode, ids } = questionLongue;
                  setQuestionLongue(null);
                  afficherFiche(mode, ids);
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          {/* Question d'origine (Ouvre_Fiche l. 62), affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionSitesNombreux(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {questionGarder && (
        <DialogueMessage
          ecran={`${PAGE}-garder`}
          titre="Garder (Ctrl+G)"
          texte={questionGarder.question}
          onFermer={() => setQuestionGarder(null)}
          actions={actionsQuestionGarder((suite) => {
            const { ids } = questionGarder;
            setQuestionGarder(null);
            if (suite === 'garder') setGardees(ids);
          })}
        />
      )}
      {/*
        Question d'origine Dialogue("%1", sMessage, sVerbeConfirmation) : réponses « Supprimer » et « Ne pas Supprimer »,
        posée en Oui / Non comme toute confirmation de l'application (CONTRAT-LOT.md, « Confirmation »).
      */}
      {suppression && (
        <QuestionOuiNon question={QUESTION_SUPPRESSION_SITE} danger onOui={() => void confirmerSuppression()} onNon={() => setSuppression(null)} />
      )}
    </div>
  );
}
