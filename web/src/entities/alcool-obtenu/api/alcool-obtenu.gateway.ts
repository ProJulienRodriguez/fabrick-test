import { token } from '../../../shared/di';
import type { AlcoolObtenu } from '../model/alcool-obtenu';
import type {
  DemandeAffectationSv8,
  DemandeControleApurementSv8,
  DemandeEnregistrementApurementSv8,
  LectureApurementSv8,
  ResultatControleApurementSv8,
} from '../model/apurement-sv8';

/** Port d'accès aux lignes de ALCOOL_OBTENU : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface AlcoolObtenuGateway {
  list(): Promise<AlcoolObtenu[]>;
  create(input: Record<string, unknown>): Promise<AlcoolObtenu>;
  update(id: string, input: Record<string, unknown>): Promise<AlcoolObtenu>;
  remove(id: string): Promise<void>;
  /** Lecture calculée de l'apurement SV8 (Charger_Objet) : lignes par site et M/L/V, apporteurs, transferts. 0 = tous les sites. */
  lireApurementSv8(idSiteTravail: number): Promise<LectureApurementSv8>;
  /** Feux de l'apurement SV8 (controles_champs) : lecture calculée, rien n'est enregistré. */
  controlerApurementSv8(demande: DemandeControleApurementSv8): Promise<ResultatControleApurementSv8>;
  /** « Enregistrer » de l'onglet alcool obtenu (Enreg_AlcoolObtenu) : lignes ALCOOL_OBTENU enregistrées. */
  enregistrerApurementSv8(demande: DemandeEnregistrementApurementSv8): Promise<{ elements: AlcoolObtenu[] }>;
  /** « Enregistrer » de la répartition de l'alcool obtenu (Enreg_AffectationObtenu). */
  enregistrerAffectationSv8(demande: DemandeAffectationSv8): Promise<unknown>;
}

export const alcoolObtenuGateway = token<AlcoolObtenuGateway>("alcool-obtenu");
