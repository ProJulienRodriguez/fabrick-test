/** Table d'origine APPORT_TRANSFERT : une ligne, telle que l'API la renvoie (/apport_transfert). */
export interface ApportTransfert {
  IDAPPORT_TRANSFERT?: number;
  CAMPAGNE?: number;
  IDAPPORT_TYPE?: number;
  IDSITES_DISTILLERIES_ORIGINE?: number;
  IDSITES_DISTILLERIES_DESTINATION?: number;
  DATE_MVT?: string;
  LIBELLE?: string;
  IDPRODUITS?: number;
  IDTRANSPORTEURS?: number;
  NUM_TIMBRE?: string;
  NUM_DOC_ACCOMPAGNEMENT?: string;
  POIDSNET?: number;
  VOLUME?: number;
  DEGRE?: number;
  OBSERVATION?: string;
  ALCP?: number;
  DATEHEURE_MODIFICATION?: string;
  IDVITI_RECETTES_DOUANES?: number;
  NUM_TICKET?: string;
  DATE_ARRIVEE?: string;
  FLAGFACTURETRANSPORTEUR?: boolean;
  NUMFACTURETRANSPORTEUR?: string;
  DATEFACTURETRANSPORTEUR?: string;
  IDOPERATIONS_ENTETES_SORTIE?: number;
  IDOPERATIONS_ENTETES_ENTREE?: number;
}
