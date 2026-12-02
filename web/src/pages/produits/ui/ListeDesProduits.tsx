import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { famillesProduitsGateway } from '../../../entities/familles-produits';
import { produitsDouanesGateway } from '../../../entities/produits-douanes';
import { unitesStockagesGateway } from '../../../entities/unites-stockages';
import { produitsPaiementGateway } from '../../../entities/produits-paiement';
import { nomenclatureCeeGateway } from '../../../entities/nomenclature-cee';
import { useGateway } from '../../../shared/di';
import { DialogueCourant, fermer, ouvrir, useDialogues } from '../../../shared/router';
import {
  BarreOutils,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  CelluleTitre,
  Espace,
  Etiquette,
  FilAriane,
  Grille,
  Icone,
  Libelle,
  Liste,
  Montant,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, MenuActions, Message, MessagesEcran, Pagination, QuestionOuiNon, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_PRODUIT,
  FILTRES_ACTIF_PRODUIT,
  QUESTION_SUPPRESSION_PRODUIT,
  SEUIL_PRODUITS_NOMBREUX,
  aucunProduitChoisi,
  basculerProduit,
  bornesPageProduits,
  demandeConfirmationProduits,
  filtrerParRecherche,
  filtrerSelonActif,
  idProduit,
  libelleNombreProduits,
  lignesPageProduits,
  messageProduitInactif,
  messageSuppressionProduitRefusee,
  pageBorneeProduits,
  produitsChoisisDansLOrdre,
  produitsSelectionnables,
  questionProduitsNombreux,
  trierProduits,
  type FiltreActifProduit,
  type ModeProduit,
} from '../model/liste-produits';
import FicheProduit from './FicheProduit';

/**
 * Liste des produits (page `#/liste-des-produits`, gabarit de liste d'origine), lot L14 — Produits.
 * Lignes de PRODUITS lues par le port de l'entité produits, par pages de 50. La requête d'origine (Req_Table_PRODUITS)
 * n'existe pas dans l'API : famille, produit douane, unités, produit de paiement et nomenclature CEE sont croisés à
 * l'écran avec leurs ports (lecture permise par DEC-04). La « Somme » est le nombre de produits affichés.
 *
 * Contrôles du gabarit sans effet sur cette liste :
 * - Règle d'origine : [PRO-R11] Ouvre_Fiche « Création » : BDD.Controle_Avant_Modifications(PRODUITS, "", 1) ne
 *   contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES (docs/origine/procedures.md l. 59-144) ;
 *   pour PRODUITS elle renvoie Vrai : la fiche s'ouvre toujours en création.
 * - [COM-R1], [COM-R2], [COM-R6] : transferts d'apports et mot de passe, hors périmètre de cette table (DECISIONS.md,
 *   « Périmètre du lot L14 — partie 1/2 »).
 * - [COM-R3] à [COM-R5], [COM-R7] : contrôle des paramètres d'affichage, repris par le socle (DEC-13).
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche est une page.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué et [PRO-R14] reste inactive.
 *
 * À reprendre :
 * - Paramètres d'ouverture nID_CATEGORIE_PRODUIT, nIDUNITES_STOCKAGES_2 et sEnregSelectionnes_recu (RAD_AFFICHE) :
 *   non transmis, les appelants ouvrent la page par `navigate`, sans valeurs.
 * - La fiche produit est une page de app/routes.ts, absente des dialogues (DIALOGUES). Comme Fiche produit d'origine
 *   (fenêtre MDI ouverte au-dessus de la liste, MDIOuvre_OU_Active), elle s'ouvre ici au-dessus de la liste : `ouvrir`
 *   l'inscrit dans les dialogues du socle (mode et identifiants dans ses valeurs, liste relue au retour) et la liste la
 *   montre dans un dialogue, puisque le cadre n'a pas de dialogue « fiche-produit » (composant minimal du lot, consigne
 *   de l'équipe, DECISIONS.md « Au lead front : comment transmettre à la page fiche-produit… »). Le jour où le lead
 *   front inscrit « fiche-produit » dans DIALOGUES, retirer `FicheProduitAuDessus` (sinon la fiche serait montrée deux
 *   fois). La fiche (autre US) ne lit encore ni le mode ni les identifiants.
 * - CODE_CATEGORIE (« Catégorie ») : vide, le contenu de la table mémoire des catégories de produit est absent.
 * - Type et catégorie prodouane : affichés par leur identifiant, le contenu de leurs listes d'origine est absent.
 * - Sélecteur Sel_Actif : démarre sur « Tous » comme la maquette (déduction, valeur initiale d'origine non documentée).
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-produits';
const FICHE = 'fiche-produit';

/** Ouverture en sélection : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  {
    nature: 'Erreur',
    texte: messageProduitInactif('[code]', '[libellé]'),
    contexte: 'Sélectionner, Modifier, Consulter, Supprimer · liste ouverte en sélection et produit inactif choisi',
  },
  { nature: 'Contrôle', texte: AUCUNE_LIGNE_PRODUIT, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  { nature: 'Question', texte: questionProduitsNombreux(SEUIL_PRODUITS_NOMBREUX), contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_PRODUIT, contexte: 'Supprimer (Suppr) · « Oui » supprime les lignes choisies' },
  { nature: 'Information', texte: messageSuppressionProduitRefusee('[détail]'), contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

/** Code et libellé d'une ligne liée (famille, produit douane, unité…). */
interface Reference {
  code: string;
  libelle: string;
  categorie?: string;
}

