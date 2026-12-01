// Écran construit d'après sa maquette (page proposée par l'IA : docs/maquettes/table_operations_lignes_supprimees.html), branché.
import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import './historiques.css';
import { operationsEntetesGateway } from '../../../entities/operations-entetes';
import { operationsEntetesSupprimeesGateway } from '../../../entities/operations-entetes-supprimees';
import { operationsLignesSupprimeesGateway } from '../../../entities/operations-lignes-supprimees';
import { produitsGateway } from '../../../entities/produits';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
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
  Champ,
  Choix,
  Espace,
  FilAriane,
  Grille,
  Icone,
  Libelle,
  Montant,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { EtatOuiNon, Message, MessagesEcran, ValeurAffichee, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';
import { PERIODES, PERIODE_OUVERTURE, PERIODE_SAISIE_LIBRE, calculerPeriode, ficheDuType, type Periode } from '../model/historique';
import {
  construireLignesSupprimees,
  regrouperLignesSupprimees,
  supprimeeCorrespond,
  supprimeeDansLaPeriode,
  trierLignesSupprimees,
  type GroupeSupprime,
  type LigneSupprimee,
} from '../model/historique-supprimees';

/**
 * Écran d'origine Historique des opérations supprimées (« Historique des opérations supprimées »), lot L2 —
 * Opérations de cave. Lignes supprimées (`OPERATIONS_LIGNES_SUPPRIMEES`) avec l'en-tête supprimé de leur
 * opération (`OPERATIONS_ENTETES_SUPPRIMEES`), regroupées par opération, filtrées sur la période « Du » / « Au ».
 *
 * À reprendre : filtres d'ouverture (produit, type d'opération, site, sous entrepositaire, famille
 * d'opérations) et libellé « Produit : … » du titre : la page est ouverte par son adresse, sans paramètre.
 * À reprendre : site distillerie par défaut de la requête (`nIDSITES_DISTILLERIES_Defaut`) : valeur absente du code fourni.
 * À reprendre : contrôles de lecture des paramètres à l'ouverture ([COM-R3], [COM-R4], [COM-R5], [COM-R7]
 * et contrôles de type et de bornes des valeurs) : la lecture des paramètres du socle n'est pas disponible
 * (CONTRAT-LOT.md, « Paramètres »), et le code fourni de l'écran ne dit pas quel paramètre il lit.
 */

/** Page d'origine ouverte en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

/** Messages d'origine de l'écran (repli « Messages de la liste »), textes de la spécification. */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: 'Aucune ligne sélectionnée dans la liste en cours', contexte: 'Modifier, Consulter · aucune ligne choisie' },
  {
    nature: 'Question',
    texte: 'Vous avez demandé à passer en modification sur [nombre] fiche(s). Cette opération peut être relativement longue.',
    contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus',
  },
  { nature: 'Information', texte: 'Impression non disponible. En cours de développement.', contexte: "Imprimer l'opération sélectionnée · type d'opération sans état" },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · paramètre d\'affichage mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · même cas' },
  { nature: 'Contrôle', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu' },
  { nature: 'Contrôle', texte: 'La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur de paramètre trop longue' },
];

type Ton = 'info' | 'succes' | 'avertissement' | 'erreur';

