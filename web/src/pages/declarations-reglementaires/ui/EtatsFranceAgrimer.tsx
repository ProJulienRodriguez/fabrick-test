import { useCallback, useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { etatFragrimerEnteteGateway, type EtatFragrimerEntete } from '../../../entities/etat-fragrimer-entete';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { typeAlcoolGateway } from '../../../entities/type-alcool';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  CelluleTitre,
  Espace,
  FilAriane,
  Icone,
  Libelle,
  Liste,
  MenuDeroulant,
  Point,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { Message, MessagesEcran, Pagination, QuestionOuiNon, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_SELECTIONNEE,
  CLEF_TYPE_APPORT,
  ENREGISTRE,
  FAMILLE_TYPE_APPORT,
  FICHE_ETATS_FRANCE_AGRIMER,
  PAGE_ETATS_FRANCE_AGRIMER,
  QUESTION_SUPPRESSION,
  TYPE_APPORT_NON_PARAMETRE,
  TYPES_ETAT,
  TYPE_ETAT_TOUS,
  campagneEnCours,
  controlesAvantCreation,
  libelleModeCalcul,
  libelleNombreEtats,
  libelleTypeEtat,
  lignesFiltrees,
  lireParametre,
  messageSuppressionRefusee,
  nouveauGrise,
  pageDeLignes,
  typeEtatDeAdresse,
  type ModeFiche,
} from '../model/etats-france-agrimer';

/*
 * Page « États France Agrimer » (lot L3), liste des états de la campagne en cours ; la fiche d'un état s'ouvre en
 * dialogue au-dessus d'elle (`ouvrir`, EtatsFranceAgrimerFiche). Balisage : maquette table_etat_fragrimer_entete.html
 * (zone principale, partie liste). Règles : model/etats-france-agrimer.ts. À revoir par un expert avant mise en production.
 *
 * Écarts et reprises :
 * - Types d'état et modes de calcul : hypothèse provisoire (registre) du modèle, à remplacer par Tables_Memoires.wdg.
 *   Le type d'état est reçu par l'adresse (`#/etats-france-agrimer?type=<code>`, contrat avec L0) ; sans paramètre
 *   ou avec un code inconnu : « Tous » ("0"), liste sans filtre de type et « Nouveau » grisé, comme à l'origine.
 * - Colonnes jointes de la requête Req_Table_ETAT_FRAGRIMER_ENTETE (type d'apport, sites, type d'alcool) : lues par les
 *   ports des tables de référence ; « Vol. à affecter » (HLAAffecter de la requête) affiche VOLUMEAAffecter (déduction).
 * - Libellé du type M L V (tTab_TypeProduitMLVA, absente de l'espace et hors de l'hypothèse) : À reprendre, le code est affiché.
 */

const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: TYPE_APPORT_NON_PARAMETRE, contexte: "Nouveau · type d'apport des états absent des paramètres ou inconnu" },
  { nature: 'Contrôle', texte: AUCUNE_LIGNE_SELECTIONNEE, contexte: 'Supprimer · aucune ligne choisie' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr)' },
  { nature: 'Erreur', texte: 'La suppression a été refusé. Détail technique du refus : [détail]', contexte: "Supprimer (Suppr) · refus de l'enregistrement" },
  { nature: 'Contrôle', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Nouveau · paramètre inconnu' },
  { nature: 'Erreur', texte: 'Fiche Etat France Agrimer Code état [code] inconnu', contexte: "Fiche · type d'état inconnu, la fiche se ferme" },
  { nature: 'Contrôle', texte: 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', contexte: 'Fiche · OK (F5), Nouveau (Ins.), Recalcul' },
];

interface Avis {
  texte: string;
  ton: 'info' | 'succes' | 'erreur';
}

interface Libelles {
  typesApport: Map<number, string>;
  sites: Map<number, string>;
  typesAlcool: Map<number, string>;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function libelleDe(table: Map<number, string>, id: number | undefined): string {
  return id === undefined ? '' : (table.get(id) ?? '');
}

/** Indicateur oui / non de la ligne, écrit en badge (le texte dit l'état : jamais la couleur seule). */
function IndicateurEtatFranceAgrimer({ actif, oui, non }: Readonly<{ actif: boolean | undefined; oui: string; non: string }>) {
  return actif ? (
    <Badge ton="info">
      <Point />
      {oui}
    </Badge>
  ) : (
    <Badge>{non}</Badge>
  );
}

interface PropsLigne {
  etat: EtatFragrimerEntete;
  libelles: Libelles;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onConsulter: (id: number) => void;
}

/** Ligne du tableau : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, double-clic pour la consulter. */
function LigneEtatFranceAgrimer({ etat, libelles, choisie, onChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = Number(etat.IDETAT_FRAGRIMER_ENTETE);
  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.key === 'Enter' || event.key === ' ') {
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
        <CelluleTitre>
          <Icone nom="file" />
          <span>
            <strong>
              <span>{texte(etat.IDETAT_FRAGRIMER_ENTETE)}</span> · <span>{texte(etat.LIBELLE)}</span>
            </strong>
            <small>
              <span>{libelleTypeEtat(etat.TypeEtat) ?? texte(etat.TypeEtat)}</span> · <span>{texte(etat.Campagne)}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{libelleDe(libelles.typesApport, etat.IDAPPORT_TYPE)}</span>
        <br />
        <small className="muted">
          <span>{libelleDe(libelles.sites, etat.IDSITES_DISTILLERIES_Apport)}</span> · <span>{libelleDe(libelles.sites, etat.IDSITES_DISTILLERIES_Annexe)}</span>
        </small>
      </td>
      <td>
        <span>{formatDate(etat.DebutPeriode)}</span> – <span>{formatDate(etat.FinPeriode)}</span>
        <br />
        <small className="muted">
          <span>{formatDate(etat.DateEtat)}</span> · <span>{etat.DateExport ? formatDate(etat.DateExport) : 'pas encore exporté'}</span>
        </small>
      </td>
      <td>
        <span>{texte(etat.TypeMLV)}</span> · <span>{libelleDe(libelles.typesAlcool, etat.IDTYPE_ALCOOL)}</span>
        <br />
        <small className="muted">{libelleModeCalcul(etat.ModeCalcul) || texte(etat.ModeCalcul)}</small>
      </td>
      <td className="table__num">
        <strong>{formatNombre(etat.VOLUMEAAffecter, 2)} hl</strong>
        <br />
        <small className="muted">
          <span>{formatNombre(etat.PDSAAffecter)} kg</span> · <span>{formatNombre(etat.ALCPAAffecter, 2)} hl AP</span>
        </small>
      </td>
      <td className="table__num">
        <strong>{formatNombre(etat.AlcoolAObtenir, 2)} hl AP</strong>
        <br />
        <small className="muted">coef. {formatNombre(etat.CoefObtentionAlcool)}</small>
      </td>
      <td className="table__num">
        <span>{formatNombre(etat.AlcoolLivre, 2)} hl AP</span>
        <br />
        <small className="muted">{formatDate(etat.DateLivraison)}</small>
      </td>
      <td>
        <IndicateurEtatFranceAgrimer actif={etat.AideDistillation} oui="Aide" non="Pas d'aide" />
        <IndicateurEtatFranceAgrimer actif={etat.Experimentation} oui="Expérim." non="Pas d'expérim." />
        <IndicateurEtatFranceAgrimer actif={etat.Collecte} oui="Collecte" non="Pas de collecte" />
        <IndicateurEtatFranceAgrimer actif={etat.SoldeAnnexe} oui="Solde" non="Pas de solde" />
        <IndicateurEtatFranceAgrimer actif={etat.Redistillation} oui="Redistil." non="Pas de redistil." />
        <IndicateurEtatFranceAgrimer actif={etat.AideCarbuIndustrie} oui="Carburation" non="Pas de carburation" />
      </td>
    </tr>
  );
}

/** Lien d'action de la maquette (`a.btn`) : il garde son rôle de lien, l'action remplace la navigation. */
function surLien(action: () => void) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };
}

