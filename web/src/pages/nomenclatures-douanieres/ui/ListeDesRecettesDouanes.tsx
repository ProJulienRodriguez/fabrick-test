import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';
import { vitiRecettesDouanesGateway, type VitiRecettesDouanes } from '../../../entities/viti-recettes-douanes';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_RECETTE_DOUANE,
  QUESTION_SUPPRESSION_RECETTE_DOUANE,
  SEUIL_RECETTES_DOUANES_NOMBREUSES,
  SUPPRESSION_REFUSEE_RECETTE_DOUANE,
  VERBE_SUPPRESSION_RECETTE_DOUANE,
  aucuneRecetteChoisie,
  basculerRecette,
  demandeConfirmationRecettes,
  idRecetteDouane,
  libelleNombreRecettes,
  questionRecettesNombreuses,
  recettesChoisiesDansLOrdre,
  trierRecettesDouanes,
  type ModeRecetteDouane,
} from '../model/liste-recettes-douanes';

/**
 * Liste des recettes douanes (page `#/liste-des-recettes-douanes`, fenêtre d'origine Liste des recettes douanes sur le
 * modèle Modele_Table_Mere), lot L6 — Nomenclatures douanières. Sources : docs/origine/table_viti_recettes_douanes.md.
 * Les lignes sont lues par le port de l'entité VITI_RECETTES_DOUANES (service du module imports-de-donnees).
 * La « Somme » est le nombre de lignes affichées.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [NOM-R6] BDD.Controle_Avant_Modifications(VITI_RECETTES_DOUANES, "", 1) et [NOM-R10] (nAction 3) :
 *   la procédure ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont la demande de mot de
 *   passe [COM-R6]) et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour VITI_RECETTES_DOUANES elle renvoie Vrai :
 *   la création et la suppression continuent.
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-recettes-douanes';
const FICHE = 'liste-des-recettes-douanes-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_RECETTE_DOUANE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionRecettesNombreuses(SEUIL_RECETTES_DOUANES_NOMBREUSES), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_RECETTE_DOUANE, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_RECETTE_DOUANE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreLignes(nombre: number): string {
  return libelleNombreRecettes(nombre, formatNombre(nombre));
}

/**
 * Zone du tableau à hauteur bornée, avec défilement interne : avec un millier de lignes à 12 colonnes, la page ne
 * s'étire plus sur des dizaines de milliers de pixels et la barre d'outils reste stable et cliquable.
 * À reprendre (lead front) : `.table-wrap` (ZoneTableau, shared/ds) n'a pas de variante à hauteur bornée ; demande
 * transmise au lead front, qui la remplacera à l'intégration. D'ici là, le plus proche du socle : ZoneTableau avec ce
 * style minimal, sans couleur.
 */
const ZONE_DEFILANTE: CSSProperties = { maxHeight: '60vh', overflowY: 'auto' };

