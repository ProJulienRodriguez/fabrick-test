/*
 * « Enregistrer » de l'onglet transferts de l'Apurement SV8 (Enreg_Transferts → Enregistre_Transferts →
 * Enregistrer_Repartition) : CONTRAT-LOT.md du module declarations-de-recolte-et-sv8.
 */

/** Apport lié à un transfert, tel qu'il doit être enregistré. */
export interface ApportLieTransfert {
  IDAPPORTS: number;
  POIDSNET?: number | string;
  VOLUME?: number | string;
  ALCP?: number | string;
  ALCOOLOBTENU?: number | string;
}

/** Transfert modifié, avec la liste complète de ses apports liés. */
export interface TransfertAEnregistrer {
  IDAPPORT_TRANSFERT: number;
  apportsLies: ApportLieTransfert[];
}

/** Corps de `POST /apport_transfert_repartition/enregistrer`. */
export interface DemandeEnregistrementTransferts {
  transferts: TransfertAEnregistrer[];
}

/** Réponse : nombre de liaisons créées, modifiées et supprimées. */
export interface ResultatEnregistrementTransferts {
  crees: number;
  modifies: number;
  supprimes: number;
}
