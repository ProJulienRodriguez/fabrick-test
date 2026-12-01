/*
 * Adaptateur provisoire du port « compte connecté » (compte-connecte.port.ts).
 *
 * À reprendre : à remplacer par la surface publique du lot L19 (lecture du compte de la session ouverte,
 * consigne de l'équipe). Ni openapi.json ni CONTRAT-LOT.md n'exposent cette lecture : l'adaptateur
 * ne simule rien et répond « aucun compte connu » ; la page affiche alors « — ». Il n'écrit rien.
 */
import type { CompteConnectePort } from './compte-connecte.port';

export const compteConnecteProvisoire: CompteConnectePort = {
  async lire() {
    return null;
  },
};
