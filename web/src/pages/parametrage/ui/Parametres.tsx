import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { sysParamsDefinitionsGateway, type SysParamsDefinitions } from '../../../entities/sys-params-definitions';
import { sysParamsValeursGateway, type SysParamsValeurs } from '../../../entities/sys-params-valeurs';
import { useGateway } from '../../../shared/di';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  CelluleTitre,
  Champ,
  ElementListe,
  Erreur,
  Espace,
  Grille,
  GroupeBoutons,
  GroupePuces,
  Icone,
  Libelle,
  Ligne,
  Liste,
  ListeElements,
  Pile,
  PuceFiltre,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { fermer, ouvrir } from '../../../shared/router';
import { EnTetePage, FilArianePage, Message, QuestionOuiNon } from '../../../shared/ui';
import { ecritureParametreProvisoire } from '../model/ecriture-parametre-provisoire';
import type { EcritureParametrePort } from '../model/ecriture-parametre.port';
import {
  ICONE_SELECTEUR,
  LIBELLE_SELECTEUR,
  LIGNES_PAR_PAGE,
  TYPES_PARAMETRE,
  TYPE_PARAMETRE_INITIAL,
  cleDe,
  codeDuType,
  construireLignes,
  controleSaisie,
  couleurVersHexa,
  dateVersChaine,
  familles,
  filtrer,
  hexaVersCouleur,
  libelleType,
  memoriseeDeSaisie,
  noterModification,
  questionEnregistrement,
  tableauValeursPossibles,
  valeurEffacable,
  valeurParDefaut,
  type LigneParametre,
  type Modification,
} from '../model/parametres';

/**
 * Page « Paramètres » (lot L4 — Paramétrage), d'après sa maquette (docs/maquettes/fen_parametrage.html, notes à
 * côté) et sa spécification (docs/specs/fen_parametrage.md) ; code d'origine : docs/origine/fen_parametrage.md et
 * les procédures citées dans model/parametres.ts.
 *
 * Origine : la table des paramètres du type choisi, rangés par famille ; chaque valeur modifiée est notée, puis
 * écrite à l'enregistrement par l'écriture d'un paramètre (Parametre_Ecrit), qui applique les contrôles
 * [COM-R127] à [COM-R138] et [COM-R280] à [COM-R291]. Cette écriture appartient au port « paramètres » du socle
 * (DEC-13) : la page passe par le port « écriture d'un paramètre » (model/ecriture-parametre.port.ts), dont le
 * message de refus s'affiche tel quel.
 *
 * À reprendre (sources de session absentes de l'interface) :
 * - base d'archive (Composant_Parametres.bBaseArchive) : table en affichage seul, OK et « Valeur par défaut »
 *   masqués ; l'interface ne connaît pas ce mode : la page est toujours modifiable.
 * - libellé « Campagne : … » (Lib_Campagne), masqué quand la campagne en cours vaut 0 ou n'est pas affichée :
 *   campagne en cours inconnue, libellé masqué.
 * - ouverture sur une famille et une clé reçues (Recup_Param(sFamille, sClef)) : aucun appelant ne les transmet
 *   (spécification, « Accès ») ; la page montre toutes les familles.
 * - « Type de paramètre incorrect », « Niveau de déploiement incorrect » (Parametre_Renvoie_Liste_Famille et
 *   Parametre_Renvoie_Liste_Cle) : le sélecteur ne propose que des types valides, aucun niveau n'est demandé.
 */

type Ton = 'info' | 'succes' | 'erreur';

/** Temps laissé pour lire « Enregistré. » avant de fermer la page. */
const DELAI_FERMETURE_MS = 1200;

