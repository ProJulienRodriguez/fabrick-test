import { type DefinitionParametre, ParametresEnMemoire } from '../../../core/socle/ports-du-socle';
import { MESSAGE_DEFINITION_INCONNUE } from '../domain/rules/definition-parametre';
import { DefinitionsParametresEnMemoire, DefinitionsParametresSansBase } from '../infrastructure/persistence/definitions-parametres.adapter';
import { ControleEcritureParLeSocle } from '../infrastructure/socle/controle-ecriture-parametre.adapter';
import { InMemorySysParamsValeursRepository } from '../infrastructure/persistence/sys-params-valeurs.repository';
import { ControleEcritureParametrePort } from './ports/controle-ecriture-parametre.port';
import { SysParamsValeursService } from './sys-params-valeurs.service';

/* Familles, clés et titres fictifs (valeurs de test, pas des paramètres de l'origine). */
const def = (titre: string, typeDeValeur: string, borneMin = '', borneMax = ''): DefinitionParametre => ({
  titre,
  typeDeValeur,
  nombreDecimale: 0,
  borneMin,
  borneMax,
});
const CLEF_LONGUE = 'C'.repeat(51);

function monter() {
  const repository = new InMemorySysParamsValeursRepository();
  const definitions = new DefinitionsParametresEnMemoire([
    [1, 'FAM', 'TEXTE'],
    [2, 'FAM', 'ACTIF'],
    [3, 'FAM', 'SEUIL'],
    [4, 'FAM', 'JOUR'],
    [5, '', 'SANS_FAMILLE'],
    [6, 'FAM', CLEF_LONGUE],
    [7, 'FAM', 'NON_DEFINI'],
  ]);
  const parametres = new ParametresEnMemoire([], [], [
    ['FAM', 'TEXTE', def('Texte', '')],
    ['FAM', 'ACTIF', def('Actif', 'B')],
    ['FAM', 'SEUIL', def('Seuil', 'N', '10', '20')],
    ['FAM', 'JOUR', def('Jour', 'D')],
    ['', 'SANS_FAMILLE', def('Sans famille', '')],
    ['FAM', CLEF_LONGUE, def('Clé longue', '')],
  ]);
  return { repository, service: new SysParamsValeursService(repository, definitions, new ControleEcritureParLeSocle(parametres)), parametres };
}

const ligne = (IDSYS_PARAMS_DEFINITIONS: number, Valeur: string) => ({ IDSYS_PARAMS_DEFINITIONS, Utilisateurs: '', Campagne: 0, Valeur });

