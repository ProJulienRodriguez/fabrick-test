/** Table d'origine SYS_CompteurJDB : une ligne, telle que l'API la renvoie (/sys_compteurjdb). */
export interface SysCompteurJDB {
  IDSYS_CompteurJDB?: number;
  Libelle?: string;
}

/** Demande de verrouillage (CONTRAT-LOT.md, POST /verrouillage/verrouiller). */
export interface DemandeVerrouillage {
  niveau: number;
  /** Mot de passe du niveau, envoyé après la demande du serveur ([COM-R6]). */
  motDePasse?: string;
}

/**
 * Résultat d'un verrouillage : accordé (niveau et durée en millisecondes, `null` = durée inchangée)
 * ou mot de passe demandé par le serveur (409 `autorisation_requise`, message « Mot de passe : »).
 */
export type ResultatVerrouillage =
  | { statut: 'verrouille'; niveau: number; dureeMs: number | null }
  | { statut: 'autorisation_requise'; question: string };

/**
 * Groupe d'utilisateurs et ses trois privilèges (table Groupe, DEC-18 ; CONTRAT-LOT.md,
 * `GET /api/groupes`, `POST /api/groupes/creer|modifier`).
 */
export interface GroupeUtilisateurs {
  CodeGroupe: string;
  DroitLecture: boolean;
  DroitEcriture: boolean;
  DroitSuppression: boolean;
}

/**
 * Compte utilisateur affiché (table Utilisateur, DEC-18 ; CONTRAT.md, `GET /api/utilisateurs`) :
 * l'empreinte du mot de passe n'est jamais renvoyée.
 */
export interface CompteUtilisateur {
  Login: string;
  Nom: string;
  Prenom: string;
  CodeGroupe: string;
  Superviseur: boolean;
}

/**
 * Saisie de Création/Modification d'un utilisateur (CONTRAT.md, `POST /api/utilisateurs/creer|modifier`).
 * En modification, `motDePasse` absent : le mot de passe n'est pas changé.
 */
export interface SaisieCompteUtilisateur extends CompteUtilisateur {
  motDePasse?: string;
  confirmation?: string;
}
