import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { famillesProduitsDouanesGateway } from '../../../entities/familles-produits-douanes';
import { produitsDouanesGateway, type ProduitsDouanes } from '../../../entities/produits-douanes';
import { typesDroitsGateway } from '../../../entities/types-droits';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_PRODUIT_DOUANE,
  QUESTION_SUPPRESSION_PRODUIT_DOUANE,
  SEUIL_PRODUITS_DOUANE_NOMBREUX,
  SUPPRESSION_REFUSEE_PRODUIT_DOUANE,
  VERBE_SUPPRESSION_PRODUIT_DOUANE,
  aucunProduitDouaneChoisi,
  basculerProduitDouane,
  demandeConfirmationProduitsDouane,
  idProduitDouane,
  libelleNombreProduitsDouane,
  produitsDouaneChoisisDansLOrdre,
  questionProduitsDouaneNombreux,
  trierProduitsDouane,
  type ModeProduitDouane,
} from '../model/liste-produits-douanes';

/**
 * Liste des produits douanes (page `#/liste-des-produits-douanes`, fenêtre d'origine Liste des produits douanes sur le
 * modèle Modele_Table_Mere), lot L6 — Nomenclatures douanières. Sources : docs/specs/table_produits_douanes.md,
 * docs/origine/table_produits_douanes.md. Lignes lues par le port de l'entité PRODUITS_DOUANES (service du module
 * referentiel) ; les libellés du type de droit et de la famille sont joints en mémoire sur leurs identifiants
 * (TYPES_DROITS, FAMILLES_PRODUITS_DOUANES). La « Somme » est le nombre de produits affichés.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [NOM-R26] BDD.Controle_Avant_Modifications(PRODUITS_DOUANES, "", 1) en création, et [NOM-R30] en
 *   suppression (3) : la procédure ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont la
 *   demande de mot de passe [COM-R6]) et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour PRODUITS_DOUANES elle
 *   renvoie Vrai : la création et la suppression continuent.
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * À reprendre :
 * - « Catégorie » montre l'identifiant : codes de Tables_Memoires.tTab_CategorieProduit absents des documents.
 * - raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-produits-douanes';
const FICHE = 'liste-des-produits-douanes-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_PRODUIT_DOUANE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionProduitsDouaneNombreux(SEUIL_PRODUITS_DOUANE_NOMBREUX), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_PRODUIT_DOUANE, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_PRODUIT_DOUANE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreProduits(nombre: number): string {
  return libelleNombreProduitsDouane(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: ProduitsDouanes;
  typeDroit: string;
  famille: string;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneProduit({ ligne, typeDroit, famille, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idProduitDouane(ligne);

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
      <td className="table__num">{texte(ligne.IDPRODUITS_DOUANES)}</td>
      <td>
        <strong>{texte(ligne.CODE_PRODUIT_DOUANE)}</strong>
      </td>
      <td>{texte(ligne.LIBELLE)}</td>
      <td>{texte(ligne.CODE_PRODOUANE)}</td>
      <td>{typeDroit}</td>
      {/* À reprendre : libellés de Tables_Memoires.tTab_CategorieProduit absents des documents (DEC-11) : identifiant. */}
      <td className="table__num">{texte(ligne.ID_CATEGORIE_PRODUIT)}</td>
      <td>{famille}</td>
      <td className="table__num">{texte(ligne.DEGRE)}</td>
    </tr>
  );
}

export default function ListeDesProduitsDouanes() {
  const port = useGateway(produitsDouanesGateway);
  const typesDroits = useGateway(typesDroitsGateway);
  const familles = useGateway(famillesProduitsDouanesGateway);
  const [lignes, setLignes] = useState<ProduitsDouanes[]>([]);
  const [libellesTypes, setLibellesTypes] = useState<Map<number, string>>(new Map());
  const [libellesFamilles, setLibellesFamilles] = useState<Map<number, string>>(new Map());
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeProduitDouane; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const gardeesSet = gardees === null ? null : new Set(gardees);
  const affichees = gardeesSet === null ? lignes : lignes.filter((ligne) => gardeesSet.has(idProduitDouane(ligne) ?? -1));
  const choisies = produitsDouaneChoisisDansLOrdre(affichees, selection);
  const selectionSet = new Set(selection);

  /** Origine (RAD_AFFICHE) : exécution de la requête de la table ; libellés joints en mémoire. */
  async function charger() {
    try {
      setLignes(trierProduitsDouane(await port.list()));
      const [types, fams] = await Promise.all([typesDroits.list().catch(() => []), familles.list().catch(() => [])]);
      setLibellesTypes(new Map(types.map((ligne) => [Number(ligne.IDTYPES_DROITS), texte(ligne.LIBELLE)])));
      setLibellesFamilles(new Map(fams.map((ligne) => [Number(ligne.IDFAMILLES_PRODUITS_DOUANES), texte(ligne.LIBELLE)])));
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
    setSelection((courante) => basculerProduitDouane(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idProduitDouane).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`). */
  function afficherFiche(mode: ModeProduitDouane, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [NOM-R27] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [NOM-R28] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeProduitDouane) {
    if (aucunProduitDouaneChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_PRODUIT_DOUANE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationProduitsDouane(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [NOM-R26] sans effet pour PRODUITS_DOUANES (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste ») : table vide, rien ; [NOM-R29] aucune ligne → message ; sinon la question
   * « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucunProduitDouaneChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_PRODUIT_DOUANE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : [NOM-R30] le contrôle avant suppression renvoie Vrai pour PRODUITS_DOUANES ; chaque ligne
   * choisie est supprimée ; au premier refus, message d'origine et arrêt ; la liste est relue.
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_PRODUIT_DOUANE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → faaImprimeEtatSurTable) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : la liste se relance sur les seules lignes choisies. */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
  }

  /** Origine (ToutVoir) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis (séparés par « | »). */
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
        <span aria-current="page">Liste des produits douanes</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des produits douanes</h1>
          <p className="page-subtitle">Produits douanes : code, libellé, type de droit, catégorie, famille et degré.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-produits-douane">
        <CarteEnTete>
          <CarteTitre id="t-liste-produits-douane">Produits douanes</CarteTitre>
          <Badge>{`${nombreProduits(affichees.length)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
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
            <caption>Produits douanes (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de PRODUITS_DOUANES
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col">Code prodouane</th>
                <th scope="col">Type de droit</th>
                <th scope="col" className="table__num">
                  Catégorie
                </th>
                <th scope="col">Famille</th>
                <th scope="col" className="table__num">
                  Degré
                </th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idProduitDouane(ligne);
                return (
                  <LigneProduit
                    key={texte(ligne.IDPRODUITS_DOUANES)}
                    ligne={ligne}
                    typeDroit={libellesTypes.get(Number(ligne.IDTYPES_DROITS)) ?? ''}
                    famille={libellesFamilles.get(Number(ligne.IDFAMILLES_PRODUITS_DOUANES)) ?? ''}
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
        {affichees.length === 0 && <Vide>Aucun produit douane à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste des produits douanes" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreProduits(affichees.length)}</strong>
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
          <Message texte={questionProduitsDouaneNombreux(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION_PRODUIT_DOUANE}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION_PRODUIT_DOUANE}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION_PRODUIT_DOUANE}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