interface References {
  familles: ReadonlyMap<number, Reference>;
  douanes: ReadonlyMap<number, Reference>;
  unites: ReadonlyMap<number, Reference>;
  paiements: ReadonlyMap<number, Reference>;
  nomenclatures: ReadonlyMap<number, Reference>;
}

const SANS_REFERENCES: References = { familles: new Map(), douanes: new Map(), unites: new Map(), paiements: new Map(), nomenclatures: new Map() };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Table de correspondance identifiant → code et libellé. */
function indexer<T>(lignes: readonly T[], id: (ligne: T) => unknown, reference: (ligne: T) => Reference): Map<number, Reference> {
  return new Map(lignes.map((ligne) => [Number(id(ligne)), reference(ligne)]));
}

function trouver(table: ReadonlyMap<number, Reference>, id: unknown): Reference | undefined {
  return id === undefined || id === null ? undefined : table.get(Number(id));
}

function degre(valeur: unknown): string {
  return formatNombre(valeur as number | string | undefined, 2);
}

function nombreProduits(total: number): string {
  return libelleNombreProduits(total, formatNombre(total));
}

/** Code et libellé séparés par « · », en omettant ce qui manque. */
function codeEtLibelle(reference: Reference | undefined): string {
  return [reference?.code, reference?.libelle].filter((partie) => partie !== undefined && partie !== '').join(' · ');
}

interface PropsLigne {
  ligne: Produits;
  references: References;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
  onDetail: (id: number) => void;
}

function EtatProduit({ ligne }: Readonly<{ ligne: Produits }>) {
  return (
    <td>
      {ligne.ESTINACTIF === true ? (
        <Badge ton="alerte">
          <Point />
          Inactif
        </Badge>
      ) : (
        <Badge ton="succes">
          <Point />
          Actif
        </Badge>
      )}
      <br />
      <small>
        {ligne.FISCALISE === true ? (
          <Badge ton="info">
            <Point />
            Fiscalisé
          </Badge>
        ) : (
          <Badge>Non fiscalisé</Badge>
        )}
      </small>
    </td>
  );
}

/**
 * Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic
 * pour consulter (gabarit de liste : DoubleClic = Consulte).
 */
