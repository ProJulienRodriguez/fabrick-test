import { TestFiltrePort } from '../../../core/persistence/test-filtre';
import { ColonnesDeTablePort, traduireFiltreAffichage } from '../../../core/persistence/traduction-filtre';
import { ValidationFiltrePort } from '../application/ports/validation-filtre.port';

/**
 * Test du filtre d'un affichage ([COM-R325], Enregistre_Affichage_Filtres) : la chaîne composée par composerFiltre
 * est traduite (core/persistence/traduction-filtre.ts, colonnes de la table liée), puis la condition est remise à
 * TestFiltrePort.accepte (équivalent de HFiltre). Une traduction impossible (champ ou critère inconnu, morceau mal
 * formé) arrive vide au test et rend le filtre invalide, comme le filtre SQL vide d'origine.
 * Hypothèse (registre, test de validité des filtres, DECISIONS.md l. 1370) : Genere_Filtre_SQL_Depuis_ChaineParametre
 * absent (procedures-9.md, de la l. 924 à la fin de la procédure) ; limites de la traduction décrites dans le cœur.
 */
export class ValidationFiltreSurTable extends ValidationFiltrePort {
  constructor(
    private readonly colonnes: ColonnesDeTablePort,
    private readonly test: TestFiltrePort,
  ) {
    super();
  }

  async estValide(tableLiee: string, filtre: string): Promise<boolean> {
    const condition = traduireFiltreAffichage(filtre, await this.colonnes.colonnes(tableLiee));
    return this.test.accepte(tableLiee, condition);
  }
}
