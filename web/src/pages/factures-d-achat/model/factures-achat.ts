/*
 * Port provisoire des factures d'achat (CONTRAT-LOT.md, « Traitement factures d'achat », opérations
 * `/api/factures-d-achat/*`). Aucune entité ne le porte encore : il est déclaré dans le lot, comme le veut la consigne
 * de l'équipe (« composant minimal dans ton lot »), en attendant que le lead front crée l'entité et branche son
 * adaptateur HTTP dans app/gateways.ts. La page l'utilise par `useGateway`, jamais par le client HTTP.
 * À revoir par un expert avant mise en production.
 */
import { token, useGateway } from '../../../shared/di';

/** Bannette Bee-Fact (GET /api/factures-d-achat/bannettes) ; `aTraiter` : type 2, posée d'office dans la saisie. */
export interface BannetteAchat {
  uuid: string;
  nom: string;
  type: number;
  aTraiter: boolean;
}

/** Facture d'achat reçue (GET /api/factures-d-achat). Montants en chaîne décimale, dates AAAA-MM-JJ. */
export interface FactureAchat {
  uuid: string;
  numero: string;
  fournisseur: string;
  dateFacture: string;
  dateEcheance: string;
  montantHT: string;
  montantTTC: string;
  uuidBannette: string;
  nomBannette: string;
  cycleDeVie: string;
}

/** Critères de la liste : bannettes choisies, sélecteur de date (1 création, 2 mise à jour), période, SIREN. */
export interface CriteresFacturesAchat {
  bannettes: string[];
  typeDate: number;
  du: string;
  au: string;
  siren: string;
}

export interface PeriodeAchat {
  du: string;
  au: string;
}

/** Résultat d'un import réussi (rendu à l'appelant à la fermeture, comme la fenêtre d'origine). */
export interface ImportFactureAchat {
  uuid: string;
  facture: unknown;
  pdfBase64: string;
}

export interface FacturesAchatPort {
  periodeParDefaut(): Promise<PeriodeAchat>;
  bannettes(): Promise<BannetteAchat[]>;
  liste(criteres: CriteresFacturesAchat): Promise<FactureAchat[]>;
  importer(uuids: string[]): Promise<ImportFactureAchat>;
}

/** Jeton du port : l'adaptateur HTTP est à brancher par le lead front dans app/gateways.ts. */
export const facturesAchatGateway = token<FacturesAchatPort>('factures-achat');

/** Port qui rejette chaque demande avec l'erreur de câblage du socle (adaptateur non branché). */
function portNonBranche(cause: unknown): FacturesAchatPort {
  const refus = () => Promise.reject(cause instanceof Error ? cause : new Error(String(cause)));
  return { periodeParDefaut: refus, bannettes: refus, liste: refus, importer: refus };
}

/**
 * Port des factures d'achat. Tant que son adaptateur n'est pas branché, la page s'affiche quand même et chaque
 * demande affiche l'erreur de câblage du socle dans `.message`, au lieu d'interrompre l'application.
 */
export function useFacturesAchat(): FacturesAchatPort {
  try {
    return useGateway(facturesAchatGateway);
  } catch (cause) {
    return portNonBranche(cause);
  }
}
