import { BusinessError } from '../../../../core/errors/business-error';
import { InMemoryRepository } from '../../../../core/persistence/repository';
import { FichesTiersRepository } from '../../application/ports/fiches-tiers.repository';
import { CLE_FICHE, FICHES_TIERS, type FicheEnregistree, type FicheTiers, type SaisieFiche } from '../../domain/fiches-tiers';

/** Dépôt en mémoire des fiches de tiers : pour les tests, jamais en production. */
export class InMemoryFichesTiersRepository extends FichesTiersRepository {
  private readonly tables = new Map<FicheTiers, InMemoryRepository<FicheEnregistree>>(
    FICHES_TIERS.map((fiche) => [fiche, new InMemoryRepository<FicheEnregistree>(CLE_FICHE[fiche])]),
  );

  private table(fiche: FicheTiers): InMemoryRepository<FicheEnregistree> {
    const table = this.tables.get(fiche);
    if (!table) throw new BusinessError('not_found', `Fiche ${fiche} inconnue`);
    return table;
  }

  findAll(fiche: FicheTiers): Promise<FicheEnregistree[]> {
    return this.table(fiche).findAll();
  }

  create(fiche: FicheTiers, saisie: SaisieFiche): Promise<FicheEnregistree> {
    return this.table(fiche).create({ ...saisie });
  }

  update(fiche: FicheTiers, id: string, saisie: SaisieFiche): Promise<FicheEnregistree | undefined> {
    return this.table(fiche).update(id, { ...saisie });
  }
}

/** Message de l'adaptateur non branché (phrase courte, sans équivalent d'origine). */
export const MESSAGE_ENREGISTREMENT_NON_BRANCHE = "L'enregistrement de cette fiche n'est pas encore disponible.";

/**
 * Bouche-trou de compilation, en attendant les surfaces des propriétaires (consigne de l'équipe, option (a) :
 * DEC-04, DEC-17, modèle CONTACTS de DECISIONS.md l. 2097). `referentiel` (CLIENTS, FOURNISSEURS) et
 * `imports-de-donnees` (L18 : COURTIERS, TRANSPORTEURS) exposeront dans leur `public/` une lecture par identifiant
 * et une écriture (création, modification) ; l'adaptateur réel, branché sur ces surfaces, remplacera alors celui-ci
 * dans tiers-et-pays.module.ts. Ce n'est pas un état durable.
 */
export class FichesTiersNonBranche extends FichesTiersRepository {
  findAll(_fiche: FicheTiers): Promise<FicheEnregistree[]> {
    return Promise.reject(new BusinessError('not_implemented', MESSAGE_ENREGISTREMENT_NON_BRANCHE));
  }

  create(_fiche: FicheTiers, _saisie: SaisieFiche): Promise<FicheEnregistree> {
    return Promise.reject(new BusinessError('not_implemented', MESSAGE_ENREGISTREMENT_NON_BRANCHE));
  }

  update(_fiche: FicheTiers, _id: string, _saisie: SaisieFiche): Promise<FicheEnregistree | undefined> {
    return Promise.reject(new BusinessError('not_implemented', MESSAGE_ENREGISTREMENT_NON_BRANCHE));
  }
}
