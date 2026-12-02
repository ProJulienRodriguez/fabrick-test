/**
 * Lectures d'autres tables utiles aux contrôles des apports (DEC-04 : lecture permise, écriture réservée au propriétaire) :
 * FACTURES_ENTETES (facturation) et APPORT_TRANSFERT_REPARTITION (apurement SV8).
 */
export abstract class LiensApportsPort {
  /** Parmi ces IDPREFACTURES_ENTETES, ceux qu'une ligne de FACTURES_ENTETES porte (HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, …)). */
  abstract prefacturesFacturees(idsPrefactures: readonly string[]): Promise<Set<string>>;
  /** Parmi ces IDAPPORTS, ceux qu'une ligne de APPORT_TRANSFERT_REPARTITION porte (HLitRecherchePremier(APPORT_TRANSFERT_REPARTITION, IDAPPORTS, …)). */
  abstract apportsEnTransfert(idsApports: readonly string[]): Promise<Set<string>>;
}
