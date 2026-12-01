// Écran construit d'après sa maquette (page proposée par l'IA : docs/maquettes/table_operations_lignes.html), branché.
import { useEffect, useRef, useState, type ComponentType, type KeyboardEvent, type MouseEvent } from 'react';
import './historiques.css';
import { operationsEntetesGateway, type DemandeSuppression, type EtapeConfirmationSuppression, type OperationsEntetes } from '../../../entities/operations-entetes';
import { operationsLignesGateway } from '../../../entities/operations-lignes';
import { produitsGateway } from '../../../entities/produits';
import { useGateway } from '../../../shared/di';
import { DialogueCourant, fermer, ouvrir, useDialogues } from '../../../shared/router';
import OperationDAchat from './OperationDAchat';
import OperationDApport from './OperationDApport';
import OperationDEmbouteillage from './OperationDEmbouteillage';
import OperationDeDilutionAlcoolique from './OperationDeDilutionAlcoolique';
import OperationDeDistillation from './OperationDeDistillation';
import OperationDeRegularisation from './OperationDeRegularisation';
import OperationDeRelogementEntree from './OperationDeRelogementEntree';
import OperationDeRelogementSortie from './OperationDeRelogementSortie';
import OperationDeRepasse from './OperationDeRepasse';
import OperationDeVente from './OperationDeVente';
import {
  Badge,
  BarreOutils,
  Bouton,
  Bulle,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Choix,
  Espace,
  Etiquette,
  FilAriane,
  GroupeBoutons,
  Grille,
  Icone,
  Libelle,
  Ligne,
  Montant,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { Dialogue, DialogueSaisie, Message, MessagesEcran, QuestionOuiNon, formatDate, formatDateHeure, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  PERIODES,
  PERIODE_OUVERTURE,
  PERIODE_SAISIE_LIBRE,
  TYPE_OPERATION,
  calculerPeriode,
  construireLignes,
  correspondALaRecherche,
  dansLaPeriode,
  ficheDuType,
  modifieLesCompteurs,
  regrouperParOperation,
  trierLignes,
  type GroupeOperation,
  type LigneHistorique,
  type Periode,
} from '../model/historique';

/**
 * Écran d'origine Historique des opérations (« Historique des opérations »), lot L2 — Opérations de cave.
 * Lignes des opérations (`OPERATIONS_LIGNES`) avec l'en-tête de leur opération (`OPERATIONS_ENTETES`),
 * regroupées par opération (rupture sur le numéro), filtrées sur la période « Du » / « Au ».
 *
 * Paramètres d'ouverture de l'écran d'origine (produit, type d'opération, site, sous entrepositaire,
 * famille d'opérations) : la page est ouverte par son adresse, sans paramètre.
 * À reprendre : filtres d'ouverture (`nIDPRODUITS`, `nIDTYPE_OPERATION`, `nIDSITES_DISTILLERIES`,
 * `nIDSOUS_ENTREPOSITAIRES`, `nFamille_operation`), libellé « Produit : … » du titre et ligne
 * « Stock au … » (`Renvoi_Stock_Produit_A_Date`, `Renvoi_Stock_ALCP_PUISANCE_DEGRE_Produit_A_Date`) :
 * aucun appelant ne transmet ces valeurs à une page, et la lecture du stock à une date n'est pas au contrat.
 * À reprendre : site distillerie par défaut (`nIDSITES_DISTILLERIES_Defaut`) : valeur absente du code fourni.
 * À reprendre : visibilité de « Modifier l'opération » selon le paramètre « Dossier[Options] »
 * « SpécifiqueDouence » ([COM-R3], [COM-R4], [COM-R5], [COM-R7] à la lecture du paramètre) : la lecture
 * des paramètres du socle n'est pas disponible (CONTRAT-LOT.md, « Paramètres ») ; le bouton est affiché,
 * comme dans la maquette.
 */

/**
 * Pages d'opération que l'historique ouvre au-dessus de lui (`MDIOuvre_OU_Active(sfiche, …)`), avec
 * l'opération à modifier en valeur d'ouverture (`useValeursDialogue`).
 * Provisoire (consigne de l'équipe : le lead front complètera le socle à l'intégration) : le routeur du
 * socle n'affiche que les dialogues de `DIALOGUES` (app/) ; l'historique ouvre donc la page par
 * `ouvrir(route, valeurs, auRetour)` et l'affiche lui-même, dans le `Dialogue` du socle, avec ses valeurs
 * (`DialogueCourant`). À retirer quand le socle ouvrira une page avec des valeurs.
 */
const PAGES_OPERATION: Readonly<Record<string, { titre: string; composant: ComponentType }>> = {
  'operation-d-apport': { titre: "Opération d'apport", composant: OperationDApport },
  'operation-d-achat': { titre: "Opération d'achat", composant: OperationDAchat },
  'operation-de-relogement-entree': { titre: 'Opération de relogement entrée', composant: OperationDeRelogementEntree },
  'operation-de-distillation': { titre: 'Opération de distillation', composant: OperationDeDistillation },
  'operation-de-repasse': { titre: 'Opération de repasse', composant: OperationDeRepasse },
  'operation-de-dilution-alcoolique': { titre: 'Opération de dilution alcoolique', composant: OperationDeDilutionAlcoolique },
  'operation-d-embouteillage': { titre: "Opération d'embouteillage", composant: OperationDEmbouteillage },
  'operation-de-regularisation': { titre: 'Opération de régularisation', composant: OperationDeRegularisation },
  'operation-de-relogement-sortie': { titre: 'Opération de relogement sortie', composant: OperationDeRelogementSortie },
  'operation-de-vente': { titre: 'Opération de vente', composant: OperationDeVente },
};

/** Page d'opération ouverte par l'historique, affichée au-dessus de lui avec ses valeurs d'ouverture. */
function PageOperationOuverte() {
  const ouverts = useDialogues();
  const dessus = ouverts.length > 0 ? ouverts[ouverts.length - 1] : undefined;
  const page = dessus ? PAGES_OPERATION[dessus.route] : undefined;
  if (!dessus || !page) return null;
  const Composant = page.composant;
  return (
    <Dialogue titre={page.titre} icone="i-edit" onFermer={() => fermer()} actions={null}>
      <DialogueCourant.Provider value={dessus.valeurs}>
        <Composant />
      </DialogueCourant.Provider>
    </Dialogue>
  );
}

/** Opérations par page de la liste (pagination ajoutée par la maquette). */
const OPERATIONS_PAR_PAGE = 20;

/** Page d'origine ouverte en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

/** Messages d'origine de l'écran (repli « Messages de l'historique des opérations »). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: "L'opération a été supprimé sur un autre poste.", contexte: "Modifier l'opération · l'en-tête de l'opération n'existe plus" },
  {
    nature: 'Erreur',
    texte: 'Le type de mouvement Manquant/Inventaire ne peut pas être modifié. Veuillez passer par la saisie des manquants/inventaire.',
    contexte: "Modifier l'opération · ligne d'inventaire",
  },
  { nature: 'Erreur', texte: 'Ce type de mouvement est inconnu.', contexte: "Modifier l'opération · type d'opération non reconnu" },
  {
    nature: 'Information',
    texte:
      "Les opérations de distillation et de repasse modifient les compteurs alcooliques. Leur suppression entraine un décalage entre l'index du compteur et le volume d'alcool produit. Vous devrez modifier l'index du compteur concerné par l'opération de façon manuelle.",
    contexte: "Modifier l'opération · distillation ou repasse",
  },
  { nature: 'Question', texte: "Confirmez-vous la suppression complète de l'opération N° … ?", contexte: 'Supprimer (Suppr) · réponse « Non » par défaut' },
  { nature: 'Erreur', texte: 'Accès protégé niveau 3 refusé.', contexte: "Supprimer (Suppr) · autorisation « Suppression d'une opération »" },
  { nature: 'Contrôle', texte: 'Aucune ligne sélectionnée dans la liste en cours', contexte: 'Modifier (Ctrl+M), Consulter · aucune ligne choisie' },
];

type Ton = 'info' | 'succes' | 'avertissement' | 'erreur';

interface Avis {
  texte: string;
  ton: Ton;
}

/** Question de confirmation reçue de la suppression (409 `confirmation_requise`). */
interface QuestionSuppression {
  id: number;
  etape: EtapeConfirmationSuppression;
  question: string;
  detail?: string;
  demande: DemandeSuppression;
}

/** Demande de mot de passe de la suppression (409 `autorisation_requise`, [COM-R6]). */
interface AutorisationSuppression {
  id: number;
  demande: DemandeSuppression;
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Question Oui/Non d'origine : première ligne en question, les suivantes en précision. */
function decouperQuestion(texte: string): { question: string; detail?: string } {
  const [question, ...suite] = texte.replace(/\r\n/g, '\n').split('\n');
  return suite.length > 0 ? { question, detail: suite.join(' ') } : { question };
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function hl(valeur: number | undefined): string {
  return valeur === undefined ? '' : `${formatNombre(valeur, 2)} hl`;
}

function cle(ligne: LigneHistorique): string {
  return texte(ligne.ligne.IDOPERATIONS_LIGNES);
}

/** Origine (`HautRupture1`) : « %1 n° %2 », type de mouvement et numéro de l'opération. */
function titreOperation(groupe: GroupeOperation): string {
  return `${texte(groupe.entete?.CODE_TYPE_MOUVEMENT)} n° ${texte(groupe.entete?.NUM_OPERATION)}`;
}

/** « 1 ligne », « 2 lignes ». */
function pluriel(n: number, mot: string): string {
  const s = n > 1 ? 's' : '';
  return `${n} ${mot}${s}`;
}

function nombreDeLignes(n: number, replie: boolean): string {
  const s = n > 1 ? 's' : '';
  return replie ? `${pluriel(n, 'ligne')} repliée${s}` : pluriel(n, 'ligne');
}

/** Titre du détail : opération et sens de la ligne choisie. */
function titreDetail(ligne: LigneHistorique | undefined): string {
  if (!ligne) return 'Détail de la ligne';
  const sens = ligne.ligne.PRODUIT_ENTREE ? "d'entrée" : 'de sortie';
  return `${texte(ligne.entete?.CODE_TYPE_MOUVEMENT)} n° ${texte(ligne.entete?.NUM_OPERATION)} · ligne ${sens}`;
}

/** Texte de la pagination (ajoutée par la maquette). */
function textePagination(nombreOperations: number, total: number, pageCourante: number, sansRuptures: boolean): string {
  if (sansRuptures || total === 0) return `${pluriel(nombreOperations, 'opération')} pour la période`;
  const premier = pageCourante * OPERATIONS_PAR_PAGE + 1;
  const dernier = Math.min(total, (pageCourante + 1) * OPERATIONS_PAR_PAGE);
  return `Opérations ${premier} à ${dernier} sur ${total} pour la période`;
}

interface LigneProps {
  ligne: LigneHistorique;
  choisie: boolean;
  onChoisir: (ligne: LigneHistorique) => void;
  onDetail: (ligne: LigneHistorique) => void;
}

/** Une ligne d'opération : choisie au clic ou au clavier (Entrée, Espace). */
function LigneOperation({ ligne, choisie, onChoisir, onDetail }: Readonly<LigneProps>) {
  const { ligne: l, entete } = ligne;
  const entree = l.PRODUIT_ENTREE === true;
  const inventaire = entete?.IDTYPE_OPERATION === TYPE_OPERATION.inventaire;
  const auClavier = (event: KeyboardEvent<HTMLTableRowElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onChoisir(ligne);
    }
  };
  const voir = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    event.stopPropagation();
    onDetail(ligne);
  };
  return (
    <tr className={choisie ? 'is-selected' : undefined} aria-selected={choisie} tabIndex={0} onClick={() => onChoisir(ligne)} onKeyDown={auClavier}>
      <td>{texte(l.IDOPERATIONS_LIGNES)}</td>
      <td>
        <div className="cell-main">
          <Icone nom={inventaire ? 'check' : 'refresh'} />
          <span>
            <strong>
              <span>{texte(entete?.NUM_OPERATION)}</span> · <span>{texte(entete?.LIBELLE_OPERATION)}</span>
            </strong>
            <small>
              <span>{texte(entete?.CAMPAGNE)}</span> · <span>{texte(entete?.CODE_TYPE_MOUVEMENT)}</span>
            </small>
          </span>
        </div>
      </td>
      <td>
        <span>{formatDateHeure(entete?.DATE_MVT)}</span>
        <br />
        <small className="muted">
          {formatDate(entete?.DATE_DEBUT)}
        </small>
      </td>
      <td>
        <Badge ton={entree ? 'info' : 'alerte'}>
          <Icone nom={entree ? 'down' : 'up'} />
          {entree ? 'Entrée' : 'Sortie'}
        </Badge>
      </td>
      <td>
        <span>{texte(l.LIBELLE_PRODUIT)}</span>
        <br />
        <small className="muted">
          <span>{texte(l.LIBELLE_FAMILLE)}</span> · <span>{texte(l.LIBELLE_PRODUIT_DOUANE)}</span>
        </small>
        {inventaire && (
          <>
            <br />
            <Badge>
              <Icone nom="chart" />
              Stock constaté
            </Badge>
          </>
        )}
      </td>
      <td>
        <span>{texte(entete?.LIBELLE_SITE)}</span>
        <br />
        <small className="muted">
          {texte(l.LIBELLE_CUVE)}
        </small>
      </td>
      <td className="table__num">
        {l.DEGRE === undefined ? '' : `${formatNombre(l.DEGRE, 2)} % vol.`}
      </td>
      <td className="table__num">
        <span>{hl(l.QTE_ENTREE)}</span>
        <br />
        <small className="muted">
          {hl(l.QTE_PIQUETTE_ENTREE)}
        </small>
      </td>
      <td className="table__num">
        <span>{hl(l.QTE_SORTIE)}</span>
        <br />
        <small className="muted">
          {hl(l.QTE_PIQUETTE_SORTIE)}
        </small>
      </td>
      <td className="table__num">
        <span>{formatNombre(ligne.alcoolEntree, 2)}</span> · <strong>{formatNombre(ligne.alcoolSortie, 2)}</strong>
      </td>
      <td className="table__actions">
        <a className="btn btn--ghost btn--small" href="#/historique-des-operations" onClick={voir} aria-label={`Voir le détail de la ligne ${texte(l.IDOPERATIONS_LIGNES)}, opération ${texte(entete?.NUM_OPERATION)}`}>
          <Icone nom="info" />
          Voir le détail
        </a>
      </td>
    </tr>
  );
}

interface GroupeProps {
  groupe: GroupeOperation;
  replie: boolean;
  ruptures: boolean;
  choisie: string | undefined;
  onBasculer: (groupe: GroupeOperation) => void;
  onChoisir: (ligne: LigneHistorique) => void;
  onDetail: (ligne: LigneHistorique) => void;
}

/** Rupture par opération (`HautRupture1`) : en-tête de groupe, puis ses lignes si elle est dépliée. */
function GroupeLignes({ groupe, replie, ruptures, choisie, onBasculer, onChoisir, onDetail }: Readonly<GroupeProps>) {
  const visibles = ruptures && replie ? [] : groupe.lignes;
  return (
    <tbody>
      {ruptures && (
        <tr>
          <th scope="rowgroup" colSpan={11}>
            <div className="row">
              <Bouton variante="fantome" taille="petit" seuleIcone aria-expanded={!replie} aria-label={`${replie ? 'Déplier' : 'Replier'} les lignes de l'opération ${titreOperation(groupe)}`} onClick={() => onBasculer(groupe)}>
                <Bulle
                  ton={replie ? undefined : 'info'}
                  icone={replie ? 'down' : 'up'}
                  data-testid={replie ? 'Img_Plus' : 'Img_Moins'}
                  role="img"
                  aria-label={replie ? "Lignes de l'opération repliées" : "Lignes de l'opération affichées"}
                />
              </Bouton>
              <strong>{titreOperation(groupe)}</strong>
              <span className="muted">
                {formatDate(groupe.entete?.DATE_MVT)} · {texte(groupe.entete?.LIBELLE_SITE)} · {nombreDeLignes(groupe.lignes.length, replie)}
              </span>
            </div>
          </th>
        </tr>
      )}
      {visibles.map((ligne) => (
        <LigneOperation key={cle(ligne)} ligne={ligne} choisie={choisie === cle(ligne)} onChoisir={onChoisir} onDetail={onDetail} />
      ))}
    </tbody>
  );
}

/** Une valeur du détail de la ligne : son intitulé et sa valeur. */
function Valeur({ libelle, valeur }: Readonly<{ libelle: string; testid: string; valeur: string }>) {
  return (
    <div>
      <Etiquette>{libelle}</Etiquette>
      <p>{valeur}</p>
    </div>
  );
}

/** Détail de la ligne choisie (`#fiche`) : les colonnes d'origine que le tableau ne porte pas. */
function DetailLigne({ ligne }: Readonly<{ ligne: LigneHistorique | undefined }>) {
  if (!ligne) {
    return <CarteSousTitre>Aucune ligne sélectionnée dans la liste en cours</CarteSousTitre>;
  }
  const { ligne: l, entete: e } = ligne;
  return (
    <>
      <Repli titre={<h3 className="card__title">Opération et documents</h3>} open>
        <Grille colonnes={3}>
          <Valeur libelle="Sous entrepositaire" testid="LIBELLE_SOUS_ENTREPOSITAIRE" valeur={texte(e?.LIBELLE_SOUS_ENTREPOSITAIRE)} />
          <Valeur libelle="Type de régie" testid="CODE_TYPE_REGIE" valeur={texte(e?.CODE_TYPE_REGIE)} />
          <Valeur libelle="Type de sortie" testid="CODE_TYPE_SORTIE" valeur={texte(e?.CODE_TYPE_SORTIE)} />
          <Valeur libelle="Numéro de timbre" testid="NUM_TIMBRE" valeur={texte(e?.NUM_TIMBRE)} />
          <Valeur libelle="Numéro d'accompagnement" testid="NUM_DOC_ACCOMPAGNEMENT" valeur={texte(e?.NUM_DOC_ACCOMPAGNEMENT)} />
          <Valeur libelle="Numéro de laissez passer" testid="NUM_LAISSEZ_PASSER" valeur={texte(e?.NUM_LAISSEZ_PASSER)} />
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Produit et fiscalité</h3>} open>
        <Grille colonnes={3}>
          <Valeur libelle="Catégorie" testid="CODE_CATEGORIE_PRODUIT" valeur={texte(l.CODE_CATEGORIE_PRODUIT)} />
          <Valeur libelle="Type de droit" testid="LIBELLE_TYPE_DROIT" valeur={texte(l.LIBELLE_TYPE_DROIT)} />
          <div>
            <Etiquette>Produit en entrée</Etiquette>
            <p>
              <Badge ton={l.PRODUIT_ENTREE ? 'info' : undefined}>
                <span className="dot"></span>
                {l.PRODUIT_ENTREE ? 'Oui' : 'Non'}
              </Badge>
            </p>
          </div>
          <Valeur libelle="Unité" testid="LIBELLE_UNITE_1" valeur={texte(l.LIBELLE_UNITE_1)} />
          <Valeur libelle="Unité piquette" testid="LIBELLE_UNITE_2" valeur={texte(l.LIBELLE_UNITE_2)} />
          <Valeur libelle="Capacité bouteille (l)" testid="CAPACITE_BOUTEILLE" valeur={formatNombre(l.CAPACITE_BOUTEILLE, 2)} />
        </Grille>
      </Repli>
      <DetailComplementaire ligne={ligne} />
    </>
  );
}

