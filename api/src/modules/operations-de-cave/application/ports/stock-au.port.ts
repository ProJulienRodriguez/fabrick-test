import type { FiltresStockAu, LigneStockAu } from '../../domain/rules/recalcul-stocks';

/**
 * Lecture de Req_Stock_AU (après Req_Constate_Dernier_Inventaire et Req_Mouvement_Depuis_Dernier_Inventaire) pour
 * Recalcule_Stocks. `dateHeure` est la valeur que l'origine affecte aux paramètres PSTOCK_AU et PINVENTAIRE_AU
 * (undefined : aucune borne haute) ; `filtres` : PIDPRODUITS, PIDSITES_DISTILLERIES, PIDSOUS_ENTREPOSITAIRES.
 * Lecture déduite (hypothèse du référent, SQL des .WDR absent) : domain/rules/recalcul-stocks.ts, stockAu.
 */
export abstract class StockAuPort {
  abstract lire(dateHeure: string | undefined, filtres?: FiltresStockAu): Promise<LigneStockAu[]>;
}