describe('SysParamsValeursService (valeurs de paramètres, contrôles d’écriture du socle)', () => {
  it('la liste renvoie les lignes enregistrées', async () => {
    const { repository, service } = monter();
    await repository.create(ligne(1, 'a'));
    await repository.create(ligne(2, '1'));
    await expect(service.list()).resolves.toHaveLength(2);
  });

  it('une saisie valide est enregistrée, sans écriture par le port « paramètres »', async () => {
    const { service, parametres } = monter();
    const creee = await service.create(ligne(2, '1'));
    await expect(service.get(String(creee.IDSYS_PARAMS_VALEURS))).resolves.toMatchObject({ Valeur: '1' });
    expect(parametres.ecritures).toEqual([]);
  });

  it('[COM-R127] famille vide : refusée avec le message d’origine, rien n’est enregistré', async () => {
    const { service } = monter();
    await expect(service.create(ligne(5, 'x'))).rejects.toMatchObject({
      category: 'invalid',
      message: 'Famille :  Clé : SANS_FAMILLE La famille doit être compris entre 0 et 50 caractéres',
    });
    await expect(service.list()).resolves.toEqual([]);
  });

  it('[COM-R128] clé de plus de 50 caractères : refusée avec le message d’origine', async () => {
    const { service } = monter();
    await expect(service.create(ligne(6, 'x'))).rejects.toThrow(`Famille : FAM Clé : ${CLEF_LONGUE} La clé doit être compris entre 0 et 50 caractéres`);
  });

  it('[COM-R129] valeur de plus de 255 caractères : refusée ; 255 caractères acceptés', async () => {
    const { service } = monter();
    const longue = 'v'.repeat(256);
    await expect(service.create(ligne(1, longue))).rejects.toThrow(
      `Famille : FAM Clé : TEXTE Valeur : ${longue} La valeur doit être comprise entre 0 et 255 caractéres`,
    );
    await expect(service.create(ligne(1, 'v'.repeat(255)))).resolves.toMatchObject({ Valeur: 'v'.repeat(255) });
  });

  it('[COM-R130] paramètre non défini : refusé avec le message d’origine', async () => {
    const { service } = monter();
    await expect(service.create(ligne(7, 'x'))).rejects.toThrow("Le paramètre FAM NON_DEFINI n'est pas défini comme un paramètre valide");
  });

  it('[COM-R131] paramètre booléen : une valeur autre que 0 ou 1 est refusée', async () => {
    const { service } = monter();
    await expect(service.create(ligne(2, '2'))).rejects.toThrow('Le paramètre Actif doit être un booléen (0,1)');
    await expect(service.create(ligne(2, '0'))).resolves.toMatchObject({ Valeur: '0' });
  });

  it('[COM-R132] paramètre numérique : une valeur non numérique est refusée', async () => {
    const { service } = monter();
    await expect(service.create(ligne(3, 'douze'))).rejects.toThrow('Le paramètre Seuil doit être numérique');
  });

  it('[COM-R134] paramètre numérique sous la borne minimum : refusé ; la borne elle-même est acceptée', async () => {
    const { service } = monter();
    await expect(service.create(ligne(3, '9'))).rejects.toThrow('Le paramètre Seuil a comme borne minimum : 10');
    await expect(service.create(ligne(3, '10'))).resolves.toMatchObject({ Valeur: '10' });
  });

  it('[COM-R135] paramètre numérique au-dessus de la borne maximum : refusé ; la borne elle-même est acceptée', async () => {
    const { service } = monter();
    await expect(service.create(ligne(3, '21'))).rejects.toThrow('Le paramètre Seuil a comme borne maximum : 20');
    await expect(service.create(ligne(3, '20'))).resolves.toMatchObject({ Valeur: '20' });
  });

  it('[COM-R136] paramètre date : une date invalide est refusée, une valeur vide acceptée', async () => {
    const { service } = monter();
    await expect(service.create(ligne(4, '20250231'))).rejects.toThrow('Le paramètre Jour doit être une date');
    await expect(service.create(ligne(4, ''))).resolves.toMatchObject({ Valeur: '' });
  });

  it('[COM-R131] en modification, la ligne telle qu’elle serait enregistrée est contrôlée et reste inchangée si refusée', async () => {
    const { service } = monter();
    const creee = await service.create(ligne(2, '1'));
    const id = String(creee.IDSYS_PARAMS_VALEURS);
    await expect(service.update(id, { Valeur: 'oui' })).rejects.toThrow('Le paramètre Actif doit être un booléen (0,1)');
    await expect(service.get(id)).resolves.toMatchObject({ Valeur: '1' });
    await expect(service.update(id, { Valeur: '0' })).resolves.toMatchObject({ Valeur: '0' });
  });

  it('une ligne qui désigne une définition inconnue est refusée', async () => {
    const { service } = monter();
    await expect(service.create(ligne(99, '1'))).rejects.toMatchObject({ category: 'invalid', message: MESSAGE_DEFINITION_INCONNUE });
  });

  it('sans base (définitions non lisibles), la ligne est écrite sans contrôle, comme par le dépôt en mémoire', async () => {
    const service = new SysParamsValeursService(
      new InMemorySysParamsValeursRepository(),
      new DefinitionsParametresSansBase(),
      new ControleEcritureParLeSocle(new ParametresEnMemoire()),
    );
    await expect(service.create(ligne(1, 'Essai'))).resolves.toMatchObject({ Valeur: 'Essai' });
  });

  it('[COM-R127] à [COM-R138] : le port de contrôle reçoit la famille et la clé de la définition et la valeur écrite', async () => {
    const appels: string[][] = [];
    class ControleEnMemoire extends ControleEcritureParametrePort {
      async controler(famille: string, clef: string, valeur: string): Promise<void> {
        appels.push([famille, clef, valeur]);
      }
    }
    const service = new SysParamsValeursService(
      new InMemorySysParamsValeursRepository(),
      new DefinitionsParametresEnMemoire([[1, 'FAM', 'TEXTE']]),
      new ControleEnMemoire(),
    );
    await service.create({ IDSYS_PARAMS_DEFINITIONS: 1, Valeur: 'abc' });
    expect(appels).toEqual([['FAM', 'TEXTE', 'abc']]);
  });

  it('une ligne absente est introuvable en lecture, modification et suppression', async () => {
    const { service } = monter();
    await expect(service.get('42')).rejects.toMatchObject({ category: 'not_found' });
    await expect(service.update('42', { Valeur: '1' })).rejects.toMatchObject({ category: 'not_found' });
    await expect(service.remove('42')).rejects.toMatchObject({ category: 'not_found' });
  });
});
