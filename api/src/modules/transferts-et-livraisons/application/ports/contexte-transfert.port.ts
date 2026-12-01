/**
 * Lectures hors du module nécessaires aux règles des transferts (DEC-04 : lecture sur données reprises).
 */
export abstract class ContexteTransfertPort {
  /**
   * Gestion_Granit.Module_Actif(nModule_Production) (procedures-4.md l. 898-910), lu par Transfert_Avec_Relogement_Prod.
   * À l'origine : Composant_Securite.S__Option(nModule), composant sans sources (DEC-11).
   */
  abstract moduleProductionActif(): Promise<boolean>;

  /** OPERATIONS_ENTETES.AAAAMM de l'opération, absent si elle n'existe pas (HLitRecherchePremier en échec). */
  abstract aaaammOperation(idOperation: number): Promise<string | undefined>;

  /**
   * RecupererProduit (fiche_apport_transfert.md l. 998-1005) : PRODUITS.TypeMLV du produit ; produit introuvable →
   * enregistrement vide (hraz), donc "".
   */
  abstract typeMLVProduit(idProduit: number): Promise<string>;
}

/** Critères de REQ_ProduitsPoidsVolumeDispo (Actualiser_Feux l. 836-845, Actualiser_tableProduitsDispo l. 920-927). */
export interface CritereProduitsDisponibles {
  /** P_CAMPAGNE = Variables.nCampagneEnCours : absente, l'adaptateur prend la campagne en cours. */
  campagne?: number;
  /** P_IDAPPORT_TYPE = CMB_IDAPPORT_TYPE. */
  idApportType: number;
  /** P_IDSITES_DISTILLERIES = CMB_SiteOrigine. */
  idSiteOrigine: number;
  /** P_IDAPPORT_TRANSFERT = transfert en cours, hors création seulement. */
  idTransfert?: number;
  /** P_IDPRODUITS = CMB_Produits (feux) ; absent pour la table des produits disponibles de la fiche. */
  idProduit?: number;
}

/** Une ligne de REQ_ProduitsPoidsVolumeDispo (colonnes de la table Table_REQ_ProduitsPoidsVolumeDispo). */
export interface ProduitDisponible {
  IDPRODUITS: number;
  CODE_PRODUIT: string;
  LIBELLE: string;
  TypeMLV: string;
  POIDSNET: number | string;
  VOLUME: number | string;
}

/** Produits disponibles et autorisés pour un transfert (REQ_ProduitsPoidsVolumeDispo). */
export abstract class ProduitsDisponiblesPort {
  /** Lignes de la requête ; `undefined` : disponible inconnu (requête non traduite). */
  abstract lister(critere: CritereProduitsDisponibles): Promise<ProduitDisponible[] | undefined>;
}

/** Liaisons des transferts aux apports dans l'apurement SV8 (table APPORT_TRANSFERT_REPARTITION, lot L10). */
export abstract class ApurementSv8Port {
  /** HLitRecherche(APPORT_TRANSFERT_REPARTITION, IDAPPORT_TRANSFERT, id) trouvé. */
  abstract liaisonsExistent(idTransfert: number): Promise<boolean>;

  /** DELETE FROM APPORT_TRANSFERT_REPARTITION WHERE IDAPPORT_TRANSFERT = id (Validation_Local). */
  abstract supprimerLiaisons(idTransfert: number): Promise<void>;
}
