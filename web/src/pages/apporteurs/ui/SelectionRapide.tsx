import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { cccavet4Gateway, type CompteurEnsemble } from '../../../entities/cccavet4';
import { useGateway } from '../../../shared/di';
import {
  Aide,
  BandeauPage,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Choix,
  Espace,
  FilAriane,
  GrilleFormulaire,
  GroupePuces,
  Icone,
  Libelle,
  Ligne,
  MenuDeroulant,
  Pile,
  Point,
} from '../../../shared/ds';
import { Message, MessagesEcran, type MessageDocumente } from '../../../shared/ui';
import { fermer, navigate } from '../../../shared/router';
import { useTitreBandeau } from './titre-bandeau';
import {
  demandeSelectionRapide,
  transmettreFiltreApporteurs,
  type ChoixSelection,
  type Critere,
  type Ensemble,
  type EnsembleSelection,
  type EtatSelection,
  type OuiNon,
} from '../model/selection-rapide';

/**
 * Sélection rapide des apporteurs (lot L5 — Apporteurs) : jusqu'à cinq ensembles de critères combinés
 * (ET / OU, inversion) pour filtrer la liste des apporteurs ; « Lancer la simulation » calcule la
 * sélection, « Valider la sélection » la calcule, ouvre la liste des apporteurs filtrée sur les apporteurs
 * retenus et ferme l'écran.
 *
 * Calcul (Genere_Selection : Calcule_Ensembles puis Appliquer_Ensembles) : fait par le serveur
 * (`POST /api/apporteurs/selection-rapide` pour la simulation, `…/valider` pour la validation,
 * CONTRAT-LOT.md), appelé par le port `cccavet4Gateway` (simulerSelectionRapide, validerSelectionRapide) avec
 * l'état de l'écran ; l'écran affiche le total (« Apporteur(s) sélectionné(s) : n/total ») et le compteur de
 * chaque ensemble actif (« Apporteur(s) : n/total »), et tout refus du serveur tel quel.
 *
 * Règles d'origine (docs/origine/fen_sr_apporteurs.md) :
 * - Appliquer_Ensembles : sans ensemble utilisé, la sélection prend tous les apporteurs
 *   (identifiant > 0) ; « Inverser la sélection » retient les autres ; total affiché
 *   « Apporteur(s) sélectionné(s) : n/total ».
 * - Applique_Filtre_A_Liste (l. 27) [APP2-R11] : sélection vide → « Aucun enregistrement ne correspond
 *   à cette sélection. », l'écran reste ouvert (RepriseSaisie) ; avec un ensemble actif, message du serveur (400).
 * - « À chaque modification » des interrupteurs et sélecteurs : un critère modifié active son ensemble ;
 *   un choix oui / non active l'interrupteur du critère.
 *
 * À reprendre : sans ensemble actif, le calcul reste fait par l'écran sur la liste des apporteurs (tous les
 * identifiants > 0, inversion) — le serveur répond 501 tant que la liste des apporteurs (L10) n'a pas de surface
 * publique (CONTRAT-LOT.md, « État actuel ») ; à confier au serveur à sa livraison.
 * À reprendre : ensemble 10 « Compléments » (Calcule_Ensemble_Champs_Complementaires, volet absent
 * de la maquette) — service des champs complémentaires du socle (DEC-29).
 * À reprendre : contrôles des paramètres à l'ouverture (famille, clé, valeur, type, bornes) — famille
 * et clé lues par l'initialisation des compléments inconnues ; port « paramètres » du socle (DEC-13).
 */

interface DefinitionCritere {
  ensemble: Ensemble;
  libelle: string;
  choix: readonly [string, string];
}

const OUI_NON = ['Oui', 'Non'] as const;

