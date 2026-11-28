import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysChampsComplementsDefinition } from '../../domain/sys-champs-complements-definition';
import type { SysChampsComplementsDefinitionRepository } from '../../application/ports/sys-champs-complements-definition.repository';

/** Adaptateur PostgreSQL : table SYS_CHAMPS_COMPLEMENTS_DEFINITION de database/schema.sql. */
export class PgSysChampsComplementsDefinitionRepository extends PgRepository<SysChampsComplementsDefinition> implements SysChampsComplementsDefinitionRepository {
  constructor() {
    super({
      table: "SYS_CHAMPS_COMPLEMENTS_DEFINITION",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: colonne("IDSYS_CHAMPS_COMPLEMENTS_DEFINITION"),
        Complement_Numero: colonne("Complement_Numero"),
        Table_Lie: colonne("Table_Lie"),
        Nom_Champ: colonne("Nom_Champ"),
        Type_Champ: colonne("Type_Champ"),
        Obligatoire: colonne("Obligatoire"),
        Nombre_Caracteres: colonne("Nombre_Caracteres"),
        Type_Majuscule: colonne("Type_Majuscule"),
        Borne_Min: colonne("Borne_Min"),
        Borne_Max: colonne("Borne_Max"),
        Nombre_Chiffre_Avant_Virgule: colonne("Nombre_Chiffre_Avant_Virgule"),
        Nombre_Chiffre_Apres_Virgule: colonne("Nombre_Chiffre_Apres_Virgule"),
        Separateur_Millier: colonne("Separateur_Millier"),
        Choix: colonne("Choix"),
        Commentaire: colonne("Commentaire"),
        ReporterValeur: colonne("ReporterValeur"),
        ValeurMultiCampagne: colonne("ValeurMultiCampagne"),
        CodeCorrespondance: colonne("CodeCorrespondance"),
      },
      key: { property: "IDSYS_CHAMPS_COMPLEMENTS_DEFINITION", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysChampsComplementsDefinitionRepository extends InMemoryRepository<SysChampsComplementsDefinition> implements SysChampsComplementsDefinitionRepository {
  constructor() {
    super("IDSYS_CHAMPS_COMPLEMENTS_DEFINITION");
  }
}
