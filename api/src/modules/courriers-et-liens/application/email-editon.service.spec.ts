import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGE_TABULATIONS } from '../domain/rules/redaction-email';
import { InMemoryEmailEditonRepository } from '../infrastructure/persistence/email-editon.repository';
import { EmailEditonService } from './email-editon.service';

async function preparer() {
  const repository = new InMemoryEmailEditonRepository();
  await repository.create({ IDEMAIL_EDITON: 100, ReferenceEtat: 'FA_IF_001', Objetemail: 'Votre facture', CorpsEmail: 'Bonjour, veuillez trouver votre facture.' });
  return { repository, service: new EmailEditonService(repository) };
}

describe('EmailEditonService (Préparation d’un E-Mail)', () => {
  it('la liste renvoie les lignes de la base', async () => {
    const { service } = await preparer();
    expect((await service.list()).map((ligne) => ligne.ReferenceEtat)).toEqual(['FA_IF_001']);
  });

  it('Valider : une saisie valide est enregistrée en modification de la ligne de même référence (Ecrit_EmailEdition)', async () => {
    const { service, repository } = await preparer();
    const ecrite = await service.ecrire({ ReferenceEtat: 'FA_IF_001', Objetemail: 'Facture', CorpsEmail: 'Corps modifié' });
    expect(ecrite.IDEMAIL_EDITON).toBe(100);
    expect(await repository.findAll()).toEqual([{ IDEMAIL_EDITON: 100, ReferenceEtat: 'FA_IF_001', Objetemail: 'Facture', CorpsEmail: 'Corps modifié' }]);
  });

  it('Valider : une référence inconnue est créée (Ecrit_EmailEdition)', async () => {
    const { service, repository } = await preparer();
    await service.ecrire({ ReferenceEtat: 'PA-EC-01', Objetemail: 'Relevé', CorpsEmail: 'Bonjour' });
    expect((await repository.findAll()).map((ligne) => ligne.ReferenceEtat)).toEqual(['FA_IF_001', 'PA-EC-01']);
  });

  it('[COU-R6] Valider : un corps avec tabulation est refusé avec le message d’origine, sans rien écrire', async () => {
    const { service, repository } = await preparer();
    await expect(service.ecrire({ ReferenceEtat: 'FA_IF_001', Objetemail: 'Facture', CorpsEmail: 'a\tb' })).rejects.toThrow(
      new BusinessError('invalid', MESSAGE_TABULATIONS),
    );
    expect((await repository.findOne('100'))?.CorpsEmail).toBe('Bonjour, veuillez trouver votre facture.');
  });

  it('[COU-R6] la création et la modification génériques refusent aussi un corps avec tabulation', async () => {
    const { service } = await preparer();
    await expect(service.create({ ReferenceEtat: 'X', CorpsEmail: '\t' })).rejects.toThrow(MESSAGE_TABULATIONS);
    await expect(service.update('100', { CorpsEmail: 'a\tb' })).rejects.toThrow(MESSAGE_TABULATIONS);
  });
});
