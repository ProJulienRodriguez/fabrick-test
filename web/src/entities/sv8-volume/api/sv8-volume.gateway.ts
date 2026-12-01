import { token } from '../../../shared/di';
import type { Sv8Volume } from '../model/sv8-volume';
import type { DemandeTauxSv8, DetailSv8, LigneSv8, ResultatChangementZone, SaisieLigneSv8, TauxSv8 } from '../model/saisie-sv8';

/** Port d'accès aux lignes de SV8_VOLUME : implémenté par l'infrastructure, fourni par app/gateways.ts. */
export interface Sv8VolumeGateway {
  list(): Promise<Sv8Volume[]>;
  create(input: Record<string, unknown>): Promise<Sv8Volume>;
  update(id: string, input: Record<string, unknown>): Promise<Sv8Volume>;
  remove(id: string): Promise<void>;
  /** ZI_DR_SV8 › Voir (AFFICHE_DETAIL_SV8) : détail SV8, initialisé depuis la zone s'il est vide. */
  voir(idApporteur: number, campagne: number): Promise<DetailSv8>;
  /** ZI_DR_SV8.CMB_ZONE_VITICOLE : zone de l'apporteur, puis réinitialisation après la question d'origine. */
  changerZone(idApporteur: number, campagne: number, idZone: number, confirme: boolean): Promise<ResultatChangementZone>;
  /** ZI_DR_SV8, Événement 20 de la grille SV8 : enregistrement d'une ligne. */
  enregistrerSaisie(saisie: SaisieLigneSv8): Promise<LigneSv8>;
  /** ZI_DR_SV8.MAJ_TAUX_SV8 : taux de la ligne au choix du produit ou de la zone. */
  taux(demande: DemandeTauxSv8): Promise<TauxSv8>;
}

export const sv8VolumeGateway = token<Sv8VolumeGateway>("sv8-volume");