/** Menu « Plus d'actions » toujours ouvert (DECISIONS.md l. 895) : un clic sur son titre ne le referme pas. */
function garderMenuOuvert(event: MouseEvent<HTMLDetailsElement>) {
  if ((event.target as HTMLElement).tagName === 'SUMMARY') event.preventDefault();
}

/**
 * Lignes affichées : la requête d'origine est filtrée sur la campagne en cours (RAD_AFFICHE l. 168, P_Campagne) ;
 * tant que cette campagne n'est pas lue, aucune ligne (sinon une ligne d'une autre campagne serait montrée puis retirée).
 */
function lignesApresLecture(campagneLue: boolean, etats: readonly EtatFragrimerEntete[], filtres: Parameters<typeof lignesFiltrees>[1]): EtatFragrimerEntete[] {
  return campagneLue ? lignesFiltrees(etats, filtres) : [];
}

/** Adresse de la page (`data-page`) posée une fois la liste remplie ; occupée (`aria-busy`) pendant la lecture. */
function annoncePage(pret: boolean): { 'data-page'?: string; 'aria-busy'?: true } {
  return pret ? { 'data-page': PAGE_ETATS_FRANCE_AGRIMER } : { 'aria-busy': true };
}

export default function EtatsFranceAgrimer() {
  const etatsPort = useGateway(etatFragrimerEnteteGateway);
  const typesApportPort = useGateway(apportTypeGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const typesAlcoolPort = useGateway(typeAlcoolGateway);
  const societePort = useGateway(societeGateway);
  const definitionsPort = useGateway(sysParamsDefinitionsGateway);
  const valeursPort = useGateway(sysParamsValeursGateway);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((d) => d.route === FICHE_ETATS_FRANCE_AGRIMER);

  const [etats, setEtats] = useState<EtatFragrimerEntete[]>([]);
  const [typesApport, setTypesApport] = useState<ApportType[]>([]);
  const [libelles, setLibelles] = useState<Libelles>({ typesApport: new Map(), sites: new Map(), typesAlcool: new Map() });
  const [campagne, setCampagne] = useState<number | undefined>(undefined);
  // La requête d'origine est filtrée sur la campagne en cours (P_Campagne) : aucune ligne n'est montrée avant sa lecture.
  const [campagneLue, setCampagneLue] = useState(false);
  // Première lecture des états terminée (RAD_AFFICHE à l'ouverture) : la page s'annonce (`data-page`) une fois remplie.
  const [etatsLus, setEtatsLus] = useState(false);
  // Type d'état reçu à l'ouverture (sTypeEtat) : paramètre `type` de l'adresse, « Tous » ("0") sinon.
  const [typeEtat, setTypeEtat] = useState(() => typeEtatDeAdresse(window.location.hash));
  const [gardees, setGardees] = useState<Set<number> | null>(null);
  const [choisies, setChoisies] = useState<Set<number>>(new Set());
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [page, setPage] = useState(0);
  const [avis, setAvis] = useState<Avis | null>(null);
  const [questionSuppression, setQuestionSuppression] = useState<number[] | null>(null);

  const afficher = (texteAvis: string, ton: Avis['ton']) => setAvis({ texte: texteAvis, ton });

  /** RAD_AFFICHE : relecture des états (Req_Table_ETAT_FRAGRIMER_ENTETE) ; les filtres sont appliqués à l'affichage. */
  const charger = useCallback(async () => {
    try {
      setEtats(await etatsPort.list());
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    } finally {
      setEtatsLus(true);
    }
  }, [etatsPort]);

  useEffect(() => {
    void charger();
    // Colonnes jointes de la requête : libellés des tables de référence (lecture seule).
    Promise.all([typesApportPort.list(), sitesPort.list(), typesAlcoolPort.list(), societePort.list()])
      .then(([types, sites, alcools, societes]) => {
        setTypesApport(types);
        setLibelles({
          typesApport: new Map(types.map((t) => [Number(t.IDAPPORT_TYPE), texte(t.LIBELLE)])),
          sites: new Map(sites.map((s) => [Number(s.IDSITES_DISTILLERIES), texte(s.LIBELLE)])),
          typesAlcool: new Map(alcools.map((a) => [Number(a.IDTYPE_ALCOOL), texte(a.CodeTypeAlcool)])),
        });
        setCampagne(campagneEnCours(societes));
        setCampagneLue(true);
      })
      .catch((cause: Error) => {
        setCampagneLue(true);
        afficher(cause.message, 'erreur');
      });
  }, [charger, typesApportPort, sitesPort, typesAlcoolPort, societePort]);

  const affichees = lignesApresLecture(campagneLue, etats, { campagne, typeEtat, gardees, recherche });
  const tranche = pageDeLignes(affichees, page);
  const selection = affichees.filter((e) => choisies.has(Number(e.IDETAT_FRAGRIMER_ENTETE))).map((e) => Number(e.IDETAT_FRAGRIMER_ENTETE));

  function choisir(id: number, ajout: boolean) {
    setChoisies((courant) => {
      if (!ajout) return new Set([id]);
      const suivant = new Set(courant);
      if (suivant.has(id)) suivant.delete(id);
      else suivant.add(id);
      return suivant;
    });
  }

  /** Sélection d'une ligne du type d'état (Combo_tTab_TypeEtatFrAgrimer) : RAD_AFFICHE. */
  function changerTypeEtat(valeur: string) {
    setTypeEtat(valeur);
    setPage(0);
    void charger();
  }

  /** Recherche par référence ou libellé (ajout de la maquette). */
  function rechercher() {
    setRecherche(saisieRecherche);
    setPage(0);
  }

  /**
   * Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue (Set_Refresh_Sur_Focus).
   * La fiche parcourt les lignes choisies (Genere_Filtre), sinon les lignes affichées, à partir de la ligne ouverte.
   */
  function afficherFiche(mode: ModeFiche, id?: number) {
    if (ficheOuverte) return;
    const parcours = selection.length > 1 ? selection : affichees.map((e) => Number(e.IDETAT_FRAGRIMER_ENTETE));
    const rang = id === undefined ? 0 : Math.max(parcours.indexOf(id), 0);
    ouvrir(FICHE_ETATS_FRANCE_AGRIMER, { mode, ids: parcours.join('|'), rang, typeEtat }, (retour) => {
      if (retour === true) afficher(ENREGISTRE, 'succes');
      // Fiche fermée sur une erreur (« Code état … inconnu », RADAffiche_Local l. 769 et l. 807) : message affiché ici.
      if (typeof retour === 'object' && retour !== null && 'erreur' in retour) afficher(String(retour.erreur), 'erreur');
      void charger();
    });
  }

  /**
   * Nouveau (Ouvre_Fiche("Création"), l. 411-425).
   * Règle d'origine : [DR-R9] BDD.Controle_Avant_Modifications(ETAT_FRAGRIMER_ENTETE, "", 1) : aucun cas pour cette
   * table (procedures.md) : la création n'est jamais interrompue.
   * Règle d'origine : [COM-R5] paramètre Apports[ApurementSV8] TypeApport absent des définitions → message.
   * Règle d'origine : [DR-R10] type d'apport non paramétré (≤ 0) ou introuvable dans APPORT_TYPE → « Le type d'apport
   * pour les états France Agrimer n'est pas paramétré (Dans Etats France Agrimer / paramètres / préférences) », la fiche
   * ne s'ouvre pas. Le serveur refait le contrôle à l'enregistrement (POST /etat_fragrimer_entete/creer).
   * [COM-R1], [COM-R2], [COM-R6] : hors périmètre (DECISIONS.md l. 905-907). [COM-R3], [COM-R4] : famille et clé
   * constantes, toujours de 1 à 50 caractères.
   * Grisage (RAD_AFFICHE l. 184) : « Nouveau » est grisé quand le type d'état vaut « Tous ».
   */
  async function nouveau() {
    if (nouveauGrise(typeEtat)) return;
    setAvis(null);
    try {
      const [definitions, valeurs, types] = await Promise.all([definitionsPort.list(), valeursPort.list(), typesApport.length > 0 ? Promise.resolve(typesApport) : typesApportPort.list()]);
      const refus = controlesAvantCreation(lireParametre(definitions, valeurs, FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT), types);
      if (refus.length > 0) {
        afficher(refus.join(' '), 'info');
        return;
      }
      afficherFiche('Création');
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
  }

  /**
   * Modifier / Consulter (Ouvre_Fiche("Modif" / "Visu") → ExécuteAncêtre) : la fiche s'ouvre sur la ligne choisie.
   * À reprendre : comportement du modèle de liste sans ligne choisie (Modele_Table_Mere.Ouvre_Fiche absent de
   * l'espace) : rien ne s'ouvre.
   */
  function ouvrirSurSelection(mode: ModeFiche) {
    if (selection.length === 0) return;
    setAvis(null);
    afficherFiche(mode, selection[0]);
  }

  /**
   * Supprimer (Modele_Table_Mere.Supprimer) : liste vide, rien (EstVide) ; puis confirmation et suppression ligne à ligne.
   * Règle d'origine : [DR-R11] aucune ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [DR-R12] question « Confirmez vous la suppression des lignes sélectionnées ? » ; sur
   * « Supprimer », BDD.Controle_Avant_Modifications(ETAT_FRAGRIMER_ENTETE, filtre, 3) : aucun cas pour cette table, la
   * suppression se poursuit (route générique, CONTRAT-LOT.md l. 39).
   * À reprendre : [COM-R9], [COM-R10] blocage de l'enregistrement du poste (Bloque_Enregistrement) : sans équivalent
   * web, la concurrence relève du serveur (DEC-26).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (selection.length === 0) {
      afficher(AUCUNE_LIGNE_SELECTIONNEE, 'erreur');
      return;
    }
    setAvis(null);
    setQuestionSuppression(selection);
  }

  /** Suppression confirmée : ligne à ligne ; au premier refus, message d'origine et arrêt (`sortir`) ; liste relue. */
  async function supprimerLignes(ids: number[]) {
    setQuestionSuppression(null);
    let refus: Error | null = null;
    for (const id of ids) {
      try {
        await etatsPort.remove(String(id));
      } catch (cause) {
        refus = cause as Error;
        break;
      }
    }
    setChoisies(new Set());
    await charger();
    if (refus === null) afficher(ENREGISTRE, 'succes');
    else afficher(messageSuppressionRefusee(refus.message), 'erreur');
  }

  /**
   * Imprimer (Imprimer → etats.Lance_Edition("FA_LC_001")) : dialogue commun de sélection de l'édition.
   * À reprendre : production du document et envoi par courriel (lot L20, DEC-16) ; [COM-R190] à [COM-R214] sont les
   * contrôles de ce traitement d'édition.
   */
  function imprimer() {
    ouvrir('selection', { reference: 'FA_LC_001' });
  }

  /** Garder (l. 625-664) : les lignes choisies sont gardées ; la liste n'affiche plus qu'elles jusqu'à « Tout Voir ». */
  function garder() {
    if (selection.length === 0) return;
    setGardees(new Set([...(gardees ?? []), ...selection]));
    setPage(0);
  }

  /** Tout Voir (l. 690-694) : filtre retiré (TableDésactiveFiltre, sEnreg_Filtre_A_Ouverture=""), liste relue. */
  function toutVoir() {
    setGardees(null);
    setRecherche('');
    setSaisieRecherche('');
    setPage(0);
    void charger();
  }

  /** Sélectionner (BtnOK) : identifiants choisis, séparés par « | » (Genere_Filtre(Vrai)), rendus à l'appelant ; visible en ouverture modale seulement. */
  function selectionner() {
    if (selection.length === 0) return;
    fermer(selection.map(String).join('|'));
  }

  /** Fermer (ferme(MaFenêtre)) : la liste se ferme, et la fiche ouverte au-dessus d'elle. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  const grise = nouveauGrise(typeEtat);
  const nombre = libelleNombreEtats(affichees.length, ' affichés');
  const annonce = annoncePage(campagneLue && etatsLus);

  return (
    <div {...annonce}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">États FranceAgriMer</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">États FranceAgriMer</h1>
          <p className="page-subtitle">
            Annexes et attestations destinées à FranceAgriMer : période de distillation, volumes, poids et alcool à affecter, alcool obtenu et livré, apports retenus.
          </p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte data-page={annonce['data-page']} aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">États</CarteTitre>
          <Badge>{nombre}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher et filtrer les états">
          <Saisie
            className="search"
            type="search"
            id="fa-recherche"
            aria-label="Rechercher un état par référence ou libellé"
            placeholder="Référence ou libellé"
            value={saisieRecherche}
            onChange={(event) => setSaisieRecherche(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') rechercher();
            }}
          />
          <Libelle className="label" htmlFor="fa-type">
            Type d'état
          </Libelle>
          {/* Types d'état : hypothèse provisoire (registre) du modèle, à remplacer par Tables_Memoires.wdg. */}
          <Liste id="fa-type" value={typeEtat} onChange={(event) => changerTypeEtat(event.target.value)}>
            <option value={TYPE_ETAT_TOUS}>Tous les types d'état</option>
            {TYPES_ETAT.map((type) => (
              <option key={type.code} value={type.code}>
                {type.libelle}
              </option>
            ))}
          </Liste>
          <Bouton variante="fantome" taille="petit" onClick={rechercher}>
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <a className="btn btn--small" href={`#/${PAGE_ETATS_FRANCE_AGRIMER}`} aria-keyshortcuts="Insert" aria-disabled={grise || undefined} onClick={surLien(() => void nouveau())}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href={`#/${PAGE_ETATS_FRANCE_AGRIMER}`} aria-keyshortcuts="Control+M" onClick={surLien(() => ouvrirSurSelection('Modif'))}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href={`#/${PAGE_ETATS_FRANCE_AGRIMER}`} onClick={surLien(() => ouvrirSurSelection('Visu'))}>
            <Icone nom="file" />
            Consulter
          </a>
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          {/* Menu de la maquette déplié à l'ouverture : son entrée reste un bouton direct, comme à l'origine. */}
          <MenuDeroulant libelle="Plus d'actions" open onClick={garderMenuOuvert}>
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
            <caption>États FranceAgriMer enregistrés</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span>Référence</span> · <span>Libellé</span>
                  <br />
                  <small>
                    <span>Type d'état</span> · <span>Campagne</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Type d'apport</span>
                  <br />
                  <small>
                    <span>Site d'apport</span> · <span>Site annexe</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Début</span> – <span>fin de période</span>
                  <br />
                  <small>
                    <span>Date de l'état</span> · <span>Date d'export</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Type M L V</span> · <span>Type d'alcool</span>
                  <br />
                  <small>Mode de calcul</small>
                </th>
                <th scope="col" className="table__num">
                  <span>Vol. à affecter</span>
                  <br />
                  <small>
                    <span>Poids</span> · <span>Alc. P.</span>
                  </small>
                </th>
                <th scope="col" className="table__num">
                  <span>Alcool obtenu</span>
                  <br />
                  <small>Coef. d'obtention</small>
                </th>
                <th scope="col" className="table__num">
                  <span>Alcool livré</span>
                  <br />
                  <small>Date de livraison</small>
                </th>
                <th scope="col">
                  Caractéristiques
                  <br />
                  <small>
                    <span>Aide</span> · <span>Expérim.</span> · <span>Collecte</span> · <span>Solde</span> · <span>Redistil.</span> · <span>Carburation</span>
                  </small>
                </th>
              </tr>
            </thead>
            <tbody>
              {tranche.lignes.map((etat) => (
                <LigneEtatFranceAgrimer
                  key={texte(etat.IDETAT_FRAGRIMER_ENTETE)}
                  etat={etat}
                  libelles={libelles}
                  choisie={choisies.has(Number(etat.IDETAT_FRAGRIMER_ENTETE))}
                  onChoisir={choisir}
                  onConsulter={(id) => {
                    setChoisies(new Set([id]));
                    afficherFiche('Visu', id);
                  }}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        <Pagination debut={tranche.debut} fin={tranche.fin} total={affichees.length} onPrecedent={() => setPage(tranche.page - 1)} onSuivant={() => setPage(tranche.page + 1)} />
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <strong className="amount">{libelleNombreEtats(affichees.length, '')}</strong>
        <Espace />
        <a className="btn btn--primary" href={`#/${PAGE_ETATS_FRANCE_AGRIMER}`} aria-keyshortcuts="Control+P" onClick={surLien(imprimer)}>
          <Icone nom="print" />
          Imprimer (Ctrl+P)
        </a>
        {/* Sélectionner (BtnOK) : visible en ouverture modale seulement (bOuvertureModale) ; la page ne l'est jamais. */}
        <Bouton hidden onClick={selectionner}>
          <Icone nom="check" />
          Sélectionner
        </Bouton>
        <Bouton onClick={fermerLaListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {questionSuppression && (
        <QuestionOuiNon question={QUESTION_SUPPRESSION} danger onOui={() => void supprimerLignes(questionSuppression)} onNon={() => setQuestionSuppression(null)} />
      )}
    </div>
  );
}
