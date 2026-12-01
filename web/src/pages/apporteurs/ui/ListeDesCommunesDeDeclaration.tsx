import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { vitiCommunesGateway, type VitiCommunes } from '../../../entities/viti-communes';
import { vitiRecettesDouanesGateway } from '../../../entities/viti-recettes-douanes';
import { vitiServicesGateway } from '../../../entities/viti-services';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Case, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, Pagination, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_COMMUNE,
  COMMUNES_PAR_PAGE,
  QUESTION_SUPPRESSION_COMMUNE,
  SEUIL_COMMUNES_NOMBREUSES,
  SUPPRESSION_REFUSEE_COMMUNE,
  VERBE_SUPPRESSION_COMMUNE,
  aucuneCommuneChoisie,
  basculerCommune,
  communesChoisiesDansLOrdre,
  demandeConfirmationCommunes,
  idCommune,
  libelleLie,
  libelleNombreCommunes,
  pageDeCommunes,
  questionCommunesNombreuses,
  trierCommunes,
  type ModeCommune,
} from '../model/liste-communes';

/**
 * Liste des communes de déclaration (page `#/liste-des-communes-de-declaration`, fenêtre d'origine Liste des communes de déclaration
 * sur le modèle Modele_Table_Mere), lot L5 — Apporteurs. Sources : docs/specs/table_viti_communes.md,
 * docs/origine/table_viti_communes.md. Req_Table_VITI_COMMUNES (IDVITI_COMMUNES, CODE, Nom, ZONE, VITICULTURE, SACI,
 * OBSERVATION, LIBELLE_RECETTES_DOUANES, LIBELLE_SERVICES) : lignes lues par le port de l'entité VITI_COMMUNES, libellés
 * de la recette des douanes et du service lus par les ports de VITI_RECETTES_DOUANES et VITI_SERVICES (déduction : le
 * texte de la requête n'est pas dans les documents). La « Somme » est le nombre de communes affichées.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [APP2-R6] et [APP2-R10] BDD.Controle_Avant_Modifications(VITI_COMMUNES, …) : la procédure ne
 *   contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont la demande de mot de passe [COM-R6])
 *   et PREFACTURES_ENTETES (docs/origine/procedures.md) ; pour VITI_COMMUNES elle renvoie Vrai : la création, la
 *   modification et la suppression continuent.
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * Liste paginée (50 lignes par page, comme la liste des apporteurs) : la table d'origine fait défiler toutes ses
 * lignes ; la sélection (Ctrl+A, Garder, Modifier, Supprimer) et la « Somme » portent sur toutes les lignes affichées.
 * À reprendre : raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-communes-de-declaration';
const FICHE = 'liste-des-communes-de-declaration-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_COMMUNE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionCommunesNombreuses(SEUIL_COMMUNES_NOMBREUSES), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_COMMUNE, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_COMMUNE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreCommunes(nombre: number): string {
  return libelleNombreCommunes(nombre, formatNombre(nombre));
}

function parIdentifiant<T>(lignes: readonly T[], id: (ligne: T) => unknown, libelle: (ligne: T) => unknown): Map<number, string> {
  return new Map(lignes.map((ligne) => [Number(id(ligne)), texte(libelle(ligne))]));
}

interface PropsLigne {
  ligne: VitiCommunes;
  recette: string;
  service: string;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/**
 * Une ligne : clic pour la choisir seule, Ctrl+clic (ou sa case « Commune de déclaration ») pour l'ajouter ou la
 * retirer, Ctrl+A pour tout choisir, double-clic pour consulter.
 */
function LigneCommune({ ligne, recette, service, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idCommune(ligne);
  const idNom = `commune-${texte(ligne.IDVITI_COMMUNES)}`;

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
      <td>
        <Case
          aria-label="Commune de déclaration"
          aria-describedby={idNom}
          checked={choisie}
          onClick={(event) => event.stopPropagation()}
          onChange={() => id !== undefined && onChoisir(id, true)}
        />
      </td>
      <td className="table__num">{texte(ligne.IDVITI_COMMUNES)}</td>
      <td>
        <strong>{texte(ligne.CODE)}</strong>
      </td>
      <td id={idNom}>{texte(ligne.NOM)}</td>
      <td>{texte(ligne.ZONE)}</td>
      <td>{texte(ligne.VITICULTURE)}</td>
      <td>{texte(ligne.SACI)}</td>
      <td className="muted">{texte(ligne.OBSERVATION)}</td>
      <td>{recette}</td>
      <td>{service}</td>
    </tr>
  );
}

