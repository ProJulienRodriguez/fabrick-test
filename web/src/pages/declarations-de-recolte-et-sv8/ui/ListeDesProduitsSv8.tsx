import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { sv8ProduitGateway, type Sv8Produit } from '../../../entities/sv8-produit';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { BarreOutils, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_PRODUIT,
  QUESTION_SUPPRESSION_PRODUIT,
  SEUIL_PRODUITS_NOMBREUX,
  SUPPRESSION_REFUSEE_PRODUIT,
  VERBE_SUPPRESSION_PRODUIT,
  aucunProduitChoisi,
  basculerProduit,
  demandeConfirmationProduits,
  idProduit,
  libelleNombreProduits,
  produitsChoisisDansLOrdre,
  questionProduitsNombreux,
  trierProduits,
  type ModeProduitSv8,
} from '../model/liste-produits-sv8';

/**
 * Liste des produits SV8 (page `#/liste-des-produits-sv8`, fenêtre d'origine Liste des produits SV8 sur le modèle
 * Modele_Table_Mere), lot L10 — Déclarations de récolte et SV8. Sources : docs/specs/table_sv8_produit.md,
 * docs/origine/table_sv8_produit.md. Table Req_Table_SV8_PRODUIT (IDSV8_PRODUIT, CODE, LIBELLE) lue par le port de
 * l'entité SV8_PRODUIT ; la « Somme » est le nombre de produits affichés.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [DEC-R50] et [DEC-R54] BDD.Controle_Avant_Modifications(SV8_PRODUIT, …) : la procédure ne
 *   contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont la demande de mot de passe [COM-R6])
 *   et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour SV8_PRODUIT elle renvoie Vrai : la création et la
 *   suppression continuent. [COM-R1], [COM-R2], [COM-R6] : hors périmètre de cette page (DECISIONS.md).
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent (DEC-30) ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * À reprendre :
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-produits-sv8';
const FICHE = 'liste-des-produits-sv8-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_PRODUIT, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionProduitsNombreux(SEUIL_PRODUITS_NOMBREUX), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_PRODUIT, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_PRODUIT} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreProduits(nombre: number): string {
  return libelleNombreProduits(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: Sv8Produit;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneProduitSv8({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idProduit(ligne);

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
      <td className="table__num">{texte(ligne.IDSV8_PRODUIT)}</td>
      <td>
        <strong>{texte(ligne.CODE)}</strong>
      </td>
      <td>{texte(ligne.LIBELLE)}</td>
    </tr>
  );
}

export default function ListeDesProduitsSv8() {
  const port = useGateway(sv8ProduitGateway);
  const [lignes, setLignes] = useState<Sv8Produit[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeProduitSv8; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const affichees = gardees === null ? lignes : lignes.filter((ligne) => gardees.includes(idProduit(ligne) ?? -1));
  const choisies = produitsChoisisDansLOrdre(affichees, selection);

  /** Origine (RAD_AFFICHE) : exécution de Req_Table_SV8_PRODUIT. */
  async function charger() {
    try {
      setLignes(trierProduits(await port.list()));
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
    setSelection((courante) => basculerProduit(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idProduit).filter((id): id is number => id !== undefined));
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une fiche
   * déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: ModeProduitSv8, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [DEC-R51] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [DEC-R52] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeProduitSv8) {
    if (aucunProduitChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_PRODUIT, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationProduits(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; Règle d'origine : [DEC-R50] sans effet pour SV8_PRODUIT (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide).
   * Règle d'origine : [DEC-R53] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours » ;
   * sinon la question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucunProduitChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_PRODUIT, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : Règle d'origine : [DEC-R54] le contrôle avant suppression renvoie Vrai pour SV8_PRODUIT ;
   * chaque ligne choisie est supprimée ; au premier refus (produit rattaché à une zone viticole, à un volume SV8…),
   * message d'origine et arrêt (`sortir`) ; la liste est relue (RAD_AFFICHE).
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_PRODUIT} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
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
        <span aria-current="page">Liste des produits SV8</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des produits SV8</h1>
          <p className="page-subtitle">Produits SV8 : code, libellé et zones viticoles de rattachement.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-produits-sv8">
        <CarteEnTete>
          <CarteTitre id="t-liste-produits-sv8">Produits SV8</CarteTitre>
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
            <caption>Produits SV8 (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                {/* Libellé d'origine « Identifiant de SV8_PRODUIT » : colonne IDSV8_PRODUIT. */}
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant du produit SV8
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idProduit(ligne);
                return (
                  <LigneProduitSv8
                    key={texte(ligne.IDSV8_PRODUIT)}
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
        {affichees.length === 0 && <Vide>Aucun produit SV8 à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste des produits SV8" messages={MESSAGES} />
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
          {/* Question d'origine (Ouvre_Fiche), affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionProduitsNombreux(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION_PRODUIT}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION_PRODUIT}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION_PRODUIT}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
