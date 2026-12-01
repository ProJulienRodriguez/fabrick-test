import { refusDeLaBase } from '../../../../core/persistence/refus-base';
import { executant } from '../../../../core/persistence/transaction-pg';
import { CampagneEnCoursPort } from '../../application/ports/campagne-en-cours.port';

/**
 * Campagne en cours sur la base, provisoire jusqu'au port du socle (même lecture que le socle : HLitPremier(SOCIETE)
 * puis SOCIETE.CampagneEnCours, procedures-5.md l. 1185-1188 ; « première » société = plus petit IdSocieteSoc, déduction).
 */
export class CampagneEnCoursSurBase extends CampagneEnCoursPort {
  async lire(): Promise<number | undefined> {
    try {
      const resultat = await executant().query<{ CampagneEnCours: number | string | null }>(
        'SELECT "CampagneEnCours" FROM "SOCIETE" ORDER BY "IdSocieteSoc" LIMIT 1',
      );
      const valeur = resultat.rows[0]?.CampagneEnCours;
      return valeur === undefined || valeur === null ? undefined : Number(valeur);
    } catch (erreur) {
      throw refusDeLaBase(erreur);
    }
  }
}

/** Doublure : campagne fixée (tests, démarrage sans base). */
export class CampagneEnCoursEnMemoire extends CampagneEnCoursPort {
  constructor(private readonly campagne: number | undefined) {
    super();
  }

  async lire(): Promise<number | undefined> {
    return this.campagne;
  }
}
