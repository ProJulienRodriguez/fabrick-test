/*
 * Vérification de la reconnaissance des réponses 409 du dépôt de la DRM (convention des tests de l'interface : vérifié
 * par les types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import { questionDepotDrm } from './drm-compteurs-alcool-mensuel';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierQuestionsDepotDrm(): void {
  const validation = 'Confirmez-vous la validation du dépôt de DRM pour le mois de février 2025 ?';
  attendre(questionDepotDrm(validation)?.statut === 'confirmation_requise', '[DR-R4] question de confirmation de la validation');
  const devalidation = 'Confirmez-vous la dévalidation du dépôt de DRM du mois de janvier 2025 ?';
  attendre(questionDepotDrm(devalidation)?.statut === 'confirmation_requise', '[DR-R8] question de confirmation de la dévalidation');
  attendre(questionDepotDrm('Mot de passe :')?.statut === 'autorisation_requise', '[COM-R6] demande du mot de passe de niveau');
  attendre(questionDepotDrm('Mois invalide') === null, '[DR-R1] refus 400 : erreur affichée telle quelle');
  attendre(questionDepotDrm('Accès protégé niveau 3 refusé.') === null, '[COM-R6] refus du niveau : erreur affichée telle quelle');
}