interface PropsLigne {
  ligne: VitiRecettesDouanes;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/**
 * Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic
 * pour consulter. Mémoïsée : un changement de choix ne rend que les lignes dont l'état change.
 */
const LigneRecetteDouane = memo(function LigneRecetteDouane({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idRecetteDouane(ligne);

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
      <td className="table__num">{texte(ligne.IDVITI_RECETTES_DOUANES)}</td>
      <td>
        <strong>{texte(ligne.CODE)}</strong>
      </td>
      <td>{texte(ligne.LIBELLE)}</td>
      <td>{texte(ligne.ADRESSE1)}</td>
      <td>{texte(ligne.ADRESSE2)}</td>
      <td>{texte(ligne.CODEPOSTAL)}</td>
      <td>{texte(ligne.VILLE)}</td>
      <td>{texte(ligne.TELEPHONE1)}</td>
      <td>{texte(ligne.TELEPHONE2)}</td>
      <td>{texte(ligne.TELEPHONEPORTABLE)}</td>
      <td>{texte(ligne.TELECOPIE)}</td>
      <td>{texte(ligne.ADRESSEEMAIL)}</td>
    </tr>
  );
});

export default function ListeDesRecettesDouanes() {
  const port = useGateway(vitiRecettesDouanesGateway);
  const [lignes, setLignes] = useState<VitiRecettesDouanes[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeRecetteDouane; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const gardeesSet = gardees === null ? null : new Set(gardees);
  const affichees = gardeesSet === null ? lignes : lignes.filter((ligne) => gardeesSet.has(idRecetteDouane(ligne) ?? -1));
  const choisies = recettesChoisiesDansLOrdre(affichees, selection);
  const selectionSet = new Set(selection);

  /** Origine (RAD_AFFICHE) : exécution de la requête de la table. */
  async function charger() {
    try {
      setLignes(trierRecettesDouanes(await port.list()));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  /** Fonctions stables passées aux lignes mémoïsées ; elles lisent l'état courant par cette référence. */
  const courant = useRef({ affichees, consulterLaLigne });
  courant.current = { affichees, consulterLaLigne };

  const choisir = useCallback((id: number, ajout: boolean) => {
    setSelection((selectionCourante) => basculerRecette(selectionCourante, id, ajout));
  }, []);

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  const toutChoisir = useCallback(() => {
    setSelection(courant.current.affichees.map(idRecetteDouane).filter((id): id is number => id !== undefined));
  }, []);

  const consulterParDoubleClic = useCallback((id: number) => courant.current.consulterLaLigne(id), []);

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une fiche
   * déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: ModeRecetteDouane, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [NOM-R7] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [NOM-R8] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeRecetteDouane) {
    if (aucuneRecetteChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_RECETTE_DOUANE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationRecettes(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [NOM-R6] sans effet pour VITI_RECETTES_DOUANES (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [NOM-R9] aucune ligne → message ; sinon la
   * question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucuneRecetteChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_RECETTE_DOUANE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : [NOM-R10] le contrôle avant suppression renvoie Vrai pour VITI_RECETTES_DOUANES ; chaque
   * ligne choisie est supprimée ; au premier refus, message d'origine et arrêt ; la liste est relue (RAD_AFFICHE).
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_RECETTE_DOUANE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → FAAExécute(faaImprimeEtatSurTable)) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /**
   * Origine (Garder) : les lignes choisies vont au volet « Sélections », dont « Garder » relance la liste sur ces
   * seules lignes. Le volet n'est pas repris : les deux étapes se font sur la liste.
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
        <span aria-current="page">Liste des recettes douanes</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des recettes douanes</h1>
          <p className="page-subtitle">Recettes douanes : code, libellé, adresse, code postal, ville et coordonnées.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-recettes-douanes">
        <CarteEnTete>
          <CarteTitre id="t-liste-recettes-douanes">Recettes douanes</CarteTitre>
          <Badge>{`${nombreLignes(affichees.length)} ${affichees.length > 1 ? 'affichées' : 'affichée'}`}</Badge>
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
            <caption>Recettes douanes (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de VITI_RECETTES_DOUANES
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col">Adresse 1</th>
                <th scope="col">Adresse 2</th>
                <th scope="col">Code Postal</th>
                <th scope="col">Ville</th>
                <th scope="col">Téléphone 1</th>
                <th scope="col">Téléphone 2</th>
                <th scope="col">Téléphone Portable</th>
                <th scope="col">Télécopie</th>
                <th scope="col">EMail</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idRecetteDouane(ligne);
                return (
                  <LigneRecetteDouane
                    key={texte(ligne.IDVITI_RECETTES_DOUANES)}
                    ligne={ligne}
                    choisie={id !== undefined && selectionSet.has(id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisir}
                    onConsulter={consulterParDoubleClic}
                  />
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucune recette douane à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste des recettes douanes" messages={MESSAGES} />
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
          {/* Question d'origine d'Ouvre_Fiche, affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionRecettesNombreuses(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION_RECETTE_DOUANE}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION_RECETTE_DOUANE}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION_RECETTE_DOUANE}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
