/**
 * Niveau accordé par un mot de passe (Gestion_Niveau_Securite.Demande_Autorisation : tListeNiveau,
 * puis mots de passe temporaires) ; 0 si aucun. Provisoire : port commun à tous les appelants de
 * Demande_Autorisation, demandé au lead back pour le cœur (rapport du lot L0).
 */
export abstract class AutorisationPort {
  abstract niveauAccorde(motDePasse: string): Promise<number>;
}
