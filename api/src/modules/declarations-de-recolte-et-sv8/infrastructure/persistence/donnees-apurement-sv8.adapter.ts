import { DonneesApurementSv8Port } from '../../application/ports/donnees-apurement-sv8.port';
import { LECTURE_APUREMENT_VIDE, type LectureApurementSv8 } from '../../domain/rules/lecture-apurement-sv8';

/**
 * Doublure du port « données de l'apurement SV8 » : données fixées (tests), vides par défaut. Elle reste branchée tant
 * que les modules Apports (L15) et Transferts et livraisons (L1) n'exposent pas de surface publique : l'écran s'ouvre
 * alors sans ligne ni apporteur, comme l'origine sans apport ni transfert pour la campagne (Charge_SiteDistillerie).
 */
export class DonneesApurementSv8EnMemoire extends DonneesApurementSv8Port {
  constructor(private readonly donnees: LectureApurementSv8 = LECTURE_APUREMENT_VIDE) {
    super();
  }

  async lire(): Promise<LectureApurementSv8> {
    return this.donnees;
  }
}
