import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { SysParamsDefinitions } from '../../domain/sys-params-definitions';
import type { SysParamsDefinitionsRepository } from '../../application/ports/sys-params-definitions.repository';

/** Adaptateur PostgreSQL : table SYS_PARAMS_DEFINITIONS de database/schema.sql. */
export class PgSysParamsDefinitionsRepository extends PgRepository<SysParamsDefinitions> implements SysParamsDefinitionsRepository {
  constructor() {
    super({
      table: "SYS_PARAMS_DEFINITIONS",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDSYS_PARAMS_DEFINITIONS: colonne("IDSYS_PARAMS_DEFINITIONS"),
        Famille: colonne("Famille"),
        Clef: colonne("Clef"),
        Type_De_Valeur: colonne("Type_De_Valeur"),
        Type_De_Parametre: colonne("Type_De_Parametre"),
        Niveau_De_Deploiement: colonne("Niveau_De_Deploiement"),
        Nombre_Decimale: colonne("Nombre_Decimale"),
        Titre: colonne("Titre"),
        Valeur_Par_Defaut: colonne("Valeur_Par_Defaut"),
        Borne_Min: colonne("Borne_Min"),
        Borne_Max: colonne("Borne_Max"),
        Liste_Valeurs_Possibles: colonne("Liste_Valeurs_Possibles"),
        Parametre_Systeme: colonne("Parametre_Systeme"),
        Commentaire: colonne("Commentaire"),
        PremierEnregistrementListe: colonne("PremierEnregistrementListe"),
        NumOrdre: colonne("NumOrdre"),
        FiltreSupplementaireSiMultiSociete: colonne("FiltreSupplementaireSiMultiSociete"),
      },
      key: { property: "IDSYS_PARAMS_DEFINITIONS", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySysParamsDefinitionsRepository extends InMemoryRepository<SysParamsDefinitions> implements SysParamsDefinitionsRepository {
  constructor() {
    super("IDSYS_PARAMS_DEFINITIONS");
  }
}
