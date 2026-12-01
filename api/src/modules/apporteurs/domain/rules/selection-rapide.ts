import { BusinessError } from '../../../../core/errors/business-error';
import type { AdressesEmailApporteur, ChoixDeLignes, LigneRattachee, OperateurEnsembles } from '../selection-rapide';
import { egalTresSouple } from './texte-wlangage';

/*
 * Règles d'origine de la sélection rapide (Sélection rapide %1, docs/origine/fen_sr_apporteurs.md). Aucune ne porte
 * d'identifiant à l'origine : chacune cite sa procédure et sa ligne. Les opérations d'ensemble de la classe
 * SQLInterface (CHERCHE, CHERCHE_DANS_SELECTION, SELECTION_RETOUR, UNION, INTERSECTION, INVERSE_SELECTION) n'ont pas
 * leur code dans l'espace : leur sens est déduit de leur nom et de leur usage (déduction signalée au rapport).
 * Fonctions pures : les identifiants lus sont reçus en paramètre.
 */

/** Message d'origine de Applique_Filtre_A_Liste (l. 376). */
export const MESSAGE_AUCUN_ENREGISTREMENT = 'Aucun enregistrement ne correspond à cette sélection.';

const croissant = (a: number, b: number): number => a - b;

/**
 * Calcule_Ensembles l. 625-629 (SC_Selection_Apporteurs) : « Dans la sélection » → CHERCHE(sSelectionApporteur), les
 * apporteurs choisis ; « Tous » → TOUT_SELECTIONNER.
 */
export function apporteursChoisis(tous: readonly number[], choix: { dansLaSelection: boolean; identifiants: readonly number[] }): number[] {
  if (!choix.dansLaSelection) return [...tous];
  const choisis = new Set(choix.identifiants);
  return tous.filter((id) => choisis.has(id));
}

/**
 * Calcule_Ensembles l. 706-715 (parts), 822-831 (apports), 872-881 (RIB) : interrupteur de la table actif → lignes
 * choisies (« Dans la sélection ») ou toutes, puis SELECTION_RETOUR : les apporteurs de ces lignes ; interrupteur
 * inactif → TOUT_SELECTIONNER.
 */
export function apporteursDesLignes(tous: readonly number[], lignes: readonly LigneRattachee[], choix: ChoixDeLignes): number[] {
  if (!choix.actif) return [...tous];
  const choisies = new Set(choix.identifiants);
  const retenues = choix.dansLaSelection ? lignes.filter((ligne) => choisies.has(ligne.id)) : lignes;
  const apporteurs = new Set(retenues.map((ligne) => ligne.idApporteur));
  return tous.filter((id) => apporteurs.has(id));
}

/**
 * CHERCHE_DANS_SELECTION("IDAPPORTEURS IN (…)") sur Oui, « NOT IN » sur Non : Calcule_Ensembles l. 735-740 (possède des
 * parts), 771-776 (possède une DR), 798-803 (possède du SV8), 846-851 (possède des apports n-1), 894-899 (possède des RIB).
 */
export function chercherDansSelection(selection: readonly number[], ensemble: readonly number[], oui: boolean): number[] {
  const membres = new Set(ensemble);
  return selection.filter((id) => membres.has(id) === oui);
}

/**
 * Calcule_Ensembles l. 632-664 « Peut être supprimé » : Coop_Non_Sup = apporteurs référencés par une liaison
 * d'intégrité interdite (l. 636-650) ; Oui (Sel_Oui_Non = 1) → UTILISER_ENSEMBLE_INVERSE, ceux qui n'y sont pas ;
 * Non → ceux qui y sont (l. 653-657) ; puis intersection avec l'ensemble 1 (l. 661).
 */
export function filtrerPeutEtreSupprime(selection: readonly number[], nonSupprimables: readonly number[], oui: boolean): number[] {
  return chercherDansSelection(selection, nonSupprimables, !oui);
}

/** Adresse renseignée au sens du filtre SQL « not (champ = '' or champ is null) » (l. 673-674 ; procedures-2.md l. 1618). */
function adresseRenseignee(adresse: string | null): adresse is string {
  return adresse !== null && adresse !== '';
}

