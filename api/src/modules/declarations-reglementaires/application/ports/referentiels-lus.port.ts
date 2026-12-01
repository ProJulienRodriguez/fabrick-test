/**
 * Lectures de tables d'autres modules (DEC-04 : lecture admise sur données reprises) dont dépendent les règles du lot :
 * SITES_DISTILLERIES (module imports-de-donnees, sans surface public/) et APPORT_TYPE.
 */
export abstract class ReferentielsLusPort {
  /** SITES_DISTILLERIES.IDVITI_RECETTES_DOUANES du site ; undefined si le site est introuvable. */
  abstract recetteDouaneDuSite(idSite: number): Promise<number | undefined>;
  /** HLitRecherchePremier(APPORT_TYPE, IDAPPORT_TYPE, id). */
  abstract typeApportExiste(idTypeApport: number): Promise<boolean>;
}
