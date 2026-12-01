// Écran construit sur sa maquette (docs/maquettes/table_parts_historique_mvt.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { partsCodemvtGateway, type PartsCodemvt } from '../../../entities/parts-codemvt';
import { partsHistoriqueMvtGateway, type PartsHistoriqueMvt } from '../../../entities/parts-historique-mvt';
import { partsTypesGateway, type PartsTypes } from '../../../entities/parts-types';
import { societeGateway } from '../../../entities/societe';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Liste, Libelle, MenuDeroulant, Montant, Point, Saisie, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Dialogue, Message, MessagesEcran, QuestionOuiNon, actionsQuestionGarder, deciderGarder, formatDate, formatNombre, ONGLET_DONNEES, type MessageDocumente } from '../../../shared/ui';
import { AUCUNE_LIGNE, ENREGISTRE, QUESTION_SUPPRESSION, deciderOuverture, deciderSuppression, type ModeFicheMouvement } from '../model/mouvements';

/**
 * Liste de l'historique des parts sociales (page `#/liste-de-l-historique-des-parts`, lot L11), fenêtre d'origine
 * sur le modèle Modele_Table_Mere (docs/origine/table_parts_historique_mvt.md). Données : `GET /parts_historique_mvt`,
 * avec le code mouvement, le type de part et les apporteurs lus par leurs ressources (Req_Table_PARTS_HISTORIQUE_MVT).
 * La fiche (Fiche mouvement part sociale) s'ouvre en dialogue par « Nouveau (Inser) », « Modifier (Ctrl+M) »,
 * « Consulter » ou un double clic, avec les fiches choisies ; à sa fermeture, la liste est relue.
 *
 * Filtres de RAD_AFFICHE (l. 163-190) : Sel_Campagne = 1 → campagne en cours ; SCMB_Adherent (« Propriétaire : »)
 * → apporteur choisi, « Cave » (-2) → mouvements sans apporteur.
 *
 * À reprendre :
 * - Sel_Mouvement (valeur 3 à l'ouverture, « tous ») : le sens des valeurs 1 et 2 (paramètre PTYPE_MOUVEMENT de la
 *   requête) n'est pas dans les documents ; seule la valeur 3 est proposée.
 * - Libellés des premières lignes de Charge_Combo_Apporteur_Avec_Tous_Et_Cave (code absent) : « Tous » (0) et
 *   « Cave » (-2) sont déduits du nom de la procédure et de RAD_AFFICHE.
 * - [PS-R3] Controle_Avant_Modifications(sNomFic, "", 1) à la création et (…, 2) à la modification : contrôle du
 *   serveur, sans opération au contrat pour cette table ; [COM-R1] à [COM-R6] hors périmètre (DECISIONS.md, L11).
 * - « Sélectionner » (BtnOK) n'est visible qu'en ouverture modale (bOuvertureModale) : jamais pour une page.
 */

const PAGE = 'liste-de-l-historique-des-parts';
const FICHE = 'liste-de-l-historique-des-parts-fiche';
/** Valeur « Cave » du filtre des apporteurs (RAD_AFFICHE : -2 → mouvements sans apporteur). */
const CAVE = -2;

