import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { emailingEnteteGateway, type EmailingEntete } from '../../../entities/emailing-entete';
import { useGateway } from '../../../shared/di';
import { DialogueCourant, fermer, ouvrir, useDialogues } from '../../../shared/router';
import FicheEnvoiDeCourriel from './FicheEnvoiDeCourriel';
import {
  BarreOutils,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  CelluleTitre,
  Espace,
  GroupePuces,
  Icone,
  MenuDeroulant,
  Montant,
  Point,
  PuceFiltre,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, FilArianePage, Message, MessagesEcran, QuestionOuiNon, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  MESSAGE_AUCUNE_LIGNE,
  MESSAGE_SUPPRESSION_REFUSEE,
  QUESTION_SUPPRESSION,
  SEUIL_SELECTION_LONGUE,
  basculerSelection,
  demandeConfirmationSelectionLongue,
  filtrerEnvois,
  questionSelectionLongue,
  selectionDansLOrdre,
  tonStatut,
  trierEnvois,
  type FiltreStatut,
} from '../model/liste-envois-courriels';

/**
 * Écran d'origine Liste des envois de courriels (`liste-des-envois-de-courriels`), lot L9 — Courriers et liens.
 * Sources : docs/maquettes/table_emailing_entete.html, docs/origine/table_emailing_entete.md
 * (Ouvre_Fiche, Supprimer, Garder, ToutVoir, BtnOK).
 *
 * Règle d'origine : [COU-R1] BDD.Controle_Avant_Modifications(EMAILING_ENTETE, …, 1) renvoie toujours Vrai pour
 *   cette table (docs/origine/procedures.md : seules PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES sont
 *   contrôlées) : « Nouveau » ouvre la fiche.
 * Règle d'origine : [COU-R5] le contrôle (…, 3) est Vrai pour cette table : la suppression continue.
 * [COM-R1], [COM-R2], [COM-R6] : hors périmètre (DECISIONS.md).
 * [COM-R3], [COM-R4], [COM-R5], [COM-R7] : lecture des paramètres par le socle (DEC-13), pas faite par l'écran.
 * [COM-R8] : fenêtres MDI, sans objet (DEC-30). [COM-R9], [COM-R10] : contrôle de version du serveur (DEC-26).
 * Ouverture de la fiche (Ouvre_Fiche → `MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : la fiche s'ouvre
 * au-dessus de la liste, qui reste affichée derrière elle comme la fenêtre fille d'origine ; elle est ouverte par
 * `ouvrir` (mode et identifiants choisis en valeurs, `Genere_Filtre(Vrai)`) et affichée par la liste, sa route
 * n'étant pas une route de dialogue du cadre. Une fiche déjà ouverte est gardée (« OU_Active ») ; à sa fermeture,
 * la liste est relue (`Set_Refresh_Sur_Focus`).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué.
 */

const FICHE = 'fiche-envoi-de-courriel';
const OUVERTURE_EN_SELECTION = false;

type ModeFiche = 'Modif' | 'Visu';
type ModeOuverture = ModeFiche | 'Création';
type Ton = 'info' | 'succes' | 'erreur';

const FILTRES: Array<{ valeur: FiltreStatut; libelle: string }> = [
  { valeur: 'tous', libelle: 'Tous' },
  { valeur: 'envoyes', libelle: 'Envoyés' },
  { valeur: 'attente', libelle: 'En attente' },
  { valeur: 'erreur', libelle: 'En erreur' },
];

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_AUCUNE_LIGNE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionSelectionLongue(SEUIL_SELECTION_LONGUE), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Information', texte: MESSAGE_SUPPRESSION_REFUSEE, contexte: 'Supprimer (Suppr) · refus de la base' },
];

function idDe(ligne: EmailingEntete): number | undefined {
  return ligne.IDEMAILING_ENTETE === undefined ? undefined : Number(ligne.IDEMAILING_ENTETE);
}

function ligneAccuse(demande: boolean | undefined) {
  return demande ? (
    <Badge ton="info">
      <Point />
      Accusé demandé
    </Badge>
  ) : (
    <Badge>Pas d'accusé demandé</Badge>
  );
}

