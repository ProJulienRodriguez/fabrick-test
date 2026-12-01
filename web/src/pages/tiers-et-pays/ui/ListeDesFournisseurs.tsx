import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { fournisseursGateway, type Fournisseurs } from '../../../entities/fournisseurs';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, Pagination, formatNombre, type MessageDocumente } from '../../../shared/ui';
import { fournisseursChoisisDansLOrdre, idFournisseur, trierFournisseurs, type ModeFournisseur } from '../model/liste-fournisseurs';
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
  pageDePays,
  questionPaysNombreux,
} from '../model/liste-pays';

/**
 * Liste des fournisseurs (page `#/liste-des-fournisseurs`, fenêtre d'origine Liste des fournisseurs sur le modèle Modele_Table_Mere),
 * lot L7 — Tiers et pays. Sources : docs/origine/table_fournisseurs.md (Ouvre_Fiche, Supprimer, Garder, ToutVoir).
 * Même code que la liste des courtiers. La « Somme » est le nombre de fournisseurs affichés. FOURNISSEURS appartient au
 * module `referentiel` : lecture et écriture passent par le port de l'entité `fournisseurs` (CRUD générique, décision L7).
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [TIE-R1] Ouvre_Fiche « Création », BDD.Controle_Avant_Modifications(FOURNISSEURS, "", 1) : la procédure
 *   ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont [COM-R6]) et PREFACTURES_ENTETES
 *   (docs/origine/procedures.md) ; pour FOURNISSEURS elle renvoie Vrai : la fiche s'ouvre.
 * - Règle d'origine : [TIE-R5] Supprimer, confirmation puis Controle_Avant_Modifications(…, 3) : Vrai pour FOURNISSEURS.
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-fournisseurs';
const FICHE = 'liste-des-fournisseurs-fiche';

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
  ligne: Fournisseurs;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneFournisseur({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idFournisseur(ligne);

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
      <td className="table__num">{texte(ligne.IDFOURNISSEURS)}</td>
      <td>
        <strong>{texte(ligne.CODE_FOURNISSEUR)}</strong>
      </td>
      <td>{texte(ligne.RAISON_SOCIALE)}</td>
      <td>{texte(ligne.NOM)}</td>
      <td>{texte(ligne.PRENOM)}</td>
      <td>{texte(ligne.ADRESSE1)}</td>
      <td>{texte(ligne.ADRESSE2)}</td>
      <td>{texte(ligne.CODEPOSTAL)}</td>
      <td>{texte(ligne.VILLE)}</td>
      <td>{texte(ligne.TELEPHONE1)}</td>
      <td>{texte(ligne.TELEPHONE2)}</td>
      <td>{texte(ligne.TELEPHONEPORTABLEE)}</td>
      <td>{texte(ligne.TELECOPIEE)}</td>
      <td>{texte(ligne.ADRESSEEMAIL)}</td>
      <td>{texte(ligne.ADRESSESITE)}</td>
    </tr>
  );
}

export default function ListeDesFournisseurs() {
  const port = useGateway(fournisseursGateway);
  const [lignes, setLignes] = useState<Fournisseurs[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeFournisseur; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** La page ne s'annonce (`data-page`) qu'une fois ses lignes lues. */
  const [prete, setPrete] = useState(false);
  const [rangPage, setRangPage] = useState(0);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const gardeesSet = gardees === null ? null : new Set(gardees);
  const affichees = gardeesSet === null ? lignes : lignes.filter((ligne) => gardeesSet.has(idFournisseur(ligne) ?? -1));
  const choisis = fournisseursChoisisDansLOrdre(affichees, selection);
  const selectionSet = new Set(selection);
  const pagination = pageDePays(affichees, rangPage);
  const debut = affichees.length === 0 ? 0 : pagination.page * PAYS_PAR_PAGE + 1;
  const fin = pagination.page * PAYS_PAR_PAGE + pagination.lignes.length;

  async function charger() {
    try {
      setLignes(trierFournisseurs(await port.list()));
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
    setSelection(affichees.map(idFournisseur).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModeFournisseur, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [TIE-R2] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [TIE-R3] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeFournisseur) {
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

  /** Origine (Ouvre_Fiche « Création ») ; [TIE-R1] sans effet pour FOURNISSEURS (voir l'en-tête). */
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
   * Origine (Supprimer) : table vide, rien (EstVide) ; [TIE-R4] aucune ligne → message ; sinon la question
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

  /** Réponse « Supprimer » : [TIE-R5] contrôle avant suppression Vrai pour FOURNISSEURS ; au premier refus, message d'origine et arrêt. */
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
  const libelleNombre = `${nombre} fournisseur${affichees.length > 1 ? 's' : ''}`;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des fournisseurs</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des fournisseurs</h1>
          <p className="page-subtitle">Fournisseurs : code, raison sociale et coordonnées.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-fournisseurs">
        <CarteEnTete>
          <CarteTitre id="t-liste-fournisseurs">Fournisseurs</CarteTitre>
          <Badge>{`${libelleNombre} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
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
            <caption>Fournisseurs (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de FOURNISSEURS
                </th>
                <th scope="col">Code</th>
                <th scope="col">Raison sociale</th>
                <th scope="col">Nom</th>
                <th scope="col">Prénom</th>
                <th scope="col">Adresse1</th>
                <th scope="col">Adresse2</th>
                <th scope="col">Code Postal</th>
                <th scope="col">Ville</th>
                <th scope="col">Téléphone 1</th>
                <th scope="col">Téléphone 2</th>
                <th scope="col">Téléphone Portable</th>
                <th scope="col">Télécopie</th>
                <th scope="col">EMail</th>
                <th scope="col">Site internet</th>
              </tr>
            </thead>
            <tbody>
              {pagination.lignes.map((ligne) => {
                const id = idFournisseur(ligne);
                return (
                  <LigneFournisseur
                    key={texte(ligne.IDFOURNISSEURS)}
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
        {affichees.length === 0 && <Vide>Aucun fournisseur à afficher.</Vide>}
        <Pagination
          debut={debut}
          fin={fin}
          total={affichees.length}
          onPrecedent={() => setRangPage(pagination.page - 1)}
          onSuivant={() => setRangPage(pagination.page + 1)}
        />
      </Carte>
      <MessagesEcran titre="Messages de la liste des fournisseurs" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{libelleNombre}</strong>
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
