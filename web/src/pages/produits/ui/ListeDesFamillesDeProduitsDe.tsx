import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import './liste-des-familles-produits.css';
import { famillesProduitsPaiementGateway, type FamillesProduitsPaiement } from '../../../entities/familles-produits-paiement';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { BarreOutils, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_FAMILLE_PRODUIT_PAIEMENT,
  QUESTION_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT,
  SEUIL_FAMILLES_PRODUIT_PAIEMENT_NOMBREUSES,
  SUPPRESSION_REFUSEE_FAMILLE_PRODUIT_PAIEMENT,
  VERBE_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT,
  aucuneFamilleProduitPaiementChoisie,
  basculerFamilleProduitPaiement,
  demandeConfirmationFamillesProduitPaiement,
  famillesProduitPaiementChoisiesDansLOrdre,
  idFamilleProduitPaiement,
  libelleNombreFamillesProduitPaiement,
  questionFamillesProduitPaiementNombreuses,
  trierFamillesProduitPaiement,
  type ModeFamilleProduitPaiement,
} from '../model/liste-familles-produits-paiement';

/**
 * Liste des familles de produits de paiement (page `#/liste-des-familles-de-produits-de`, modèle Modele_Table_Mere),
 * lot L14 — Produits. Lignes de FAMILLES_PRODUITS_PAIEMENT lues par le port de l'entité familles-produits-paiement ;
 * la « Somme » est le nombre de familles affichées.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [PRO-R27] Ouvre_Fiche « Création » : BDD.Controle_Avant_Modifications(FAMILLES_PRODUITS_PAIEMENT, "", 1)
 *   ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour
 *   cette table elle renvoie Vrai : la fiche s'ouvre toujours.
 * - [COM-R1], [COM-R2], [COM-R6] : contrôles des transferts d'apports (APPORT_TRANSFERT) et mot de passe, hors
 *   périmètre de cette table (DECISIONS.md).
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9] à [COM-R22] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-familles-de-produits-de';
const FICHE = 'liste-des-familles-de-produits-de-fiche';

/** Ouverture en sélection : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_FAMILLE_PRODUIT_PAIEMENT, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  {
    nature: 'Question',
    texte: questionFamillesProduitPaiementNombreuses(SEUIL_FAMILLES_PRODUIT_PAIEMENT_NOMBREUSES),
    contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus',
  },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_FAMILLE_PRODUIT_PAIEMENT} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreFamillesProduitPaiement(nombre: number): string {
  return libelleNombreFamillesProduitPaiement(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: FamillesProduitsPaiement;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/**
 * Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic
 * pour consulter. Mémorisée : un changement de sélection ne redessine que les lignes dont l'état change.
 */
const LigneFamilleProduitPaiement = memo(function LigneFamilleProduitPaiement({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idFamilleProduitPaiement(ligne);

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
      <td className="table__num">{texte(ligne.IDFAMILLES_PRODUITS_PAIEMENT)}</td>
      <td>
        <strong>{texte(ligne.CODE_FAMILLE)}</strong>
      </td>
      <td>{texte(ligne.LIBELLE)}</td>
      <td>{texte(ligne.NUM_CPT_ADH)}</td>
      <td>{texte(ligne.NUM_CPT_NADH)}</td>
      <td>{texte(ligne.SECTION_ANALYTIQUE_ADH)}</td>
      <td>{texte(ligne.SECTION_ANALYTIQUE_NADH)}</td>
    </tr>
  );
});

export default function ListeDesFamillesDeProduitsDe() {
  const port = useGateway(famillesProduitsPaiementGateway);
  const [lignes, setLignes] = useState<FamillesProduitsPaiement[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeFamilleProduitPaiement; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** La page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const affichees = useMemo(() => {
    if (gardees === null) return lignes;
    const ensemble = new Set(gardees);
    return lignes.filter((ligne) => ensemble.has(idFamilleProduitPaiement(ligne) ?? -1));
  }, [lignes, gardees]);
  const ensembleChoisi = useMemo(() => new Set(selection), [selection]);
  const choisies = useMemo(() => famillesProduitPaiementChoisiesDansLOrdre(affichees, ensembleChoisi), [affichees, ensembleChoisi]);

  async function charger() {
    try {
      setLignes(trierFamillesProduitPaiement(await port.list()));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  const choisir = useCallback((id: number, ajout: boolean) => {
    setSelection((courante) => basculerFamilleProduitPaiement(courante, id, ajout));
  }, []);

  /** Ctrl+A : toutes les lignes affichées sont choisies. */
  function toutChoisir() {
    setSelection(affichees.map(idFamilleProduitPaiement).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModeFamilleProduitPaiement, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [PRO-R28] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [PRO-R29] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête.
   */
  function ouvrirSelection(mode: ModeFamilleProduitPaiement) {
    if (aucuneFamilleProduitPaiementChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_FAMILLE_PRODUIT_PAIEMENT, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationFamillesProduitPaiement(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [PRO-R27] sans effet pour FAMILLES_PRODUITS_PAIEMENT (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [PRO-R30] aucune ligne → message ; sinon
   * [PRO-R31] la question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucuneFamilleProduitPaiementChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_FAMILLE_PRODUIT_PAIEMENT, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : [PRO-R31] le contrôle avant suppression renvoie Vrai pour cette table ; chaque ligne
   * choisie est supprimée ; au premier refus (famille utilisée), message d'origine et arrêt ; la liste est relue.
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_FAMILLE_PRODUIT_PAIEMENT} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : la liste est relancée sur les seules lignes choisies, jusqu'à « Tout Voir ». */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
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

  /** Origine (Fermer) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  /** Rappels stables passés aux lignes mémorisées : ils appellent la version courante des actions. */
  const actionsLigne = useRef({ toutChoisir, consulterLaLigne });
  actionsLigne.current = { toutChoisir, consulterLaLigne };
  const toutChoisirDepuisLigne = useCallback(() => actionsLigne.current.toutChoisir(), []);
  const consulterDepuisLigne = useCallback((id: number) => actionsLigne.current.consulterLaLigne(id), []);

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des familles de produits de paiement</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des familles de produits de paiement</h1>
          <p className="page-subtitle">Familles de produits de paiement : code, libellé, comptes et sections analytiques.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-familles-produits-paiement">
        <CarteEnTete>
          <CarteTitre id="t-liste-familles-produits-paiement">Familles de produits de paiement</CarteTitre>
          <Badge>{`${nombreFamillesProduitPaiement(affichees.length)} ${affichees.length > 1 ? 'affichées' : 'affichée'}`}</Badge>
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
            <caption>Familles de produits de paiement (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de FAMILLES_PRODUITS
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col">N° compte pour adhérent</th>
                <th scope="col">N° compte pour non adhérent</th>
                <th scope="col">Section analytique pour adhérent</th>
                <th scope="col">Section analytique pour non adhérent</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idFamilleProduitPaiement(ligne);
                return (
                  <LigneFamilleProduitPaiement
                    key={texte(ligne.IDFAMILLES_PRODUITS_PAIEMENT)}
                    ligne={ligne}
                    choisie={id !== undefined && ensembleChoisi.has(id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisirDepuisLigne}
                    onConsulter={consulterDepuisLigne}
                  />
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucune famille de produits de paiement à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste des familles de produits de paiement" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreFamillesProduitPaiement(affichees.length)}</strong>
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
          <Message texte={questionFamillesProduitPaiementNombreuses(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION_FAMILLE_PRODUIT_PAIEMENT}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