/**
 * Utilitaires.Verifications_Adresse_Email, sortie 3 « filtre » (docs/origine/procedures-2.md l. 1604-1676) : apporteurs
 * dont une adresse renseignée (PAS valeur ~~ "") n'est pas valide (EmailVérifieAdresse <> emailAdresseValide, l. 1637).
 * `estValide` est l'équivalent d'EmailVérifieAdresse, reçu en paramètre.
 */
export function apporteursAEmailInvalide(fiches: readonly AdressesEmailApporteur[], estValide: (adresse: string) => boolean): number[] {
  return fiches
    .filter((fiche) => fiche.adresses.some((adresse) => adresse !== null && !egalTresSouple(adresse, '') && !estValide(adresse)))
    .map((fiche) => fiche.id);
}

/**
 * Calcule_Ensembles l. 667-690 « E-mail » :
 * - cas 1 (l. 669-680) : pas d'adresse invalide (« not » du filtre IN de Verifications_Adresse_Email) et au moins une
 *   adresse renseignée, intersection avec l'ensemble 1 ;
 * - cas 2 (l. 681-686) : au moins une adresse invalide, intersection avec l'ensemble 1 ;
 * - autre cas (l. 687) : sans effet.
 */
export function filtrerEmail(
  selection: readonly number[],
  fiches: readonly AdressesEmailApporteur[],
  choix: number,
  estValide: (adresse: string) => boolean,
): number[] {
  if (choix !== 1 && choix !== 2) return [...selection];
  const invalides = new Set(apporteursAEmailInvalide(fiches, estValide));
  if (choix === 2) return selection.filter((id) => invalides.has(id));
  const avecAdresse = new Set(fiches.filter((fiche) => fiche.adresses.some(adresseRenseignee)).map((fiche) => fiche.id));
  return selection.filter((id) => !invalides.has(id) && avecAdresse.has(id));
}

/**
 * Appliquer_Ensembles l. 451-478 : le premier ensemble en union avec un ensemble vide, les suivants en intersection
 * (ET, SEL_Operateur = 1) ou en union (OU) ; sans ensemble, tous les apporteurs d'identifiant > 0 (l. 471-472) ;
 * Int_Inv_Sel → INVERSE_SELECTION : les apporteurs qui ne sont pas retenus (l. 476-478). Identifiants par ordre croissant.
 */
export function appliquerEnsembles(
  ensembles: ReadonlyArray<readonly number[]>,
  operateur: OperateurEnsembles,
  tous: readonly number[],
  inverser: boolean,
): number[] {
  let retenus = new Set<number>();
  if (ensembles.length === 0) {
    retenus = new Set(tous.filter((id) => id > 0));
  }
  ensembles.forEach((ensemble, rang) => {
    if (rang > 0 && operateur === 'ET') {
      const membres = new Set(ensemble);
      retenus = new Set([...retenus].filter((id) => membres.has(id)));
    } else {
      retenus = new Set([...retenus, ...ensemble]);
    }
  });
  const resultat = inverser ? tous.filter((id) => !retenus.has(id)) : [...retenus];
  return [...new Set(resultat)].sort(croissant);
}

/** Lib_Ens_1 à Lib_Ens_5 (l. 698, 747, 814, 862, 906). */
export function libelleEnsemble(selectionnes: number, total: number): string {
  return `Apporteur(s) : ${selectionnes}/${total}`;
}

/** Lib_Total (Appliquer_Ensembles l. 508). */
export function libelleTotal(selectionnes: number, total: number): string {
  return `Apporteur(s) sélectionné(s) : ${selectionnes}/${total}`;
}

/**
 * Applique_Filtre_A_Liste l. 367-378, sur « Valider » : sans apporteur retenu (sFiltre = ""), le toast « Aucun
 * enregistrement ne correspond à cette sélection. » et RepriseSaisie (la fenêtre reste ouverte).
 */
export function verifierSelectionNonVide(identifiants: readonly number[]): void {
  if (identifiants.length === 0) throw new BusinessError('invalid', MESSAGE_AUCUN_ENREGISTREMENT);
}
