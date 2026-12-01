import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { partsCodemvtGateway, type PartsCodemvt } from '../../../entities/parts-codemvt';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { BarreOutils, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE,
  QUESTION_SUPPRESSION,
  SEUIL_OUVERTURE_LONGUE,
  SUPPRESSION_REFUSEE,
  VERBE_SUPPRESSION,
  basculerChoix,
  choisisDansLOrdre,
  deciderOuverture,
  idCodeMouvement,
  libelleNombreCodes,
  questionOuvertureLongue,
  trierCodesMouvements,
  type ModeCodeMouvement,
} from '../model/codes-mouvements';

/**
 * Liste des codes mouvements (page `#/liste-des-codes-mouvements`, fenêtre d'origine Liste des codes mouvements sur le modèle
 * Modele_Table_Mere), lot L11 — Parts sociales. Sources : docs/specs/table_parts_codemvt.md,
 * docs/origine/table_parts_codemvt.md. Table Req_Table_PARTS_CODEMVT (IDPARTS_CODEMVT, CODE, LIBELLE, SENS,
 * CONTREPARTIE) lue par le port de l'entité PARTS_CODEMVT ; la « Somme » est le nombre de codes affichés.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [PS-R18] Ouvre_Fiche("Création") : BDD.Controle_Avant_Modifications(PARTS_CODEMVT, "", 1)
 *   ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES, et bDemandePassWord reste faux
 *   (docs/origine/procedures.md l. 42-144) : pour PARTS_CODEMVT elle renvoie Vrai, la fiche s'ouvre en création.
 * - Règle d'origine : [PS-R22] même procédure en suppression (…, 3) : Vrai pour cette table.
 * - [COM-R1] à [COM-R4], [COM-R6] : hors périmètre (DECISIONS.md, périmètre du lot L11, l. 908-912).
 * - [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - À reprendre : [COM-R9] [COM-R10] Bloque_Enregistrement : contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-codes-mouvements';
const FICHE = 'liste-des-codes-mouvements-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionOuvertureLongue(SEUIL_OUVERTURE_LONGUE), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreCodes(nombre: number): string {
  return libelleNombreCodes(nombre, formatNombre(nombre));
}

interface PropsLigne {
  ligne: PartsCodemvt;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneCodeMouvement({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idCodeMouvement(ligne);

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
      <td className="table__num">{texte(ligne.IDPARTS_CODEMVT)}</td>
      <td>
        <strong>{texte(ligne.CODE)}</strong>
      </td>
      <td>{texte(ligne.LIBELLE)}</td>
      <td>{texte(ligne.SENS)}</td>
      <td>{ligne.CONTREPARTIE ? <Badge ton="succes">Oui</Badge> : <Badge>Non</Badge>}</td>
    </tr>
  );
}

function EnTeteCodes() {
  return (
    <thead>
      <tr>
        <th scope="col" className="table__num" aria-sort="ascending">
          Identifiant de PARTS_CODEMVT
        </th>
        <th scope="col">Code</th>
        <th scope="col">Libellé</th>
        <th scope="col">Sens d'écriture par défaut (D/C)</th>
        <th scope="col">Contrepartie</th>
      </tr>
    </thead>
  );
}

export default function ListeDesCodesMouvements() {
  const port = useGateway(partsCodemvtGateway);
  const [lignes, setLignes] = useState<PartsCodemvt[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeCodeMouvement; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const affichees = gardees === null ? lignes : lignes.filter((ligne) => gardees.includes(idCodeMouvement(ligne) ?? -1));
  const choisies = choisisDansLOrdre(affichees, selection);

  /** Origine (RAD_AFFICHE) : exécution de Req_Table_PARTS_CODEMVT. */
  async function charger() {
    try {
      setLignes(trierCodesMouvements(await port.list()));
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
    setSelection((courante) => basculerChoix(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idCodeMouvement).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste (MDIOuvre_OU_Active) ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModeCodeMouvement, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu », table_parts_codemvt.md l. 435-492).
   * Règle d'origine : [PS-R19] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [PS-R20] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeCodeMouvement) {
    const decision = deciderOuverture(choisies.length);
    if (decision.nature === 'erreur') {
      setAvis({ texte: decision.message, ton: 'erreur' });
      return;
    }
    if (decision.nature === 'question') {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [PS-R18] sans effet pour PARTS_CODEMVT (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste », table_parts_codemvt.md l. 546-579) : table vide, rien (EstVide) ;
   * Règle d'origine : [PS-R21] aucune ligne → « Aucune ligne sélectionnée dans la liste en cours » ;
   * sinon la question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (choisies.length === 0) {
      setAvis({ texte: AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : Règle d'origine : [PS-R22] le contrôle avant suppression (…, 3) renvoie Vrai pour
   * PARTS_CODEMVT ; chaque ligne choisie est supprimée ; au premier refus (code porté par un mouvement : clé
   * étrangère), message d'origine et arrêt (`sortir`, l. 601-603) ; la liste est relue (RAD_AFFICHE).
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → impression de la table) : impression de la page, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : seules les lignes choisies restent affichées ; sans choix, rien (pas de message d'origine). */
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

  /** Origine (Fermer) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des codes mouvements</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des codes mouvements</h1>
          <p className="page-subtitle">Codes des mouvements de parts sociales : sens d'écriture par défaut (débit ou crédit) et contrepartie.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-codes">
        <CarteEnTete>
          <CarteTitre id="t-liste-codes">Codes mouvements</CarteTitre>
          <Badge>{`${nombreCodes(affichees.length)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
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
            <caption>Codes mouvements (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <EnTeteCodes />
            <tbody>
              {affichees.map((ligne) => {
                const id = idCodeMouvement(ligne);
                return (
                  <LigneCodeMouvement
                    key={texte(ligne.IDPARTS_CODEMVT)}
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
        {affichees.length === 0 && <Vide>Aucun code mouvement à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste des codes mouvements" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreCodes(affichees.length)}</strong>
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
          {/* Question d'origine (Ouvre_Fiche l. 453), affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionOuvertureLongue(questionLongue.ids.length)} ton="avertissement" />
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