/**
 * Replis fermés du détail : compteur alcoolique (lignes en entrée seulement, comme `RAD_AFFICHE`),
 * tiers et sites externes, quantités constatées, identifiants.
 */
function DetailComplementaire({ ligne }: Readonly<{ ligne: LigneHistorique }>) {
  const { ligne: l, entete: e } = ligne;
  const compteur = l.PRODUIT_ENTREE === true ? e : undefined;
  return (
    <>
      <Repli titre={<h3 className="card__title">Compteur alcoolique</h3>}>
        <Grille colonnes={3}>
          <Valeur libelle="Compteur alcoolique" testid="NUM_COMPTEUR" valeur={texte(compteur?.NUM_COMPTEUR)} />
          <Valeur libelle="Index volume avant" testid="INDEX_VOLUME_AVANT" valeur={formatNombre(compteur?.INDEX_VOLUME_AVANT, 2)} />
          <Valeur libelle="Index volume après" testid="INDEX_VOLUME_APRES" valeur={formatNombre(compteur?.INDEX_VOLUME_APRES, 2)} />
          <Valeur libelle="Volume" testid="VOLUME" valeur={hl(l.VOLUME)} />
          <Valeur libelle="Index alcool avant" testid="INDEX_ALCOOL_AVANT" valeur={formatNombre(compteur?.INDEX_ALCOOL_AVANT, 2)} />
          <Valeur libelle="Index alcool après" testid="INDEX_ALCOOL_APRES" valeur={formatNombre(compteur?.INDEX_ALCOOL_APRES, 2)} />
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Tiers et sites externes</h3>}>
        <Grille colonnes={3}>
          <Valeur libelle="Fournisseur" testid="RAISON_SOCIALE_FOURNISSEUR" valeur={texte(e?.RAISON_SOCIALE_FOURNISSEUR)} />
          <Valeur libelle="Client" testid="RAISON_SOCIALE_CLIENT" valeur={texte(e?.RAISON_SOCIALE_CLIENT)} />
          <Valeur libelle="Destinataire" testid="RAISON_SOCIALE_DESTINATAIRE" valeur={texte(e?.RAISON_SOCIALE_DESTINATAIRE)} />
          <Valeur libelle="Site distillerie externe" testid="LIBELLE_SITE_EXTERNE" valeur={texte(e?.LIBELLE_SITE_EXTERNE)} />
          <Valeur libelle="Sous entrepositaire externe" testid="LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE" valeur={texte(e?.LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE)} />
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Quantités constatées (inventaire)</h3>}>
        <Grille colonnes={3}>
          <Valeur libelle="Qté constatée" testid="QTE_CONSTATEE" valeur={hl(l.QTE_CONSTATEE)} />
          <Valeur libelle="Qté piquette constatée" testid="QTE_PIQUETTE_CONSTATEE" valeur={hl(l.QTE_PIQUETTE_CONSTATEE)} />
          <Valeur libelle="Alcool puissance constaté" testid="QTE_ALCOOL_CONSTATEE" valeur={formatNombre(l.QTE_ALCOOL_CONSTATEE, 2)} />
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Identifiants techniques</h3>}>
        <Grille colonnes={3}>
          <Valeur libelle="Ligne d'opération" testid="IDOPERATIONS_LIGNES" valeur={texte(l.IDOPERATIONS_LIGNES)} />
          <Valeur libelle="En-tête d'opération" testid="IDOPERATIONS_ENTETES" valeur={texte(l.IDOPERATIONS_ENTETES)} />
          <Valeur libelle="Type d'opération" testid="IDTYPE_OPERATION" valeur={texte(e?.IDTYPE_OPERATION)} />
        </Grille>
      </Repli>
    </>
  );
}

