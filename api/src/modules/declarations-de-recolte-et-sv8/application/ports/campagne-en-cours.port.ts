/**
 * Port « campagne en cours » (Variables.nCampagneEnCours de l'origine), demandé au lead back pour le socle. En attendant,
 * port local au module ; l'adaptateur sera remplacé par celui du socle, sans changer les services.
 */
export abstract class CampagneEnCoursPort {
  /** Campagne en cours, ou undefined si aucune société n'est enregistrée. */
  abstract lire(): Promise<number | undefined>;
}
