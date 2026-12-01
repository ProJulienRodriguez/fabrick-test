import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { paysGateway, type Pays } from '../../../entities/pays';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, Pagination, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_PAYS,
  PAYS_PAR_PAGE,
  QUESTION_SUPPRESSION_PAYS,
  SEUIL_PAYS_NOMBREUX,
  SUPPRESSION_REFUSEE_PAYS,
  VERBE_SUPPRESSION_PAYS,
  aucunPaysChoisi,
  basculerPays,
  demandeConfirmationPays,
  idPays,
  libelleNombrePays,
  pageDePays,
  paysChoisisDansLOrdre,
  questionPaysNombreux,
  trierPays,
  type ModePays,
} from '../model/liste-pays';

/**
 * PAYS : liste et fiche (page `#/pays-liste-et-fiche`, fenêtre d'origine PAYS : liste et fiche sur le modèle Modele_Table_Mere),
 * lot L7 — Tiers et pays. Sources : docs/origine/table_pays.md (Ouvre_Fiche, Supprimer, EstVide, Garder, ToutVoir).
 * Écran complété sur le patron de la liste des communes de déclaration (même modèle WinDev). Les lignes sont lues par
 * le port de l'entité PAYS (table du socle). La « Somme » est le nombre de pays affichés.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [TIE-R11] Ouvre_Fiche « Création », BDD.Controle_Avant_Modifications(PAYS, "", 1) : la procédure
 *   ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont [COM-R6]) et PREFACTURES_ENTETES
 *   (docs/origine/procedures*.md) ; pour PAYS elle renvoie Vrai : la fiche s'ouvre.
 * - Règle d'origine : [TIE-R15] Supprimer, confirmation puis Controle_Avant_Modifications(…, 3) : Vrai pour PAYS, la
 *   suppression continue après « Supprimer ».
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué.
 * Liste paginée (50 lignes par page) ; la sélection (Ctrl+A, Garder, Modifier, Supprimer) et la « Somme » portent sur
 * toutes les lignes affichées.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'pays-liste-et-fiche';
const FICHE = 'pays-liste-et-fiche-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_PAYS, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionPaysNombreux(SEUIL_PAYS_NOMBREUX), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_PAYS, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_PAYS} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

interface PropsLigne {
  ligne: Pays;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LignePays({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idPays(ligne);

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
      <td className="table__num">{texte(ligne.IDPAYS)}</td>
      <td>
        <strong>{texte(ligne.Code)}</strong>
      </td>
      <td>{texte(ligne.Libelle)}</td>
      <td>{texte(ligne.CodeISO)}</td>
    </tr>
  );
}

export default function PaysListeEtFiche() {
  const port = useGateway(paysGateway);
  const [lignes, setLignes] = useState<Pays[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModePays; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** La page ne s'annonce (`data-page`) qu'une fois ses lignes lues. */
  const [prete, setPrete] = useState(false);
  const [rangPage, setRangPage] = useState(0);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const gardeesSet = gardees === null ? null : new Set(gardees);
  const affichees = gardeesSet === null ? lignes : lignes.filter((ligne) => gardeesSet.has(idPays(ligne) ?? -1));
  const choisis = paysChoisisDansLOrdre(affichees, selection);
  const selectionSet = new Set(selection);
  const pagination = pageDePays(affichees, rangPage);
  const debut = affichees.length === 0 ? 0 : pagination.page * PAYS_PAR_PAGE + 1;
  const fin = pagination.page * PAYS_PAR_PAGE + pagination.lignes.length;

  async function charger() {
    try {
      setLignes(trierPays(await port.list()));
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
    setSelection((courante) => basculerPays(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies. */
  function toutChoisir() {
    setSelection(affichees.map(idPays).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModePays, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [TIE-R12] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TIE-R13] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModePays) {
    if (aucunPaysChoisi(choisis.length)) {
      setAvis({ texte: AUCUNE_LIGNE_PAYS, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationPays(choisis.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisis });
      return;
    }
    afficherFiche(mode, choisis);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [TIE-R11] sans effet pour PAYS (voir l'en-tête). */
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

  /** Double-clic sur une ligne : « Consulter ». */
  function consulterLaLigne(id: number) {
    setSelection([id]);
    afficherFiche('Visu', [id]);
  }

  /**
   * Origine (Supprimer) : table vide, rien (EstVide) ; [TIE-R14] aucune ligne → message ; sinon la question
   * « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucunPaysChoisi(choisis.length)) {
      setAvis({ texte: AUCUNE_LIGNE_PAYS, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisis);
  }

  /** Réponse « Supprimer » : [TIE-R15] contrôle avant suppression Vrai pour PAYS ; au premier refus, message d'origine et arrêt. */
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_PAYS} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : la liste est relancée sur les seules lignes choisies. */
  function garder() {
    if (choisis.length === 0) return;
    setGardees(choisis);
    setRangPage(0);
  }

  /** Origine (ToutVoir) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    setRangPage(0);
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis, séparés par « | ». */
  function selectionner() {
    if (choisis.length === 0) return;
    fermer(choisis.join('|'));
  }

  /** Origine (Fermer) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  if (!prete) return <div aria-busy="true" />;

  const nombre = formatNombre(affichees.length);

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">PAYS : liste et fiche</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">PAYS : liste et fiche</h1>
          <p className="page-subtitle">Pays : code, libellé et code ISO.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-pays">
        <CarteEnTete>
          <CarteTitre id="t-liste-pays">Pays</CarteTitre>
          <Badge>{`${libelleNombrePays(affichees.length, nombre)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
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
        <ZoneTableau>
          <Tableau>
            <caption>Pays (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de PAYS
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col">Code ISO</th>
              </tr>
            </thead>
            <tbody>
              {pagination.lignes.map((ligne) => {
                const id = idPays(ligne);
                return (
                  <LignePays
                    key={texte(ligne.IDPAYS)}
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
        {affichees.length === 0 && <Vide>Aucun pays à afficher.</Vide>}
        <Pagination
          debut={debut}
          fin={fin}
          total={affichees.length}
          onPrecedent={() => setRangPage(pagination.page - 1)}
          onSuivant={() => setRangPage(pagination.page + 1)}
        />
      </Carte>
      <MessagesEcran titre="Messages de la liste des pays" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{libelleNombrePays(affichees.length, nombre)}</strong>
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
          {/* Question d'origine d'Ouvre_Fiche, affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionPaysNombreux(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION_PAYS}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION_PAYS}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION_PAYS}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
