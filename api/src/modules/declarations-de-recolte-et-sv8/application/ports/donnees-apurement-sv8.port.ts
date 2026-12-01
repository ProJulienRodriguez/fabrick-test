import type { SourcesApurementSv8 } from '../../domain/rules/calculs-apurement-sv8';

/**
 * Port « données de l'apurement SV8 » : lectures de Charger_DonnesGlobales (docs/origine/procedures-3.md l. 808-905) dans
 * les tables des autres modules — APPORTS (lot L11, DEC-38), APPORT_TRANSFERT (lot L1), SV8_VOLUME, APPORTEURS, PRODUITS,
 * SITES_DISTILLERIES. Lecture seule sur données reprises (DEC-04) ; les calculs sont dans domain/rules/calculs-apurement-sv8.ts.
 * L'adaptateur se branchera sur la surface publique (public/) des modules propriétaires dès qu'elle existera.
 */
export abstract class DonneesApurementSv8Port {
  /** Apports non annulés et transferts de la campagne pour le type d'apport SV8, SV8 par apporteur, apporteurs, sites. */
  abstract lire(campagne: number, idTypeApport: number): Promise<SourcesApurementSv8>;
}