export default function HistoriqueDesOperations() {
  const operations = useGateway(operationsEntetesGateway);
  const operationsLignes = useGateway(operationsLignesGateway);
  const produitsPort = useGateway(produitsGateway);

  const [toutes, setToutes] = useState<LigneHistorique[]>([]);
  const [choixPeriode, setChoixPeriode] = useState<number>(PERIODE_OUVERTURE);
  const [periode, setPeriode] = useState<Periode>(() => calculerPeriode(PERIODE_OUVERTURE, new Date()) ?? { du: '', au: '' });
  const [sansRuptures, setSansRuptures] = useState(false);
  const [replies, setReplies] = useState<ReadonlySet<string>>(new Set());
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  /** Lignes gardées (« Garder ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<ReadonlySet<string> | null>(null);
  const [choisie, setChoisie] = useState<string | undefined>(undefined);
  const [page, setPage] = useState(0);
  const [avis, setAvis] = useState<Avis | null>(null);
  /** Page de la dernière opération ouverte par « Modifier l'opération » (`sFiche` de l'origine). */
  const [fiche, setFiche] = useState('');
  const [question, setQuestion] = useState<QuestionSuppression | null>(null);
  const [autorisation, setAutorisation] = useState<AutorisationSuppression | null>(null);
  const detail = useRef<HTMLElement>(null);

  function afficher(texteAvis: string, ton: Ton) {
    setAvis({ texte: texteAvis, ton });
  }

  function afficherErreur(cause: unknown) {
    afficher(messageErreur(cause), 'erreur');
  }

  /** Origine (`RAD_AFFICHE`) : lecture des lignes, de leurs en-têtes et des produits. */
  async function charger() {
    try {
      const [lignes, entetes, produits] = await Promise.all([operationsLignes.list(), operations.list(), produitsPort.list()]);
      setToutes(construireLignes(lignes, entetes, produits));
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  const filtrees = trierLignes(
    toutes.filter((l) => dansLaPeriode(l, periode) && correspondALaRecherche(l, recherche) && (gardees === null || gardees.has(cle(l)))),
  );
  const groupes = sansRuptures ? [{ idOperation: undefined, entete: undefined, lignes: filtrees }] : regrouperParOperation(filtrees);
  const nombrePages = Math.max(1, Math.ceil(groupes.length / OPERATIONS_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const groupesAffiches = sansRuptures ? groupes : groupes.slice(pageCourante * OPERATIONS_PAR_PAGE, (pageCourante + 1) * OPERATIONS_PAR_PAGE);
  const nombreOperations = sansRuptures ? regrouperParOperation(filtrees).length : groupes.length;
  const ligneChoisie = filtrees.find((l) => cle(l) === choisie);
  const datesGrisees = choixPeriode !== PERIODE_SAISIE_LIBRE;

  /** Origine (`Sel_periode`, à chaque modification › `Calcule_Periode`) : dates de la période choisie. */
  function choisirPeriode(valeur: number) {
    setChoixPeriode(valeur);
    const calculee = calculerPeriode(valeur, new Date());
    if (calculee) setPeriode(calculee);
    setPage(0);
  }

  /** Origine (`Interr_masquerrupture`, à chaque modification) : retri et ruptures masquées ou affichées. */
  function basculerRuptures(masquer: boolean) {
    setSansRuptures(masquer);
    setPage(0);
  }

  /** Origine (`Tout développer` › `TableDérouleTout`, `Tout replier` › `TableEnrouleTout`). */
  function toutDevelopper() {
    setReplies(new Set());
  }

  function toutReplier() {
    setReplies(new Set(groupes.map((g) => texte(g.idOperation))));
  }

  function basculerGroupe(groupe: GroupeOperation) {
    const id = texte(groupe.idOperation);
    setReplies((courant) => {
      const suivant = new Set(courant);
      if (suivant.has(id)) suivant.delete(id);
      else suivant.add(id);
      return suivant;
    });
  }

  function montrerDetail(ligne: LigneHistorique) {
    setChoisie(cle(ligne));
    detail.current?.scrollIntoView({ block: 'start' });
    detail.current?.focus();
  }

  /** Origine (`Imprimer_l_historique` › `Imprimer`, `FAAExécute(faaImprimeEtatSurTable)`) : impression de la liste. */
  function imprimerLHistorique() {
    window.print();
  }

  /**
   * Origine (`Imprimer_Operation` › `Lance_Edition_Operation`) : sans ligne choisie, rien ; sinon l'état de
   * l'opération selon son type, et pour un type sans état « Impression non disponible. ».
   */
  function imprimerLOperationSelectionnee() {
    if (!ligneChoisie) return;
    const type = ligneChoisie.entete?.IDTYPE_OPERATION;
    if (ficheDuType(type).statut === 'inconnu') {
      afficher('Impression non disponible. En cours de développement.', 'info');
      return;
    }
    // À reprendre : états des opérations (`Lance_Edition`) : aucun port « produire un document » au contrat (DEC-16).
  }

  /** Origine (`Imprimer` › Clic de l'écran) : impression de l'opération de la ligne choisie. */
  function imprimerCtrlP() {
    imprimerLOperationSelectionnee();
  }

  /**
   * Origine (`Modifier_operation`) : relit l'en-tête de l'opération, refuse l'inventaire et un type
   * inconnu, informe sur les compteurs pour une distillation ou une repasse, puis ouvre sa page.
   */
  async function modifierLOperation() {
    let entetes: OperationsEntetes[];
    try {
      entetes = await operations.list();
    } catch (cause) {
      afficherErreur(cause);
      return;
    }
    const entete = entetes.find((e) => e.IDOPERATIONS_ENTETES !== undefined && e.IDOPERATIONS_ENTETES === ligneChoisie?.ligne.IDOPERATIONS_ENTETES);
    // Règle d'origine : [OPE-R14] en-tête introuvable (supprimé sur un autre poste) : message, arrêt.
    if (!entete) {
      afficher("L'opération a été supprimé sur un autre poste.", 'erreur');
      return;
    }
    const choix = ficheDuType(ligneChoisie?.entete?.IDTYPE_OPERATION);
    // Règle d'origine : [OPE-R15] le manquant/inventaire ne se modifie pas ici.
    if (choix.statut === 'inventaire') {
      afficher('Le type de mouvement Manquant/Inventaire ne peut pas être modifié.\nVeuillez passer par la saisie des manquants/inventaire.', 'erreur');
      return;
    }
    // Règle d'origine : [OPE-R16] type d'opération inconnu.
    if (choix.statut === 'inconnu') {
      afficher('Ce type de mouvement est inconnu.', 'erreur');
      return;
    }
    setFiche(choix.route);
    if (modifieLesCompteurs(entete.IDTYPE_OPERATION)) {
      afficher(
        "Les opérations de distillation et de repasse modifient les compteurs alcooliques.\nLeur suppression entraine un décalage entre l'index du compteur et le volume d'alcool produit.\nVous devrez modifier l'index du compteur concerné par l'opération de façon manuelle.",
        'info',
      );
    }
    // Origine (`MDIOuvre_OU_Active(sfiche, …, IDOPERATIONS_ENTETES, …)`) : page de l'opération en
    // modification, au-dessus de l'historique ; la liste est relue à sa fermeture.
    ouvrir(choix.route, { IDOPERATIONS_ENTETES: entete.IDOPERATIONS_ENTETES }, () => void charger());
    /*
     * À reprendre : paramètre `bSansEnregistrement_Operation_Supprimé` (option « Administrateur »), sans
     * équivalent au contrat. À reprendre : option « Administrateur » du menu contextuel (`MCTX_suppr`, même traitement avec
     * `bSansEnregistrement_Operation_Supprimé`) : sans équivalent au contrat.
     */
  }

  /**
   * Origine (`Nouveau` › `Ouvre_Fiche("Création")`) : sans page de fiche (`sFiche` vide à l'ouverture),
   * rien ; après « Modifier l'opération », la page de ce type d'opération s'ouvre en création.
   * Règle d'origine : [OPE-R17] contrôle avant création (`BDD.Controle_Avant_Modifications`) : il ne porte
   * de règle que pour les transferts d'apports ([COM-R1], [COM-R2]), sans effet sur cette liste.
   */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (fiche === '') return;
    ouvrir(fiche, { IDOPERATIONS_ENTETES: 0 }, () => void charger());
  }

  /**
   * Origine (`Modifier`, `Consulte` › `Ouvre_Fiche("Modif" / "Visu")`), selon la maquette : la ligne choisie
   * s'affiche dans le détail de la page, qui n'a pas d'autre fiche.
   * Règle d'origine : [OPE-R18] aucune ligne choisie : message.
   * Règle d'origine : [OPE-R19] 1 000 lignes choisies ou plus : question — sans objet, une seule ligne se choisit.
   */
  function ouvrirDetail(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (!ligneChoisie) {
      afficher('Aucune ligne sélectionnée dans la liste en cours', 'erreur');
      return;
    }
    montrerDetail(ligneChoisie);
  }

  /** Suppression par le port (`Supprime_Operation`) : chaque refus du serveur se traite puis la demande repart. */
  async function demanderSuppression(id: number, demande: DemandeSuppression) {
    try {
      const resultat = await operations.supprimer(String(id), demande);
      if (resultat.statut === 'supprimee') {
        setChoisie(undefined);
        await charger();
        afficher('Enregistré.', 'succes');
      } else if (resultat.statut === 'autorisation_requise') {
        setAutorisation({ id, demande });
      } else {
        setQuestion({ id, etape: resultat.etape, demande, ...decouperQuestion(resultat.question) });
      }
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  /**
   * Origine (`Supprimer` › Clic de l'écran) : sans ligne choisie, rien ; sinon `Supprime_Operation` de
   * l'opération de la ligne, puis la liste est relue.
   * Règle d'origine : [COM-R6] mot de passe de niveau 3 « Suppression d'une opération » (serveur).
   * Règle d'origine : [COM-R107] opération introuvable, DRM déposée, puis trois confirmations (serveur).
   * Règle d'origine : [COM-R108] recalcul des stocks d'un inventaire (serveur, 501 pour l'instant).
   * Règle d'origine : [COM-R11] enregistrement du journal (serveur).
   * À reprendre : impression de l'opération avant les confirmations (`Lance_Edition_Operation`) : aucun port
   * « produire un document » au contrat.
   * [OPE-R20] et [OPE-R21] (procédure `Supprimer` du modèle de liste) ne s'appliquent qu'au volet
   * « Sélections », absent de la page : la suppression de la liste passe par le code de l'écran.
   */
  function supprimer() {
    const id = ligneChoisie?.ligne.IDOPERATIONS_ENTETES;
    if (id === undefined) return;
    setAvis(null);
    void demanderSuppression(id, {});
  }

  function repondreOui() {
    if (!question) return;
    const { id, etape, demande } = question;
    setQuestion(null);
    void demanderSuppression(id, { ...demande, [etape]: true });
  }

  function validerMotDePasse(motDePasse: string) {
    if (!autorisation) return;
    const { id, demande } = autorisation;
    setAutorisation(null);
    // Origine ([COM-R6]) : un mot de passe vide n'est pas vérifié.
    if (motDePasse.trim() === '') return;
    void demanderSuppression(id, { ...demande, motDePasse });
  }

  /**
   * Origine (`BtnGarder` › `Garder`) : les lignes choisies sont gardées ; la liste n'affiche plus qu'elles
   * (`RAD_AFFICHE(sFiltreIn)`) jusqu'à « Tout Voir ». Le volet « Sélections » d'origine n'est pas dans la
   * maquette : les deux étapes de l'origine se font sur la liste.
   */
  function garder() {
    if (!ligneChoisie) return;
    setGardees(new Set([cle(ligneChoisie)]));
    setPage(0);
  }

  /** Origine (`BtnToutVoir` › `ToutVoir`) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    setRecherche('');
    setSaisieRecherche('');
    void charger();
  }

  /** Origine (`BtnOK`) : rend les identifiants des lignes choisies à l'appelant (`Genere_Filtre(Vrai)`). */
  function selectionner() {
    if (!ligneChoisie) return;
    fermer(texte(ligneChoisie.ligne.IDOPERATIONS_LIGNES));
  }

  const caption = periode.du || periode.au ? `Lignes des opérations du ${formatDate(periode.du)} au ${formatDate(periode.au)}, regroupées par opération` : 'Lignes des opérations, regroupées par opération';

  return (
    <>
    <div data-page="historique-des-operations">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Historique des opérations</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Historique des opérations</h1>
          <p className="page-subtitle">
            Lignes des opérations de cave (apports, achats, distillations, repasses, dilutions, embouteillages, relogements, régularisations, ventes, inventaires), regroupées par numéro d'opération.
          </p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte data-page="historique-des-operations" aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Lignes des opérations</CarteTitre>
          <Badge>
            {pluriel(nombreOperations, 'opération')} · {pluriel(filtrees.length, 'ligne')}
          </Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Choisir la période et rechercher">
          <fieldset className="row">
            <legend className="label">Période</legend>
            {PERIODES.map((choix) => (
              <label className="check" key={choix.valeur}>
                <Choix name="historique-periode" checked={choixPeriode === choix.valeur} onChange={() => choisirPeriode(choix.valeur)} /> {choix.libelle}
              </label>
            ))}
          </fieldset>
          <Champ>
            <Libelle>Du</Libelle>
            <Saisie type="date" value={periode.du} disabled={datesGrisees} onChange={(event) => setPeriode((p) => ({ ...p, du: event.target.value }))} />
          </Champ>
          <Champ>
            <Libelle>Au</Libelle>
            <Saisie type="date" value={periode.au} disabled={datesGrisees} onChange={(event) => setPeriode((p) => ({ ...p, au: event.target.value }))} />
          </Champ>
          <Saisie
            className="search"
            type="search"
            aria-label="Rechercher par numéro d'opération, produit ou cuve"
            placeholder="N° d'opération, produit ou cuve"
            value={saisieRecherche}
            onChange={(event) => setSaisieRecherche(event.target.value)}
          />
          <Bouton
            variante="fantome"
            taille="petit"
            onClick={() => {
              setRecherche(saisieRecherche);
              setPage(0);
            }}
          >
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <label className="check">
            <Case className={sansRuptures ? 'switch' : 'switch switch--off'} checked={sansRuptures} onChange={(event) => basculerRuptures(event.target.checked)} /> Ne pas afficher les ruptures par numéro d'opération
          </label>
          <Espace />
          <Bouton variante="fantome" taille="petit" disabled={sansRuptures} onClick={toutDevelopper}>
            <Icone nom="down" />
            Tout développer
          </Bouton>
          <Bouton variante="fantome" taille="petit" disabled={sansRuptures} onClick={toutReplier}>
            <Icone nom="up" />
            Tout replier
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <a className="btn btn--small" href="#/historique-des-operations" aria-keyshortcuts="Insert" onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href="#/historique-des-operations" aria-keyshortcuts="Control+M" onClick={ouvrirDetail}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href="#/historique-des-operations" onClick={ouvrirDetail}>
            <Icone nom="file" />
            Consulter
          </a>
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          {/* Menus de la maquette toujours dépliés : leurs entrées restent des boutons directs, comme à l'origine. */}
          <div className="menu" role="group" aria-label="Impression">
            <Bouton variante="fantome" taille="petit" aria-keyshortcuts="Control+P" onClick={imprimerCtrlP}>
              <Icone nom="print" />
              Imprimer (Ctrl+P)
            </Bouton>
            <div className="menu__list">
              <Bouton onClick={imprimerLHistorique}>
                <Icone nom="print" />
                Imprimer l'historique
              </Bouton>
              <Bouton onClick={imprimerLOperationSelectionnee}>
                <Icone nom="print" />
                Imprimer l'opération sélectionnée
              </Bouton>
            </div>
          </div>
          <div className="menu" role="group" aria-label="Plus d'actions">
            <div className="menu__list">
              <Bouton aria-keyshortcuts="Control+G" onClick={garder}>
                <Icone nom="filter" />
                Garder (Ctrl+G)
              </Bouton>
            </div>
          </div>
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        {/* Zone défilante (défilement horizontal du kit, colonne d'actions collée à droite) : focalisable pour défiler au clavier. */}
        <ZoneTableau role="region" tabIndex={0} aria-label="Tableau des lignes des opérations, défilant horizontalement">
          <Tableau>
            <caption>{caption}</caption>
            <thead>
              <tr>
                <th scope="col">
                  Ligne d'opération
                </th>
                <th scope="col" aria-sort="descending">
                  <span>N°</span> · <span>Opération</span>
                  <br />
                  <small>
                    <span>Campagne</span> · <span>Type mouvement</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Date</span>
                  <br />
                  <small>Date début</small>
                </th>
                <th scope="col">
                  Sens
                </th>
                <th scope="col">
                  <span>Produit</span>
                  <br />
                  <small>
                    <span>Famille</span> · <span>Produit douane</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Site distillerie</span>
                  <br />
                  <small>Cuve</small>
                </th>
                <th scope="col" className="table__num">
                  Degré
                </th>
                <th scope="col" className="table__num">
                  <span>Qté entrée</span>
                  <br />
                  <small>Piquette</small>
                </th>
                <th scope="col" className="table__num">
                  <span>Qté sortie</span>
                  <br />
                  <small>Piquette</small>
                </th>
                <th scope="col" className="table__num">
                  Alcool puissance
                  <br />
                  <small>
                    <span>Entrée</span> · <span>Sortie</span>
                  </small>
                </th>
                <th scope="col" className="table__actions">
                  Actions
                </th>
              </tr>
            </thead>
            {groupesAffiches.map((groupe) => (
              <GroupeLignes
                key={texte(groupe.idOperation) || 'lignes'}
                groupe={groupe}
                replie={replies.has(texte(groupe.idOperation))}
                ruptures={!sansRuptures}
                choisie={choisie}
                onBasculer={basculerGroupe}
                onChoisir={(ligne) => setChoisie(cle(ligne))}
                onDetail={montrerDetail}
              />
            ))}
          </Tableau>
        </ZoneTableau>
        <nav className="row" aria-label="Pagination de la liste">
          <span className="muted">
            {textePagination(nombreOperations, groupes.length, pageCourante, sansRuptures)}
          </span>
          <Espace />
          <GroupeBoutons>
            <Bouton variante="fantome" taille="petit" disabled={sansRuptures || pageCourante === 0} onClick={() => setPage(pageCourante - 1)}>
              <Icone nom="up" />
              Précédent
            </Bouton>
            <Bouton variante="fantome" taille="petit" disabled={sansRuptures || pageCourante >= nombrePages - 1} onClick={() => setPage(pageCourante + 1)}>
              Suivant
              <Icone nom="down" />
            </Bouton>
          </GroupeBoutons>
        </nav>
      </Carte>
      <section className="stack" id="fiche" ref={detail} tabIndex={-1} aria-labelledby="t-fiche">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="t-fiche">{titreDetail(ligneChoisie)}</CarteTitre>
          </CarteEnTete>
          {ligneChoisie && (
            <CarteSousTitre>
              {[texte(ligneChoisie.ligne.LIBELLE_PRODUIT), texte(ligneChoisie.ligne.LIBELLE_CUVE), formatNombre(ligneChoisie.ligne.DEGRE, 2)].filter(Boolean).join(' · ')}
            </CarteSousTitre>
          )}
        </Carte>
        <Ligne>
          <span className="muted">Détail de la ligne sélectionnée dans l'historique.</span>
          <Espace />
          <Bouton aria-describedby="t-fiche" onClick={() => void modifierLOperation()}>
            <Icone nom="edit" />
            Modifier l'opération
          </Bouton>
        </Ligne>
        <DetailLigne ligne={ligneChoisie} />
      </section>
      <MessagesEcran titre="Messages de l'historique des opérations" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>{nombreDeLignes(filtrees.length, false)}</Montant>
        <Espace />
        <Bouton variante="principal" hidden={!OUVERTURE_EN_SELECTION} onClick={selectionner}>
          <Icone nom="check" />
          Sélectionner
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {question && (
        <QuestionOuiNon question={question.question} detail={question.detail} danger onOui={repondreOui} onNon={() => setQuestion(null)} />
      )}
      {autorisation && (
        <DialogueSaisie
          titre="Accès protégé niveau 3"
          texte="Mot de passe :"
          etiquette="Mot de passe"
          masque
          onValider={validerMotDePasse}
          onAnnuler={() => setAutorisation(null)}
        />
      )}
    </div>
    <PageOperationOuverte />
    </>
  );
}
