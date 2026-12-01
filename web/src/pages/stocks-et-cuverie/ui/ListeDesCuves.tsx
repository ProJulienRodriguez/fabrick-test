import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { cuvesGateway } from '../../../entities/cuves';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, CelluleTitre, Espace, FilAriane, Icone, MenuDeroulant, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, QuestionOuiNon, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_CUVE,
  QUESTION_SUPPRESSION_CUVE,
  SEUIL_CUVES_NOMBREUSES,
  SUPPRESSION_REFUSEE_CUVE,
  aucuneCuveChoisie,
  basculerCuve,
  cuvesChoisiesDansLOrdre,
  demandeConfirmationCuves,
  idCuve,
  joindreSitesCuves,
  questionCuvesNombreuses,
  trierCuves,
  type LigneCuve,
  type ModeCuve,
} from '../model/cuves';

/**
 * Liste des cuves (page `#/liste-des-cuves`, modèle de liste Modele_Table_Mere), lot L16 — Stocks et cuverie.
 * Sources : docs/specs/table_cuves.md, docs/origine/table_cuves.md. Cuves lues par le port de l'entité CUVES, sites par
 * celui de SITES_DISTILLERIES. La « Somme » est le nombre de cuves affichées (déduction).
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [STO-R1] Ouvre_Fiche « Création » : PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) : la
 *   procédure ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES (docs/origine/procedures.md) ;
 *   pour CUVES elle renvoie Vrai : la fiche s'ouvre en création.
 * - [COM-R1], [COM-R2], [COM-R6] : hors périmètre (DECISIONS.md), sans objet pour CUVES.
 * - [COM-R3] à [COM-R5], [COM-R7] : paramètres d'affichage du socle (DEC-13), pas faits par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue (DEC-30).
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué.
 * Garder : aucun message à l'origine avec 0 ligne (rien), pas de question (COM-R320/R321 absentes des specs des cuves).
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-cuves';
const FICHE = 'liste-des-cuves-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_CUVE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionCuvesNombreuses(SEUIL_CUVES_NOMBREUSES), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_CUVE, contexte: 'Supprimer (Suppr) · confirmation avant la suppression' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_CUVE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreCuves(nombre: number): string {
  return `${formatNombre(nombre)} cuve${nombre > 1 ? 's' : ''}`;
}

interface PropsLigne {
  ligne: LigneCuve;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneDeCuve({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idCuve(ligne);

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
            <strong>{texte(ligne.CODE)}</strong>
          </span>
        </CelluleTitre>
      </td>
      <td>{texte(ligne.LIBELLE)}</td>
      <td>{texte(ligne.LIBELLE_SITES)}</td>
      <td>
        <Badge>{ligne.EST_INACTIF === true ? 'Oui' : 'Non'}</Badge>
      </td>
      <td className="table__num muted">{texte(ligne.IDCUVES)}</td>
    </tr>
  );
}

export default function ListeDesCuves() {
  const port = useGateway(cuvesGateway);
  const sites = useGateway(sitesDistilleriesGateway);
  const [lignes, setLignes] = useState<LigneCuve[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeCuve; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const affichees = gardees === null ? lignes : lignes.filter((ligne) => gardees.includes(idCuve(ligne) ?? -1));
  const choisies = cuvesChoisiesDansLOrdre(affichees, selection);

  /** Origine (RAD_AFFICHE) : lecture des cuves et de leur site. */
  async function charger() {
    try {
      const [cuves, lesSites] = await Promise.all([port.list(), sites.list()]);
      setLignes(trierCuves(joindreSitesCuves(cuves, lesSites)));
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
    setSelection((courante) => basculerCuve(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idCuve).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModeCuve, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [STO-R2] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [STO-R3] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » arrête.
   */
  function ouvrirSelection(mode: ModeCuve) {
    if (aucuneCuveChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_CUVE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationCuves(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [STO-R1] sans effet pour CUVES (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [STO-R4] aucune ligne → message ; sinon
   * [STO-R5] la question « Confirmez vous la suppression des lignes sélectionnées ? ».
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucuneCuveChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_CUVE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Oui » : [STO-R5] le contrôle avant suppression renvoie Vrai pour CUVES ; chaque ligne choisie est
   * supprimée ; au premier refus, message d'origine et arrêt ; la liste est relue.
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_CUVE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → état sur la table) : impression par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : les lignes choisies sont gardées ; sans ligne choisie, rien (aucun message d'origine). */
  function garder() {
    setAvis(null);
    if (choisies.length > 0) setGardees(choisies);
  }

  /** Origine (ToutVoir) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis, séparés par « | ». */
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
        <span aria-current="page">Liste des cuves</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des cuves</h1>
          <p className="page-subtitle">Cuves des sites : code, libellé, site et statut inactif.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-cuves">
        <CarteEnTete>
          <CarteTitre id="t-liste-cuves">Cuves</CarteTitre>
          <Badge>{nombreCuves(affichees.length)}</Badge>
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
            <caption>Cuves (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col">Site</th>
                <th scope="col">Inactif</th>
                <th scope="col" className="table__num">
                  Identifiant
                </th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idCuve(ligne);
                return (
                  <LigneDeCuve
                    key={texte(ligne.IDCUVES)}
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
        {affichees.length === 0 && <Vide>Aucune cuve à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreCuves(affichees.length)}</strong>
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
          <Message texte={questionCuvesNombreuses(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && <QuestionOuiNon question={QUESTION_SUPPRESSION_CUVE} danger onOui={() => void confirmerSuppression()} onNon={() => setSuppression(null)} />}
    </div>
  );
}
