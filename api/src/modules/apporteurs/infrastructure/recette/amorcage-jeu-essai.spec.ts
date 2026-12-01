import { ContactsReferentielPort, type ContactEssai } from '../../application/ports/contacts-referentiel.port';
import { ContactsReferentielProvisoire } from '../contacts/contacts-referentiel.provisoire';
import { InMemoryApporteursContactsRepository } from '../persistence/apporteurs-contacts.repository';
import { InMemoryCccavet4Repository } from '../persistence/cccavet4.repository';
import { InMemorySousEntrepositairesRepository } from '../persistence/sous-entrepositaires.repository';
import { AmorcageJeuEssaiApporteurs } from './amorcage-jeu-essai';
import { APPORTEURS_CONTACTS_JEU_ESSAI, CCCAVET4_JEU_ESSAI, CONTACTS_JEU_ESSAI, SOUS_ENTREPOSITAIRES_JEU_ESSAI } from './jeu-essai';

class ContactsEnregistres extends ContactsReferentielPort {
  readonly recus: ContactEssai[] = [];

  async amorcer(contacts: readonly ContactEssai[]): Promise<number[]> {
    this.recus.push(...contacts);
    return contacts.map((c) => c.IDCONTACTS);
  }
}

describe('Amorçage du jeu d’essai du lot apporteurs (API en mémoire)', () => {
  it('transmet les contacts du jeu d’essai au port quand le réglage est actif', async () => {
    const port = new ContactsEnregistres();
    await new AmorcageJeuEssaiApporteurs(true, port, new InMemorySousEntrepositairesRepository(), new InMemoryApporteursContactsRepository(), new InMemoryCccavet4Repository()).onApplicationBootstrap();
    expect(port.recus).toHaveLength(CONTACTS_JEU_ESSAI.length);
  });

  it('n’amorce rien avec une base (réglage inactif)', async () => {
    const port = new ContactsEnregistres();
    const depot = new InMemorySousEntrepositairesRepository();
    const liens = new InMemoryApporteursContactsRepository();
    const ribs = new InMemoryCccavet4Repository();
    await new AmorcageJeuEssaiApporteurs(false, port, depot, liens, ribs).onApplicationBootstrap();
    expect(port.recus).toHaveLength(0);
    await expect(depot.findAll()).resolves.toHaveLength(0);
    await expect(liens.findAll()).resolves.toHaveLength(0);
    await expect(ribs.findAll()).resolves.toHaveLength(0);
  });

  it('amorce les sous-entrepositaires du jeu d’essai : trois pour le site d’essai 100 [APP2-R50]', async () => {
    const depot = new InMemorySousEntrepositairesRepository();
    await new AmorcageJeuEssaiApporteurs(true, new ContactsEnregistres(), depot, new InMemoryApporteursContactsRepository(), new InMemoryCccavet4Repository()).onApplicationBootstrap();
    await expect(depot.findAll()).resolves.toHaveLength(SOUS_ENTREPOSITAIRES_JEU_ESSAI.length);
    const page = await depot.findPage({ page: 1, taille: 50, filtres: { IDSITES_DISTILLERIES: '100' } });
    expect(page.elements.map((ligne) => ligne.IDSOUS_ENTREPOSITAIRES)).toEqual([103, 104, 105]);
  });

  it('amorce les liens apporteur–contact : deux contacts pour l’apporteur 103 [APP2-R39]', async () => {
    const liens = new InMemoryApporteursContactsRepository();
    await new AmorcageJeuEssaiApporteurs(true, new ContactsEnregistres(), new InMemorySousEntrepositairesRepository(), liens, new InMemoryCccavet4Repository()).onApplicationBootstrap();
    await expect(liens.findAll()).resolves.toHaveLength(APPORTEURS_CONTACTS_JEU_ESSAI.length);
    const lignes = await liens.findAll();
    expect(lignes.filter((ligne) => ligne.IDAPPORTEURS === 103).map((ligne) => ligne.IDCONTACTS)).toEqual([100, 101]);
  });

  it('amorce les RIB/IBAN du jeu d’essai : plus de 1 000 lignes pour la sélection nombreuse [APP2-R24]', async () => {
    const ribs = new InMemoryCccavet4Repository();
    await new AmorcageJeuEssaiApporteurs(true, new ContactsEnregistres(), new InMemorySousEntrepositairesRepository(), new InMemoryApporteursContactsRepository(), ribs).onApplicationBootstrap();
    const lignes = await ribs.findAll();
    expect(lignes).toHaveLength(CCCAVET4_JEU_ESSAI.length);
    expect(lignes.length).toBeGreaterThanOrEqual(1000);
    await expect(ribs.findOne('103')).resolves.toMatchObject({ IDAPPORTEURS: 2, T4RIBNO: '02' });
  });

  it('ne modifie jamais un sous-entrepositaire déjà présent', async () => {
    const depot = new InMemorySousEntrepositairesRepository();
    await depot.create({ IDSOUS_ENTREPOSITAIRES: 103, IDSITES_DISTILLERIES: 100, LIBELLE: 'Déjà là' });
    await new AmorcageJeuEssaiApporteurs(true, new ContactsEnregistres(), depot, new InMemoryApporteursContactsRepository(), new InMemoryCccavet4Repository()).onApplicationBootstrap();
    await expect(depot.findOne('103')).resolves.toMatchObject({ LIBELLE: 'Déjà là' });
  });

  it('jeu d’essai : plus de 1 000 contacts, identifiants uniques à partir de 100 [APP2-R58]', () => {
    const ids = CONTACTS_JEU_ESSAI.map((c) => c.IDCONTACTS);
    expect(ids.length).toBeGreaterThan(1000);
    expect(new Set(ids).size).toBe(ids.length);
    expect(Math.min(...ids)).toBeGreaterThanOrEqual(100);
  });

  it('jeu d’essai : RIB/IBAN aux identifiants uniques à partir de 100', () => {
    const ids = CCCAVET4_JEU_ESSAI.map((r) => Number(r.IDCCCAVET4));
    expect(new Set(ids).size).toBe(ids.length);
    expect(Math.min(...ids)).toBeGreaterThanOrEqual(100);
  });

  it('adaptateur provisoire (À reprendre, surface L18 absente) : n’écrit rien', async () => {
    await expect(new ContactsReferentielProvisoire().amorcer(CONTACTS_JEU_ESSAI)).resolves.toEqual([]);
  });
});
