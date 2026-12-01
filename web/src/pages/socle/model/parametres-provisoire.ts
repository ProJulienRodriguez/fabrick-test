/*
 * Adaptateur provisoire du port « paramètres » (parametres.port.ts).
 *
 * À reprendre : à remplacer par la surface publique du lot L19 (lecture d'un paramètre résolue côté
 * serveur selon la session : utilisateur, campagne, société ; consigne de l'équipe). Faute de cette
 * surface, il lit les définitions par le port de leur entité et rend la valeur par défaut de la
 * définition (branche « aucune valeur enregistrée » de `Parametre_Lit`), avec les contrôles et
 * messages d'origine [COM-R3], [COM-R4], [COM-R5] (`lireParametre`). Il n'écrit rien.
 */
import type { SysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { lireParametre } from './logo-du-jour';
import type { ParametresPort } from './parametres.port';

export function parametresProvisoires(definitions: SysParamsDefinitionsGateway): ParametresPort {
  return {
    async lire(famille, clef) {
      const lignes = await definitions.list();
      return lireParametre(lignes, famille, clef);
    },
  };
}
