import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { campagnesGateway, type Campagnes } from '../../../entities/campagnes';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Badge, Espace, Icone, Montant, Tableau, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  MESSAGE_AUCUNE_LIGNE,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  QUESTION_SUPPRESSION,
  SEUIL_SELECTION_LONGUE,
  VERBE_SUPPRESSION,
  basculerSelection,
  demandeConfirmationSelectionLongue,
  questionSelectionLongue,
  selectionDansLOrdre,
  trierParIdentifiant,
  type ModeFiche,
} from '../model/liste-campagnes';
import { FicheCampagne } from './ListeDesCampagnesFiche';

/**
 * Écran d'origine Liste des campagnes (`liste-des-campagnes`, modèle Modele_Table_Mere), lot L4 — Paramétrage.
 * Table Req_Table_CAMPAGNES (IDCAMPAGNES, CAMPAGNE), actions du modèle de liste et fiche campagne affichée
 * dans la page (page type « liste + fiche », docs/maquettes/modeles/table_apports.html).
 * Sources : docs/specs/table_campagnes.md, docs/origine/table_campagnes.md.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [PAR-R8] et [PAR-R12] BDD.Controle_Avant_Modifications(CAMPAGNES, …) : la procédure ne
 *   contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2]) et PREFACTURES_ENTETES
 *   (docs/origine/procedures.md l. 42-130) ; pour CAMPAGNES elle renvoie Vrai : la création et la suppression
 *   continuent.
 * - [COM-R3] à [COM-R8] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 */

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

/** Messages d'origine de l'écran (repli « Messages de la liste des campagnes »). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_AUCUNE_LIGNE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionSelectionLongue(SEUIL_SELECTION_LONGUE), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: 'La suppression a été refusé.', contexte: 'Supprimer (Suppr) · refus de la base' },
  { nature: 'Erreur', texte: MESSAGE_CHAMPS_OBLIGATOIRES, contexte: 'Fiche campagne · OK (F5) sans campagne' },
];

type Ton = 'info' | 'succes' | 'erreur';

interface FicheOuverte {
  mode: ModeFiche;
  fiches: Campagnes[];
  /** Change à chaque ouverture : la fiche repart de son état initial. */
  numero: number;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function idDe(ligne: Campagnes): number | undefined {
  return ligne.IDCAMPAGNES === undefined ? undefined : Number(ligne.IDCAMPAGNES);
}

