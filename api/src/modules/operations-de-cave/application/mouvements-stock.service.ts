import { Injectable } from '@nestjs/common';
import { stockApresInventaire, type MouvementInventaire } from '../domain/rules/mouvements-validation';
import { erreurSuppressionStocks, stocksRecalcules, type LigneStockAu } from '../domain/rules/recalcul-stocks';
import { appliquerMouvement, inventairePosterieurExiste, type Mouvement } from '../domain/rules/suppression-operation';
import { OperationsEntetesRepository } from './ports/operations-entetes.repository';
import { OperationsLignesRepository } from './ports/operations-lignes.repository';
import { StocksProduitsRepository } from './ports/stocks-produits.repository';

const texte = (v: unknown): string => (v === null || v === undefined ? '' : String(v));

/**
 * Gestion_Stocks (docs/origine/procedures-4.md) : Genere_Mouvement_Stock et Renvoi_Inventaire_Postérieur_Existe.
 * C'est le seul rédacteur de STOCKS_PRODUITS dans ce module, utilisé par la validation et par la suppression.
 * STOCKS_PRODUITS appartient à L3 (DEC-32) : ce service deviendra un appel à sa surface public/ quand L3 la livrera.
 */
@Injectable()
export class MouvementsStockService {
  constructor(
    private readonly entetes: OperationsEntetesRepository,
    private readonly lignes: OperationsLignesRepository,
    private readonly stocks: StocksProduitsRepository,
  ) {}

  /** Renvoi_Inventaire_Postérieur_Existe(produit, site, sous-entrepositaire, date) sur les opérations enregistrées. */
  async inventairePosterieur(produit: unknown, site: unknown, sousEntrepositaire: unknown, dateMvt: unknown): Promise<boolean> {
    const lignes = await this.lignes.findAll();
    const operations = (await this.entetes.findAll()).map((e) => ({
      IDTYPE_OPERATION: e.IDTYPE_OPERATION,
      IDSITES_DISTILLERIES: e.IDSITES_DISTILLERIES,
      IDSOUS_ENTREPOSITAIRES: e.IDSOUS_ENTREPOSITAIRES,
      DATE_MVT: texte(e.DATE_MVT),
      produits: lignes.filter((l) => texte(l.IDOPERATIONS_ENTETES) === texte(e.IDOPERATIONS_ENTETES)).map((l) => l.IDPRODUITS),
    }));
    return inventairePosterieurExiste(operations, produit, site, sousEntrepositaire, texte(dateMvt));
  }

  /** Genere_Mouvement_Stock(bInventaire = Faux) : quantités ajoutées à la ligne de stock, créée si besoin. */
  async ajouter(produit: unknown, site: unknown, sousEntrepositaire: unknown, mouvement: Mouvement): Promise<void> {
    const stock = await this.trouver(produit, site, sousEntrepositaire);
    const quantites = appliquerMouvement(stock, mouvement);
    if (stock) await this.stocks.update(texte(stock.IDSTOCKS_PRODUITS), quantites);
    else await this.stocks.create({ ...this.cle(produit, site, sousEntrepositaire), ...quantites });
  }

  /** Genere_Mouvement_Stock(bInventaire = Vrai) : quantités constatées ; une quantité et une piquette à 0 suppriment la ligne. */
  async constater(produit: unknown, site: unknown, sousEntrepositaire: unknown, mouvement: MouvementInventaire): Promise<void> {
    const stock = await this.trouver(produit, site, sousEntrepositaire);
    const quantites = stockApresInventaire(mouvement);
    if (quantites === 'supprimer') {
      if (stock) await this.stocks.remove(texte(stock.IDSTOCKS_PRODUITS));
    } else if (stock) {
      await this.stocks.update(texte(stock.IDSTOCKS_PRODUITS), quantites);
    } else {
      await this.stocks.create({ ...this.cle(produit, site, sousEntrepositaire), ...quantites });
    }
  }

  /**
   * [COM-R108] Recalcule_Stocks, partie écrite (procedures-4.md l. 1306-1326) : HSupprimeTout(STOCKS_PRODUITS),
   * refusé avec le message d'origine s'il échoue, puis une ligne de stock par ligne de Req_Stock_AU.
   */
  async recalculer(lignes: readonly LigneStockAu[]): Promise<void> {
    try {
      for (const stock of await this.stocks.findAll()) await this.stocks.remove(texte(stock.IDSTOCKS_PRODUITS));
    } catch (erreur) {
      throw erreurSuppressionStocks(erreur);
    }
    for (const stock of stocksRecalcules(lignes)) await this.stocks.create(stock);
  }

  private async trouver(produit: unknown, site: unknown, sousEntrepositaire: unknown) {
    return (await this.stocks.findAll()).find(
      (s) => texte(s.IDPRODUITS) === texte(produit) && texte(s.IDSITES_DISTILLERIES) === texte(site) && texte(s.IDSOUS_ENTREPOSITAIRES) === texte(sousEntrepositaire),
    );
  }

  private cle(produit: unknown, site: unknown, sousEntrepositaire: unknown) {
    return { IDPRODUITS: produit as number, IDSITES_DISTILLERIES: site as number, IDSOUS_ENTREPOSITAIRES: sousEntrepositaire as number };
  }
}
