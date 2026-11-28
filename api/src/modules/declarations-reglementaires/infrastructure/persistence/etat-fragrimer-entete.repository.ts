import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { EtatFragrimerEntete } from '../../domain/etat-fragrimer-entete';
import type { EtatFragrimerEnteteRepository } from '../../application/ports/etat-fragrimer-entete.repository';

/** Adaptateur PostgreSQL : table ETAT_FRAGRIMER_ENTETE de database/schema.sql. */
export class PgEtatFragrimerEnteteRepository extends PgRepository<EtatFragrimerEntete> implements EtatFragrimerEnteteRepository {
  constructor() {
    super({
      table: "ETAT_FRAGRIMER_ENTETE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IDETAT_FRAGRIMER_ENTETE: colonne("IDETAT_FRAGRIMER_ENTETE"),
        TypeEtat: colonne("TypeEtat"),
        LIBELLE: colonne("LIBELLE"),
        DateEtat: colonne("DateEtat"),
        DebutPeriode: colonne("DebutPeriode"),
        FinPeriode: colonne("FinPeriode"),
        OBSERVATIONS: colonne("OBSERVATIONS"),
        Commentaire: colonne("Commentaire"),
        TypeMLV: colonne("TypeMLV"),
        ALCPAAffecter: colonne("ALCPAAffecter"),
        VOLUMEAAffecter: colonne("VOLUMEAAffecter"),
        PDSAAffecter: colonne("PDSAAffecter"),
        CoefObtentionAlcool: colonne("CoefObtentionAlcool"),
        AlcoolAObtenir: colonne("AlcoolAObtenir"),
        AideDistillation: colonne("AideDistillation"),
        Experimentation: colonne("Experimentation"),
        Collecte: colonne("Collecte"),
        SoldeAnnexe: colonne("SoldeAnnexe"),
        Redistillation: colonne("Redistillation"),
        AideCarbuIndustrie: colonne("AideCarbuIndustrie"),
        DateExport: colonne("DateExport"),
        Campagne: colonne("Campagne"),
        IDAPPORT_TYPE: colonne("IDAPPORT_TYPE"),
        IDSITES_DISTILLERIES_Apport: colonne("IDSITES_DISTILLERIES_Apport"),
        IDSITES_DISTILLERIES_Annexe: colonne("IDSITES_DISTILLERIES_Annexe"),
        IDTYPE_ALCOOL: colonne("IDTYPE_ALCOOL"),
        TypeDeVin: colonne("TypeDeVin"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        ModeCalcul: colonne("ModeCalcul"),
        AlcoolLivre: colonne("AlcoolLivre"),
        DateLivraison: colonne("DateLivraison"),
      },
      key: { property: "IDETAT_FRAGRIMER_ENTETE", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemoryEtatFragrimerEnteteRepository extends InMemoryRepository<EtatFragrimerEntete> implements EtatFragrimerEnteteRepository {
  constructor() {
    super("IDETAT_FRAGRIMER_ENTETE");
  }
}
