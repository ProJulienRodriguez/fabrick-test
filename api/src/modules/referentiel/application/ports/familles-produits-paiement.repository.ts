import { Repository } from '../../../../core/persistence/repository';
import type { FamillesProduitsPaiement } from '../../domain/familles-produits-paiement';

/** Port de persistance des lignes de FAMILLES_PRODUITS_PAIEMENT : implémenté par l'infrastructure, injecté dans le service. */
export abstract class FamillesProduitsPaiementRepository extends Repository<FamillesProduitsPaiement> {}
