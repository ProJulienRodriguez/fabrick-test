import type { LectureApurementSv8 } from '../../domain/rules/lecture-apurement-sv8';

/**
 * Port « données de l'apurement SV8 » : clApurementSV8.Charger_Objet / Charger_DonnesGlobales (docs/origine/procedures.md
 * l. 826-886, procedures-3.md l. 808-977). Les apports (APPORTS, lot L15), les transferts (APPORT_TRANSFERT, lot L1), le SV8
 * (SV8_VOLUME) et leurs calculs par site × M/L/V et par apporteur relèvent des modules propriétaires de ces tables : ce
 * port se branche sur leur surface publique (public/) dès qu'elle existe (DECISIONS.md, lecture de l'apurement L10).
 */
export abstract class DonneesApurementSv8Port {
  /** Données de la campagne pour le site de travail (0 = tous les sites). */
  abstract lire(campagne: number | undefined, idSiteTravail: number): Promise<LectureApurementSv8>;
}
