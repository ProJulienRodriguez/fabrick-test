import { InMemoryEmailingDetailRepository } from '../infrastructure/persistence/emailing-detail.repository';
import { EmailingDetailService } from './emailing-detail.service';

async function preparer() {
  const repository = new InMemoryEmailingDetailRepository();
  await repository.create({ IDEMAILING_DETAIL: 100, IDEMAILING_ENTETE: 100, ADRESSEEMAIL: 'contact@exemple', ENVOIPARCOURRIER: false });
  await repository.create({ IDEMAILING_DETAIL: 101, IDEMAILING_ENTETE: 100, ENVOIPARCOURRIER: true });
  await repository.create({ IDEMAILING_DETAIL: 102, IDEMAILING_ENTETE: 101, ADRESSEEMAIL: 'autre@exemple', ENVOIPARCOURRIER: false });
  return new EmailingDetailService(repository);
}

describe('EmailingDetailService (onglets de la fiche envoi de courriel)', () => {
  it('la liste renvoie les lignes de la base', async () => {
    const service = await preparer();
    expect((await service.list()).map((ligne) => ligne.IDEMAILING_DETAIL)).toEqual([100, 101, 102]);
  });

  it('onglet « Envois par E-Mailing » : lignes du courriel avec ENVOIPARCOURRIER = Faux', async () => {
    const service = await preparer();
    const page = await service.page({ page: 1, taille: 50, filtres: { IDEMAILING_ENTETE: '100', ENVOIPARCOURRIER: 'false' } });
    expect(page.elements.map((ligne) => ligne.IDEMAILING_DETAIL)).toEqual([100]);
  });

  it('onglet « Envois par courriers (détail) » : lignes du courriel avec ENVOIPARCOURRIER = Vrai', async () => {
    const service = await preparer();
    const page = await service.page({ page: 1, taille: 50, filtres: { IDEMAILING_ENTETE: '100', ENVOIPARCOURRIER: 'true' } });
    expect(page.elements.map((ligne) => ligne.IDEMAILING_DETAIL)).toEqual([101]);
  });
});
