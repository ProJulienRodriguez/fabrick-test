import { ContactsReferentielPort, type ContactEssai } from '../../application/ports/contacts-referentiel.port';

/**
 * Adaptateur provisoire du port ContactsReferentielPort.
 * À reprendre : la surface `public/` du module `imports-de-donnees` (L18, propriétaire de CONTACTS) n'existe pas
 * encore (demande transmise au développeur back de L18) ; L5 ne peut pas écrire dans le dépôt CONTACTS d'un autre
 * module (règle `modules-isoles`). Cet adaptateur n'écrit donc rien et rend une liste vide : les contacts du jeu
 * d'essai ne sont présents qu'avec une base (database/jeu-essai/apporteurs.sql). Quand L18 aura livré sa surface,
 * remplacer cet adaptateur par celui qui l'appelle, dans apporteurs.module.ts.
 */
export class ContactsReferentielProvisoire extends ContactsReferentielPort {
  async amorcer(_contacts: readonly ContactEssai[]): Promise<number[]> {
    return [];
  }
}
