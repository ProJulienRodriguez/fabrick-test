import { token } from '../../../shared/di';
import type {
  CompteUtilisateur,
  DemandeVerrouillage,
  GroupeUtilisateurs,
  ResultatVerrouillage,
  SaisieCompteUtilisateur,
  SysCompteurJDB,
} from '../model/sys-compteurjdb';

/** Port d'accès aux lignes de SYS_CompteurJDB : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface SysCompteurJDBGateway {
  list(): Promise<SysCompteurJDB[]>;
  create(input: Record<string, unknown>): Promise<SysCompteurJDB>;
  update(id: string, input: Record<string, unknown>): Promise<SysCompteurJDB>;
  remove(id: string): Promise<void>;
  /**
   * Verrouillage du mot de passe (CONTRAT-LOT.md, `renouveller_verrou`) : un refus de règle
   * ([COM-R6] « Accès protégé niveau N refusé. ») est levé avec le message de l'API.
   */
  verrouiller(demande: DemandeVerrouillage): Promise<ResultatVerrouillage>;
  /** Groupes d'utilisateurs, triés par nom (CONTRAT-LOT.md, `GET /api/groupes`). */
  listerGroupes(): Promise<GroupeUtilisateurs[]>;
  /** Création d'un groupe ; un refus ([COM-R312]) est levé avec le message de l'API. */
  creerGroupe(groupe: GroupeUtilisateurs): Promise<GroupeUtilisateurs>;
  /** Modification des privilèges d'un groupe ; un refus ([COM-R311]) est levé avec le message de l'API. */
  modifierGroupe(groupe: GroupeUtilisateurs): Promise<GroupeUtilisateurs>;
  /** Suppression d'un groupe ; un refus ([COM-R309]) est levé avec le message de l'API. */
  supprimerGroupe(codeGroupe: string): Promise<void>;
  /** Comptes utilisateurs, triés par login (CONTRAT.md, `GET /api/utilisateurs`). */
  listerUtilisateurs(): Promise<CompteUtilisateur[]>;
  /** Compte à modifier (`GET /api/utilisateurs/:login`). */
  lireUtilisateur(login: string): Promise<CompteUtilisateur>;
  /** Création ; un refus (VerifierChamp, login déjà pris) est levé avec le message de l'API. */
  creerUtilisateur(saisie: SaisieCompteUtilisateur): Promise<CompteUtilisateur>;
  /** Modification ; un refus est levé avec le message de l'API. */
  modifierUtilisateur(saisie: SaisieCompteUtilisateur): Promise<CompteUtilisateur>;
  /** Suppression, après la confirmation de l'utilisateur ; un refus ([COM-R313]) est levé avec le message de l'API. */
  supprimerUtilisateur(login: string): Promise<void>;
}

export const sysCompteurJDBGateway = token<SysCompteurJDBGateway>("sys-compteurjdb");
