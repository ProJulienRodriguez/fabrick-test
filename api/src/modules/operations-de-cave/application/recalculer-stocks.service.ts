import { Injectable } from '@nestjs/common';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { VerrouPort } from '../../../core/persistence/verrou';
import { ClockPort } from '../../../core/time/clock';
import type { LigneStockAu } from '../domain/rules/recalcul-stocks';
import {
  dateHeureDeRecalcul,
  exigerConfirmationRecalcul,
  MESSAGE_RECALCUL_TERMINE,
  verifierStocksDisponibles,
} from '../domain/rules/recalcul-stocks-demande';
import { MouvementsStockService } from './mouvements-stock.service';
import { StockAuPort } from './ports/stock-au.port';

/**
 * Nom du verrou commun (VerrouPort du cœur) : le fichier bloqué par l'origine, HBloqueFichier(STOCKS_PRODUITS,
 * hBlocageEcriture) / HDébloqueFichier(STOCKS_PRODUITS) (procedures-4.md l. 1287-1336).
 */
export const VERROU_STOCKS_PRODUITS = 'STOCKS_PRODUITS';

/** Corps de POST /api/stocks_produits/recalculer (CONTRAT.md). */
export interface DemandeRecalcul {
  /** sDateHeureRecalcul ; vide ou absent : gDate (date du jour, déduction). */
  dateHeure?: string;
  /** Oui à « Confirmez-vous le recalcul des stocks au : … ». */
  confirme?: boolean;
}

/**
 * Recalcul des stocks à la demande (Menu_Recalcul_Stocks → Recalcule_Stocks(sDateHeureRecalcul, Faux),
 * docs/origine/procedures-4.md l. 1231-1342).
 *
 * Règles d'origine :
 * - [COM-R232] confirmation « Confirmez-vous le recalcul des stocks au : %1 » (l. 1239) : recalcul-stocks-demande.ts ;
 * - verrou d'écriture de STOCKS_PRODUITS (l. 1287-1293) : verrou nommé commun du cœur (VerrouPort, nom
 *   VERROU_STOCKS_PRODUITS, partagé par les instances de l'API qui ont la même base), refus « Un autre poste est en
 *   cours de traitement sur les stocks, opération abandonnée » (verifierStocksDisponibles) ; libéré en fin de
 *   traitement, même après un échec (HDébloqueFichier, l. 1336) ;
 * - [COM-R108] échec de HSupprimeTout (l. 1306-1311) : MouvementsStockService.recalculer ;
 * - QUAND EXCEPTION … FAIRE (vide) : une erreur de lecture des requêtes est ignorée, les stocks restent tels quels,
 *   puis Info « Opération de recalcul terminée » (l. 1342), renvoyé en réponse.
 * Écart technique : la suppression et la recréation des lignes sont jouées dans une transaction du cœur (l'origine
 * les enchaîne sans transaction, sous le verrou du fichier).
 * À reprendre : Composant_Jauge (avancement) n'a pas d'équivalent dans une requête unique ; la source de
 * Menu_Recalcul_Stocks (valeur passée pour sDateHeureRecalcul) est absente.
 */
@Injectable()
export class RecalculerStocksService {
  constructor(
    private readonly stocks: MouvementsStockService,
    private readonly stockAu: StockAuPort,
    private readonly verrou: VerrouPort,
    private readonly transaction: TransactionPort,
    private readonly horloge: ClockPort,
  ) {}

  async recalculer(demande: DemandeRecalcul): Promise<{ message: string }> {
    const { affichee, borne } = dateHeureDeRecalcul(demande.dateHeure, this.horloge.now());
    exigerConfirmationRecalcul(demande.confirme === true, affichee);

    verifierStocksDisponibles(await this.verrou.prendre(VERROU_STOCKS_PRODUITS));
    try {
      const lignes = await this.lireStockAu(borne);
      if (lignes !== undefined) await this.transaction.executer(() => this.stocks.recalculer(lignes));
    } finally {
      await this.verrou.liberer(VERROU_STOCKS_PRODUITS);
    }
    return { message: MESSAGE_RECALCUL_TERMINE };
  }

  /** Req_Constate_Dernier_Inventaire, Req_Mouvement_Depuis_Dernier_Inventaire puis Req_Stock_AU ; échec : undefined. */
  private async lireStockAu(borne: string | undefined): Promise<LigneStockAu[] | undefined> {
    try {
      return await this.stockAu.lire(borne);
    } catch {
      return undefined;
    }
  }
}