interface Avis {
  texte: string;
  ton: Ton;
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function hl(valeur: number | undefined): string {
  return valeur === undefined ? '' : `${formatNombre(valeur, 2)} hl`;
}

function cle(ligne: LigneSupprimee): string {
  return texte(ligne.ligne.IDOPERATIONS_LIGNES);
}

/** Origine (`HautRupture1`) : « %1 n° %2 », type de mouvement et numéro de l'opération. */
function titreOperation(groupe: GroupeSupprime): string {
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

interface LigneProps {
  ligne: LigneSupprimee;
  choisie: boolean;
  onChoisir: (ligne: LigneSupprimee) => void;
  onDetail: (ligne: LigneSupprimee) => void;
}

/** Une ligne supprimée : choisie au clic ou au clavier (Entrée, Espace). */
function LigneOperationSupprimee({ ligne, choisie, onChoisir, onDetail }: Readonly<LigneProps>) {
  const { ligne: l, entete } = ligne;
  const entree = l.PRODUIT_ENTREE === true;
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
          <Icone nom="download" />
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
        <span>{formatDate(entete?.DATE_MVT)}</span>
        <br />
        <small className="muted">{formatDate(entete?.DATE_DEBUT)}</small>
      </td>
      <td>
        {/* Origine (`COL_SENS`) : « + » en entrée, « - » en sortie ; le texte porte le sens. */}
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
      </td>
      <td>
        <span>{texte(entete?.LIBELLE_SITE)}</span>
        <br />
        <small className="muted">{texte(l.LIBELLE_CUVE)}</small>
      </td>
      <td className="table__num">{l.DEGRE === undefined ? '' : `${formatNombre(l.DEGRE, 2)} % vol.`}</td>
      <td className="table__num">
        <span>{hl(l.QTE_ENTREE)}</span>
        <br />
        <small className="muted">{hl(l.QTE_PIQUETTE_ENTREE)}</small>
      </td>
      <td className="table__num">
        <span>{hl(l.QTE_SORTIE)}</span>
        <br />
        <small className="muted">{hl(l.QTE_PIQUETTE_SORTIE)}</small>
      </td>
      <td className="table__num">
        <strong>{formatNombre(ligne.alcool, 2)}</strong>
      </td>
      <td className="table__actions">
        <a
          className="btn btn--ghost btn--small"
          href="#/historique-des-operations-supprimees"
          onClick={voir}
          aria-label={`Voir le détail de la ligne ${texte(l.IDOPERATIONS_LIGNES)}, opération ${texte(entete?.NUM_OPERATION)}`}
        >
          <Icone nom="info" />
          Voir le détail
        </a>
      </td>
    </tr>
  );
}

interface GroupeProps {
  groupe: GroupeSupprime;
  replie: boolean;
  choisie: string | undefined;
  onBasculer: (groupe: GroupeSupprime) => void;
  onChoisir: (ligne: LigneSupprimee) => void;
  onDetail: (ligne: LigneSupprimee) => void;
}

/** Rupture par opération (`HautRupture1`) : en-tête de groupe, puis ses lignes si elle est dépliée. */
function GroupeLignesSupprimees({ groupe, replie, choisie, onBasculer, onChoisir, onDetail }: Readonly<GroupeProps>) {
  return (
    <tbody>
      <tr>
        <th scope="rowgroup" colSpan={11}>
          <div className="row">
            <Bouton
              variante="fantome"
              taille="petit"
              seuleIcone
              aria-expanded={!replie}
              aria-label={`${replie ? 'Déplier' : 'Replier'} les lignes de l'opération ${titreOperation(groupe)}`}
              onClick={() => onBasculer(groupe)}
            >
              <Bulle
                ton={replie ? undefined : 'info'}
                icone={replie ? 'down' : 'up'}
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
      {!replie &&
        groupe.lignes.map((ligne) => (
          <LigneOperationSupprimee key={cle(ligne)} ligne={ligne} choisie={choisie === cle(ligne)} onChoisir={onChoisir} onDetail={onDetail} />
        ))}
    </tbody>
  );
}

/** Détail de la ligne choisie (`#fiche`) : les colonnes d'origine que le tableau ne porte pas. */
function DetailLigneSupprimee({ ligne }: Readonly<{ ligne: LigneSupprimee | undefined }>) {
  if (!ligne) {
    return <CarteSousTitre>Aucune ligne sélectionnée dans la liste en cours</CarteSousTitre>;
  }
  const { ligne: l, entete: e } = ligne;
  // Origine (affichage de la ligne) : compteur et index ne sont repris que pour une ligne en entrée.
  const compteur = l.PRODUIT_ENTREE === true ? e : undefined;
  return (
    <>
      <Repli titre={<h3 className="card__title">Opération et documents</h3>} open>
        <Grille colonnes={3}>
          <ValeurAffichee libelle="Sous entrepositaire">{texte(e?.LIBELLE_SOUS_ENTREPOSITAIRE)}</ValeurAffichee>
          <ValeurAffichee libelle="Type de régie">{texte(e?.CODE_TYPE_REGIE)}</ValeurAffichee>
          <ValeurAffichee libelle="Type de sortie">{texte(e?.CODE_TYPE_SORTIE)}</ValeurAffichee>
          <ValeurAffichee libelle="Numéro de timbre">{texte(e?.NUM_TIMBRE)}</ValeurAffichee>
          <ValeurAffichee libelle="Numéro d'accompagnement">{texte(e?.NUM_DOC_ACCOMPAGNEMENT)}</ValeurAffichee>
          <ValeurAffichee libelle="Numéro de laissez passer">{texte(e?.NUM_LAISSEZ_PASSER)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Tiers et sites externes</h3>} open>
        <Grille colonnes={3}>
          <ValeurAffichee libelle="Fournisseur">{texte(e?.RAISON_SOCIALE_FOURNISSEUR)}</ValeurAffichee>
          <ValeurAffichee libelle="Client">{texte(e?.RAISON_SOCIALE_CLIENT)}</ValeurAffichee>
          <ValeurAffichee libelle="Destinataire">{texte(e?.RAISON_SOCIALE_DESTINATAIRE)}</ValeurAffichee>
          <ValeurAffichee libelle="Site distillerie externe">{texte(e?.LIBELLE_SITE_EXTERNE)}</ValeurAffichee>
          <ValeurAffichee libelle="Sous entrepositaire externe">{texte(e?.LIBELLE_SOUS_ENTREPOSITAIRE_EXTERNE)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Produit et fiscalité</h3>}>
        <Grille colonnes={3}>
          <ValeurAffichee libelle="Catégorie">{texte(l.CODE_CATEGORIE_PRODUIT)}</ValeurAffichee>
          <ValeurAffichee libelle="Type de droit">{texte(l.LIBELLE_TYPE_DROIT)}</ValeurAffichee>
          <ValeurAffichee libelle="Produit en entrée">
            <EtatOuiNon valeur={l.PRODUIT_ENTREE} />
          </ValeurAffichee>
          <ValeurAffichee libelle="Unité">{texte(l.LIBELLE_UNITE_1)}</ValeurAffichee>
          <ValeurAffichee libelle="Unité piquette">{texte(l.LIBELLE_UNITE_2)}</ValeurAffichee>
          <ValeurAffichee libelle="Capacité bouteille (l)">{formatNombre(l.CAPACITE_BOUTEILLE, 2)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Compteur alcoolique</h3>}>
        <Grille colonnes={3}>
          <ValeurAffichee libelle="Compteur alcoolique">{texte(compteur?.NUM_COMPTEUR)}</ValeurAffichee>
          <ValeurAffichee libelle="Index volume avant">{formatNombre(compteur?.INDEX_VOLUME_AVANT, 2)}</ValeurAffichee>
          <ValeurAffichee libelle="Index volume après">{formatNombre(compteur?.INDEX_VOLUME_APRES, 2)}</ValeurAffichee>
          <ValeurAffichee libelle="Index alcool avant">{formatNombre(compteur?.INDEX_ALCOOL_AVANT, 2)}</ValeurAffichee>
          <ValeurAffichee libelle="Index alcool après">{formatNombre(compteur?.INDEX_ALCOOL_APRES, 2)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Quantités constatées (inventaire)</h3>}>
        <Grille colonnes={3}>
          <ValeurAffichee libelle="Qté constatée">{hl(l.QTE_CONSTATEE)}</ValeurAffichee>
          <ValeurAffichee libelle="Qté piquette constatée">{hl(l.QTE_PIQUETTE_CONSTATEE)}</ValeurAffichee>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Identifiants techniques</h3>}>
        <Grille colonnes={3}>
          <ValeurAffichee libelle="Ligne d'opération">{texte(l.IDOPERATIONS_LIGNES)}</ValeurAffichee>
          <ValeurAffichee libelle="En-tête d'opération">{texte(l.IDOPERATIONS_ENTETES)}</ValeurAffichee>
          <ValeurAffichee libelle="Type d'opération">{texte(e?.IDTYPE_OPERATION)}</ValeurAffichee>
        </Grille>
      </Repli>
    </>
  );
}