/** Messages de la liste et de la fiche (docs/specs/table_parts_historique_mvt.md, docs/specs/fiche_parts_historique_mvt.md, CONTRAT-LOT.md). */
const MESSAGES_HISTORIQUE: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE, contexte: 'Modifier, Consulter, Supprimer, Garder · aucune ligne choisie' },
  { nature: 'Question', texte: 'Vous avez demandé à passer en modification sur [nombre] fiche(s). Cette opération peut être relativement longue.', contexte: 'Modifier, Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr) · Oui / Non' },
  { nature: 'Erreur', texte: 'La sélection possède des mouvements de contrepartie Suppression impossible', contexte: 'Supprimer (Suppr) · mouvement de contrepartie choisi' },
  { nature: 'Erreur', texte: 'La sélection possède des mouvements validés Suppression impossible', contexte: 'Supprimer (Suppr) · mouvement validé choisi' },
  { nature: 'Erreur', texte: 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', contexte: 'Fiche · OK (F5)' },
  { nature: 'Information', texte: 'Date du mouvement antérieure au dernier arrété des parts (JJ/MM/AAAA)', contexte: 'Fiche · OK (F5) en création' },
  { nature: 'Information', texte: '[code apporteur] ne possède que [solde] part(s)', contexte: 'Fiche · OK (F5) · solde de parts insuffisant' },
  { nature: 'Information', texte: 'Mouvement de contrepartie (modification impossible)', contexte: 'Fiche · ouverture en modification' },
  { nature: 'Information', texte: 'Mouvement validé (modification impossible)', contexte: 'Fiche · ouverture en modification' },
  { nature: 'Erreur', texte: 'Accès protégé niveau [niveau] refusé.', contexte: 'Fiche · Dévalider · mot de passe d\'un niveau insuffisant' },
];

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombreMouvements(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'mouvements' : 'mouvement'}`;
}

/** Un mouvement avec les valeurs lues dans les autres tables (Req_Table_PARTS_HISTORIQUE_MVT). */
interface LigneHistorique {
  id: number;
  m: PartsHistoriqueMvt;
  mouvement: string;
  part: string;
  codeApporteur: string;
  raisonApporteur: string;
  codeContrepartie: string;
  raisonContrepartie: string;
}

interface ReferentielsHistorique {
  codes: PartsCodemvt[];
  types: PartsTypes[];
  apporteurs: Apporteurs[];
}

function construireLigne(m: PartsHistoriqueMvt, r: ReferentielsHistorique): LigneHistorique {
  const apporteur = r.apporteurs.find((a) => a.IDAPPORTEURS === m.IDAPPORTEURS);
  const contrepartie = r.apporteurs.find((a) => a.IDAPPORTEURS === m.IDAPPORTEURS_CONTREPARTIE);
  return {
    id: m.IDPARTS_HISTORIQUE ?? 0,
    m,
    mouvement: texte(r.codes.find((c) => c.IDPARTS_CODEMVT === m.IDPARTS_CODEMVT)?.LIBELLE),
    part: texte(r.types.find((t) => t.IDPARTS_TYPE === m.IDPARTS_TYPE)?.LIBELLE),
    codeApporteur: texte(apporteur?.CODE_APPORTEUR),
    raisonApporteur: texte(apporteur?.RAISON_SOCIALE),
    codeContrepartie: texte(contrepartie?.CODE_APPORTEUR),
    raisonContrepartie: texte(contrepartie?.RAISON_SOCIALE),
  };
}

interface FiltresHistorique {
  campagneEnCours: number | undefined;
  selCampagne: string;
  proprietaire: number;
  recherche: string;
  gardes: Set<number> | null;
}

function retenueParFiltres(ligne: LigneHistorique, f: FiltresHistorique): boolean {
  if (f.gardes && !f.gardes.has(ligne.id)) return false;
  if (f.selCampagne === '1' && ligne.m.CAMPAGNE !== f.campagneEnCours) return false;
  if (f.proprietaire === CAVE && (ligne.m.IDAPPORTEURS ?? 0) !== 0) return false;
  if (f.proprietaire > 0 && ligne.m.IDAPPORTEURS !== f.proprietaire) return false;
  if (f.recherche === '') return true;
  return [ligne.m.NUM_ORDRE, ligne.codeApporteur, ligne.raisonApporteur, ligne.codeContrepartie, ligne.raisonContrepartie].some((v) => texte(v).toLowerCase().includes(f.recherche));
}

interface PropsLigneHistorique {
  ligne: LigneHistorique;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onConsulter: (id: number) => void;
}

function LigneMouvementPart({ ligne, choisie, onChoisir, onConsulter }: Readonly<PropsLigneHistorique>) {
  const { m, id } = ligne;
  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onChoisir(id, event.ctrlKey || event.metaKey);
    }
  }
  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={(event) => onChoisir(id, event.ctrlKey || event.metaKey)}
      onDoubleClick={() => onConsulter(id)}
      onKeyDown={auClavier}
    >
      <td>
        <strong>{texte(m.NUM_ORDRE)}</strong> · <span>{texte(m.CAMPAGNE)}</span>
        <br />
        <small className="muted">{texte(m.NUM_FOLIO)}</small>
      </td>
      <td>{formatDate(m.DATE_MVT)}</td>
      <td>
        <span>{ligne.mouvement}</span>
        <br />
        <small className="muted">{ligne.part}</small>
      </td>
      <td>
        <span>{ligne.codeApporteur}</span> · <span>{ligne.raisonApporteur}</span>
      </td>
      <td>
        <span>{ligne.codeContrepartie || '—'}</span> · <span>{ligne.raisonContrepartie || 'sans contrepartie'}</span>
      </td>
      <td className="table__num">{formatNombre(m.DEBIT ?? 0)}</td>
      <td className="table__num">{formatNombre(m.CREDIT ?? 0)}</td>
      <td>
        <span>{texte(m.LIBELLE)}</span>
        <br />
        <small className="muted">{texte(m.OBSERVATION)}</small>
      </td>
      <td>
        {m.MOUVEMENT_VALIDE ? (
          <Badge ton="succes">
            <Point />
            Validé
          </Badge>
        ) : (
          <Badge>Non validé</Badge>
        )}
      </td>
      <td className="table__num muted">
        <span>{id}</span>
        <br />
        <small>
          <span>{texte(m.IDPARTS_CODEMVT)}</span> · <span>{texte(m.IDPARTS_TYPE)}</span> · <span>{texte(m.IDAPPORTEURS)}</span> · <span>{texte(m.IDAPPORTEURS_CONTREPARTIE ?? 0)}</span>
        </small>
      </td>
    </tr>
  );
}

function EnTeteHistorique() {
  return (
    <thead>
      <tr>
        <th scope="col" aria-sort="descending">
          <span>N° d'ordre</span> · <span>Campagne</span>
          <br />
          <small>N° folio</small>
        </th>
        <th scope="col">Date mouvement</th>
        <th scope="col">
          <span>Mouvement</span>
          <br />
          <small>Part</small>
        </th>
        <th scope="col">
          <span>Code</span> · <span>Apporteur</span>
        </th>
        <th scope="col">
          <span>Code</span> · <span>Contrepartie</span>
        </th>
        <th scope="col" className="table__num">
          Débit
        </th>
        <th scope="col" className="table__num">
          Crédit
        </th>
        <th scope="col">
          <span>Libellé</span>
          <br />
          <small>Observation</small>
        </th>
        <th scope="col">Validé</th>
        <th scope="col" className="table__num">
          <span>Identifiant</span>
          <br />
          <small>
            <span>Mvt</span> · <span>Part</span> · <span>Appt</span> · <span>Contrep.</span>
          </small>
        </th>
      </tr>
    </thead>
  );
}

type Avis = { texte: string; ton: 'info' | 'succes' | 'erreur' };
type QuestionListe = { nature: 'ouverture'; texte: string; mode: ModeFicheMouvement } | { nature: 'garder'; texte: string };

export default function ListeDeLHistoriqueDesParts() {
  const mouvementsPort = useGateway(partsHistoriqueMvtGateway);
  const codesPort = useGateway(partsCodemvtGateway);
  const typesPort = useGateway(partsTypesGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const societePort = useGateway(societeGateway);
  const [mouvements, setMouvements] = useState<PartsHistoriqueMvt[]>([]);
  const [referentiels, setReferentiels] = useState<ReferentielsHistorique>({ codes: [], types: [], apporteurs: [] });
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  // Sel_Campagne = 1 et Sel_Mouvement = 3 à l'ouverture (déclarations globales, l. 25-26).
  const [selCampagne, setSelCampagne] = useState('1');
  const [selMouvement, setSelMouvement] = useState('3');
  const [codeProprietaire, setCodeProprietaire] = useState('');
  const [proprietaire, setProprietaire] = useState(0);
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [gardes, setGardes] = useState<Set<number> | null>(null);
  const [choisies, setChoisies] = useState<Set<number>>(new Set());
  const [avis, setAvis] = useState<Avis | null>(null);
  const [question, setQuestion] = useState<QuestionListe | null>(null);
  const [questionSuppression, setQuestionSuppression] = useState<string | null>(null);

  async function relire() {
    try {
      const lignes = await mouvementsPort.list();
      setMouvements([...lignes].sort((a, b) => texte(b.NUM_ORDRE).localeCompare(texte(a.NUM_ORDRE), 'fr', { numeric: true })));
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  async function chargerReferentiels() {
    try {
      const [codes, types, apporteurs, societe] = await Promise.all([codesPort.list(), typesPort.list(), apporteursPort.list(), societePort.list()]);
      setReferentiels({ codes, types, apporteurs });
      // Variables.nCampagneEnCours : HLitPremier(SOCIETE) → société de plus petit identifiant (ports-du-socle.ts) ;
      // sans société lue, l'entier garde sa valeur par défaut, 0 (comme la liste des collectes).
      const premiere = [...societe].sort((a, b) => (a.IdSocieteSoc ?? 0) - (b.IdSocieteSoc ?? 0))[0];
      setCampagneEnCours(premiere?.CampagneEnCours ?? 0);
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);

  useEffect(() => {
    void Promise.all([relire(), chargerReferentiels()]).finally(() => setPrete(true));
  }, []);

  const filtres: FiltresHistorique = { campagneEnCours, selCampagne, proprietaire, recherche: recherche.trim().toLowerCase(), gardes };
  const affichees = mouvements.map((m) => construireLigne(m, referentiels)).filter((l) => retenueParFiltres(l, filtres));
  const idsChoisis = affichees.map((l) => l.id).filter((id) => choisies.has(id));

  function choisir(id: number, ajout: boolean) {
    setChoisies((avant) => {
      if (!ajout) return new Set([id]);
      const suite = new Set(avant);
      if (suite.has(id)) suite.delete(id);
      else suite.add(id);
      return suite;
    });
  }

  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  function ouvrirFiche(mode: ModeFicheMouvement, ids: number[]) {
    ouvrir(FICHE, { mode, ids }, () => void relire());
  }

  /** Ouvre_Fiche("Création") : nouvelle fiche, la liste est relue à sa fermeture. */
  function nouveau() {
    setAvis(null);
    ouvrirFiche('Création', []);
  }

  /** Ouvre_Fiche("Modif" / "Visu") sur les lignes choisies ([PS-R4], [PS-R5]). */
  function ouvrirChoisies(mode: ModeFicheMouvement, ids: number[] = idsChoisis) {
    setAvis(null);
    // Règle d'origine : [PS-R4] [PS-R5]
    const decision = deciderOuverture(ids.length);
    if (decision.nature === 'erreur') setAvis({ texte: decision.message, ton: 'erreur' });
    else if (decision.nature === 'question') setQuestion({ nature: 'ouverture', texte: decision.question, mode });
    else ouvrirFiche(mode, ids);
  }

  function consulterLigne(id: number) {
    setChoisies(new Set([id]));
    ouvrirChoisies('Visu', [id]);
  }

  /** Supprimer : la question est posée d'abord, sans écriture ([PS-R6], [PS-R7]). */
  function supprimer() {
    setAvis(null);
    // Règle d'origine : [PS-R6] aucune ligne choisie → Erreur d'origine ; [PS-R7] sinon question avant toute écriture.
    const decision = deciderSuppression(idsChoisis.length);
    if (decision.nature === 'erreur') setAvis({ texte: decision.message, ton: 'erreur' });
    else setQuestionSuppression(decision.question);
  }

  /** Réponse « Oui » : suppression de toute la sélection ; le refus du serveur est affiché tel quel ([COM-R37], [COM-R38]). */
  async function confirmerSuppression() {
    try {
      const issue = await mouvementsPort.supprimerSelection(idsChoisis, true);
      if (issue.statut === 'confirmation_requise') {
        setQuestionSuppression(issue.question);
        return;
      }
      setQuestionSuppression(null);
      setChoisies(new Set());
      setAvis({ texte: ENREGISTRE, ton: 'succes' });
      await relire();
    } catch (cause) {
      setQuestionSuppression(null);
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  /** Garder (Ctrl+G) : seules les lignes choisies restent affichées ([COM-R320], [COM-R321]). */
  function garder() {
    setAvis(null);
    const decision = deciderGarder(ONGLET_DONNEES, idsChoisis.length);
    if (decision.nature === 'erreur') setAvis({ texte: decision.message, ton: 'erreur' });
    else if (decision.nature === 'question') setQuestion({ nature: 'garder', texte: decision.question });
    else setGardes(new Set(idsChoisis));
  }

  /** Tout Voir : la liste est relue sans les lignes gardées. */
  function toutVoir() {
    setAvis(null);
    setGardes(null);
    void relire();
  }

  /** Saisie_MC (sortie du champ) : le code saisi positionne la liste des apporteurs (Positionne_Code). */
  function saisirCodeProprietaire(code: string) {
    setCodeProprietaire(code);
    const trouve = referentiels.apporteurs.find((a) => texte(a.CODE_APPORTEUR).toLowerCase() === code.trim().toLowerCase());
    setProprietaire(code.trim() === '' ? 0 : (trouve?.IDAPPORTEURS ?? 0));
  }

  function choisirProprietaire(valeur: string) {
    const id = Number(valeur);
    setProprietaire(id);
    setCodeProprietaire(texte(referentiels.apporteurs.find((a) => a.IDAPPORTEURS === id)?.CODE_APPORTEUR));
  }

  function fermerQuestion() {
    setQuestion(null);
  }

  function actionsQuestion(q: QuestionListe) {
    if (q.nature === 'garder') {
      return actionsQuestionGarder((suite) => {
        fermerQuestion();
        if (suite === 'garder') setGardes(new Set(idsChoisis));
      }).map((action) => (
        <Bouton key={action.nom} variante={action.nom === 'Garder' ? 'principal' : 'fantome'} onClick={action.onClick}>
          {action.libelle}
        </Bouton>
      ));
    }
    if (q.nature === 'ouverture') {
      return (
        <>
          <Bouton variante="fantome" autoFocus onClick={fermerQuestion}>
            Ne pas passer
          </Bouton>
          <Bouton
            variante="principal"
            onClick={() => {
              fermerQuestion();
              ouvrirFiche(q.mode, idsChoisis);
            }}
          >
            Passer
          </Bouton>
        </>
      );
    }
    return null;
  }

  return (
    <div data-page={prete ? PAGE : undefined} aria-busy={!prete}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste de l'historique des parts sociales</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste de l'historique des parts sociales</h1>
          <p className="page-subtitle">Mouvements de parts sociales des apporteurs : souscriptions, cessions, transferts et remboursements, avec leur contrepartie et leur validation.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Mouvements de parts sociales</CarteTitre>
          <Badge>{`${nombreMouvements(affichees.length)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher et filtrer les mouvements">
          <Saisie
            className="search"
            type="search"
            id="ph-recherche"
            aria-label="Rechercher un mouvement par apporteur ou numéro d'ordre"
            placeholder="Apporteur ou n° d'ordre"
            value={saisieRecherche}
            onChange={(event) => setSaisieRecherche(event.target.value)}
          />
          <Liste id="ph-campagne" aria-label="Filtrer par campagne" value={selCampagne} onChange={(event) => setSelCampagne(event.target.value)}>
            <option value="1">{`Campagne en cours (${texte(campagneEnCours)})`}</option>
            <option value="2">Toutes les campagnes</option>
          </Liste>
          {/* À reprendre : valeurs 1 et 2 de Sel_Mouvement (PTYPE_MOUVEMENT), absentes des documents. */}
          <Liste id="ph-mouvement" aria-label="Filtrer par mouvement" value={selMouvement} onChange={(event) => setSelMouvement(event.target.value)}>
            <option value="3">Tous les mouvements</option>
          </Liste>
          <Libelle htmlFor="ph-proprietaire">Propriétaire :</Libelle>
          <Saisie id="ph-proprietaire" value={codeProprietaire} onChange={(event) => saisirCodeProprietaire(event.target.value)} />
          <Liste aria-label="Apporteur propriétaire" value={String(proprietaire)} onChange={(event) => choisirProprietaire(event.target.value)}>
            <option value="0">Tous</option>
            <option value={String(CAVE)}>Cave</option>
            {referentiels.apporteurs.map((a) => (
              <option key={a.IDAPPORTEURS} value={String(a.IDAPPORTEURS)}>{`${texte(a.CODE_APPORTEUR)} · ${texte(a.RAISON_SOCIALE)}`}</option>
            ))}
          </Liste>
          <Bouton variante="fantome" taille="petit" onClick={() => setRecherche(saisieRecherche)}>
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Insert" onClick={lien(nouveau)}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Control+M" onClick={lien(() => ouvrirChoisies('Modif'))}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href={`#/${PAGE}`} onClick={lien(() => ouvrirChoisies('Visu'))}>
            <Icone nom="file" />
            Consulter
          </a>
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          <MenuDeroulant libelle="Plus d'actions" open>
            {/* Imprimer (modèle de liste) : impression de la table ; équivalent web : impression de la page. */}
            <Bouton aria-keyshortcuts="Control+P" onClick={() => window.print()}>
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
            <caption>{selCampagne === '1' ? `Mouvements de parts sociales de la campagne ${texte(campagneEnCours)}` : 'Mouvements de parts sociales de toutes les campagnes'}</caption>
            <EnTeteHistorique />
            <tbody>
              {affichees.map((ligne) => (
                <LigneMouvementPart key={ligne.id} ligne={ligne} choisie={choisies.has(ligne.id)} onChoisir={choisir} onConsulter={consulterLigne} />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun mouvement à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_HISTORIQUE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreMouvements(affichees.length)}</strong>
        </Montant>
        <Espace />
        <Bouton variante="principal" hidden onClick={() => fermer(idsChoisis)}>
          <Icone nom="check" />
          Sélectionner
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {question && (
        <Dialogue titre={question.texte} icone="i-alert" ton="warning" onFermer={fermerQuestion} actions={actionsQuestion(question)} />
      )}
      {questionSuppression && (
        <QuestionOuiNon danger question={questionSuppression} onNon={() => setQuestionSuppression(null)} onOui={() => void confirmerSuppression()} />
      )}
    </div>
  );
}
