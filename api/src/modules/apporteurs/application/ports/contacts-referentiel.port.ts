/*
 * Port côté appelant (L5) vers la table CONTACTS, propriété du module `imports-de-donnees` (L18). Le lot L5 n'écrit
 * dans CONTACTS que par la surface `public/` de son propriétaire (règle `modules-isoles`), que L18 ajoute à la demande
 * de l'équipe ; ce port n'en reprend que l'usage de L5 : amorcer les contacts du jeu d'essai de recette quand l'API
 * tourne sans base (la liste des contacts, `#/liste-des-contacts`, a besoin de lignes).
 */

/** Un contact du jeu d'essai de recette (colonnes de CONTACTS utilisées par la liste des contacts). */
export interface ContactEssai {
  IDCONTACTS: number;
  NOM: string;
  PRENOM: string;
  TELEPHONE1?: string;
  TELEPHONE2?: string;
  TELEPHONEPORTABLE?: string;
  ENVOI_EMAILING: boolean;
  IDCONTACT_FONCTION?: number;
  ADRESSE1?: string;
  ADRESSE2?: string;
  CODEPOSTAL?: string;
  VILLE?: string;
  PAYS?: string;
  NUM_MANDAT?: string;
  OBSERVATIONS?: string;
  INVITATIONAG: boolean;
}

/** Contacts du référentiel (CONTACTS, L18), vus de L5. */
export abstract class ContactsReferentielPort {
  /** Crée chaque contact absent (clé IDCONTACTS), sans jamais modifier l'existant ; rend les identifiants créés. */
  abstract amorcer(contacts: readonly ContactEssai[]): Promise<number[]>;
}