export default function HistoriqueDesOperationsSupprimees() {
  const lignesSupprimees = useGateway(operationsLignesSupprimeesGateway);
  const entetesSupprimes = useGateway(operationsEntetesSupprimeesGateway);
  const operations = useGateway(operationsEntetesGateway);
  const produitsPort = useGateway(produitsGateway);

  const [toutes, setToutes] = useState<LigneSupprimee[]>([]);
  const [choixPeriode, setChoixPeriode] = useState<number>(PERIODE_OUVERTURE);
  const [periode, setPeriode] = useState<Periode>(() => calculerPeriode(PERIODE_OUVERTURE, new Date()) ?? { du: '', au: '' });
  const [replies, setReplies] = useState<ReadonlySet<string>>(new Set());
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  /** Lignes gardées (« Garder ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<ReadonlySet<string> | null>(null);
  const [choisie, setChoisie] = useState<string | undefined>(undefined);
  const [avis, setAvis] = useState<Avis | null>(null);
  const detail = useRef<HTMLElement>(null);

  function afficher(texteAvis: string, ton: Ton) {
    setAvis({ texte: texteAvis, ton });
  }

  /** Origine (`RAD_AFFICHE`) : lecture des lignes supprimées, de leurs en-têtes et des produits. */
  async function charger() {
    try {
      const [lignes, entetes, produits] = await Promise.all([lignesSupprimees.list(), entetesSupprimes.list(), produitsPort.list()]);
      setToutes(construireLignesSupprimees(lignes, entetes, produits));
    } catch (cause) {
      afficher(messageErreur(cause), 'erreur');
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  const filtrees = trierLignesSupprimees(
    toutes.filter((l) => supprimeeDansLaPeriode(l, periode) && supprimeeCorrespond(l, recherche) && (gardees === null || gardees.has(cle(l)))),
  );
  const groupes = regrouperLignesSupprimees(filtrees);
  const ligneChoisie = filtrees.find((l) => cle(l) === choisie);
  const datesGrisees = choixPeriode !== PERIODE_SAISIE_LIBRE;
  const lignesAffichees = filtrees.filter((l) => !replies.has(texte(l.ligne.IDOPERATIONS_ENTETES))).length;

  /** Origine (`Sel_periode`, à chaque modification › `Calcule_Periode`) : dates de la période choisie, liste relue. */
  function choisirPeriode(valeur: number) {
    setChoixPeriode(valeur);
    const calculee = calculerPeriode(valeur, new Date());
    if (calculee) setPeriode(calculee);
  }

  /** Origine (`Tout développer` › `TableDérouleTout`, `Tout replier` › `TableEnrouleTout`). */
  function toutDevelopper() {
    setReplies(new Set());
  }

  function toutReplier() {
    setReplies(new Set(groupes.map((g) => texte(g.idOperation))));
  }

  function basculerGroupe(groupe: GroupeSupprime) {
    const id = texte(groupe.idOperation);
    setReplies((courant) => {
      const suivant = new Set(courant);
      if (suivant.has(id)) suivant.delete(id);
      else suivant.add(id);
      return suivant;
    });
  }

  function montrerDetail(ligne: LigneSupprimee) {
    setChoisie(cle(ligne));
    detail.current?.scrollIntoView({ block: 'start' });
    detail.current?.focus();
  }

  /** Origine (`Imprimer_l_historique` › `Imprimer`, `FAAExécute(faaImprimeEtatSurTable)`) : impression de la liste. */
  function imprimerLHistorique() {
    window.print();
  }

  /**
   * Origine (`Imprimer_Operation` › `Lance_Edition_Operation`) : sans ligne choisie, rien ; sinon l'en-tête de
   * l'opération est relu dans les opérations (non supprimées) ; introuvable, rien ; trouvé, l'état de son type,
   * et pour un type sans état « Impression non disponible. En cours de développement. ».
   */
  async function imprimerLOperationSelectionnee() {
    const id = ligneChoisie?.ligne.IDOPERATIONS_ENTETES;
    if (id === undefined) return;
    try {
      const entete = (await operations.list()).find((e) => e.IDOPERATIONS_ENTETES === id);
      if (!entete) return;
      if (ficheDuType(entete.IDTYPE_OPERATION).statut === 'inconnu') {
        afficher('Impression non disponible. En cours de développement.', 'info');
        return;
      }
      // À reprendre : états des opérations (`Lance_Edition`) : aucun port « produire un document » au contrat (DEC-16).
    } catch (cause) {
      afficher(messageErreur(cause), 'erreur');
    }
  }

  /** Origine (`Imprimer` › Clic de l'écran) : impression de l'opération de la ligne choisie. */
  function imprimerCtrlP() {
    void imprimerLOperationSelectionnee();
  }

  /**
   * Origine (`Nouveau` › `Ouvre_Fiche("Création")`) : l'écran n'a pas de fiche (`sFiche` vide), `Ouvre_Fiche`
   * s'arrête avant tout contrôle (`si sFiche="" alors retour`) : rien ne se passe.
   * [OPE-R36] contrôle avant création : non atteint, pour la même raison.
   */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
  }

  /**
   * Origine (`Modifier`, `Consulte` › `Ouvre_Fiche("Modif" / "Visu")`), selon la maquette : la ligne choisie
   * s'affiche dans le détail de la page, qui n'a pas d'autre fiche.
   * Règle d'origine : [OPE-R37] aucune ligne choisie : message.
   * Règle d'origine : [OPE-R38] 1 000 lignes choisies ou plus : question — sans objet, une seule ligne se choisit.
   */
  function ouvrirDetail(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (!ligneChoisie) {
      afficher('Aucune ligne sélectionnée dans la liste en cours', 'erreur');
      return;
    }
    montrerDetail(ligneChoisie);
  }

  /**
   * Origine (`Supprimer` › Clic de l'écran) : n'agit que sur le volet « Sélections » (`SI OngletTable=2`),
   * où il est seul visible (`Supprimer..Visible=(OngletTable=2)`). Le volet n'est pas dans la maquette :
   * le bouton reste masqué sur la liste et ne supprime rien.
   */
  function supprimer() {
    // À reprendre : retrait des lignes du volet « Sélections » (procédure du modèle de liste, code non fourni).
  }

  /**
   * Origine (`BtnGarder` › `Garder`) : les lignes choisies sont gardées ; la liste n'affiche plus qu'elles
   * (`RAD_AFFICHE(sFiltreIn)`) jusqu'à « Tout Voir ».
   */
  function garder() {
    if (!ligneChoisie) return;
    setGardees(new Set([cle(ligneChoisie)]));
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

  const caption =
    periode.du || periode.au
      ? `Lignes des opérations supprimées du ${formatDate(periode.du)} au ${formatDate(periode.au)}, regroupées par opération`
      : 'Lignes des opérations supprimées, regroupées par opération';
  const titreFiche = ligneChoisie ? `${titreOperation({ idOperation: undefined, entete: ligneChoisie.entete, lignes: [] })} · ligne supprimée` : 'Détail de la ligne';

  return (
    <div data-page="historique-des-operations-supprimees">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Historique des opérations supprimées</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Historique des opérations supprimées</h1>
          <p className="page-subtitle">Lignes des opérations de cave supprimées, conservées pour la traçabilité et regroupées par numéro d'opération.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Lignes des opérations supprimées</CarteTitre>
          <Badge>
            {pluriel(groupes.length, 'opération')} · {pluriel(lignesAffichees, 'ligne')} affichée{lignesAffichees > 1 ? 's' : ''}
          </Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Choisir la période et rechercher">
          <fieldset className="row">
            <legend className="label">Période</legend>
            {PERIODES.map((choix) => (
              <label className="check" key={choix.valeur}>
                <Choix name="os-periode" checked={choixPeriode === choix.valeur} onChange={() => choisirPeriode(choix.valeur)} /> {choix.libelle}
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
          <Bouton variante="fantome" taille="petit" onClick={() => setRecherche(saisieRecherche)}>
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <Espace />
          <Bouton variante="fantome" taille="petit" onClick={toutDevelopper}>
            <Icone nom="down" />
            Tout développer
          </Bouton>
          <Bouton variante="fantome" taille="petit" onClick={toutReplier}>
            <Icone nom="up" />
            Tout replier
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <a className="btn btn--small" href="#/historique-des-operations-supprimees" aria-keyshortcuts="Insert" onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href="#/historique-des-operations-supprimees" aria-keyshortcuts="Control+M" onClick={ouvrirDetail}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href="#/historique-des-operations-supprimees" onClick={ouvrirDetail}>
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
              <Bouton onClick={() => void imprimerLOperationSelectionnee()}>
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
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" hidden onClick={supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        {/* Zone défilante (défilement horizontal du kit, colonne d'actions collée à droite) : focalisable pour défiler au clavier. */}
        <ZoneTableau role="region" tabIndex={0} aria-label="Tableau des lignes des opérations supprimées, défilant horizontalement">
          <Tableau>
            <caption>{caption}</caption>
            <thead>
              <tr>
                <th scope="col">Ligne d'opération</th>
                <th scope="col" aria-sort="ascending">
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
                <th scope="col">Sens</th>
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
                </th>
                <th scope="col" className="table__actions">
                  Actions
                </th>
              </tr>
            </thead>
            {groupes.map((groupe) => (
              <GroupeLignesSupprimees
                key={texte(groupe.idOperation) || 'lignes'}
                groupe={groupe}
                replie={replies.has(texte(groupe.idOperation))}
                choisie={choisie}
                onBasculer={basculerGroupe}
                onChoisir={(ligne) => setChoisie(cle(ligne))}
                onDetail={montrerDetail}
              />
            ))}
          </Tableau>
        </ZoneTableau>
      </Carte>
      <section className="stack" id="fiche" ref={detail} tabIndex={-1} aria-labelledby="t-fiche">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="t-fiche">{titreFiche}</CarteTitre>
          </CarteEnTete>
          {ligneChoisie && (
            <CarteSousTitre>
              {[
                texte(ligneChoisie.ligne.LIBELLE_PRODUIT),
                ligneChoisie.ligne.LIBELLE_CUVE ? `cuve ${ligneChoisie.ligne.LIBELLE_CUVE}` : '',
                ligneChoisie.ligne.DEGRE === undefined ? '' : `${formatNombre(ligneChoisie.ligne.DEGRE, 2)} % vol.`,
                texte(ligneChoisie.entete?.RAISON_SOCIALE_FOURNISSEUR),
              ]
                .filter(Boolean)
                .join(' · ')}
            </CarteSousTitre>
          )}
        </Carte>
        <DetailLigneSupprimee ligne={ligneChoisie} />
      </section>
      <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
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
    </div>
  );
}
