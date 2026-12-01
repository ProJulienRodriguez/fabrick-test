import type { FicheEnregistree, FicheTiers, SaisieFiche } from '../../domain/fiches-tiers';

/*
 * Port côté appelant (L7) vers les tables de tiers, propriétés d'autres modules : CLIENTS et FOURNISSEURS
 * (`referentiel`), COURTIERS et TRANSPORTEURS (`imports-de-donnees`). DEC-04 et DEC-17 : toute écriture passe
 * par la surface `public/` du propriétaire, que ces modules n'exposent pas encore pour ces tables.
 */
export abstract class FichesTiersRepository {
  /** Lignes de la table de la fiche. */
  abstract findAll(fiche: FicheTiers): Promise<FicheEnregistree[]>;
  /** Crée une ligne ; rend la ligne enregistrée (avec sa clé). */
  abstract create(fiche: FicheTiers, saisie: SaisieFiche): Promise<FicheEnregistree>;
  /** Modifie une ligne ; rend undefined si elle n'existe pas. */
  abstract update(fiche: FicheTiers, id: string, saisie: SaisieFiche): Promise<FicheEnregistree | undefined>;
}
