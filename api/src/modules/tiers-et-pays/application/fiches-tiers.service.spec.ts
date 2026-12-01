import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGE_CHAMPS_OBLIGATOIRES } from '../domain/rules/controle-fiche-tiers';
import {
  FichesTiersNonBranche,
  InMemoryFichesTiersRepository,
} from '../infrastructure/persistence/fiches-tiers.repository';
import { FichesTiersService } from './fiches-tiers.service';

async function preparer() {
  const depot = new InMemoryFichesTiersRepository();
  await depot.create('clients', { IDCLIENTS: 100, CODE: 'CLI100', RAISON_SOCIALE: 'Négoce fictif des Charentes', PAYS: 'FRA' });
  await depot.create('clients', { IDCLIENTS: 101, CODE: 'CLI101', RAISON_SOCIALE: 'Spiritueux fictifs du Nord', PAYS: 'BEL' });
  await depot.create('courtiers', { IDCOURTIERS: 100, CODE: 'COU100', RAISON_SOCIALE: 'Courtage fictif' });
  await depot.create('fournisseurs', { IDFOURNISSEURS: 100, CODE_FOURNISSEUR: 'FOU100', RAISON_SOCIALE: 'Tonnellerie fictive' });
  await depot.create('transporteurs', { IDTRANSPORTEURS: 100, CODE: 'TRA100', RAISON_SOCIALE: 'Transports fictifs', PAYS: 'FRA' });
  return { depot, service: new FichesTiersService(depot) };
}

const REFUS = { category: 'invalid', message: MESSAGE_CHAMPS_OBLIGATOIRES };

describe('FichesTiersService (Fiche client, courtier, fournisseur, transporteur)', () => {
  it('Liste des clients : la liste renvoie les lignes enregistrées', async () => {
    const { service } = await preparer();
    expect((await service.list('clients')).map((ligne) => ligne.CODE)).toEqual(['CLI100', 'CLI101']);
  });

  it('Liste des courtiers, des fournisseurs, des transporteurs : chaque liste renvoie ses lignes', async () => {
    const { service } = await preparer();
    expect((await service.list('courtiers')).map((ligne) => ligne.CODE)).toEqual(['COU100']);
    expect((await service.list('fournisseurs')).map((ligne) => ligne.CODE_FOURNISSEUR)).toEqual(['FOU100']);
    expect((await service.list('transporteurs')).map((ligne) => ligne.CODE)).toEqual(['TRA100']);
  });

  it('Fiche_CLIENTS.RADAffiche_Local : en création, la fiche client propose le pays « FRA »', async () => {
    const { service } = await preparer();
    expect(service.valeursInitiales('clients')).toEqual({ PAYS: 'FRA' });
  });

  it('Fiche_TRANSPORTEURS.RADAffiche_Local : en création, la fiche transporteur propose le pays « FRA »', async () => {
    const { service } = await preparer();
    expect(service.valeursInitiales('transporteurs')).toEqual({ PAYS: 'FRA' });
    expect(service.valeursInitiales('courtiers')).toEqual({});
  });

  it('Fiche client › OK : une saisie valide est enregistrée', async () => {
    const { service, depot } = await preparer();
    const creee = await service.creer('clients', { CODE: 'CLI102', RAISON_SOCIALE: 'Cave fictive', PAYS: 'FRA' });
    expect((await depot.findAll('clients')).find((l) => l.IDCLIENTS === creee.IDCLIENTS)).toMatchObject({ CODE: 'CLI102' });
  });

  it('Fiche_CLIENTS.Controle_Fiche_Local : une fiche client sans raison sociale est refusée avec le message d’origine, rien n’est écrit', async () => {
    const { service, depot } = await preparer();
    await expect(service.creer('clients', { CODE: 'CLI103', RAISON_SOCIALE: '  ' })).rejects.toMatchObject(REFUS);
    await expect(service.modifier('clients', '100', { CODE: '', RAISON_SOCIALE: 'Négoce fictif' })).rejects.toMatchObject(REFUS);
    expect(await depot.findAll('clients')).toHaveLength(2);
    expect((await depot.findAll('clients'))[0]).toMatchObject({ CODE: 'CLI100' });
  });

  it('Fiche_COURTIERS.Controle_Fiche_Local : un courtier sans code est refusé ; complet, il est enregistré', async () => {
    const { service, depot } = await preparer();
    await expect(service.creer('courtiers', { RAISON_SOCIALE: 'Courtage fictif bis' })).rejects.toMatchObject(REFUS);
    await service.creer('courtiers', { CODE: 'COU101', RAISON_SOCIALE: 'Courtage fictif bis' });
    expect(await depot.findAll('courtiers')).toHaveLength(2);
  });

  it('Fiche_FOURNISSEURS.Controle_Fiche_Local : un fournisseur sans code fournisseur est refusé ; complet, il est enregistré', async () => {
    const { service, depot } = await preparer();
    await expect(service.creer('fournisseurs', { CODE: 'FOU101', RAISON_SOCIALE: 'Verrerie fictive' })).rejects.toMatchObject(REFUS);
    await service.creer('fournisseurs', { CODE_FOURNISSEUR: 'FOU101', RAISON_SOCIALE: 'Verrerie fictive' });
    expect(await depot.findAll('fournisseurs')).toHaveLength(2);
  });

  it('Fiche_TRANSPORTEURS.Controle_Fiche_Local : un transporteur modifié sans raison sociale est refusé ; complet, il est enregistré', async () => {
    const { service, depot } = await preparer();
    await expect(service.modifier('transporteurs', '100', { CODE: 'TRA100', RAISON_SOCIALE: '' })).rejects.toMatchObject(REFUS);
    await service.modifier('transporteurs', '100', { CODE: 'TRA100', RAISON_SOCIALE: 'Transports fictifs SA', PAYS: 'BEL' });
    expect((await depot.findAll('transporteurs'))[0]).toMatchObject({ RAISON_SOCIALE: 'Transports fictifs SA', PAYS: 'BEL' });
  });

  it('Controle_Fiche_Local : le contrôle seul ne lève rien pour une fiche complète et n’écrit rien', async () => {
    const { service, depot } = await preparer();
    expect(() => service.controler('clients', { CODE: 'CLI104', RAISON_SOCIALE: 'Cave fictive' })).not.toThrow();
    expect(() => service.controler('clients', { CODE: 'CLI104' })).toThrow(BusinessError);
    expect(await depot.findAll('clients')).toHaveLength(2);
  });

  it('Modifier : une fiche inconnue est introuvable', async () => {
    const { service } = await preparer();
    await expect(service.modifier('clients', '999', { CODE: 'X', RAISON_SOCIALE: 'Y' })).rejects.toMatchObject({ category: 'not_found' });
  });

  it('sans surface publique du propriétaire, l’enregistrement répond « non implémenté » après le contrôle', async () => {
    const service = new FichesTiersService(new FichesTiersNonBranche());
    await expect(service.creer('clients', { CODE: 'CLI105' })).rejects.toMatchObject(REFUS);
    await expect(service.creer('clients', { CODE: 'CLI105', RAISON_SOCIALE: 'Cave fictive' })).rejects.toMatchObject({ category: 'not_implemented' });
    await expect(service.modifier('clients', '100', { CODE: 'CLI100', RAISON_SOCIALE: 'Cave fictive' })).rejects.toMatchObject({ category: 'not_implemented' });
    await expect(service.list('clients')).rejects.toMatchObject({ category: 'not_implemented' });
  });
});
