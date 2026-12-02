/*
 * Factures d'achat reçues par la plateforme de facturation électronique Bee-Fact (DEC-19 : isolée derrière un port).
 * Aucune de ces données n'est en base : elles sont lues à chaque affichage, comme à l'origine
 * (Gestion_Achat.GFA_* et Gestion_BeeFact.GBEEFACT_FA_*, docs/origine/procedures.md).
 */

/** Réponse brute d'un appel à Bee-Fact (httpRéponse d'origine) : `erreurDetectee` = ErreurDétectée (aucune réponse). */
export interface ReponseBeeFact {
  readonly erreurDetectee?: boolean;
  readonly codeEtat: number;
  /** Contenu JSON décodé, ou octets (PDF). */
  readonly contenu?: unknown;
}

/** Ligne de Table_Facture_Achat (stFacture_Achat), plus la colonne calculée CYCLE_DE_VIE. */
export interface FactureAchat {
  /** UUID_FAC (sUUIDFacture). */
  readonly uuid: string;
  /** NOFAC (sNOFAC). */
  readonly numero: string;
  /** FOURNISSEUR (sFournisseur). */
  readonly fournisseur: string;
  /** DATE_FAC (dDateFacture), telle que renvoyée par Bee-Fact (AAAA-MM-JJ). */
  readonly dateFacture: string;
  /** DATE_ECHEANCE (dDateEcheance). */
  readonly dateEcheance: string;
  /** MONTANT_HT, décimal sérialisé en chaîne (DEC-16, DEC-33). */
  readonly montantHT: string;
  /** MONTANT_TTC, décimal sérialisé en chaîne. */
  readonly montantTTC: string;
  /** UUID_BANNETTE (sUUIDBannette). */
  readonly uuidBannette: string;
  /** BANNETTE (sNomBannette). */
  readonly nomBannette: string;
  /** CYCLE_DE_VIE : Renvoi_Dernier_Cycle_De_Vie. */
  readonly cycleDeVie: string;
}

/** Bannette Bee-Fact (stBannette) : type lu dans DF_BANNETTE par l'UUID, 0 si inconnue. */
export interface Bannette {
  readonly uuid: string;
  readonly nom: string;
  readonly type: number;
  /** Jeton posé d'office dans « Bannettes à traiter » (Charge_Liste_Bannette l. 164 : type = 2). */
  readonly aTraiter: boolean;
}

/** Étape du cycle de vie d'une facture (stCycleDeVie). */
export interface EtapeCycleDeVie {
  readonly nom: string;
  readonly motif: string;
  /** Date de l'étape (AAAA-MM-JJ), '' si absente. */
  readonly date: string;
}

/** Facture sélectionnée dans la liste, telle que l'écran la transmet (UUID_FAC, NOFAC, UUID_BANNETTE). */
export interface FactureSelectionnee {
  readonly uuid: string;
  readonly numero: string;
  readonly uuidBannette?: string;
}
