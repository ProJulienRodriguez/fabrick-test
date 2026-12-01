import { BusinessError } from '../../../core/errors/business-error';
import { TestFiltreEnMemoire } from '../../../core/persistence/test-filtre';
import { ColonnesEnMemoire, ColonnesSansBase, type ColonnesDeTablePort } from '../../../core/persistence/traduction-filtre';
import { SysParametresAffichagesService } from '../application/sys-parametres-affichages.service';
import { InMemorySysParametresAffichagesRepository } from './persistence/sys-parametres-affichages.repository';
import { InMemorySysParametresAffichagesDefautRepository } from './persistence/sys-parametres-affichages-defaut.repository';
import { ValidationFiltreSurTable } from './validation-filtre-provisoire';

const COLONNES_APPORTEURS = new ColonnesEnMemoire({
  APPORTEURS: { VILLE: 'chaine', RAISON_SOCIALE: 'chaine', IDAPPORTEURS: 'autre' },
});

/** Affichage 100 « Standard » du jeu d'essai (database/jeu-essai/socle.sql), sur la liste des apporteurs. */
async function preparer(test: TestFiltreEnMemoire, colonnes: ColonnesDeTablePort = COLONNES_APPORTEURS) {
  const affichages = new InMemorySysParametresAffichagesRepository();
  await affichages.create({
    IDParametres_Affichages: 100,
    Code_Parametres_Affichages: 'Standard',
    TableHF_Lie: 'APPORTEURS',
    Utilisateurs: 'TOUS',
    Colonnes: 'RAISON_SOCIALE[1]200|VILLE[1]120',
    Tris: '',
    Coeff_Hauteur_Ligne: 0,
    Couleurs: '',
    Filtre: '',
    Regroupement: '',
  });
  const validation = new ValidationFiltreSurTable(colonnes, test);
  return { affichages, service: new SysParametresAffichagesService(affichages, new InMemorySysParametresAffichagesDefautRepository(), validation) };
}

const VILLE = { Champs: 'VILLE', Conditions: 0, Criteres: 2, Valeurs: 'Lyon' };
const MESSAGE = new BusinessError('invalid', 'Le filtre généré est invalide.\nOpération annulée');

describe('[COM-R325] ValidationFiltreSurTable (traduction puis TestFiltrePort)', () => {
  it('[COM-R325] critère VILLE du jeu d’essai accepté : condition "VILLE" = $1 testée sur la table liée', async () => {
    const test = new TestFiltreEnMemoire(true);
    const { service, affichages } = await preparer(test);
    await service.enregistrerFiltre('100', [VILLE]);
    expect(test.appels).toEqual([{ table: 'APPORTEURS', condition: { sql: '"VILLE" = $1', valeurs: ['Lyon'] } }]);
    expect((await affichages.findOne('100'))?.Filtre).toBe('0[VILLE][2]Lyon');
  });

  it('[COM-R325] filtre refusé par le test : message d’origine, rien n’est modifié', async () => {
    const { service, affichages } = await preparer(new TestFiltreEnMemoire(false));
    await expect(service.enregistrerFiltre('100', [VILLE])).rejects.toThrow(MESSAGE);
    expect((await affichages.findOne('100'))?.Filtre).toBe('');
  });

  it('[COM-R325] filtre vide (critères <AUCUN>) enregistré sans appel au test', async () => {
    const test = new TestFiltreEnMemoire(false);
    const { service } = await preparer(test);
    await service.enregistrerFiltre('100', [{ ...VILLE, Criteres: 1, Valeurs: '' }]);
    expect(test.appels).toEqual([]);
  });

  it('[COM-R325] colonne inconnue de la table refusée : condition vide remise au test, message d’origine', async () => {
    const test = new TestFiltreEnMemoire(true);
    const { service } = await preparer(test);
    await expect(service.enregistrerFiltre('100', [{ ...VILLE, Champs: 'INCONNUE' }])).rejects.toThrow(MESSAGE);
    expect(test.appels).toEqual([{ table: 'APPORTEURS', condition: undefined }]);
  });

  it('[COM-R325] critère hors plage d’une colonne non chaîne refusé', async () => {
    const { service } = await preparer(new TestFiltreEnMemoire(true));
    await expect(service.enregistrerFiltre('100', [{ Champs: 'IDAPPORTEURS', Conditions: 0, Criteres: 8, Valeurs: '1' }])).rejects.toThrow(MESSAGE);
  });

  it('[COM-R325] sans base (liste des colonnes indisponible) : critère VILLE accepté, champ non vérifié', async () => {
    const test = new TestFiltreEnMemoire(true);
    const { service } = await preparer(test, new ColonnesSansBase());
    await service.enregistrerFiltre('100', [VILLE]);
    expect(test.appels[0]?.condition).toEqual({ sql: '"VILLE" = $1', valeurs: ['Lyon'] });
  });
});
