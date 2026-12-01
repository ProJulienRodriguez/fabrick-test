/**
 * Compte utilisateur (table `Utilisateur` du groupware lue par le code d'origine, DEC-18) : Login, Nom,
 * Prenom, CodeGroupe, Superviseur (Gestion des utilisateurs, Création/Modification d'un utilisateur). Le mot de passe n'est
 * jamais conservé : seule son empreinte l'est (colonne d'origine `Password`, DEC-18).
 */
export interface Utilisateur {
  Login: string;
  /** Empreinte du mot de passe (EmpreinteMotDePassePort) ; jamais renvoyée par l'API. */
  Empreinte: string;
  Nom: string;
  Prenom: string;
  CodeGroupe: string;
  Superviseur: boolean;
}

/** Ligne affichée par la liste et la fiche : le compte sans son empreinte. */
export type UtilisateurAffiche = Omit<Utilisateur, 'Empreinte'>;

export function sansEmpreinte({ Login, Nom, Prenom, CodeGroupe, Superviseur }: Utilisateur): UtilisateurAffiche {
  return { Login, Nom, Prenom, CodeGroupe, Superviseur };
}
