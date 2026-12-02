import { InMemoryContactsRepository } from '../infrastructure/persistence/contacts.repository';
import { amorcerJeuEssai, DepotsJeuEssai } from '../infrastructure/recette/amorcage-jeu-essai';
import { CONTACTS_JEU_ESSAI } from '../infrastructure/recette/jeu-essai';
import { InMemoryCourtiersRepository } from '../infrastructure/persistence/courtiers.repository';
import { InMemoryModeleImportapportDetailRepository } from '../infrastructure/persistence/modele-importapport-detail.repository';
import { InMemoryPartsCodemvtRepository } from '../infrastructure/persistence/parts-codemvt.repository';
import { InMemoryPartsLibelleMvtRepository } from '../infrastructure/persistence/parts-libelle-mvt.repository';
import { InMemoryPartsTypesRepository } from '../infrastructure/persistence/parts-types.repository';
import { InMemoryTransporteursRepository } from '../infrastructure/persistence/transporteurs.repository';
import { ContactsGateway } from '../public/contacts.gateway';
import { ContactsService } from './contacts.service';

describe('ContactsService (contacts, cible de l’importation des contacts)', () => {
  let depot: InMemoryContactsRepository;
  let service: ContactsService;

  beforeEach(async () => {
    depot = new InMemoryContactsRepository();
    service = new ContactsService(depot);
    await amorcerJeuEssai(
      new DepotsJeuEssai(
        depot,
        new InMemoryPartsTypesRepository(),
        new InMemoryPartsCodemvtRepository(),
        new InMemoryPartsLibelleMvtRepository(),
        new InMemoryCourtiersRepository(),
        new InMemoryTransporteursRepository(),
        new InMemoryModeleImportapportDetailRepository(),
      ),
    );
  });

  it('la liste renvoie les lignes du dépôt (jeu d’essai amorcé sans base)', async () => {
    const lignes = await service.list();
    expect(lignes.map((c) => c.IDCONTACTS)).toEqual(CONTACTS_JEU_ESSAI.map((c) => c.IDCONTACTS));
  });

  it('une saisie valide est enregistrée et relue', async () => {
    const cree = await service.create({ NOM: 'Fictif', PRENOM: 'Nouveau', TELEPHONE1: '01 •• •• •• ••' });
    await expect(service.get(String(cree.IDCONTACTS))).resolves.toMatchObject({ NOM: 'Fictif', PRENOM: 'Nouveau' });
  });

  it('un contact absent est introuvable (404)', async () => {
    await expect(service.get('999999')).rejects.toMatchObject({ category: 'not_found' });
  });

  it('surface public/ : lecture, suppression et amorçage sans modifier l’existant', async () => {
    const passerelle = new ContactsGateway(service, depot);
    await expect(passerelle.lire(100)).resolves.toMatchObject({ PRENOM: 'Contact A' });
    await expect(passerelle.amorcer([{ IDCONTACTS: 100, NOM: 'Autre' }, { IDCONTACTS: 500, NOM: 'Fictif' }])).resolves.toEqual([500]);
    await expect(passerelle.lire(100)).resolves.toMatchObject({ NOM: 'Fictif' });
    await passerelle.supprimer(500);
    await expect(passerelle.lire(500)).rejects.toMatchObject({ category: 'not_found' });
  });
});
