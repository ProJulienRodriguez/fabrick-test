/*
 * Modèle de la fiche « Ligne de journal de bord » (docs/origine/fiche_journaldebord.md) : valeurs de
 * l'écran, valeurs d'ouverture en création, contrôle de « Valider » et lignes écrites par le port.
 */
import type { JournalDeBord } from '../../../entities/journal-de-bord';

/** Valeurs saisies dans la fiche, par champ de l'écran. */
export interface ValeursLigneJournal {
  NumAction: string;
  Utilisateur: string;
  Poste: string;
  Version: string;
  DateHeureLocale: string;
  DateHeureServeur: string;
  Libelle_Action: string;
  Etape: string;
  Divers_1: string;
  Divers_2: string;
  Chemin_associe: string;
  Commentaire: string;
}

/** Étape d'une ligne saisie à la main (Saisie_Manuelle, dernier paramètre de l'écriture : « M »). */
export const ETAPE_SAISIE_MANUELLE = 'M';

const deux = (nombre: number) => String(nombre).padStart(2, '0');

/** Date et heure locales « AAAA-MM-JJTHH:MM:SS » (dhDateHeureMaintenant de l'ouverture). */
export function dateHeureLocale(maintenant: Date): string {
  const jour = `${maintenant.getFullYear()}-${deux(maintenant.getMonth() + 1)}-${deux(maintenant.getDate())}`;
  return `${jour}T${deux(maintenant.getHours())}:${deux(maintenant.getMinutes())}:${deux(maintenant.getSeconds())}`;
}

/**
 * Fin d'initialisation, en création : HRAZ, puis date du poste et étape « M ».
 * À reprendre : la date du serveur (Renvoyer_DateHeure_Serveur), l'utilisateur (sUtilisateur), la
 * version du logiciel (sVersion) et le nom du poste (NetNomMachine) : aucune source dans l'application
 * web ni opération dans openapi.json ou CONTRAT-LOT.md ; service du journal du socle L0 (DEC-13).
 */
export function valeursCreation(maintenant: Date): ValeursLigneJournal {
  return {
    NumAction: '',
    Utilisateur: '',
    Poste: '',
    Version: '',
    DateHeureLocale: dateHeureLocale(maintenant),
    DateHeureServeur: '',
    Libelle_Action: '',
    Etape: ETAPE_SAISIE_MANUELLE,
    Divers_1: '',
    Divers_2: '',
    Chemin_associe: '',
    Commentaire: '',
  };
}

/** FichierVersEcran : la ligne lue (modification) vers les champs de l'écran. */
export function valeursDepuisLigne(ligne: JournalDeBord): ValeursLigneJournal {
  return {
    NumAction: ligne.NumAction === undefined ? '' : String(ligne.NumAction),
    Utilisateur: ligne.Utilisateur ?? '',
    Poste: ligne.NomMachine ?? '',
    Version: ligne.Version ?? '',
    DateHeureLocale: ligne.DateHeureLocale ?? '',
    DateHeureServeur: ligne.DateHeureServeur ?? '',
    Libelle_Action: ligne.Libelle_Action ?? '',
    Etape: ligne.Etape ?? '',
    Divers_1: ligne.Divers1 ?? '',
    Divers_2: ligne.Divers2 ?? '',
    Chemin_associe: ligne.CheminAssocie ?? '',
    Commentaire: ligne.Commentaire ?? '',
  };
}

// [PAR-R7] si bCreation ET Libelle_Action = "" → « Action obligatoire »
export function actionManquante(creation: boolean, valeurs: ValeursLigneJournal): boolean {
  return creation && valeurs.Libelle_Action === '';
}

/**
 * Valider, en création : Saisie_Manuelle("Saisie", Libelle_Action, Divers_1, Divers_2, Chemin_associe,
 * Commentaire) écrit la ligne avec l'étape « M ». Les autres champs de l'écran ne sont pas transmis à
 * l'origine. Le n° d'action (Donne_NumAction, compteur SYS_CompteurJDB, puis Liberer_Action) est
 * attribué à l'enregistrement par le service du journal (DEC-13), jamais dans le navigateur.
 */
export function ligneCreation(valeurs: ValeursLigneJournal): Record<string, unknown> {
  return {
    Libelle_Action: valeurs.Libelle_Action,
    Divers1: valeurs.Divers_1,
    Divers2: valeurs.Divers_2,
    CheminAssocie: valeurs.Chemin_associe,
    Commentaire: valeurs.Commentaire,
    Etape: ETAPE_SAISIE_MANUELLE,
  };
}

/** Valider, en modification : EcranVersFichier puis HModifie(JOURNAL_DE_BORD). */
export function ligneModification(valeurs: ValeursLigneJournal): Record<string, unknown> {
  const numero = Number(valeurs.NumAction);
  return {
    NumAction: valeurs.NumAction === '' || Number.isNaN(numero) ? undefined : numero,
    Utilisateur: valeurs.Utilisateur,
    NomMachine: valeurs.Poste,
    Version: valeurs.Version,
    DateHeureLocale: valeurs.DateHeureLocale || undefined,
    DateHeureServeur: valeurs.DateHeureServeur || undefined,
    Libelle_Action: valeurs.Libelle_Action,
    Etape: valeurs.Etape,
    Divers1: valeurs.Divers_1,
    Divers2: valeurs.Divers_2,
    CheminAssocie: valeurs.Chemin_associe,
    Commentaire: valeurs.Commentaire,
  };
}

/**
 * Fin d'initialisation : en création, ou pour une ligne saisie à la main (étape « M »), la saisie est
 * active ; sinon tout est grisé sauf le commentaire (commentaire du code d'origine ; le contenu exact
 * du groupe de champs grisé n'est pas dans l'export : déduction).
 */
export function saisieActive(creation: boolean, valeurs: ValeursLigneJournal): boolean {
  return creation || valeurs.Etape === ETAPE_SAISIE_MANUELLE;
}
