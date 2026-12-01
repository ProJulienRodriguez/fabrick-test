import { useEffect, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';
import { lienInternetGateway, type LienInternet } from '../../../entities/lien-internet';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, Pagination, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  MESSAGE_AUCUNE_LIGNE,
  MESSAGE_SUPPRESSION_REFUSEE,
  QUESTION_SUPPRESSION,
  SEUIL_SELECTION_LONGUE,
  basculerSelection,
  demandeConfirmationSelectionLongue,
  questionSelectionLongue,
  selectionDansLOrdre,
} from '../model/liste-envois-courriels';
import { VERBE_SUPPRESSION, idLien, libelleNombreLiens, trierLiens, type ModeLien } from '../model/liste-liens-internet';

/**
 * Liste des liens internets (page `#/liste-des-liens-internets`, fenêtre d'origine Liste des liens internets sur le modèle
 * Modele_Table_Mere), lot L9 — Courriers et liens. Sources : docs/specs/table_lien_internet.md,
 * docs/origine/table_lien_internet.md.
 * Lignes de LIEN_INTERNET (IDLIEN_INTERNET, IDTypeLien, Libelle_TypeLien, Famille, Designation, Adresse) lues par le
 * port de l'entité (service du module referentiel). La « Somme » est le nombre de lignes affichées.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [COU-R7] et [COU-R11] BDD.Controle_Avant_Modifications(LIEN_INTERNET, …) : la procédure ne
 *   contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont la demande de mot de passe [COM-R6])
 *   et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour LIEN_INTERNET elle renvoie Vrai : la création, la
 *   modification et la suppression continuent. [COM-R1], [COM-R2], [COM-R6] : hors périmètre (DECISIONS.md, L9).
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés ;
 * volet « Sélections » (Table_Select) non repris : « Garder » filtre directement la liste.
 * Colonne IDLIEN_INTERNET : première colonne, visible, intitulée « Identifiant » (consigne du référent, carnet des
 * décisions : même libellé que les maquettes du lot ; « N° » est réservé à un numéro métier).
 */

const PAGE = 'liste-des-liens-internets';
const FICHE = 'liste-des-liens-internets-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

/**
 * Pagination de la liste (composant Pagination du socle, comme ListeDesContacts) : plus d'un millier de lignes
 * étiraient la page et repoussaient la somme et « Fermer » hors de l'écran. La somme, « Garder », « Tout Voir » et
 * Ctrl+A portent toujours sur l'ensemble des lignes affichées, toutes pages confondues.
 */
const LIGNES_PAR_PAGE = 50;

/*
 * Tableau de la page dans une zone de hauteur bornée (défilement interne), pour que la somme et « Fermer » restent
 * visibles sans défiler. Le design system n'a pas de zone défilante : style minimal, sans couleur, comme
 * ListeDesRecettesDouanes (à remplacer par un composant du design system s'il en paraît un).
 */
