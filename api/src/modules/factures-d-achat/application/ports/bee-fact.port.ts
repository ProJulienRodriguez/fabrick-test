import type { ReponseBeeFact } from '../../domain/facture-achat';

/**
 * Port « facturation électronique » (DEC-19 : isolée derrière un port) : appels de Gestion_BeeFact utilisés par le lot,
 * chacun renvoyant la réponse brute (code d'état et contenu). L'adaptateur porte le transport : adresse
 * (URL_BEE_FACT, Chemin_API), jeton (GBEEFACT_IN_Genere_Token, renouvelé une fois sur un 401) et compte de connexion
 * (sBeeFact_Identifiant, sBeeFact_Secret). Les règles sur la réponse restent au domaine (rules/reponse-bee-fact.ts).
 */
export abstract class BeeFactPort {
  /** GET {Chemin_API}/purchase/invoice-boxes (GBEEFACT_FA_Renvoi_Liste_Bannettes, BEEFACT_chargerBannette). */
  abstract listeBannettes(): Promise<ReponseBeeFact>;
  /** GET {Chemin_API}/purchase/invoice-boxes/{uuid}/invoices[?filtre] (GBEEFACT_FA_Renvoi_Liste_Factures_Dans_Bannette). */
  abstract facturesDeBannette(uuidBannette: string, filtre: string): Promise<ReponseBeeFact>;
  /** GET {Chemin_API}/purchase/invoices/{uuid}/statuses (GBEEFACT_FA_Renvoi_Cycle_De_Vie_Facture). */
  abstract cycleDeVie(uuidFacture: string): Promise<ReponseBeeFact>;
  /** GET {Chemin_API}/purchase/invoices/{uuid} (GBEEFACT_FA_Recupere_Facture). */
  abstract facture(uuidFacture: string): Promise<ReponseBeeFact>;
  /** GET {Chemin_API}/purchase/invoices/{uuid}/human-readable-pdf/download?mode=auto (GBEEFACT_FA_Renvoi_PDF) : contenu en octets. */
  abstract pdf(uuidFacture: string): Promise<ReponseBeeFact>;
  /** POST {Chemin_API}/purchase/invoices/{uuid}/statuses, corps { name } (GBEEFACT_FA_Applique_Statut). */
  abstract appliquerStatut(uuidFacture: string, statut: string): Promise<ReponseBeeFact>;
  /** POST {Chemin_API}/purchase/invoices/{uuid}/move-to/{uuidBannette} (GBEEFACT_FA_Deplace_Facture_Vers_Bannette). */
  abstract deplacer(uuidFacture: string, uuidBannette: string): Promise<ReponseBeeFact>;
  /** POST /api/login_check, corps { username, password } (GBEEFACT_IN_Validite_Compte) : contrôle d'un compte saisi. */
  abstract validiteCompte(identifiant: string, secret: string): Promise<ReponseBeeFact>;
}
