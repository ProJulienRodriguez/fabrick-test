import { colonne, InMemoryRepository } from '../../../../core/persistence/repository';
import { PgRepository } from '../../../../core/persistence/pg-repository';
import type { Societe } from '../../domain/societe';
import type { SocieteRepository } from '../../application/ports/societe.repository';

/** Adaptateur PostgreSQL : table SOCIETE de database/schema.sql. */
export class PgSocieteRepository extends PgRepository<Societe> implements SocieteRepository {
  constructor() {
    super({
      table: "SOCIETE",
      // Propriété de l'entité → colonne d'origine.
      columns: {
        IdSocieteSoc: colonne("IdSocieteSoc"),
        Nom: colonne("Nom"),
        Raison_sociale: colonne("Raison_sociale"),
        Adresse1: colonne("Adresse1"),
        Adresse2: colonne("Adresse2"),
        CodePostal: colonne("CodePostal"),
        Ville: colonne("Ville"),
        Telephone1: colonne("Telephone1"),
        Telephone2: colonne("Telephone2"),
        Telephone3: colonne("Telephone3"),
        Telecopie: colonne("Telecopie"),
        AdresseEMail: colonne("AdresseEMail"),
        ADRESSESITE: colonne("ADRESSESITE"),
        DateDerniereMAJ: colonne("DateDerniereMAJ"),
        RC_SIRET: colonne("RC_SIRET"),
        CodeAPE: colonne("CodeAPE"),
        NoAgrement: colonne("NoAgrement"),
        NoCVI_EVV: colonne("NoCVI_EVV"),
        NoONIVINS: colonne("NoONIVINS"),
        NoMSA: colonne("NoMSA"),
        NoCCPMA: colonne("NoCCPMA"),
        President_Nom: colonne("President_Nom"),
        Logo: colonne("Logo"),
        NoSIREN: colonne("NoSIREN"),
        NoEmbouteilleur: colonne("NoEmbouteilleur"),
        CampagneEnCours: colonne("CampagneEnCours"),
        Commentaires: colonne("Commentaires"),
        NoTVAcommunautaire: colonne("NoTVAcommunautaire"),
        NoACCISE: colonne("NoACCISE"),
        SocieteArchive: colonne("SocieteArchive"),
        DATEHEURE_MODIFICATION: colonne("DATEHEURE_MODIFICATION"),
        FACTURE_ENTETE: colonne("FACTURE_ENTETE"),
        FACTURE_PIEDS: colonne("FACTURE_PIEDS"),
        DACAUTRAISON: colonne("DACAUTRAISON"),
        DACAUTAD1: colonne("DACAUTAD1"),
        DACAUTAD2: colonne("DACAUTAD2"),
        DACAUTCP: colonne("DACAUTCP"),
        DACAUTVILLE: colonne("DACAUTVILLE"),
        DACORGANISATEURTRANSPORT: colonne("DACORGANISATEURTRANSPORT"),
        DACREFBURDEPART: colonne("DACREFBURDEPART"),
        LIEU_SERVICE_IMPOTS: colonne("LIEU_SERVICE_IMPOTS"),
      },
      key: { property: "IdSocieteSoc", generated: true },
    });
  }
}

/** Adaptateur en mémoire : démarrage sans base (DATABASE_URL absent), tests. */
export class InMemorySocieteRepository extends InMemoryRepository<Societe> implements SocieteRepository {
  constructor() {
    super("IdSocieteSoc");
  }
}
