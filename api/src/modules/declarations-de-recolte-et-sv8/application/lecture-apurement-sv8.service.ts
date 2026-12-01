import { Injectable } from '@nestjs/common';
import { type LectureApurementSv8, ordonnerLectureApurement } from '../domain/rules/lecture-apurement-sv8';
import { CampagneEnCoursPort } from './ports/campagne-en-cours.port';
import { DonneesApurementSv8Port } from './ports/donnees-apurement-sv8.port';

/**
 * Lecture de l'apurement SV8 (Initialiser_Ecran → monApurement:Charger_Objet(nIdSiteDistillerieTravail),
 * docs/origine/fen_apurementsv8.md l. 699-713) : lecture seule, campagne en cours lue par le serveur. Les données des
 * autres modules passent par le port « données de l'apurement SV8 » ; l'ordre des listes est celui de Charger_Objet
 * (domain/rules/lecture-apurement-sv8.ts).
 */
@Injectable()
export class LectureApurementSv8Service {
  constructor(
    private readonly donnees: DonneesApurementSv8Port,
    private readonly campagneEnCours: CampagneEnCoursPort,
  ) {}

  async lire(idSiteTravail: number): Promise<LectureApurementSv8> {
    const campagne = await this.campagneEnCours.lire();
    return ordonnerLectureApurement(await this.donnees.lire(campagne, idSiteTravail));
  }
}