const ZONE_DEFILANTE: CSSProperties = { maxHeight: '28vh', overflowY: 'auto' };

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_AUCUNE_LIGNE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionSelectionLongue(SEUIL_SELECTION_LONGUE), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${MESSAGE_SUPPRESSION_REFUSEE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreLignes(nombre: number): string {
  return libelleNombreLiens(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: LienInternet;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneLien({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idLien(ligne);

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (id !== undefined && event.key === 'Enter') {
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
      <td className="table__num">{texte(ligne.IDLIEN_INTERNET)}</td>
      <td>{texte(ligne.Libelle_TypeLien)}</td>
      <td>{texte(ligne.Famille)}</td>
      <td>
        <strong>{texte(ligne.Designation)}</strong>
      </td>
      <td>{texte(ligne.Adresse)}</td>
    </tr>
  );
}

export default function ListeDesLiensInternets() {
  const port = useGateway(lienInternetGateway);
  const [lignes, setLignes] = useState<LienInternet[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeLien; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const gardeesSet = gardees === null ? null : new Set(gardees);
  const affichees = gardeesSet === null ? lignes : lignes.filter((ligne) => gardeesSet.has(idLien(ligne) ?? -1));
  const choisies = selectionDansLOrdre(affichees, selection, idLien);
  const selectionSet = new Set(selection);
  const [page, setPage] = useState(0);
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const debut = affichees.length === 0 ? 0 : pageCourante * LIGNES_PAR_PAGE + 1;
  const fin = pageCourante * LIGNES_PAR_PAGE + lignesPage.length;

  /** Origine (RAD_AFFICHE) : lecture des lignes de LIEN_INTERNET. */
  async function charger() {
    try {
      setLignes(trierLiens(await port.list()));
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
    setSelection((courante) => basculerSelection(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idLien).filter((id): id is number => id !== undefined));
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une fiche
   * déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: ModeLien, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu », table_lien_internet.md l. 430-487).
   * Règle d'origine : [COU-R8] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [COU-R9] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeLien) {
    if (choisies.length === 0) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationSelectionLongue(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [COU-R7] sans effet pour LIEN_INTERNET (voir l'en-tête). */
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

  /** Double-clic sur une ligne : « Consulter » (fin d'initialisation de la fenêtre du modèle). */
  function consulterLaLigne(id: number) {
    setSelection([id]);
    afficherFiche('Visu', [id]);
  }

  /**
   * Origine (Supprimer, volet « Liste », table_lien_internet.md l. 541-610) : table vide, rien (EstVide) ;
   * [COU-R10] aucune ligne → message ; sinon [COU-R11] la question « Confirmez vous la suppression des lignes
   * sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (choisies.length === 0) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : [COU-R11] le contrôle avant suppression renvoie Vrai pour LIEN_INTERNET ; chaque ligne
   * choisie est supprimée ; au premier refus, message d'origine et arrêt (`sortir`) ; la liste est relue (RAD_AFFICHE).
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
    else setAvis({ texte: `${MESSAGE_SUPPRESSION_REFUSEE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → FAAExécute(faaImprimeEtatSurTable)) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /**
   * Origine (Garder) : les lignes choisies vont au volet « Sélections », dont « Garder » relance la liste sur ces
   * seules lignes (RAD_AFFICHE(sFiltreIn)). Le volet n'est pas repris : les deux étapes se font sur la liste.
   */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
    setPage(0);
  }

  /** Origine (ToutVoir) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    setPage(0);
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
        <span aria-current="page">Liste des liens internets</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des liens internets</h1>
          <p className="page-subtitle">Liens internet : type, famille, désignation et adresse.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-liens-internet">
        <CarteEnTete>
          <CarteTitre id="t-liste-liens-internet">Liens internet</CarteTitre>
          <Badge>{`${nombreLignes(affichees.length)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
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
          <Bouton variante="fantome" taille="petit" aria-keyshortcuts="Control+P" onClick={imprimer}>
            <Icone nom="print" />
            Imprimer (Ctrl+P)
          </Bouton>
          <Bouton variante="fantome" taille="petit" aria-keyshortcuts="Control+G" onClick={garder}>
            <Icone nom="filter" />
            Garder (Ctrl+G)
          </Bouton>
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        <ZoneTableau style={ZONE_DEFILANTE}>
          <Tableau>
            <caption>Liens internet (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant
                </th>
                <th scope="col">Type du lien</th>
                <th scope="col">Famille</th>
                <th scope="col">Désignation</th>
                <th scope="col">Adresse</th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((ligne) => {
                const id = idLien(ligne);
                return (
                  <LigneLien
                    key={texte(ligne.IDLIEN_INTERNET)}
                    ligne={ligne}
                    choisie={id !== undefined && selectionSet.has(id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisir}
                    onConsulter={consulterLaLigne}
                  />
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun lien internet à afficher.</Vide>}
        <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
      </Carte>
      <MessagesEcran titre="Messages de la liste des liens internets" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreLignes(affichees.length)}</strong>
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
          {/* Question d'origine (Ouvre_Fiche l. 448), affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionSelectionLongue(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