/** Critères oui / non de chaque ensemble, avec le libellé de l'écran d'origine. */
const CRITERES: Record<Critere, DefinitionCritere> = {
  peutEtreSupprime: { ensemble: 1, libelle: 'Peut être supprimé', choix: OUI_NON },
  // Choix 1 : adresse renseignée et valide ; choix 2 : adresse incorrecte (déduit du code d'origine).
  email: { ensemble: 1, libelle: 'E-mail', choix: ['Avec adresse e-mail', 'Adresse e-mail incorrecte'] },
  parts: { ensemble: 2, libelle: 'Possède des parts', choix: OUI_NON },
  declaration: { ensemble: 3, libelle: 'Possède une DR', choix: OUI_NON },
  sv8: { ensemble: 3, libelle: 'Possède du SV8', choix: OUI_NON },
  apportsN1: { ensemble: 4, libelle: 'Possède des apports n-1', choix: OUI_NON },
  rib: { ensemble: 5, libelle: 'Possède des RIB', choix: OUI_NON },
};

/** Liste ouverte par « Sélection … » de chaque ensemble (page de la liste d'origine). */
const SELECTIONS: Record<EnsembleSelection, { route: string; action: string; legende: string }> = {
  1: { route: 'liste-des-apporteurs', action: 'Sélection sur apporteurs', legende: 'Apporteurs' },
  2: { route: 'liste-de-l-historique-des-parts', action: 'Sélection historique parts sociales', legende: 'Historique parts sociales' },
  4: { route: 'liste-des-apports', action: 'Sélection apports', legende: 'Apports' },
  5: { route: 'liste-des-rib-iban', action: 'Sélection RIB', legende: 'RIB' },
};

const RUBRIQUES = [
  { id: 'etat-controles', libelle: 'État des contrôles' },
  { id: 'ens-1', libelle: '1 · Apporteurs' },
  { id: 'ens-2', libelle: '2 · Parts sociales' },
  { id: 'ens-3', libelle: "3 · Critères de l'apporteur" },
  { id: 'ens-4', libelle: '4 · Apports' },
  { id: 'ens-5', libelle: '5 · RIB' },
  { id: 'combinaison', libelle: 'Combinaison' },
] as const;

const AUCUN_ENREGISTREMENT = 'Aucun enregistrement ne correspond à cette sélection.';

/** Messages d'origine de l'écran (spécification docs/specs/fen_sr_apporteurs.md). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUN_ENREGISTREMENT, contexte: 'Valider la sélection · aucun apporteur ne répond aux critères' },
  { nature: 'Erreur', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · famille du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)' },
  { nature: 'Erreur', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · clé du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)' },
  { nature: 'Erreur', texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur du paramètre de plus de 255 caractères' },
  { nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu des définitions' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être un booléen (0,1)', contexte: "Ouverture · paramètre booléen d'une autre valeur que 0 ou 1" },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être numérique', contexte: 'Ouverture · paramètre numérique non numérique' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', contexte: 'Ouverture · trop de décimales' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', contexte: 'Ouverture · valeur numérique ou date sous la borne minimum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', contexte: 'Ouverture · valeur numérique ou date au-dessus de la borne maximum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être une date', contexte: "Ouverture · paramètre date dont la valeur n'est pas une date" },
];

const ENSEMBLES: readonly Ensemble[] = [1, 2, 3, 4, 5];

const CRITERES_VIDES: Record<Critere, OuiNon> = { peutEtreSupprime: '', email: '', parts: '', declaration: '', sv8: '', apportsN1: '', rib: '' };

// Initialisation d'origine : sélecteurs oui / non sans choix (-1), opérateur ET (OU : l'apporteur répond à au moins un ensemble = 1).
const ETAT_INITIAL: EtatSelection = {
  ensembles: { 1: false, 2: false, 3: false, 4: false, 5: false },
  selections: { 1: '1', 2: '1', 4: '1', 5: '1' },
  filtres: { peutEtreSupprime: false, email: false, parts: false, declaration: false, sv8: false, apportsN1: false, rib: false },
  ouiNon: CRITERES_VIDES,
  historiqueCapital: false,
  filtreApports: false,
  filtreRib: false,
  operateur: '1',
  inverse: false,
};

function classeInterrupteur(actif: boolean): string {
  return actif ? 'switch' : 'switch switch--off';
}

function identifiantValide(apporteur: Apporteurs): boolean {
  return Number(apporteur.IDAPPORTEURS) > 0;
}

/** sTable = APPORTEURS..nom (Fin d'initialisation de la fenêtre) : nom logique du fichier des apporteurs. */
const TABLE_SELECTION = 'APPORTEURS';

