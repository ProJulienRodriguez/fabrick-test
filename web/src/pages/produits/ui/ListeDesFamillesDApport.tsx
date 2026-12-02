import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import './liste-des-familles-d-apport.css';
import { apportFamilleGateway, type ApportFamille } from '../../../entities/apport-famille';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { BarreOutils, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_FAMILLE,
  QUESTION_SUPPRESSION_FAMILLE,
  SEUIL_FAMILLES_NOMBREUSES,
  SUPPRESSION_REFUSEE_FAMILLE,
  VERBE_SUPPRESSION_FAMILLE,
  aucuneFamilleChoisie,
  basculerFamille,
  demandeConfirmationFamilles,
  famillesChoisiesDansLOrdre,
  idFamille,
  libelleNombreFamilles,
  questionFamillesNombreuses,
  trierFamilles,
  type ModeFamille,
} from '../model/liste-familles-apport';

/**
 * Liste des familles d'apport (page `#/liste-des-familles-d-apport`, fenêtre d'origine Liste des familles d'apport sur le
 * modèle Modele_Table_Mere), lot L14 — Produits. Lignes de APPORT_FAMILLE lues par le port de l'entité
 * apport-famille ; la « Somme » est le nombre de familles affichées.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [PRO-R17] Ouvre_Fiche « Création » : BDD.Controle_Avant_Modifications(APPORT_FAMILLE, "", 1) ne
 *   contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour
 *   APPORT_FAMILLE elle renvoie Vrai : la fiche s'ouvre toujours.
 * - [COM-R1], [COM-R2], [COM-R6] : contrôles des transferts d'apports (APPORT_TRANSFERT) et mot de passe, hors
 *   périmètre de cette table (DECISIONS.md).
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-familles-d-apport';
const FICHE = 'liste-des-familles-d-apport-fiche';

/** Ouverture en sélection : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_FAMILLE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionFamillesNombreuses(SEUIL_FAMILLES_NOMBREUSES), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_FAMILLE, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_FAMILLE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function ouiNon(valeur: unknown): string {
  return valeur === true ? 'Oui' : 'Non';
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreFamilles(nombre: number): string {
  return libelleNombreFamilles(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: ApportFamille;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/**
 * Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic
 * pour consulter. Mémorisée : un changement de sélection ne redessine que les lignes dont l'état change (liste de plus de
 * 1 000 familles sur 13 colonnes).
 */
const LigneFamilleApport = memo(function LigneFamilleApport({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idFamille(ligne);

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
      <td className="table__num">{texte(ligne.IDAPPORT_FAMILLE)}</td>
      <td>
        <strong>{texte(ligne.CODE)}</strong>
      </td>
      <td>{texte(ligne.LIBELLE)}</td>
      <td>{ouiNon(ligne.CVOL)}</td>
      <td>{ouiNon(ligne.CDEG)}</td>
      <td>{ouiNon(ligne.CALC)}</td>
      <td>{texte(ligne.APURATION)}</td>
      <td>{ouiNon(ligne.ABRUT)}</td>
      <td>{ouiNon(ligne.ATARE)}</td>
      <td>{ouiNon(ligne.ANET)}</td>
      <td>{ouiNon(ligne.AVOL)}</td>
      <td>{ouiNon(ligne.ADEGRE)}</td>
      <td>{ouiNon(ligne.AALC)}</td>
    </tr>
  );
});

export default function ListeDesFamillesDApport() {
  const port = useGateway(apportFamilleGateway);
  const [lignes, setLignes] = useState<ApportFamille[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeFamille; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** La page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const affichees = useMemo(() => {
    if (gardees === null) return lignes;
    const ensemble = new Set(gardees);
    return lignes.filter((ligne) => ensemble.has(idFamille(ligne) ?? -1));
  }, [lignes, gardees]);
  const ensembleChoisi = useMemo(() => new Set(selection), [selection]);
  const choisies = useMemo(() => famillesChoisiesDansLOrdre(affichees, ensembleChoisi), [affichees, ensembleChoisi]);

  async function charger() {
    try {
      setLignes(trierFamilles(await port.list()));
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
    setSelection((courante) => basculerFamille(courante, id, ajout));
  }, []);

  /** Ctrl+A : toutes les lignes affichées sont choisies. */
  function toutChoisir() {
    setSelection(affichees.map(idFamille).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModeFamille, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [PRO-R18] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [PRO-R19] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête.
   */
  function ouvrirSelection(mode: ModeFamille) {
    if (aucuneFamilleChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_FAMILLE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationFamilles(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [PRO-R17] sans effet pour APPORT_FAMILLE (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [PRO-R20] aucune ligne → message ; sinon la
   * question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucuneFamilleChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_FAMILLE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : [PRO-R21] le contrôle avant suppression renvoie Vrai pour APPORT_FAMILLE ; chaque ligne
   * choisie est supprimée ; au premier refus (famille utilisée par un type d'apport), message d'origine et arrêt ;
   * la liste est relue.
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_FAMILLE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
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
        <span aria-current="page">Liste des familles d'apport</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des familles d'apport</h1>
          <p className="page-subtitle">Familles d'apport : mode d'apuration du contrat et indicateurs de contrat et d'apport.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-familles">
        <CarteEnTete>
          <CarteTitre id="t-liste-familles">Familles d'apport</CarteTitre>
          <Badge>{`${nombreFamilles(affichees.length)} ${affichees.length > 1 ? 'affichées' : 'affichée'}`}</Badge>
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
            <caption>Familles d'apport (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de APPORT_FAMILLE
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col">Contrat- Volume</th>
                <th scope="col">Contrat- Degré</th>
                <th scope="col">Contrat- Alcool</th>
                <th scope="col">Apuration</th>
                <th scope="col">Apport brut</th>
                <th scope="col">Apport Tare</th>
                <th scope="col">Apport Net</th>
                <th scope="col">Apport volume</th>
                <th scope="col">Apport degré</th>
                <th scope="col">Apport alcool</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idFamille(ligne);
                return (
                  <LigneFamilleApport
                    key={texte(ligne.IDAPPORT_FAMILLE)}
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
        {affichees.length === 0 && <Vide>Aucune famille d'apport à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste des familles d'apport" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreFamilles(affichees.length)}</strong>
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
          <Message texte={questionFamillesNombreuses(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION_FAMILLE}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION_FAMILLE}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION_FAMILLE}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
