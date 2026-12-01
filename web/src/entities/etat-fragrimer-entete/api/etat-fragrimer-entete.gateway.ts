import { token } from '../../../shared/di';
import type { CriteresExpeditionsAlcool, EtatFragrimerEntete, ExpeditionAlcool } from '../model/etat-fragrimer-entete';

/** Port d'accès aux lignes de ETAT_FRAGRIMER_ENTETE : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface EtatFragrimerEnteteGateway {
  list(): Promise<EtatFragrimerEntete[]>;
  /** Lecture d'un état (`GET /etat_fragrimer_entete/{id}`, openapi.json) ; 404 introuvable. */
  lire(id: string): Promise<EtatFragrimerEntete>;
  create(input: Record<string, unknown>): Promise<EtatFragrimerEntete>;
  update(id: string, input: Record<string, unknown>): Promise<EtatFragrimerEntete>;
  remove(id: string): Promise<void>;
  /**
   * Création d'un état par la fiche (CONTRAT-LOT.md, `POST /etat_fragrimer_entete/creer`) : contrôle du type d'apport
   * paramétré (Ouvre_Fiche en création), puis champs obligatoires (Controle_Fiche_Local) ; 400 avec le message d'origine.
   */
  creer(input: Record<string, unknown>): Promise<EtatFragrimerEntete>;
  /** Modification d'un état par la fiche (CONTRAT-LOT.md, `POST /etat_fragrimer_entete/:id/modifier`) : champs obligatoires. */
  modifier(id: string, input: Record<string, unknown>): Promise<EtatFragrimerEntete>;
  /** Expéditions d'alcool d'une période pour la compilation FranceAgrimer (RAD_AFFICHE, Req_Table_OPERATIONS_LIGNES). */
  expeditionsAlcool(criteres: CriteresExpeditionsAlcool): Promise<ExpeditionAlcool[]>;
}

export const etatFragrimerEnteteGateway = token<EtatFragrimerEnteteGateway>("etat-fragrimer-entete");