function celluleStatut(statut: string | undefined) {
  const ton = tonStatut(statut);
  if (!statut) return <Badge ton="alerte">En attente</Badge>;
  return (
    <Badge ton={ton}>
      <Point />
      {statut}
    </Badge>
  );
}

export default function ListeDesEnvoisDeCourriels() {
  const envois = useGateway(emailingEnteteGateway);
  const [lignes, setLignes] = useState<EmailingEntete[]>([]);
  const [selection, setSelection] = useState<number[]>([]);
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [statut, setStatut] = useState<FiltreStatut>('tous');
  const [questionLongue, setQuestionLongue] = useState<ModeFiche | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const [prete, setPrete] = useState(false);
  const [premiere, setPremiere] = useState(true);
  const dialogues = useDialogues();
  const fiche = dialogues.find((ouvert) => ouvert.route === FICHE);

  const gardees_ = gardees === null ? lignes : lignes.filter((ligne) => gardees.includes(Number(ligne.IDEMAILING_ENTETE)));
  const affichees = filtrerEnvois(gardees_, recherche, statut);
  const choisies = selectionDansLOrdre(affichees, selection, idDe);

  async function charger() {
    try {
      const trouvees = trierEnvois(await envois.list());
      setLignes(trouvees);
      // Déduction : comme une table WinDev, la première ligne est choisie à l'ouverture.
      if (premiere && trouvees.length > 0) {
        const id = idDe(trouvees[0]);
        if (id !== undefined) setSelection([id]);
      }
      setPremiere(false);
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  function choisir(event: { ctrlKey: boolean; metaKey: boolean }, id: number | undefined) {
    if (id === undefined) return;
    setSelection((courante) => basculerSelection(courante, id, event.ctrlKey || event.metaKey));
  }

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>, id: number | undefined) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    choisir(event, id);
  }

  /** Fiche ouverte au-dessus de la liste ; déjà ouverte, elle est gardée ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModeOuverture, ids: number[]) {
    if (fiche !== undefined) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids: ids.map(String).join('|') }, () => void charger());
  }

  /** Origine (Ouvre_Fiche « Création ») ; [COU-R1] sans effet pour EMAILING_ENTETE (voir l'en-tête). */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    afficherFiche('Création', []);
  }

  /** Règles d'origine : [COU-R2] aucune ligne → message ; [COU-R3] 1000 lignes ou plus → question. */
  function ouvrirSelection(mode: ModeFiche) {
    if (choisies.length === 0) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationSelectionLongue(choisies.length)) {
      setQuestionLongue(mode);
      return;
    }
    afficherFiche(mode, choisies);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Modif');
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Visu');
  }

  /** Règle d'origine : [COU-R4] liste vide : rien ; aucune ligne choisie : message ; sinon question. */
  function supprimer() {
    if (affichees.length === 0) return;
    if (choisies.length === 0) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /** Règle d'origine : [COU-R5] suppression ligne par ligne ; au premier refus, message et arrêt ; liste relue. */
  async function confirmerSuppression() {
    const ids = suppression ?? [];
    setSuppression(null);
    for (const id of ids) {
      try {
        await envois.remove(String(id));
      } catch (cause) {
        setAvis({ texte: `${MESSAGE_SUPPRESSION_REFUSEE} ${(cause as Error).message}`, ton: 'erreur' });
        await charger();
        return;
      }
    }
    setSelection([]);
    await charger();
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : seules les lignes choisies restent affichées jusqu'à « Tout Voir ». */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
  }

  /** Origine (ToutVoir) : filtre levé, recherche vidée, liste relue. */
  function toutVoir() {
    setGardees(null);
    setSaisieRecherche('');
    setRecherche('');
    setStatut('tous');
    void charger();
  }

  function selectionner() {
    if (choisies.length === 0) return;
    fermer(choisies.join('|'));
  }

  if (!prete) return <div aria-busy="true" />;

  const titreQuestion = questionLongue === 'Visu' ? 'Consulter' : 'Modifier (Ctrl+M)';

  /** Origine (Fermer, ferme(MaFenêtre)) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (fiche !== undefined) fermer();
    fermer();
  }

  return (
    <>
    {fiche && (
      <DialogueCourant.Provider value={fiche.valeurs}>
        <FicheEnvoiDeCourriel />
      </DialogueCourant.Provider>
    )}
    <div data-page="liste-des-envois-de-courriels">
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Liste des envois de courriels' }]} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des envois de courriels</h1>
          <p className="page-subtitle">Envois groupés de courriels aux apporteurs et à leurs contacts : date et heure, objet, corps du message, accusé de lecture et statut d'envoi.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte data-page="liste-des-envois-de-courriels" aria-labelledby="t-liste">
        <CarteEnTete>
          <Icone nom="transfer" grande />
          <CarteTitre id="t-liste">Envois de courriels</CarteTitre>
          <Badge>{`${formatNombre(affichees.length)} envois affichés`}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher et filtrer les envois">
          <Saisie
            className="search"
            type="search"
            id="em-recherche"
            aria-label="Rechercher un envoi par libellé ou objet"
            placeholder="Libellé ou objet du courriel"
            value={saisieRecherche}
            onChange={(event) => setSaisieRecherche(event.target.value)}
          />
          <GroupePuces role="group" aria-label="Filtrer par statut d'envoi">
            {FILTRES.map((filtre) => (
              <PuceFiltre key={filtre.valeur} actif={statut === filtre.valeur} onClick={() => setStatut(filtre.valeur)}>
                {filtre.libelle}
              </PuceFiltre>
            ))}
          </GroupePuces>
          <Bouton variante="fantome" taille="petit" onClick={() => setRecherche(saisieRecherche)}>
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <a className="btn btn--small" href={`#/${FICHE}`} aria-keyshortcuts="Insert" onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href={`#/${FICHE}`} aria-keyshortcuts="Control+M" onClick={modifier}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href={`#/${FICHE}`} onClick={consulter}>
            <Icone nom="file" />
            Consulter
          </a>
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          {/* Menu de la maquette déplié à l'ouverture : ses entrées restent des boutons directs (DECISIONS.md, L0). */}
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
            <caption>Envois de courriels, du plus récent au plus ancien (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span>Libellé</span>
                  <br />
                  <small>
                    <span>Date</span> · <span>Heure</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Objet du courriel</span>
                  <br />
                  <small>Corps du courriel (début)</small>
                </th>
                <th scope="col">
                  Accusé de lecture
                </th>
                <th scope="col">
                  Statut
                </th>
                <th scope="col" className="table__num">
                  Identifiant
                </th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idDe(ligne);
                const choisie = id !== undefined && selection.includes(id);
                return (
                  <tr key={id} className={choisie ? 'is-selected' : undefined} aria-selected={choisie} tabIndex={0} onClick={(event) => choisir(event, id)} onKeyDown={(event) => auClavier(event, id)}>
                    <td>
                      <CelluleTitre>
                        <Icone nom="transfer" />
                        <span>
                          <strong>{ligne.LIBELLE ?? ''}</strong>
                          <small>
                            <span>{formatDate(ligne.DATE)}</span> · <span>{ligne.HEURE ?? ''}</span>
                          </small>
                        </span>
                      </CelluleTitre>
                    </td>
                    <td>
                      <span>{ligne.OBJETDUMAIL ?? ''}</span>
                      <br />
                      <small className="muted">
                        {ligne.CORPSDUMAIL ?? ''}
                      </small>
                    </td>
                    <td>{ligneAccuse(ligne.DEMANDEACCUSEDELECTURE)}</td>
                    <td>{celluleStatut(ligne.STATUTENVOI)}</td>
                    <td className="table__num muted">
                      {id ?? ''}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
      </Carte>
      <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>{`${formatNombre(affichees.length)} envois`}</Montant>
        <Espace />
        <BoutonSelectionner visible={OUVERTURE_EN_SELECTION} onClick={selectionner} />
        <Bouton onClick={fermerLaListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {questionLongue && (
        <Dialogue
          titre={titreQuestion}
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
                  const mode = questionLongue;
                  setQuestionLongue(null);
                  afficherFiche(mode, choisies);
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          <Message texte={questionSelectionLongue(choisies.length)} ton="info" />
        </Dialogue>
      )}
      {suppression && <QuestionOuiNon danger question={QUESTION_SUPPRESSION} onNon={() => setSuppression(null)} onOui={() => void confirmerSuppression()} />}
    </div>
    </>
  );
}
