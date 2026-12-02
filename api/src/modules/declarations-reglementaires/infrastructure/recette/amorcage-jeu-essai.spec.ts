import { InMemoryEtatFragrimerApporteursRepository } from '../persistence/etat-fragrimer-apporteurs.repository';
import { InMemoryEtatFragrimerApportsRepository } from '../persistence/etat-fragrimer-apports.repository';
import { InMemoryEtatFragrimerDetailRepository } from '../persistence/etat-fragrimer-detail.repository';
import { InMemoryEtatFragrimerEnteteRepository } from '../persistence/etat-fragrimer-entete.repository';
import { InMemoryEtatFragrimerProduitsRepository } from '../persistence/etat-fragrimer-produits.repository';
import { AmorcageJeuEssaiDeclarationsReglementaires } from './amorcage-jeu-essai';

function amorcage(actif: boolean) {
  const etats = new InMemoryEtatFragrimerEnteteRepository();
  const details = new InMemoryEtatFragrimerDetailRepository();
  const amorce = new AmorcageJeuEssaiDeclarationsReglementaires(
    actif,
    etats,
    details,
    new InMemoryEtatFragrimerApportsRepository(),
    new InMemoryEtatFragrimerApporteursRepository(),
    new InMemoryEtatFragrimerProduitsRepository(),
  );
  return { amorce, etats, details };
}

describe('AmorcageJeuEssaiDeclarationsReglementaires', () => {
  it('sans base : amorce les états FranceAgriMer 100 à 105 et le détail de l’annexe 100', async () => {
    const { amorce, etats, details } = amorcage(true);
    await amorce.onApplicationBootstrap();
    expect((await etats.findAll()).map((e) => e.IDETAT_FRAGRIMER_ENTETE)).toEqual([100, 101, 102, 103, 104, 105]);
    expect((await details.findOne('100'))?.IDETAT_FRAGRIMER_ENTETE).toBe(100);
  });

  it('avec une base (réglage inactif) : rien n’est amorcé', async () => {
    const { amorce, etats } = amorcage(false);
    await amorce.onApplicationBootstrap();
    expect(await etats.findAll()).toEqual([]);
  });

  it('ne remplace pas une ligne déjà présente', async () => {
    const { amorce, etats } = amorcage(true);
    await etats.create({ IDETAT_FRAGRIMER_ENTETE: 100, LIBELLE: 'Déjà là' });
    await amorce.onApplicationBootstrap();
    expect((await etats.findOne('100'))?.LIBELLE).toBe('Déjà là');
  });
});
