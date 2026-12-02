import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { BannetteLocale, CompteFacturation } from '../../domain/compte-facturation';
import type { BannetteLocaleRepository } from '../../application/ports/bannette-locale.repository';
import type { CompteFacturationRepository } from '../../application/ports/compte-facturation.repository';

/*
 * DF_COMPTE et DF_BANNETTE (Composant_DematFacture) : tables demandées au lead back (consigne de l'équipe, rapport du
 * lot L13), d'après les seules colonnes lues et écrites par Liste de comptes et Compte (fiche). Le secret
 * du compte n'est pas une colonne : il est rangé au coffre (DEC-42).
 */

/** Adaptateur PostgreSQL : table DF_COMPTE de database/schema.sql. */
export class PgCompteFacturationRepository extends PgRepository<CompteFacturation> implements CompteFacturationRepository {
  constructor() {
    super({
      table: 'DF_COMPTE',
      columns: {
        IDDF_COMPTE: colonne('IDDF_COMPTE'),
        Nom: colonne('Nom'),
        Identifiant: colonne('Identifiant'),
        IP_publique: colonne('IP_publique'),
      },
      key: { property: 'IDDF_COMPTE', generated: true },
    });
  }
}

/** Adaptateur PostgreSQL : table DF_BANNETTE de database/schema.sql. */
export class PgBannetteLocaleRepository extends PgRepository<BannetteLocale> implements BannetteLocaleRepository {
  constructor() {
    super({
      table: 'DF_BANNETTE',
      columns: {
        IDDF_BANNETTE: colonne('IDDF_BANNETTE'),
        Nom: colonne('Nom'),
        UUID: colonne('UUID'),
        Type: colonne('Type'),
      },
      key: { property: 'IDDF_BANNETTE', generated: true },
    });
  }
}

/** Adaptateur en mémoire de DF_COMPTE : démarrage sans base, tests. */
export class InMemoryCompteFacturationRepository extends InMemoryRepository<CompteFacturation> implements CompteFacturationRepository {
  constructor() {
    super('IDDF_COMPTE');
  }
}

/** Adaptateur en mémoire de DF_BANNETTE : démarrage sans base, tests. */
export class InMemoryBannetteLocaleRepository extends InMemoryRepository<BannetteLocale> implements BannetteLocaleRepository {
  constructor() {
    super('IDDF_BANNETTE');
  }
}
