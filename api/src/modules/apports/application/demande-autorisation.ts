import type { AutorisationPort } from '../../../core/securite/autorisation';
import { exigerMotDePasse, verifierNiveauAccorde } from '../domain/rules/autorisation';

/** [COM-R6] Gestion_Niveau_Securite.Demande_Autorisation(nNiveau [, sTitre, sQuestion]) par le port d'autorisation du cœur. */
export async function demanderAutorisation(autorisation: AutorisationPort, motDePasse: string | undefined, niveau: number, question?: string): Promise<void> {
  exigerMotDePasse(motDePasse, question);
  verifierNiveauAccorde(await autorisation.niveauAccorde(motDePasse), niveau);
}

/** DateDuJour() de l'horloge injectée, en AAAA-MM-JJ (heure locale du serveur). */
export function dateDuJour(maintenant: Date): string {
  const deux = (n: number): string => String(n).padStart(2, '0');
  return `${maintenant.getFullYear()}-${deux(maintenant.getMonth() + 1)}-${deux(maintenant.getDate())}`;
}