/** Messages d'origine de l'écran, rappelés dans le repli (maquette). */
const CONTROLES: ReadonlyArray<{ regle: string; ton: 'info' | 'danger' | 'alerte'; nature: string; texte: string; cas: string }> = [
  { regle: 'question', ton: 'info', nature: 'Question', texte: questionEnregistrement(1).replace(' 1 ', ' [nombre] '), cas: 'Fermer, changement de type ou de famille · paramètres modifiés' },
  { regle: 'type', ton: 'danger', nature: 'Erreur', texte: 'Type de paramètre incorrect', cas: 'Ouverture · type de paramètres demandé inconnu' },
  { regle: 'niveau', ton: 'danger', nature: 'Erreur', texte: 'Niveau de déploiement incorrect', cas: 'Ouverture · niveau de déploiement demandé inconnu' },
  { regle: 'date', ton: 'danger', nature: 'Erreur', texte: 'Date non valide', cas: 'Sortie de la valeur · type D, saisie qui n’est pas une date' },
  { regle: 'numerique', ton: 'danger', nature: 'Erreur', texte: 'Numérique non valide', cas: 'Sortie de la valeur · type N, saisie non numérique' },
  { regle: 'COM-R280', ton: 'alerte', nature: 'Contrôle', texte: 'Famille : [famille] · Cle : [clé] · La famille doit être compris entre 0 et 50 caractéres', cas: 'OK · famille vide ou de plus de 50 caractères' },
  { regle: 'COM-R281', ton: 'alerte', nature: 'Contrôle', texte: 'Famille : [famille] · Cle : [clé] · La clé doit être compris entre 0 et 50 caractéres', cas: 'OK · clé vide ou de plus de 50 caractères' },
  { regle: 'COM-R282', ton: 'alerte', nature: 'Contrôle', texte: 'Famille : [famille] · Cle : [clé] · Valeur : [valeur] · La valeur doit être comprise entre 0 et 255 caractéres', cas: 'OK · valeur de plus de 255 caractères' },
  { regle: 'COM-R283', ton: 'alerte', nature: 'Contrôle', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", cas: 'OK · paramètre absent des définitions' },
  { regle: 'COM-R284', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] doit être un booléen (0,1)', cas: 'OK · type B, valeur autre que 0 ou 1' },
  { regle: 'COM-R285', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] doit être numérique', cas: 'OK · type N, valeur non numérique' },
  { regle: 'COM-R286', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre]', cas: 'OK · type N, trop de décimales' },
  { regle: 'COM-R287', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] a comme borne minimum : [borne]', cas: 'OK · type N ou D, valeur sous la borne minimum' },
  { regle: 'COM-R288', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] a comme borne maximum : [borne]', cas: 'OK · type N ou D, valeur au-dessus de la borne maximum' },
  { regle: 'COM-R289', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] doit être une date', cas: 'OK · type D, valeur qui n’est pas une date' },
  { regle: 'COM-R279', ton: 'info', nature: 'Compte rendu', texte: 'Enregistrement interrompu', cas: 'OK · une valeur modifiée est refusée par le contrôle du paramètre' },
];

/** Action à reprendre après la question d'enregistrement (fermeture, changement de type ou de famille). */
type Suite = { quoi: 'fermer' } | { quoi: 'type'; rang: string } | { quoi: 'famille'; famille: string };

function OuiNon({ valeur }: Readonly<{ valeur: boolean }>) {
  return <span>{valeur ? 'oui' : 'non'}</span>;
}

interface PropsLigne {
  ligne: LigneParametre;
  rang: number;
  choisie: boolean;
  saisie: string;
  erreur: string | null;
  onChoisir: () => void;
  onSaisie: (valeur: string) => void;
  onSortie: () => void;
  onSelecteur: (event: MouseEvent<HTMLAnchorElement>) => void;
  onCouleur: (hexa: string) => void;
  onEffacer: () => void;
}

/** Bouton placé à côté de la valeur (colonne Image d'origine) : un lien, comme dans la maquette. */
function LienSelecteur({ ligne, idTitre, onSelecteur }: Readonly<{ ligne: LigneParametre; idTitre: string; onSelecteur: PropsLigne['onSelecteur'] }>) {
  // Répertoire et fichier (fRepSélecteur, fSélecteur) : sélecteurs des disques du poste, sans équivalent dans le
  // navigateur : le chemin se saisit. Écran dédié (« Ecran_… ») : À reprendre, la correspondance entre le nom de
  // fenêtre d'origine et un écran de l'application n'est pas connue ; la valeur se saisit.
  if (!['imprimante', 'liste', 'date'].includes(ligne.selecteur)) return null;
  return (
    <a className="btn btn--ghost btn--icon btn--small" href="#/parametres" aria-label={`Choisir : ${ligne.titre}`} aria-describedby={idTitre} onClick={onSelecteur}>
      <Icone nom={ICONE_SELECTEUR[ligne.selecteur]} />
    </a>
  );
}

function LigneDeParametre({ ligne, rang, choisie, saisie, erreur, onChoisir, onSaisie, onSortie, onSelecteur, onCouleur, onEffacer }: Readonly<PropsLigne>) {
  const idTitre = `p${rang}`;
  const idErreur = `${idTitre}-err`;
  // Table_Param — sélection d'une ligne : la valeur n'est saisissable que sans bouton de sélection.
  const enLecture = ['imprimante', 'liste', 'date'].includes(ligne.selecteur);

  // Événement 65792 (touche) : Retour arrière ou Suppr sur la ligne vide la valeur (Supprime_Valeur).
  function touche(event: KeyboardEvent<HTMLTableRowElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Backspace' || event.key === 'Delete') {
      event.preventDefault();
      if (valeurEffacable(ligne)) onEffacer();
    }
  }

  return (
    <tr className={choisie ? 'is-selected' : undefined} aria-selected={choisie} tabIndex={0} onClick={onChoisir} onFocus={onChoisir} onKeyDown={touche}>
      <td>
        <CelluleTitre>
          <Icone nom={ICONE_SELECTEUR[ligne.selecteur]} />
          <span>
            <strong id={idTitre}>{ligne.titre}</strong>
            <small>
              <span>{ligne.famille}</span> · <span>{ligne.clef}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <Ligne>
          <Saisie
            value={saisie}
            readOnly={enLecture}
            aria-labelledby={idTitre}
            aria-invalid={erreur ? true : undefined}
            aria-describedby={erreur ? idErreur : 'p-col-valeur'}
            inputMode={ligne.typeDeValeur === 'N' ? 'decimal' : undefined}
            onChange={(event) => onSaisie(event.target.value)}
            onBlur={onSortie}
          />
          <LienSelecteur ligne={ligne} idTitre={idTitre} onSelecteur={onSelecteur} />
          {ligne.selecteur === 'couleur' && (
            <Saisie type="color" aria-label={`Choisir la couleur : ${ligne.titre}`} value={couleurVersHexa(ligne.valeurMemorisee)} onChange={(event) => onCouleur(event.target.value)} />
          )}
        </Ligne>
        {ligne.typeDeValeur === 'D' && <small className="muted">Format JJ/MM/AAAA.</small>}
        {erreur && <Erreur id={idErreur}>{erreur}</Erreur>}
      </td>
      <td>{libelleType(ligne.typeDeValeur)}</td>
      <td>
        <Badge ton={ligne.selecteur === 'aucun' ? undefined : 'info'}>{LIBELLE_SELECTEUR[ligne.selecteur]}</Badge>
        <br />
        <small className="muted">
          Affiché à l'écran : <OuiNon valeur={ligne.selecteur === 'ecran'} />
        </small>
      </td>
    </tr>
  );
}