const LigneProduitListe = memo(function LigneProduitListe({ ligne, references, choisie, onChoisir, onToutChoisir, onConsulter, onDetail }: Readonly<PropsLigne>) {
  const id = idProduit(ligne);
  const famille = trouver(references.familles, ligne.IDFAMILLES_PRODUITS);
  const douane = trouver(references.douanes, ligne.IDPRODUITS_DOUANES);
  const unite1 = trouver(references.unites, ligne.IDUNITES_STOCKAGES_1);
  const unite2 = trouver(references.unites, ligne.IDUNITES_STOCKAGES_2);
  const paiement = trouver(references.paiements, ligne.IDPRODUITS_PAIEMENT);
  const idLibelle = `pr-l${texte(ligne.IDPRODUITS)}`;

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (id !== undefined && event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onChoisir(id, event.ctrlKey || event.metaKey);
    }
  }

  function voirDetail(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (id !== undefined) onDetail(id);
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
        <CelluleTitre>
          <Icone nom="tag" />
          <span>
            <strong>
              <span>{texte(ligne.CODE_PRODUIT)}</span> · <span id={idLibelle}>{texte(ligne.LIBELLE)}</span>
            </strong>
            <small>
              <span>{texte(ligne.TypeMLV)}</span> · <span>{famille?.code ?? ''}</span> · <span>{famille?.libelle ?? ''}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{douane?.libelle ?? ''}</span>
        <br />
        <small className="muted">
          <span>{douane?.code ?? ''}</span> · <span>{/* CODE_CATEGORIE : voir « À reprendre » en tête. */}</span>
        </small>
      </td>
      <td>
        <span>{unite1?.libelle ?? ''}</span> · <span>{unite1?.code ?? ''}</span>
        <br />
        <small className="muted">
          <span>{unite2?.libelle ?? ''}</span> · <span>{unite2?.code ?? ''}</span>
        </small>
      </td>
      <td className="table__num">
        <span>{degre(ligne.DEGRE_MIN)}</span> – <span>{`${degre(ligne.DEGRE_MAX)} % vol.`}</span>
        <br />
        <small className="muted">{`bouteille ${degre(ligne.DEGRE_BOUTEILLE)} % vol.`}</small>
      </td>
      <td>
        <span>{paiement?.libelle ?? 'aucun'}</span>
        <br />
        <small className="muted">{texte(ligne.CODE_APPORT) || 'sans code apport'}</small>
      </td>
      <EtatProduit ligne={ligne} />
      <td className="table__actions">
        <a className="btn btn--ghost btn--small" href={`#/${PAGE}`} aria-describedby={idLibelle} onClick={voirDetail}>
          <Icone nom="info" />
          Voir le détail
        </a>
      </td>
    </tr>
  );
});

/** Une valeur du détail : son intitulé et sa valeur. */
function ValeurDetail({ titre, valeur }: Readonly<{ titre: string; valeur: string }>) {
  return (
    <div>
      <Etiquette>{titre}</Etiquette>
      <p>{valeur}</p>
    </div>
  );
}

