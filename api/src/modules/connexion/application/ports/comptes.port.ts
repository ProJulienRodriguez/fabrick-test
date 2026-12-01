/*
 * Comptes de l'application (DEC-18) : équivalent des fonctions du groupware d'origine
 * gpwRechercheUtilisateur, gpwLogin / gpwVérifieMotDePasse (par l'empreinte) et gpwModifieUtilisateur.
 * À reprendre : la table des comptes n'est pas encore dans database/schema.sql (demande au lead back,
 * DECISIONS.md « Au lead back : les tables de comptes et de groupes ») ; adaptateur en mémoire en attendant.
 */
export interface Compte {
  login: string;
  /** Empreinte du mot de passe (EmpreinteMotDePassePort). */
  empreinte: string;
  /** goUtilisateur.MotDePasseASaisir : première identification, l'utilisateur choisit son mot de passe. */
  motDePasseASaisir: boolean;
  /** goUtilisateur.Superviseur : ouvre le menu superviseur après la connexion (OnAuthentificationOK). */
  superviseur: boolean;
}

export abstract class ComptesPort {
  /** gpwRechercheUtilisateur : compte du login, ou undefined s'il est inconnu. */
  abstract trouver(login: string): Promise<Compte | undefined>;
  /** gpwModifieUtilisateur (mot de passe) : nouvelle empreinte, première identification terminée ; faux si le compte n'existe plus. */
  abstract changerEmpreinte(login: string, empreinte: string): Promise<boolean>;
}