export default function Parametres() {
  const definitionsPort = useGateway(sysParamsDefinitionsGateway);
  const valeursPort = useGateway(sysParamsValeursGateway);
  // À reprendre : adaptateur provisoire (refus explicite), à remplacer par l'écriture du port « paramètres » du
  // socle (DEC-13) branchée par app/ ; aucune opération d'écriture d'un paramètre n'existe dans openapi.json ni
  // dans CONTRAT-LOT.md.
  const [ecriture] = useState<EcritureParametrePort>(ecritureParametreProvisoire);
  const [definitions, setDefinitions] = useState<SysParamsDefinitions[]>([]);
  const [valeurs, setValeurs] = useState<SysParamsValeurs[]>([]);
  const [typeParam, setTypeParam] = useState(TYPE_PARAMETRE_INITIAL);
  const [famille, setFamille] = useState('');
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [page, setPage] = useState(0);
  const [choisie, setChoisie] = useState<string | null>(null);
  /** Valeurs saisies, par famille et clé (Table_Param.Valeur). */
  const [saisies, setSaisies] = useState<Record<string, string>>({});
  /** Valeurs mémorisées modifiées (Table_Param.Valeur_Mem), par famille et clé. */
  const [memorisees, setMemorisees] = useState<Record<string, string>>({});
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [modifications, setModifications] = useState<Modification[]>([]);
  const [aide, setAide] = useState<Record<string, string>>({});
  const [question, setQuestion] = useState<Suite | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const [enCours, setEnCours] = useState(false);

  async function charger() {
    try {
      const [lues, valeursLues] = await Promise.all([definitionsPort.list(), valeursPort.list()]);
      setDefinitions(lues);
      setValeurs(valeursLues);
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  const lignesBrutes = construireLignes(definitions, valeurs, codeDuType(typeParam));
  const lignes = lignesBrutes.map((ligne) => {
    const cle = cleDe(ligne.famille, ligne.clef);
    return cle in memorisees ? { ...ligne, valeurMemorisee: memorisees[cle] } : ligne;
  });
  const listeFamilles = familles(lignes);
  const affichees = filtrer(lignes, famille, recherche);
  const pages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, pages - 1);
  const debut = pageCourante * LIGNES_PAR_PAGE;
  const visibles = affichees.slice(debut, debut + LIGNES_PAR_PAGE);
  // Ajout_Ligne_Table_Parametres : la première ligne est sélectionnée et son aide affichée.
  const selection = affichees.find((ligne) => cleDe(ligne.famille, ligne.clef) === choisie) ?? affichees[0];
  const cleSelection = selection ? cleDe(selection.famille, selection.clef) : '';
  const titreType = TYPES_PARAMETRE.find((type) => type.rang === typeParam)?.libelle ?? '';

  function saisieDe(ligne: LigneParametre): string {
    const cle = cleDe(ligne.famille, ligne.clef);
    return saisies[cle] ?? ligne.valeurAffichee;
  }

  /** Enregistre_Ligne_Table_Parametres : la valeur affichée et la valeur mémorisée de la ligne, notées. */
  function noter(ligne: LigneParametre, affichee: string, memorisee: string) {
    const cle = cleDe(ligne.famille, ligne.clef);
    setSaisies((courantes) => ({ ...courantes, [cle]: affichee }));
    setMemorisees((courantes) => ({ ...courantes, [cle]: memorisee }));
    setErreurs((courantes) => {
      const { [cle]: _retiree, ...reste } = courantes;
      return reste;
    });
    setModifications((courantes) => noterModification(courantes, { famille: ligne.famille, clef: ligne.clef, valeur: memorisee }));
  }

  /** Valeur — sortie du champ : contrôle, puis la saisie est notée (rien n'est noté sans changement). */
  function sortie(ligne: LigneParametre) {
    const cle = cleDe(ligne.famille, ligne.clef);
    const saisie = saisies[cle];
    if (saisie === undefined || saisie === ligne.valeurAffichee) return;
    const refus = controleSaisie(ligne.typeDeValeur, saisie);
    if (refus) {
      setErreurs((courantes) => ({ ...courantes, [cle]: refus }));
      setAvis({ texte: refus, ton: 'erreur' });
      return;
    }
    noter(ligne, saisie, memoriseeDeSaisie(ligne.typeDeValeur, saisie));
  }

  /** Image — clic (Selectionne_Valeur_Parametre) : ouvre le dialogue de choix selon le paramètre. */
  function selecteur(event: MouseEvent<HTMLAnchorElement>, ligne: LigneParametre) {
    event.preventDefault();
    setChoisie(cleDe(ligne.famille, ligne.clef));
    const initiale = ligne.valeurMemorisee;
    if (ligne.selecteur === 'imprimante') {
      ouvrir('choix-imprimante', { sValeur: initiale }, (resultat) => {
        const choix = typeof resultat === 'string' ? resultat : initiale;
        if (choix !== initiale) noter(ligne, choix, choix);
      });
    } else if (ligne.selecteur === 'date') {
      // Calendrier : renvoie une date AAAAMMJJ, affichée en clair.
      // À reprendre : noms des valeurs d'ouverture du calendrier (origine : OuvrePopup(calendrier, vrai, sDate)),
      // à aligner sur le dialogue du lot L20, encore à l'état de squelette.
      ouvrir('selection-d-une-date-2', { bAvecRetour: true, sDate: initiale }, (resultat) => {
        const date = typeof resultat === 'string' ? resultat : '';
        if (date !== '') noter(ligne, dateVersChaine(date), date);
      });
    } else {
      ouvrir('choix-param-2', { tListe: tableauValeursPossibles(ligne.listeValeursPossibles), sValeur: initiale, bAutoriseSuppression: false }, (resultat) => {
        const choix = typeof resultat === 'string' ? resultat : initiale;
        if (choix === initiale || !choix.includes('|')) return;
        const [affichee = '', memorisee = ''] = choix.split('|');
        noter(ligne, affichee, memorisee);
      });
    }
  }

  /** Couleur (SelectCouleur) : équivalent web, le choix de couleur du navigateur. */
  function couleur(ligne: LigneParametre, hexa: string) {
    const valeur = hexaVersCouleur(hexa);
    if (valeur !== '') noter(ligne, valeur, valeur);
  }

  /** « Valeur par défaut » (Remet_Valeur_Par_Defaut) : sans ligne choisie, rien. */
  function remettreParDefaut() {
    if (!selection) return;
    const valeur = valeurParDefaut(selection);
    noter(selection, valeur, valeur);
  }

  /** « Détail du paramètre » : ouvre le détail de la ligne choisie (famille, clé) ; sans ligne, rien. */
  function detail(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (!selection) return;
    ouvrir('detail-du-parametre', { sFamille: selection.famille, sClef: selection.clef });
  }

  /**
   * Écriture des paramètres modifiés (Valide_Enregistrement_Parametres) ; rend vrai si tout est écrit.
   * Règle d'origine : [COM-R279] si un paramètre modifié est refusé par son contrôle → le traitement est interrompu.
   * Les contrôles [COM-R280] à [COM-R291] (et [COM-R127] à [COM-R138] de l'écriture) sont appliqués par le serveur
   * (port « paramètres », DEC-13) ; leur message revient de l'API et s'affiche tel quel.
   * À reprendre : l'origine contrôle toutes les valeurs avant d'en écrire une ; le port n'écrit qu'un paramètre à
   * la fois : une écriture groupée est à demander avec le port « paramètres ».
   */
  async function enregistrer(): Promise<boolean> {
    setEnCours(true);
    try {
      for (const modification of modifications) {
        await ecriture.ecrire(modification.famille, modification.clef, modification.valeur);
      }
      setModifications([]);
      return true;
    } catch (cause) {
      setAvis({ texte: cause instanceof Error ? cause.message : String(cause), ton: 'erreur' });
      return false;
    } finally {
      setEnCours(false);
    }
  }

  function fermerApresEnregistrement() {
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
    window.setTimeout(() => fermer(), DELAI_FERMETURE_MS);
  }

  /** OK : enregistrement sans question (Valide_Enregistrement_Parametres(faux)), puis fermeture s'il réussit. */
  async function ok() {
    setAvis(null);
    if (modifications.length === 0) {
      fermer();
      return;
    }
    if (await enregistrer()) fermerApresEnregistrement();
  }

  function appliquer(suite: Suite) {
    if (suite.quoi === 'fermer') {
      fermer();
      return;
    }
    if (suite.quoi === 'type') setTypeParam(suite.rang);
    else setFamille(suite.famille);
    setPage(0);
    setChoisie(null);
  }

  /** Fermeture, changement de type ou de famille : avec des modifications, la question d'origine est posée. */
  function avantDeQuitter(suite: Suite) {
    setAvis(null);
    if (modifications.length === 0) {
      appliquer(suite);
      return;
    }
    setQuestion(suite);
  }

  async function repondre(oui: boolean) {
    const suite = question;
    setQuestion(null);
    if (!suite) return;
    if (oui) {
      // Déduction : un refus garde la page ouverte, son message affiché (l'origine fermait sans le montrer).
      if (!(await enregistrer())) return;
      if (suite.quoi === 'fermer') {
        fermerApresEnregistrement();
        return;
      }
      setAvis({ texte: 'Enregistré.', ton: 'succes' });
    } else {
      // « Non » : rien n'est écrit, les modifications sont abandonnées (tableau vidé à l'origine).
      setModifications([]);
      setSaisies({});
      setMemorisees({});
      setErreurs({});
    }
    appliquer(suite);
  }

  return (
    <div data-page={"parametres"}>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: '' }, { libelle: 'Paramètres' }]} />
      <EnTetePage titre="Paramètres" sousTitre="Valeurs des paramètres, rangées par famille et contrôlées à l'enregistrement." />
      <BarreOutils role="search" aria-label="Rechercher et filtrer les paramètres">
        <Champ>
          <Libelle>Type de paramètres</Libelle>
          <Liste value={typeParam} onChange={(event) => avantDeQuitter({ quoi: 'type', rang: event.target.value })}>
            {TYPES_PARAMETRE.map((type) => (
              <option key={type.rang} value={type.rang}>
                {type.libelle}
              </option>
            ))}
          </Liste>
        </Champ>
        <Saisie
          className="search"
          type="search"
          aria-label="Rechercher un paramètre par titre, famille ou clé"
          placeholder="Titre, famille ou clé"
          value={saisieRecherche}
          onChange={(event) => setSaisieRecherche(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              setRecherche(saisieRecherche);
              setPage(0);
            }
          }}
        />
        <GroupePuces role="group" aria-label="Filtrer par famille">
          <PuceFiltre actif={famille === ''} onClick={() => avantDeQuitter({ quoi: 'famille', famille: '' })}>
            Toutes les familles
          </PuceFiltre>
          {listeFamilles.map((nom) => (
            <PuceFiltre key={nom} actif={famille === nom} onClick={() => avantDeQuitter({ quoi: 'famille', famille: nom })}>
              {nom}
            </PuceFiltre>
          ))}
        </GroupePuces>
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
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Grille colonnes="principale" data-page="parametres">
        <Carte aria-labelledby="t-param">
          <CarteEnTete>
            <CarteTitre id="t-param">{titreType}</CarteTitre>
          </CarteEnTete>
          <p className="hint" id="p-col-valeur">
            Saisissez la valeur dans la ligne ; le bouton placé à côté ouvre le choix d'une imprimante, d'une date ou d'une valeur de la liste.
          </p>
          <ZoneTableau>
            <Tableau>
              <caption>{`${titreType}, avec leur valeur, leur type et leur aide à la saisie`}</caption>
              <thead>
                <tr>
                  <th scope="col">
                    Paramètre
                    <br />
                    <small>Famille · Clé</small>
                  </th>
                  <th scope="col">
                    Valeur
                    <br />
                    <small>Valeur longue · Sélection</small>
                  </th>
                  <th scope="col">Type de valeur</th>
                  <th scope="col">
                    Aide à la saisie
                    <br />
                    <small>Répertoire · Fichier · Couleur · Imprimante · Affiché à l'écran</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {visibles.map((ligne, indice) => {
                  const cle = cleDe(ligne.famille, ligne.clef);
                  return (
                    <LigneDeParametre
                      key={cle}
                      ligne={ligne}
                      rang={debut + indice + 1}
                      choisie={cle === cleSelection}
                      saisie={saisieDe(ligne)}
                      erreur={erreurs[cle] ?? null}
                      onChoisir={() => setChoisie(cle)}
                      onSaisie={(valeur) => setSaisies((courantes) => ({ ...courantes, [cle]: valeur }))}
                      onSortie={() => sortie(ligne)}
                      onSelecteur={(event) => selecteur(event, ligne)}
                      onCouleur={(hexa) => couleur(ligne, hexa)}
                      onEffacer={() => noter(ligne, '', '')}
                    />
                  );
                })}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <nav className="row" aria-label="Pagination de la liste">
            <span className="muted">{affichees.length === 0 ? 'Aucune ligne' : `Lignes ${debut + 1} à ${debut + visibles.length} sur ${affichees.length}`}</span>
            <Espace />
            <GroupeBoutons>
              <Bouton variante="fantome" taille="petit" disabled={pageCourante === 0} onClick={() => setPage(pageCourante - 1)}>
                <Icone nom="up" />
                Précédent
              </Bouton>
              <Bouton variante="fantome" taille="petit" disabled={pageCourante >= pages - 1} onClick={() => setPage(pageCourante + 1)}>
                Suivant
                <Icone nom="down" />
              </Bouton>
            </GroupeBoutons>
          </nav>
        </Carte>
        <Pile aria-label="Paramètre sélectionné">
          <Carte accent aria-labelledby="t-selection">
            <CarteEnTete>
              <CarteTitre id="t-selection">{selection?.titre ?? 'Aucun paramètre'}</CarteTitre>
            </CarteEnTete>
            {selection && <CarteSousTitre>{`${selection.famille} · ${selection.clef} · ${libelleType(selection.typeDeValeur).toLowerCase()}`}</CarteSousTitre>}
          </Carte>
          <Carte aria-labelledby="t-description">
            <CarteEnTete>
              <CarteTitre id="t-description">Description du paramètre</CarteTitre>
            </CarteEnTete>
            <Champ>
              <Libelle>Aide affichée pour ce paramètre</Libelle>
              {/* Selectionne_Ligne : RTF = commentaire de la définition (Parametre_Renvoie_Commentaire) ; champ de saisie d'origine, jamais enregistré. */}
              <ZoneTexte
                value={aide[cleSelection] ?? selection?.commentaire ?? ''}
                onChange={(event) => setAide((courantes) => ({ ...courantes, [cleSelection]: event.target.value }))}
              />
            </Champ>
            <Ligne>
              {/* Btn_Valeur_Par_Defaut grisé tant qu'aucune ligne n'est choisie (Charge_Table_Parametres, Selectionne_Ligne). */}
              <Bouton taille="petit" aria-describedby="t-selection" disabled={!selection} onClick={remettreParDefaut}>
                <Icone nom="refresh" />
                Valeur par défaut
              </Bouton>
              <a className="btn btn--ghost btn--small" href="#/parametres" aria-describedby="t-selection" onClick={detail}>
                <Icone nom="info" />
                Détail du paramètre
              </a>
            </Ligne>
          </Carte>
          <Repli titre="Contrôles à l'ouverture et à l'enregistrement">
            <ListeElements>
              {CONTROLES.map((controle) => (
                <ElementListe key={controle.regle}>
                  <Badge ton={controle.ton}>{controle.nature}</Badge>
                  <span className="list__main">
                    <strong>{controle.texte}</strong>
                    <small>{controle.cas}</small>
                  </span>
                </ElementListe>
              ))}
            </ListeElements>
          </Repli>
        </Pile>
      </Grille>
      <CartePied>
        <span className="muted">Paramètres affichés</span>
        <strong className="amount">{affichees.length}</strong>
        <Espace />
        <Bouton variante="principal" disabled={enCours} onClick={() => void ok()}>
          <Icone nom="check" />
          OK
        </Bouton>
        <Bouton onClick={() => avantDeQuitter({ quoi: 'fermer' })}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {question && <QuestionOuiNon question={questionEnregistrement(modifications.length)} onOui={() => void repondre(true)} onNon={() => void repondre(false)} />}
    </div>
  );
}
