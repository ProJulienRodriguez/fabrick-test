/**
 * Groupe d'utilisateurs (table `Groupe` du groupware lue par le code d'origine, DEC-18) : nom du groupe
 * et ses trois privilèges (INT_MODIF_Droits / INT_CREER_Droits 1 à 3 de Gestion des groupes d'utilisateurs).
 */
export interface Groupe {
  CodeGroupe: string;
  DroitLecture: boolean;
  DroitEcriture: boolean;
  DroitSuppression: boolean;
}

/** Privilèges d'un groupe, dans l'ordre des interrupteurs d'origine (1 lecture, 2 écriture, 3 suppression). */
export type DroitsGroupe = Pick<Groupe, 'DroitLecture' | 'DroitEcriture' | 'DroitSuppression'>;
