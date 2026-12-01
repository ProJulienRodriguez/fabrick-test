import type { ValeurDecimale } from '../../domain/rules/decimal';
import type { ProduitDeZone } from '../../domain/rules/saisie-sv8';

/**
 * Lectures des tables hors du lot utiles aux grilles de saisie en masse (DEC-04 : lecture sur données reprises) :
 * ZONE_VITICOLE, SV8_ZONE_VITICOLE_PRODUIT, FACTURES_ENTETES. Aucune écriture.
 */
export abstract class ReferentielSaisiePort {
  /** ZONE_VITICOLE.LIBELLE (valeur affichée de CMB_ZONE_VITICOLE), absent si la zone est inconnue. */
  abstract libelleZone(idZone: number): Promise<string | undefined>;
  /** POUR TOUT SV8_ZONE_VITICOLE_PRODUIT AVEC IDZONE_VITICOLE = zone. */
  abstract produitsDeZone(idZone: number): Promise<ProduitDeZone[]>;
  /** SV8_ZONE_VITICOLE_PRODUIT.TAUX de (zone, produit), absent si la ligne n'existe pas. */
  abstract taux(idZone: number, idProduit: number): Promise<ValeurDecimale | undefined>;
  /** FACTURES_ENTETES.NUM_FACTURE par IDPREFACTURES_ENTETES, pour les préfactures demandées. */
  abstract numerosFacture(idsPrefacture: readonly number[]): Promise<Map<number, string>>;
}
