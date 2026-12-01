import type { ReferentielGed } from '../domain/ged-circuit';
import { ReferentielGedPort } from '../application/ports/referentiel-ged.port';

/**
 * À reprendre : adaptateur provisoire. Le chargement de Fonctions_Internes.tTabTypesDocs, tTabUtilisateurs et
 * tTabServices n'est dans aucun document de l'espace (sources absentes, DEC-11), et gbSuperviseur vient des
 * comptes (DEC-18, lot Connexion / Utilisateurs et droits). Référentiel vide et aucun superviseur : les règles
 * d'origine donnent alors « table sans type de document » (droit accordé, pas de contrôle d'archivage) et
 * « utilisateur non reconnu comme responsable » (identifiant 0).
 */
export class ReferentielGedProvisoire extends ReferentielGedPort {
  async referentiel(): Promise<ReferentielGed> {
    return { typesDocuments: [], responsables: [], services: [] };
  }

  async estSuperviseur(): Promise<boolean> {
    return false;
  }
}

/** Référentiel fixe : doublure des tests. */
export class ReferentielGedEnMemoire extends ReferentielGedPort {
  constructor(
    private readonly contenu: ReferentielGed,
    private readonly superviseurs: readonly string[] = [],
  ) {
    super();
  }

  async referentiel(): Promise<ReferentielGed> {
    return this.contenu;
  }

  async estSuperviseur(login: string): Promise<boolean> {
    return this.superviseurs.includes(login);
  }
}