export default function SelectionRapide() {
  // Charge_Ecran : MaFenêtre..Libellé = ChaîneConstruit(MaFenêtre..Libellé, sTable) → « Sélection rapide APPORTEURS ».
  useTitreBandeau(TABLE_SELECTION);
  const apporteursPort = useGateway(apporteursGateway);
  const selectionPort = useGateway(cccavet4Gateway);
  const [etat, setEtat] = useState<EtatSelection>(ETAT_INITIAL);
  const [message, setMessage] = useState<{ texte: string; ton: 'info' | 'erreur' }>({ texte: '', ton: 'info' });
  const [total, setTotal] = useState('');
  /** Lib_Ens_1 à Lib_Ens_5 : compteurs des ensembles actifs au dernier calcul (les autres restent inchangés). */
  const [compteurs, setCompteurs] = useState<Partial<Record<Ensemble, string>>>({});
  const [menuOuvert, setMenuOuvert] = useState(true);
  /** Lecture des apporteurs en cours : la sélection attend sa fin (pas de calcul sur une liste pas encore lue). */
  const chargement = useRef<Promise<Apporteurs[]>>(Promise.resolve([]));

  // Charge_Ecran : nombre total d'apporteurs (nTotalApporteurs).
  useEffect(() => {
    chargement.current = apporteursPort.list().catch((cause: Error) => {
      setMessage({ texte: cause.message, ton: 'erreur' });
      return [];
    });
  }, [apporteursPort]);

  const ensemblesUtilises = ENSEMBLES.filter((ensemble) => etat.ensembles[ensemble]);

  function basculerEnsemble(ensemble: Ensemble, actif: boolean) {
    setEtat((courant) => ({ ...courant, ensembles: { ...courant.ensembles, [ensemble]: actif } }));
  }

  // Interrupteur d'un critère : active son ensemble ; « Peut être supprimé » activé sans choix prend « Oui ».
  function basculerFiltre(critere: Critere, actif: boolean) {
    setEtat((courant) => {
      const ouiNon = critere === 'peutEtreSupprime' && actif && courant.ouiNon[critere] === '' ? '1' : courant.ouiNon[critere];
      return {
        ...courant,
        ensembles: { ...courant.ensembles, [CRITERES[critere].ensemble]: true },
        filtres: { ...courant.filtres, [critere]: actif },
        ouiNon: { ...courant.ouiNon, [critere]: ouiNon },
      };
    });
  }

  // Choix oui / non : active l'interrupteur du critère et son ensemble.
  function choisirOuiNon(critere: Critere, valeur: OuiNon) {
    setEtat((courant) => ({
      ...courant,
      ensembles: { ...courant.ensembles, [CRITERES[critere].ensemble]: true },
      filtres: { ...courant.filtres, [critere]: true },
      ouiNon: { ...courant.ouiNon, [critere]: valeur },
    }));
  }

  // Sélecteur d'un ensemble : « Dans la sélection » ouvre la liste comme « Sélection … » ; « Tous » vide la
  // sélection. Ensembles 2, 4 et 5 : leur interrupteur de sélection (historique, apports, RIB) passe à vrai.
  function choisirSelection(ensemble: EnsembleSelection, valeur: ChoixSelection) {
    setEtat((courant) => ({
      ...courant,
      historiqueCapital: ensemble === 2 || courant.historiqueCapital,
      filtreApports: ensemble === 4 || courant.filtreApports,
      filtreRib: ensemble === 5 || courant.filtreRib,
    }));
    if (valeur === '2') {
      // À reprendre : retour des lignes cochées dans la liste (Menu_*_Modal) — les pages de liste ne
      // renvoient pas encore de sélection : sans sélection, le sélecteur reste sur « Tous » (origine : Sel = 1).
      navigate(SELECTIONS[ensemble].route);
    }
  }

  /**
   * Genere_Selection sans ensemble actif (Appliquer_Ensembles : « pas de sélection, on prend tout », identifiant > 0,
   * puis inversion éventuelle) : renvoie le filtre (identifiants séparés par « ; »). À reprendre : calcul gardé dans
   * l'écran tant que le serveur répond 501 (voir l'en-tête du fichier).
   */
  async function selectionSansEnsemble(): Promise<string> {
    const liste = await chargement.current;
    const retenus = liste.filter((apporteur) => identifiantValide(apporteur) !== etat.inverse);
    setTotal(`Apporteur(s) sélectionné(s) : ${retenus.length}/${liste.length}`);
    return retenus.map((apporteur) => String(apporteur.IDAPPORTEURS)).join(';');
  }

  /** Total et compteurs des ensembles actifs rendus par le serveur (Lib_Total, Lib_Ens_N). */
  function afficherResultat(libelleTotal: string, ensembles: readonly CompteurEnsemble[]) {
    setTotal(libelleTotal);
    setCompteurs((courants) => {
      const suivants = { ...courants };
      for (const compteur of ensembles) suivants[compteur.ensemble as Ensemble] = compteur.libelle;
      return suivants;
    });
  }

  /**
   * Genere_Selection avec au moins un ensemble actif, par le serveur : simulation ou validation. Renvoie les
   * identifiants retenus, ou rien si le serveur refuse (message affiché tel quel : 400, 501…).
   */
  async function selectionParLeServeur(validation: boolean): Promise<number[] | undefined> {
    const demande = demandeSelectionRapide(etat);
    try {
      const resultat = validation ? await selectionPort.validerSelectionRapide(demande) : await selectionPort.simulerSelectionRapide(demande);
      afficherResultat(resultat.libelleTotal, resultat.ensembles);
      return resultat.identifiants;
    } catch (cause) {
      setMessage({ texte: cause instanceof Error ? cause.message : String(cause), ton: 'erreur' });
      return undefined;
    }
  }

  async function simulation() {
    setMessage({ texte: '', ton: 'info' });
    if (ensemblesUtilises.length > 0) await selectionParLeServeur(false);
    else await selectionSansEnsemble();
  }

  async function valider() {
    setMessage({ texte: '', ton: 'info' });
    if (ensemblesUtilises.length > 0) {
      // [APP2-R11] sélection vide : refus du serveur (400) affiché, l'écran reste ouvert.
      const identifiants = await selectionParLeServeur(true);
      if (identifiants === undefined) return;
      // Applique_Filtre_A_Liste : la liste des apporteurs s'ouvre filtrée sur les apporteurs retenus ; l'écran se ferme.
      transmettreFiltreApporteurs(identifiants);
      navigate('liste-des-apporteurs');
      return;
    }
    const filtre = await selectionSansEnsemble();
    // [APP2-R11] sélection vide : message, l'écran reste ouvert.
    if (filtre === '') {
      setMessage({ texte: AUCUN_ENREGISTREMENT, ton: 'erreur' });
      return;
    }
    // Sans ensemble actif, le filtre retient tous les apporteurs : la liste n'en reçoit pas, l'écran se ferme.
    fermer();
  }

  function fermerAction() {
    fermer();
  }

  function actualiser() {
    // Origine : Actualiser_Feux → controles_champs, vide dans cet écran : aucun feu à recalculer.
    setMessage({ texte: '', ton: 'info' });
  }

  function deverrouillerLesErreursBloquantes(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    // Origine : Debloquer_TousFeuxRouge puis Gerer_Allumage_Feux ; aucun contrôle n'ajoute d'erreur dans
    // cet écran : rien à déverrouiller, les feux restent au vert.
    setMessage({ texte: '', ton: 'info' });
  }

  function allerA(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    document.getElementById(id)?.scrollIntoView();
  }

  function rendreInterrupteurEnsemble(ensemble: Ensemble, pleineLargeur = false) {
    const id = `e${ensemble}-actif`;
    return (
      <Champ pleineLargeur={pleineLargeur}>
        <Libelle className="check" htmlFor={id}>
          <Case id={id} className={classeInterrupteur(etat.ensembles[ensemble])} checked={etat.ensembles[ensemble]} onChange={(event) => basculerEnsemble(ensemble, event.target.checked)} />
          {`Utiliser l'ensemble ${ensemble}`}
        </Libelle>
      </Champ>
    );
  }

  function rendreSelection(ensemble: EnsembleSelection) {
    const nom = `e${ensemble}-sel`;
    return (
      <fieldset className="field">
        <legend className="label">
          {SELECTIONS[ensemble].legende}
        </legend>
        <Libelle className="check">
          <Choix name={nom} value="1" checked={etat.selections[ensemble] === '1'} onChange={() => choisirSelection(ensemble, '1')} />
          Tous
        </Libelle>
        <Libelle className="check">
          <Choix name={nom} value="2" checked={etat.selections[ensemble] === '2'} onChange={() => choisirSelection(ensemble, '2')} />
          Dans la sélection
        </Libelle>
      </fieldset>
    );
  }

  function rendreCritere(critere: Critere) {
    const definition = CRITERES[critere];
    const id = `sr-int-${critere}`;
    return (
      <>
        <Champ>
          <Libelle className="check" htmlFor={id}>
            <Case id={id} className={classeInterrupteur(etat.filtres[critere])} checked={etat.filtres[critere]} onChange={(event) => basculerFiltre(critere, event.target.checked)} />
            {`Filtrer sur « ${definition.libelle} »`}
          </Libelle>
        </Champ>
        <fieldset className="field">
          <legend className="label">
            {definition.libelle}
          </legend>
          <Libelle className="check">
            <Choix name={`sr-${critere}`} value="1" checked={etat.ouiNon[critere] === '1'} onChange={() => choisirOuiNon(critere, '1')} />
            {definition.choix[0]}
          </Libelle>
          <Libelle className="check">
            <Choix name={`sr-${critere}`} value="2" checked={etat.ouiNon[critere] === '2'} onChange={() => choisirOuiNon(critere, '2')} />
            {definition.choix[1]}
          </Libelle>
        </fieldset>
      </>
    );
  }

  function rendreEtatEnsemble(ensemble: Ensemble) {
    // Gere_cocheOnglet : coche affichée quand l'ensemble est utilisé.
    if (etat.ensembles[ensemble]) {
      return (
        <Badge ton="succes">
          <Icone nom="check" />
          Critères définis
        </Badge>
      );
    }
    return <Badge>Pas de critère</Badge>;
  }

  /** Lib_Ens_N : « Apporteur(s) : n/total » du dernier calcul de l'ensemble. */
  function rendreCompteur(ensemble: Ensemble) {
    const libelle = compteurs[ensemble];
    if (libelle === undefined) return null;
    return (
      <span className="muted" role="status">
        {libelle}
      </span>
    );
  }

  function rendreLienSelection(ensemble: EnsembleSelection) {
    return (
      <a className="btn btn--ghost btn--small" href={`#/${SELECTIONS[ensemble].route}`} aria-describedby={`t-ens-${ensemble}`}>
        <Icone nom="filter" />
        {SELECTIONS[ensemble].action}
      </a>
    );
  }

  function basculerOption(cle: 'historiqueCapital' | 'filtreApports' | 'filtreRib' | 'inverse', actif: boolean) {
    setEtat((courant) => ({ ...courant, [cle]: actif }));
  }

  const libelleEnsembles = ensemblesUtilises.length > 0 ? ensemblesUtilises.join(', ') : 'aucun';

  return (
    <div data-page="selection-rapide">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/liste-des-apporteurs">Liste des apporteurs</a>
        <span aria-current="page">Sélection rapide des apporteurs</span>
      </FilAriane>
      <BandeauPage>
        <div>
          <h1 className="page-title">Sélection rapide des apporteurs</h1>
          <p className="page-subtitle">
            Combiner jusqu'à cinq ensembles de critères (apporteurs, parts sociales, apports, RIB) pour filtrer la liste des apporteurs. Lancer la simulation pour vérifier, puis valider la sélection.
          </p>
        </div>
      </BandeauPage>
      <nav className="toolbar" aria-label="Rubriques de l'écran">
        <GroupePuces>
          {RUBRIQUES.map((rubrique) => (
            <a key={rubrique.id} className="chip" href="#/selection-rapide" onClick={(event) => allerA(event, rubrique.id)}>
              {rubrique.libelle}
            </a>
          ))}
        </GroupePuces>
      </nav>
      <Message texte={message.texte} ton={message.ton} />
      <Pile id="ecran">
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de la sélection</CarteSousTitre>
          </CarteEnTete>
          {/* Aucun contrôle n'ajoute d'erreur ni d'alerte dans cet écran (controles_champs vide) : feu vert. */}
          <Ligne>
            <Badge>Pas d'erreur bloquante</Badge>
            <Badge>Pas d'alerte</Badge>
            <Badge ton="succes" aria-current="true">
              <Point />
              Conforme
            </Badge>
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => actualiser()}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" open={menuOuvert} onToggle={(event) => setMenuOuvert(event.currentTarget.open)}>
              <a className="btn" href="#/selection-rapide" aria-describedby="t-controles" onClick={deverrouillerLesErreursBloquantes}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
        </Carte>

        <Carte id="ens-1" aria-labelledby="t-ens-1">
          <CarteEnTete>
            <CarteTitre id="t-ens-1">Ensemble 1 · Apporteurs</CarteTitre>
            {rendreEtatEnsemble(1)}
            {rendreCompteur(1)}
            <Espace />
            {rendreLienSelection(1)}
          </CarteEnTete>
          <Aide>
            « Sélection sur apporteurs » ouvre la liste des apporteurs pour cocher ceux de l'ensemble ; les critères oui / non ne comptent que si leur interrupteur est activé.
          </Aide>
          <GrilleFormulaire>
            {rendreInterrupteurEnsemble(1)}
            {rendreSelection(1)}
            {rendreCritere('peutEtreSupprime')}
            {rendreCritere('email')}
          </GrilleFormulaire>
        </Carte>

        <Carte id="ens-2" aria-labelledby="t-ens-2">
          <CarteEnTete>
            <CarteTitre id="t-ens-2">Ensemble 2 · Historique des parts sociales</CarteTitre>
            {rendreEtatEnsemble(2)}
            {rendreCompteur(2)}
            <Espace />
            {rendreLienSelection(2)}
          </CarteEnTete>
          <Aide>
            « Sélection historique parts sociales » ouvre l'historique des mouvements de parts pour choisir les mouvements retenus.
          </Aide>
          <GrilleFormulaire>
            {rendreInterrupteurEnsemble(2)}
            {rendreSelection(2)}
            <Champ pleineLargeur>
              <Libelle className="check" htmlFor="e2-histo">
                <Case id="e2-histo" className={classeInterrupteur(etat.historiqueCapital)} checked={etat.historiqueCapital} onChange={(event) => basculerOption('historiqueCapital', event.target.checked)} />
                Tenir compte de l'historique du capital social
              </Libelle>
            </Champ>
            {rendreCritere('parts')}
          </GrilleFormulaire>
        </Carte>

        <Carte id="ens-3" aria-labelledby="t-ens-3">
          <CarteEnTete>
            <CarteTitre id="t-ens-3">Ensemble 3 · Critères de l'apporteur</CarteTitre>
            {rendreEtatEnsemble(3)}
            {rendreCompteur(3)}
          </CarteEnTete>
          <GrilleFormulaire>
            {rendreInterrupteurEnsemble(3, true)}
            {rendreCritere('declaration')}
            {rendreCritere('sv8')}
          </GrilleFormulaire>
        </Carte>

        <Carte id="ens-4" aria-labelledby="t-ens-4">
          <CarteEnTete>
            <CarteTitre id="t-ens-4">Ensemble 4 · Apports</CarteTitre>
            {rendreEtatEnsemble(4)}
            {rendreCompteur(4)}
            <Espace />
            {rendreLienSelection(4)}
          </CarteEnTete>
          <Aide>
            « Sélection apports » ouvre la liste des apports : seuls les apporteurs de ces apports sont retenus.
          </Aide>
          <GrilleFormulaire>
            {rendreInterrupteurEnsemble(4)}
            {rendreSelection(4)}
            <Champ pleineLargeur>
              <Libelle className="check" htmlFor="e4-apports">
                <Case id="e4-apports" className={classeInterrupteur(etat.filtreApports)} checked={etat.filtreApports} onChange={(event) => basculerOption('filtreApports', event.target.checked)} />
                Filtrer sur les apports
              </Libelle>
            </Champ>
            {rendreCritere('apportsN1')}
          </GrilleFormulaire>
        </Carte>

        <Carte id="ens-5" aria-labelledby="t-ens-5">
          <CarteEnTete>
            <CarteTitre id="t-ens-5">Ensemble 5 · RIB</CarteTitre>
            {rendreEtatEnsemble(5)}
            {rendreCompteur(5)}
            <Espace />
            {rendreLienSelection(5)}
          </CarteEnTete>
          <Aide>
            « Sélection RIB » ouvre la liste des RIB/IBAN pour choisir les comptes retenus.
          </Aide>
          <GrilleFormulaire>
            {rendreInterrupteurEnsemble(5)}
            {rendreSelection(5)}
            <Champ pleineLargeur>
              <Libelle className="check" htmlFor="e5-rib">
                <Case id="e5-rib" className={classeInterrupteur(etat.filtreRib)} checked={etat.filtreRib} onChange={(event) => basculerOption('filtreRib', event.target.checked)} />
                Filtrer sur les RIB
              </Libelle>
            </Champ>
            {rendreCritere('rib')}
          </GrilleFormulaire>
        </Carte>

        <Carte id="combinaison" aria-labelledby="t-combinaison">
          <CarteEnTete>
            <CarteTitre id="t-combinaison">Combinaison des ensembles</CarteTitre>
            <CarteSousTitre>{`Ensembles utilisés : ${libelleEnsembles}`}</CarteSousTitre>
          </CarteEnTete>
          <GrilleFormulaire>
            <fieldset className="field">
              <legend className="label">Opérateur entre les ensembles</legend>
              <Libelle className="check">
                <Choix name="sr-operateur" value="1" checked={etat.operateur === '1'} onChange={() => setEtat((courant) => ({ ...courant, operateur: '1' }))} />
                ET : l'apporteur répond à tous les ensembles utilisés
              </Libelle>
              <Libelle className="check">
                <Choix name="sr-operateur" value="2" checked={etat.operateur === '2'} onChange={() => setEtat((courant) => ({ ...courant, operateur: '2' }))} />
                OU : l'apporteur répond à au moins un ensemble
              </Libelle>
            </fieldset>
            <Champ>
              <Libelle className="check" htmlFor="sr-inverse">
                <Case id="sr-inverse" className={classeInterrupteur(etat.inverse)} aria-describedby="sr-inverse-aide" checked={etat.inverse} onChange={(event) => basculerOption('inverse', event.target.checked)} />
                Inverser la sélection
              </Libelle>
              <Aide id="sr-inverse-aide">Retient les apporteurs qui ne répondent pas aux critères.</Aide>
            </Champ>
          </GrilleFormulaire>
          {total && <Aide role="status">{total}</Aide>}
          <MessagesEcran titre="Messages de la sélection" messages={MESSAGES} />
        </Carte>
      </Pile>
      <CartePied>
        <Espace />
        <Bouton variante="principal" onClick={() => void valider()}>
          <Icone nom="check" />
          Valider la sélection
        </Bouton>
        <Bouton onClick={() => void simulation()}>
          <Icone nom="search" />
          Lancer la simulation
        </Bouton>
        <Bouton onClick={() => fermerAction()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