/** Détail de la ligne sélectionnée : toutes les colonnes que le tableau n'affiche pas, rangées par sujet. */
function DetailProduitListe({ ligne, references, produitDeStock }: Readonly<{ ligne: Produits; references: References; produitDeStock: Produits | undefined }>) {
  const famille = trouver(references.familles, ligne.IDFAMILLES_PRODUITS);
  const douane = trouver(references.douanes, ligne.IDPRODUITS_DOUANES);
  const nomenclature = trouver(references.nomenclatures, ligne.IDNOMENCLATURE_CEE);
  const capacite = formatNombre(ligne.CAPACITE_BOUTEILLE, 2);
  const sousTitre = [`Produit ${texte(ligne.CODE_PRODUIT)}`, famille?.libelle, 'ligne sélectionnée dans la liste'].filter((partie) => partie !== undefined && partie !== '').join(' · ');
  return (
    <>
      <Carte accent aria-labelledby="t-detail">
        <CarteEnTete>
          <CarteTitre id="t-detail">{texte(ligne.LIBELLE)}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre}</CarteSousTitre>
      </Carte>
      <Repli open titre={<h3 className="card__title">Conditionnement et poids</h3>}>
        <Grille colonnes={4}>
          <ValeurDetail titre="Capacité bouteille" valeur={capacite === '' ? '' : `${capacite} l`} />
          <ValeurDetail titre="Conditionnement" valeur={texte(ligne.CONDITIONNEMENT)} />
          <ValeurDetail titre="Poids brut" valeur={formatNombre(ligne.POIDSBRUT, 2)} />
          <ValeurDetail titre="Poids net" valeur={formatNombre(ligne.POIDSNET, 2)} />
        </Grille>
      </Repli>
      <Repli open titre={<h3 className="card__title">Déclarations douanières et FranceAgriMer</h3>}>
        <Grille colonnes={3}>
          <ValeurDetail titre="Type prodouane" valeur={texte(ligne.IDTYPEPRODUITPRODOUANE)} />
          <ValeurDetail titre="Catégorie prodouane" valeur={texte(ligne.IDCATEGORIEPRODUITPRODOUANE)} />
          <ValeurDetail titre="Nomenclature CEE" valeur={codeEtLibelle(nomenclature)} />
          <div>
            <Etiquette>Exportation des sorties fichier FranceAgriMer</Etiquette>
            <p>
              {ligne.EXPORT_SORTIE === true ? (
                <Badge ton="info">
                  <Point />
                  Exportées
                </Badge>
              ) : (
                <Badge>Non exportées</Badge>
              )}
            </p>
          </div>
          <ValeurDetail titre="Libellé exportation" valeur={texte(ligne.EXPORT_LIBELLE)} />
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Informations commerciales et stock</h3>}>
        <Grille colonnes={3}>
          <ValeurDetail titre="Marque commerciale" valeur={texte(ligne.MARQUE_COMMERCIALE)} />
          <ValeurDetail titre="Description commerciale" valeur={texte(ligne.DESCRIPTION_COMMERCIALE)} />
          <ValeurDetail titre="Produit de stock" valeur={produitDeStock ? `${texte(produitDeStock.CODE_PRODUIT)} · ${texte(produitDeStock.LIBELLE)}` : ''} />
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Identifiants techniques</h3>}>
        <Grille colonnes={3}>
          <ValeurDetail titre="Produit" valeur={texte(ligne.IDPRODUITS)} />
          <ValeurDetail titre="Produit douane" valeur={texte(ligne.IDPRODUITS_DOUANES)} />
          <ValeurDetail titre="Catégorie" valeur={douane?.categorie ?? ''} />
          <ValeurDetail titre="Famille" valeur={texte(ligne.IDFAMILLES_PRODUITS)} />
          <ValeurDetail titre="Unité" valeur={texte(ligne.IDUNITES_STOCKAGES_1)} />
          <ValeurDetail titre="Unité piquette" valeur={texte(ligne.IDUNITES_STOCKAGES_2)} />
        </Grille>
      </Repli>
    </>
  );
}

/**
 * Fiche produit ouverte par la liste, au-dessus d'elle (fenêtre MDI d'origine) : ses valeurs d'ouverture (mode,
 * identifiants) lui sont données comme à un dialogue du cadre ; sa fermeture (`fermer`) la retire des dialogues.
 */
function FicheProduitAuDessus({ valeurs }: Readonly<{ valeurs: Readonly<Record<string, unknown>> | undefined }>) {
  return (
    <Dialogue titre="Fiche produit" onFermer={() => fermer()} actions={null}>
      <DialogueCourant.Provider value={valeurs}>
        <FicheProduit />
      </DialogueCourant.Provider>
    </Dialogue>
  );
}