export default function ListeDesCommunesDeDeclaration() {
  const port = useGateway(vitiCommunesGateway);
  const recettesDouanes = useGateway(vitiRecettesDouanesGateway);
  const services = useGateway(vitiServicesGateway);
  const [lignes, setLignes] = useState<VitiCommunes[]>([]);
  const [recettes, setRecettes] = useState<Map<number, string>>(new Map());
  const [servicesParId, setServicesParId] = useState<Map<number, string>>(new Map());
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeCommune; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  /** Page de la liste affichée (50 lignes par page, comme la liste des apporteurs). */
  const [rangPage, setRangPage] = useState(0);

  const gardeesSet = gardees === null ? null : new Set(gardees);
  const affichees = gardeesSet === null ? lignes : lignes.filter((ligne) => gardeesSet.has(idCommune(ligne) ?? -1));
  const choisies = communesChoisiesDansLOrdre(affichees, selection);
  const selectionSet = new Set(selection);
  const pagination = pageDeCommunes(affichees, rangPage);
  const debut = affichees.length === 0 ? 0 : pagination.page * COMMUNES_PAR_PAGE + 1;
  const fin = pagination.page * COMMUNES_PAR_PAGE + pagination.lignes.length;

  /** Origine (RAD_AFFICHE) : exécution de Req_Table_VITI_COMMUNES, avec les libellés liés. */
  async function charger() {
    try {
      const [communes, lesRecettes, lesServices] = await Promise.all([port.list(), recettesDouanes.list(), services.list()]);
      setRecettes(parIdentifiant(lesRecettes, (r) => r.IDVITI_RECETTES_DOUANES, (r) => r.LIBELLE));
      setServicesParId(parIdentifiant(lesServices, (s) => s.IDVITI_SERVICES, (s) => s.LIBELLE));
      setLignes(trierCommunes(communes));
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
    setSelection((courante) => basculerCommune(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idCommune).filter((id): id is number => id !== undefined));
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une fiche
   * déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: ModeCommune, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [APP2-R7] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [APP2-R8] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeCommune) {
    if (aucuneCommuneChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_COMMUNE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationCommunes(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [APP2-R6] sans effet pour VITI_COMMUNES (voir l'en-tête). */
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
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [APP2-R9] aucune ligne → message ; sinon la
   * question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucuneCommuneChoisie(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_COMMUNE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : [APP2-R10] le contrôle avant suppression renvoie Vrai pour VITI_COMMUNES ; chaque ligne
   * choisie est supprimée ; au premier refus (commune d'un apporteur), message d'origine et arrêt (`sortir`) ; la liste
   * est relue (RAD_AFFICHE).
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_COMMUNE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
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
    setRangPage(0);
  }

  /** Origine (ToutVoir) : filtre retiré (TableDésactiveFiltre, sEnreg_Filtre_A_Ouverture=""), liste relue. */
  function toutVoir() {
    setGardees(null);
    setRangPage(0);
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
        <span aria-current="page">Liste des communes de déclaration</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des communes de déclaration</h1>
          <p className="page-subtitle">Communes de déclaration : zone, viticulture, recette des douanes et service de viticulture.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-communes">
        <CarteEnTete>
          <CarteTitre id="t-liste-communes">Communes de déclaration</CarteTitre>
          <Badge>{`${nombreCommunes(affichees.length)} ${affichees.length > 1 ? 'affichées' : 'affichée'}`}</Badge>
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
            <caption>Communes de déclaration (Ctrl+clic ou case de la ligne pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" aria-label="Choix" />
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de VITI_COMMUNES
                </th>
                <th scope="col">Code</th>
                <th scope="col">Nom</th>
                <th scope="col">Zone</th>
                <th scope="col">Viticulture</th>
                <th scope="col">Recette des douanes (SACI)</th>
                <th scope="col">Observation</th>
                <th scope="col">Recette</th>
                <th scope="col">Code service</th>
              </tr>
            </thead>
            <tbody>
              {pagination.lignes.map((ligne) => {
                const id = idCommune(ligne);
                return (
                  <LigneCommune
                    key={texte(ligne.IDVITI_COMMUNES)}
                    ligne={ligne}
                    recette={libelleLie(recettes, ligne.IDVITI_RECETTES_DOUANES)}
                    service={libelleLie(servicesParId, ligne.IDVITI_SERVICES)}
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
        {affichees.length === 0 && <Vide>Aucune commune de déclaration à afficher.</Vide>}
        <Pagination
          debut={debut}
          fin={fin}
          total={affichees.length}
          onPrecedent={() => setRangPage(pagination.page - 1)}
          onSuivant={() => setRangPage(pagination.page + 1)}
        />
      </Carte>
      <MessagesEcran titre="Messages de la liste des communes de déclaration" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreCommunes(affichees.length)}</strong>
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
          {/* Question d'origine (Ouvre_Fiche l. 62), affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionCommunesNombreuses(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION_COMMUNE}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION_COMMUNE}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION_COMMUNE}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
