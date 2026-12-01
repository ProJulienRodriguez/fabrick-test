/*
 * Vérification des feux de la page « Recalcul des stocks » (même convention que
 * pages/operations-de-cave/model/historique.test.ts : vérifié par les types tant que vitest n'est pas ajouté à
 * web/ ; la fonction lève une erreur au premier cas faux).
 */
import { FEUX_VIDES, couleurAAfficher, deverrouillerTous, feuAllume, lireGestionFeux, type ElementFeu } from './feux';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

function element(cle: string, niveau: number, deblocable = false, debloquee = false): ElementFeu {
  return { cle, message: `Message ${cle}`, niveau, deblocable, debloquee };
}

export function verifierFeuxRecalcul(): void {
  attendre(couleurAAfficher(FEUX_VIDES) === 1000, 'sans message : 1000, feu vert');
  attendre(feuAllume(FEUX_VIDES) === 'vert', 'sans message : feu vert');
  attendre(couleurAAfficher({ elements: [element('a', 0)], clesDebloquees: [] }) === 0, 'message conforme : 0');
  attendre(couleurAAfficher({ elements: [element('a', 0), element('b', 1)], clesDebloquees: [] }) === 1, 'alerte : 1, orange');
  attendre(couleurAAfficher({ elements: [element('a', 1), element('b', 2)], clesDebloquees: [] }) === 2, 'erreur non déverrouillable : 2');
  const deverrouillable = { elements: [element('b', 2, true)], clesDebloquees: [] };
  attendre(couleurAAfficher(deverrouillable) === -2, 'erreur déverrouillable verrouillée : -2');
  attendre(feuAllume(deverrouillable) === 'rouge', 'erreur déverrouillable : feu rouge');
  const apres = deverrouillerTous(deverrouillable);
  attendre(couleurAAfficher(apres) === 1, 'après déverrouillage : 1, orange');
  attendre(apres.clesDebloquees.join(',') === 'b', 'clé déverrouillée retenue');
  attendre(deverrouillable.elements[0].debloquee === false, "l'objet reçu n'est pas modifié");
  const nonDeblocable = deverrouillerTous({ elements: [element('c', 2)], clesDebloquees: [] });
  attendre(couleurAAfficher(nonDeblocable) === 2, 'erreur non déverrouillable : reste rouge');
  attendre(lireGestionFeux(undefined).elements.length === 0, 'rien de rendu : objet vide');
  attendre(lireGestionFeux({ elements: [{ cle: 'x', niveau: '2', deblocable: 1 }] }).elements[0].deblocable, 'lecture du rendu du dialogue');
}