export default function ListeDesProduits() {
  const dialogues = useDialogues();
  const fiches = dialogues.filter((ouvert) => ouvert.route === FICHE);
  const ficheOuverte = fiches.length > 0 ? fiches[fiches.length - 1] : undefined;
  const port = useGateway(produitsGateway);
  const familles = useGateway(famillesProduitsGateway);
  const douanes = useGateway(produitsDouanesGateway);
  const unites = useGateway(unitesStockagesGateway);
  const paiements = useGateway(produitsPaiementGateway);
  const nomenclatures = useGateway(nomenclatureCeeGateway);
  const [lignes, setLignes] = useState<Produits[]>([]);
  const [references, setReferences] = useState<References>(SANS_REFERENCES);
  const [selection, setSelection] = useState<number[]>([]);
  const [detail, setDetail] = useState<number | null>(null);
  const [page, setPage] = useState(0);
  const [filtreActif, setFiltreActif] = useState<FiltreActifProduit>('3');
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeProduit; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** La page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const zoneDetail = useRef<HTMLElement>(null);

  const affichees = useMemo(() => {
    let resultat = filtrerParRecherche(filtrerSelonActif(lignes, filtreActif), recherche);
    if (gardees !== null) {
      const ensemble = new Set(gardees);
      resultat = resultat.filter((ligne) => ensemble.has(idProduit(ligne) ?? -1));
    }
    return resultat;
  }, [lignes, filtreActif, recherche, gardees]);
  const ensembleChoisi = useMemo(() => new Set(selection), [selection]);
  const choisies = useMemo(() => produitsChoisisDansLOrdre(affichees, ensembleChoisi), [affichees, ensembleChoisi]);
  const pageCourante = pageBorneeProduits(page, affichees.length);
  const bornes = bornesPageProduits(pageCourante, affichees.length);
  const lignesPage = useMemo(() => lignesPageProduits(affichees, pageCourante), [affichees, pageCourante]);
  const ligneDetail = affichees.find((ligne) => idProduit(ligne) === detail) ?? lignesPage[0];
  const produitDeStock = ligneDetail ? lignes.find((ligne) => ligne.IDPRODUITS !== undefined && ligne.IDPRODUITS === ligneDetail.IDPRODUITS_STOCK) : undefined;

  /** RAD_AFFICHE : lecture des produits et des tables liées (Req_Table_PRODUITS refaite à l'écran). */
  async function charger() {
    try {
      const [produits, lesFamilles, lesDouanes, lesUnites, lesPaiements, lesNomenclatures] = await Promise.all([
        port.list(),
        familles.list(),
        douanes.list(),
        unites.list(),
        paiements.list(),
        nomenclatures.list(),
      ]);
      setLignes(trierProduits(produits));
      setReferences({
        familles: indexer(lesFamilles, (l) => l.IDFAMILLES_PRODUITS, (l) => ({ code: texte(l.CODE_FAMILLE), libelle: texte(l.LIBELLE) })),
        douanes: indexer(lesDouanes, (l) => l.IDPRODUITS_DOUANES, (l) => ({ code: texte(l.CODE_PRODUIT_DOUANE), libelle: texte(l.LIBELLE), categorie: texte(l.ID_CATEGORIE_PRODUIT) })),
        unites: indexer(lesUnites, (l) => l.IDUNITES_STOCKAGES, (l) => ({ code: texte(l.CODE_UNITE), libelle: texte(l.LIBELLE) })),
        paiements: indexer(lesPaiements, (l) => l.IDPRODUITS_PAIEMENT, (l) => ({ code: texte(l.CODE), libelle: texte(l.LIBELLE) })),
        nomenclatures: indexer(lesNomenclatures, (l) => l.IDNOMENCLATURE_CEE, (l) => ({ code: texte(l.CODE), libelle: texte(l.LIBELLE) })),
      });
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
    setSelection((courante) => basculerProduit(courante, id, ajout));
    setDetail(id);
  }, []);

  /** Ctrl+A : toutes les lignes affichées sont choisies (toutes les pages). */
  function toutChoisir() {
    setSelection(affichees.map(idProduit).filter((id): id is number => id !== undefined));
  }

  /**
   * Origine (Genere_Filtre) : [PRO-R14] en ouverture en sélection seulement, les produits inactifs choisis sortent de
   * la sélection avec leur message d'erreur ; sinon la sélection est gardée telle quelle.
   */
  function genererFiltre(ids: number[]): number[] {
    if (!OUVERTURE_EN_SELECTION) return ids;
    const ensemble = new Set(ids);
    const { gardees: retenues, messages } = produitsSelectionnables(affichees.filter((ligne) => ensemble.has(idProduit(ligne) ?? -1)));
    if (messages.length > 0) setAvis({ texte: messages.join(' '), ton: 'erreur' });
    const restants = retenues.map(idProduit).filter((id): id is number => id !== undefined);
    setSelection(restants);
    return restants;
  }

  /**
   * Ouverture de la fiche produit au-dessus de la liste (Ouvre_Fiche : MDIOuvre_OU_Active(sFiche, …, sModeOuverture,
   * sFiltre)) ; au retour, la liste est relue. Voir « À reprendre » dans l'en-tête.
   */
  function afficherFiche(mode: ModeProduit, ids: number[]) {
    setAvis(null);
    ouvrir(FICHE, { mode, ids: ids.join('|') }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [PRO-R12] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [PRO-R13] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête.
   */
  function ouvrirSelection(mode: ModeProduit) {
    if (aucunProduitChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_PRODUIT, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationProduits(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, genererFiltre(choisies));
  }

  /**
   * Origine (Ouvre_Fiche « Création ») ; [PRO-R11] le contrôle avant modifications renvoie Vrai pour PRODUITS (voir
   * l'en-tête) : la fiche s'ouvre en création au-dessus de la liste, qui reste affichée.
   */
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

  /** Lien « Voir le détail » : la ligne est choisie et le détail reçoit le focus. */
  function voirDetail(id: number) {
    setSelection([id]);
    setDetail(id);
    zoneDetail.current?.scrollIntoView?.({ block: 'start' });
    zoneDetail.current?.focus();
  }

  /**
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [PRO-R15] aucune ligne → message ; sinon
   * [PRO-R16] la question « Confirmez vous la suppression des lignes sélectionnées ? ».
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
   * Réponse « Oui » : [PRO-R16] le contrôle avant suppression renvoie Vrai pour PRODUITS (procedures.md l. 59-144) ;
   * chaque ligne choisie est supprimée ; au premier refus, message d'origine et arrêt ; la liste est relue.
   */
  async function confirmerSuppression() {
    const ids = genererFiltre(suppression ?? []);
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
    else setAvis({ texte: messageSuppressionProduitRefusee(messageErreur(refus)), ton: 'erreur' });
  }

  /** Origine (Imprimer : impression de la table) : impression de la page par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : la liste est relancée sur les seules lignes choisies, jusqu'à « Tout Voir ». */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
    setPage(0);
  }

  /** Origine (ToutVoir) : filtres retirés, liste relue. */
  function toutVoir() {
    setGardees(null);
    setRecherche('');
    setSaisieRecherche('');
    setPage(0);
    void charger();
  }

  /** Origine (Sel_Actif, à chaque modification) : la liste est relue avec le nouveau filtre. */
  function changerFiltreActif(valeur: string) {
    setFiltreActif(valeur as FiltreActifProduit);
    setPage(0);
  }

  function rechercher() {
    setRecherche(saisieRecherche);
    setPage(0);
  }

  /** Origine (BtnOK) : [PRO-R14] puis rend les identifiants choisis, séparés par « | ». */
  function selectionner() {
    const ids = genererFiltre(choisies);
    if (ids.length === 0) return;
    fermer(ids.join('|'));
  }

  /** Rappels stables passés aux lignes mémorisées : ils appellent la version courante des actions. */
  const actionsLigne = useRef({ toutChoisir, consulterLaLigne, voirDetail });
  actionsLigne.current = { toutChoisir, consulterLaLigne, voirDetail };
  const toutChoisirDepuisLigne = useCallback(() => actionsLigne.current.toutChoisir(), []);
  const consulterDepuisLigne = useCallback((id: number) => actionsLigne.current.consulterLaLigne(id), []);
  const detailDepuisLigne = useCallback((id: number) => actionsLigne.current.voirDetail(id), []);

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des produits</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des produits</h1>
          <p className="page-subtitle">
            Produits entrés et sortis par les opérations de cave : famille, produit douane, unités, degrés, conditionnement et exportation FranceAgriMer.
          </p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Pile>
        <Carte aria-labelledby="t-liste">
          <CarteEnTete>
            <Icone nom="tag" grande />
            <CarteTitre id="t-liste">Produits</CarteTitre>
            <Badge>{`${nombreProduits(affichees.length)} affiché${affichees.length > 1 ? 's' : ''}`}</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher et filtrer les produits">
            <Saisie
              className="search"
              type="search"
              id="pr-recherche"
              aria-label="Rechercher un produit par code ou libellé"
              placeholder="Code ou libellé du produit"
              value={saisieRecherche}
              onChange={(event) => setSaisieRecherche(event.target.value)}
              onKeyDown={(event) => event.key === 'Enter' && rechercher()}
            />
            <Libelle htmlFor="pr-actif">Produits</Libelle>
            <Liste id="pr-actif" value={filtreActif} onChange={(event) => changerFiltreActif(event.target.value)}>
              {FILTRES_ACTIF_PRODUIT.map((filtre) => (
                <option key={filtre.valeur} value={filtre.valeur}>
                  {filtre.libelle}
                </option>
              ))}
            </Liste>
            <Bouton variante="fantome" taille="petit" onClick={rechercher}>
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
            <MenuActions toujoursOuvert>
              <Bouton aria-keyshortcuts="Control+P" onClick={imprimer}>
                <Icone nom="print" />
                Imprimer (Ctrl+P)
              </Bouton>
              <Bouton aria-keyshortcuts="Control+G" onClick={garder}>
                <Icone nom="filter" />
                Garder (Ctrl+G)
              </Bouton>
            </MenuActions>
            <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={supprimer}>
              <Icone nom="trash" />
              Supprimer (Suppr)
            </Bouton>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>Produits (colonnes principales ; les autres colonnes sont dans le détail de la ligne sélectionnée ; Ctrl+clic pour choisir plusieurs lignes)</caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort="ascending">
                    <span>Code</span> · <span>Libellé</span>
                    <br />
                    <small>
                      <span>M / L / V / A</span> · <span>Famille</span> · <span>libellé</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Produit douane</span>
                    <br />
                    <small>
                      <span>Code</span> · <span>Catégorie</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Unité</span> · <span>code</span>
                    <br />
                    <small>
                      <span>Unité piquette</span> · <span>code</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Degré min.</span> – <span>max.</span>
                    <br />
                    <small>Degré bouteille</small>
                  </th>
                  <th scope="col">
                    <span>Produit de paiement</span>
                    <br />
                    <small>Code apport</small>
                  </th>
                  <th scope="col">
                    <span>État</span>
                    <br />
                    <small>Fiscalisé</small>
                  </th>
                  <th scope="col" className="table__actions">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignesPage.map((ligne) => {
                  const id = idProduit(ligne);
                  return (
                    <LigneProduitListe
                      key={texte(ligne.IDPRODUITS)}
                      ligne={ligne}
                      references={references}
                      choisie={id !== undefined && ensembleChoisi.has(id)}
                      onChoisir={choisir}
                      onToutChoisir={toutChoisirDepuisLigne}
                      onConsulter={consulterDepuisLigne}
                      onDetail={detailDepuisLigne}
                    />
                  );
                })}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {affichees.length === 0 && <Vide>Aucun produit à afficher.</Vide>}
          {affichees.length > 0 && (
            <Pagination
              debut={bornes.debut}
              fin={bornes.fin}
              total={affichees.length}
              onPrecedent={() => setPage(pageCourante - 1)}
              onSuivant={() => setPage(pageCourante + 1)}
            />
          )}
        </Carte>
        <section className="stack" id="detail-produit" aria-labelledby="t-detail" tabIndex={-1} ref={zoneDetail}>
          {ligneDetail && <DetailProduitListe ligne={ligneDetail} references={references} produitDeStock={produitDeStock} />}
        </section>
      </Pile>
      <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreProduits(affichees.length)}</strong>
        </Montant>
        <Espace />
        <BoutonSelectionner visible={OUVERTURE_EN_SELECTION} onClick={selectionner} />
        <Bouton onClick={() => fermer()}>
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
                  afficherFiche(mode, genererFiltre(ids));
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
      {ficheOuverte && <FicheProduitAuDessus valeurs={ficheOuverte.valeurs} />}
      {suppression && <QuestionOuiNon question={QUESTION_SUPPRESSION_PRODUIT} danger onOui={() => void confirmerSuppression()} onNon={() => setSuppression(null)} />}
    </div>
  );
}