export default function ListeDesCampagnes() {
  const campagnes = useGateway(campagnesGateway);
  const [lignes, setLignes] = useState<Campagnes[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [fiche, setFiche] = useState<FicheOuverte | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeFiche; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la liste s'affiche une fois la requête exécutée. */
  const [prete, setPrete] = useState(false);

  const affichees = gardees === null ? lignes : lignes.filter((ligne) => gardees.includes(Number(ligne.IDCAMPAGNES)));
  const choisies = selectionDansLOrdre(affichees, selection, idDe);

  /** Origine (RAD_AFFICHE) : exécution de Req_Table_CAMPAGNES. */
  async function charger() {
    try {
      setLignes(trierParIdentifiant(await campagnes.list()));
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  /** Clic, Entrée ou Espace sur une ligne ; avec Ctrl (ou Cmd), la ligne est ajoutée au choix ou en est retirée. */
  function choisir(event: { ctrlKey: boolean; metaKey: boolean }, id: number | undefined) {
    if (id === undefined) return;
    setSelection((courante) => basculerSelection(courante, id, event.ctrlKey || event.metaKey));
  }

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>, id: number | undefined) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    choisir(event, id);
  }

  function ouvrirFiche(mode: ModeFiche, ids: number[]) {
    setAvis(null);
    setFiche((courante) => ({ mode, fiches: lignes.filter((ligne) => ids.includes(Number(ligne.IDCAMPAGNES))), numero: (courante?.numero ?? 0) + 1 }));
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [PAR-R9] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [PAR-R10] 1 000 lignes sélectionnées ou plus → question ; « Ne pas passer » (2) : rien.
   * BDD.Controle_Avant_Modifications(…, 2) renvoie Vrai pour CAMPAGNES : le mode « Modif » est gardé.
   */
  function ouvrirSelection(mode: ModeFiche) {
    if (choisies.length === 0) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationSelectionLongue(choisies.length)) {
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    ouvrirFiche(mode, choisies);
  }

  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    // Origine (Ouvre_Fiche « Création ») ; [PAR-R8] sans effet pour CAMPAGNES (voir l'en-tête).
    ouvrirFiche('Création', []);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Modif');
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Visu');
  }

  /**
   * Origine (Supprimer, volet « Liste ») : table vide, rien ; [PAR-R11] aucune ligne → message ; sinon la
   * question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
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

  /** Réponse « Supprimer » : chaque ligne choisie est supprimée ; au premier refus, message et arrêt ; la liste est relue. */
  async function confirmerSuppression() {
    const ids = suppression ?? [];
    setSuppression(null);
    for (const id of ids) {
      try {
        await campagnes.remove(String(id));
      } catch (cause) {
        // Origine : Info("La suppression a été refusé.", "", "Détail technique du refus :", …) ; le détail est celui de l'API.
        setAvis({ texte: `La suppression a été refusé. ${(cause as Error).message}`, ton: 'erreur' });
        await charger();
        return;
      }
    }
    setSelection([]);
    await charger();
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Imprimer → FAAExécute(faaImprimeEtatSurTable)) : impression de la table. */
  function imprimer() {
    window.print();
  }

  /**
   * Origine (Garder) : les lignes choisies vont au volet « Sélections », dont « Garder » relance la liste sur
   * ces seules lignes (RAD_AFFICHE(sFiltreIn)). Le volet « Sélections » n'est pas repris : les deux étapes se
   * font sur la liste, comme dans l'historique des opérations (L2).
   */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
  }

  /** Origine (ToutVoir) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis (Genere_Filtre(Vrai), séparés par « | »). */
  function selectionner() {
    if (choisies.length === 0) return;
    fermer(choisies.join('|'));
  }

  function apresEcriture() {
    void charger();
  }

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={"liste-des-campagnes"}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des campagnes</h1>
          <p className="page-subtitle">Campagnes connues de l'application.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-campagnes">
        <CarteEnTete>
          <CarteTitre id="t-liste-campagnes">Liste des campagnes</CarteTitre>
          <Badge>{`${affichees.length} campagne(s)`}</Badge>
        </CarteEnTete>
        <BarreOutils>
          <a className="btn btn--small" href="#/liste-des-campagnes" aria-keyshortcuts="Insert" onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href="#/liste-des-campagnes" aria-keyshortcuts="Control+M" onClick={modifier}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href="#/liste-des-campagnes" onClick={consulter}>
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
            <caption>Campagnes (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num">
                  Identifiant de CAMPAGNES
                </th>
                <th scope="col" className="table__num">
                  Campagne
                </th>
                <th scope="col">Dernière modification</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idDe(ligne);
                const choisie = id !== undefined && selection.includes(id);
                return (
                  <tr key={texte(ligne.IDCAMPAGNES)} className={choisie ? 'is-selected' : undefined} aria-selected={choisie} tabIndex={0} onClick={(event) => choisir(event, id)} onKeyDown={(event) => auClavier(event, id)}>
                    <td className="table__num">{texte(ligne.IDCAMPAGNES)}</td>
                    <td className="table__num">{texte(ligne.CAMPAGNE)}</td>
                    <td>{formatDateHeure(ligne.DATEHEURE_MODIFICATION)}</td>
                  </tr>
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
      </Carte>
      {/* La fiche n'est dans la page qu'une fois ouverte (Ouvre_Fiche) : son « Fermer » la retire. */}
      {fiche !== null && (
        <FicheCampagne key={fiche.numero} mode={fiche.mode} fiches={fiche.fiches} onEnregistre={apresEcriture} onFerme={() => setFiche(null)} />
      )}
      <MessagesEcran titre="Messages de la liste des campagnes" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>{`${affichees.length} campagne(s)`}</Montant>
        <Espace />
        <BoutonSelectionner visible={OUVERTURE_EN_SELECTION} onClick={selectionner} />
        <Bouton onClick={() => fermer()}>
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
                  ouvrirFiche(mode, ids);
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          {/* Question d'origine (Ouvre_Fiche l. 62) affichée dans `.message`, comme tout message de l'écran. */}
          <Message texte={questionSelectionLongue(questionLongue.ids.length)} ton="info" />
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
