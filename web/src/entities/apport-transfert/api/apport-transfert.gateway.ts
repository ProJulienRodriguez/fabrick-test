import { token } from '../../../shared/di';
import type {
  DrapeauxEnregistrement,
  FeuTransfert,
  FiltreProduitsDisponibles,
  ProduitsDisponibles,
  ResultatEnregistrement,
  TransfertSaisi,
} from '../model/actions-transfert';
import type { ApportTransfert } from '../model/apport-transfert';

/** Port d'accès aux lignes de APPORT_TRANSFERT : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface ApportTransfertGateway {
  list(): Promise<ApportTransfert[]>;
  /** Relecture d'un transfert (`GET /apport_transfert/:id`) ; introuvable : erreur levée (404). */
  get(id: string): Promise<ApportTransfert>;
  /** Écriture générique sans règle : la fiche enregistre par `creer`. */
  create(input: Record<string, unknown>): Promise<ApportTransfert>;
  /** Écriture générique sans règle : la fiche enregistre par `modifier`. */
  update(id: string, input: Record<string, unknown>): Promise<ApportTransfert>;
  remove(id: string): Promise<void>;
  /** Feux de la fiche (`POST /apport_transfert/controler`) : lecture calculée, rien n'est enregistré. */
  controler(transfert: TransfertSaisi): Promise<FeuTransfert[]>;
  /** Produits disponibles au site d'origine (`GET /apport_transfert/produits-disponibles`). */
  produitsDisponibles(filtre: FiltreProduitsDisponibles): Promise<ProduitsDisponibles>;
  /**
   * Création par la fiche (`POST /apport_transfert/creer`) ; un refus de règle (400, premier feu rouge
   * non débloquable) est levé avec le message de l'API.
   */
  creer(transfert: TransfertSaisi, drapeaux: DrapeauxEnregistrement): Promise<ResultatEnregistrement>;
  /** Modification par la fiche (`POST /apport_transfert/:id/modifier`) ; mêmes refus que `creer`. */
  modifier(id: string, transfert: TransfertSaisi, drapeaux: DrapeauxEnregistrement): Promise<ResultatEnregistrement>;
}

export const apportTransfertGateway = token<ApportTransfertGateway>("apport-transfert");
