import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import type { Inventaire } from '../domain/inventaire';
import {
  libellePeriode,
  MESSAGE_INVENTAIRE_INTROUVABLE,
  PERIODE_INVENTAIRE,
  type Periode,
  pointDeDepart,
  questionRecalcul,
  verifierInventaireChoisi,
} from '../domain/rules/recalcul-des-stocks';
import { InventairesPort } from './ports/inventaires.port';

/** Demande « Valider » du dialogue Recalcul des stocks. */
export interface DemandeRecalculDesStocks {
  /** Sel_Periode : 1 depuis la première opération, 2 depuis un inventaire. */
  periode: Periode;
  /** Inventaire de départ..ValeurMémorisée (IDOPERATIONS_ENTETES de l'inventaire). */
  idInventaire?: number | null;
  /** Réponse « Recalculer les stocks » à la question de confirmation. */
  confirme?: boolean | null;
}

/** Valeur renvoyée par le dialogue à son appelant (nIDOPERATIONS_ENTETES ; 0 = depuis la première opération). */
export interface PointDeDepartRecalcul {
  IDOPERATIONS_ENTETES: number;
}

/**
 * Cas d'usage du dialogue « Recalcul des stocks » (Recalcul des stocks) : inventaires proposés et validation du
 * point de départ (RAD_VALIDE). Il ne modifie aucune donnée ; le recalcul est l'opération du module propriétaire de
 * STOCKS_PRODUITS (POST /api/stocks_produits/recalculer, operations-de-cave, DEC-32).
 */
@Injectable()
export class RecalculDesStocksService {
  constructor(private readonly inventaires: InventairesPort) {}

  /** Inventaire de départ (déclarations globales) : inventaires d'OPERATIONS_ENTETES. */
  inventairesProposes(): Promise<Inventaire[]> {
    return this.inventaires.lister();
  }

  /**
   * RAD_VALIDE, dans l'ordre d'origine : inventaire exigé si Sel_Periode = 2, puis question de confirmation (409
   * confirmation_requise tant que `confirme` est faux), puis point de départ renvoyé (ferme(MaFenêtre, Vrai)).
   */
  async valider(demande: DemandeRecalculDesStocks): Promise<PointDeDepartRecalcul> {
    verifierInventaireChoisi(demande.periode, demande.idInventaire);
    let libelleInventaire = '';
    if (demande.periode === PERIODE_INVENTAIRE) {
      const inventaire = await this.inventaires.trouver(demande.idInventaire ?? 0);
      if (!inventaire) throw new BusinessError('not_found', MESSAGE_INVENTAIRE_INTROUVABLE);
      libelleInventaire = inventaire.LIBELLE_OPERATION ?? '';
    }
    exigerConfirmation(demande.confirme === true, questionRecalcul(libellePeriode(demande.periode, libelleInventaire)));
    return { IDOPERATIONS_ENTETES: pointDeDepart(demande.periode, demande.idInventaire) };
  }
}
