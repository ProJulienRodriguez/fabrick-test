import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../core/persistence/refus-base';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import type { Sv8Volume } from '../domain/sv8-volume';
import { InMemoryApporteursRepository } from '../infrastructure/persistence/apporteurs.repository';
import { ReferentielSaisieEnMemoire } from '../infrastructure/persistence/referentiel-saisie.adapter';
import { InMemorySv8VolumeRepository } from '../infrastructure/persistence/sv8-volume.repository';
import { SaisieSv8Service } from './saisie-sv8.service';

/** Dépôt SV8 en mémoire qui refuse l'écriture comme la base (HEnregistre en échec). */
class Sv8QuiRefuse extends InMemorySv8VolumeRepository {
  refuser = false;

  async create(row: Partial<Sv8Volume>): Promise<Sv8Volume> {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
    return super.create(row);
  }

  async update(id: string, row: Partial<Sv8Volume>): Promise<Sv8Volume | undefined> {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
    return super.update(id, row);
  }
}

async function preparer() {
  const apporteurs = new InMemoryApporteursRepository();
  const sv8 = new Sv8QuiRefuse();
  await apporteurs.create({ IDAPPORTEURS: 100, CODE_APPORTEUR: 'APP100', RAISON_SOCIALE: 'EARL Essai', IDZONE_VITICOLE: 100, APPORTEUR_PARTIEL: true });
  await apporteurs.create({ IDAPPORTEURS: 101, CODE_APPORTEUR: 'APP101', RAISON_SOCIALE: 'SCEA Sans Zone' });
  await sv8.create({ IDSV8_VOLUME: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, IDSV8_PRODUIT: 101, IDZONE_VITICOLE: 100, HLPRO: 4, TAUX: 0, ALCLIV: 0.4 });
  const referentiel = new ReferentielSaisieEnMemoire(new Map([[100, 'Zone essai'], [101, 'Zone bis']]), [
    { IDZONE_VITICOLE: 100, IDSV8_PRODUIT: 100, TAUX: '0.12' },
    { IDZONE_VITICOLE: 100, IDSV8_PRODUIT: 101, TAUX: '0.1' },
    { IDZONE_VITICOLE: 101, IDSV8_PRODUIT: 100, TAUX: '0.2' },
  ]);
  return { apporteurs, sv8, service: new SaisieSv8Service(sv8, apporteurs, referentiel, new TransactionEnMemoire()) };
}

async function refus(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    if (erreur instanceof BusinessError) return erreur;
    throw erreur;
  }
  throw new Error('refus attendu');
}

describe('SaisieSv8Service (fenêtre interne ZI_DR_SV8, détail SV8)', () => {
  it('Voir : rend les lignes SV8 de la base et l’en-tête de l’apporteur', async () => {
    const { service } = await preparer();
    const detail = await service.voir(100, 2024);
    expect(detail).toMatchObject({ CODE_APPORTEUR: 'APP100', IDZONE_VITICOLE: 100, VOLUME_TOTAL_VISIBLE: true });
    expect(detail.lignes.map((l) => l.IDSV8_VOLUME)).toEqual([100]);
  });

  it('Voir : initialise sans question le SV8 vide d’un apporteur qui a une zone (un produit par ligne)', async () => {
    const { service } = await preparer();
    const detail = await service.voir(100, 2025);
    expect(detail.lignes.map((l) => [l.IDSV8_PRODUIT, l.TAUX])).toEqual([
      [100, '0.12'],
      [101, '0.1'],
    ]);
  });

  it('Voir : n’initialise rien pour un apporteur sans zone', async () => {
    const { service } = await preparer();
    expect((await service.voir(101, 2025)).lignes).toEqual([]);
  });

  it('Zone viticole : modifie la zone de l’apporteur puis pose la question de réinitialisation, sans rien supprimer', async () => {
    const { service, apporteurs, sv8 } = await preparer();
    const erreur = await refus(service.changerZone(100, 2024, 101, false));
    expect([erreur.code, erreur.message]).toEqual([
      CODE_CONFIRMATION_REQUISE,
      'Confirmez-vous la réinitialisation du SV8 sur la zone : Zone bis pour la campagne : 2024 ?',
    ]);
    expect((await apporteurs.findOne('100'))?.IDZONE_VITICOLE).toBe(101);
    expect(await sv8.findOne('100')).toBeDefined();
  });

  it('Zone viticole : après Oui, remplace le SV8 de la campagne par les produits de la nouvelle zone', async () => {
    const { service, sv8 } = await preparer();
    const detail = await service.changerZone(100, 2024, 101, true);
    expect(detail.lignes.map((l) => [l.IDSV8_PRODUIT, l.IDZONE_VITICOLE, l.TAUX])).toEqual([[100, 101, '0.2']]);
    expect(await sv8.findOne('100')).toBeUndefined();
  });

  it('enregistre une ligne SV8 avec ALCLIV = Arrondi(VOLUME * TAUX, 2) quand le taux n’est pas nul', async () => {
    const { service } = await preparer();
    const ligne = await service.enregistrerLigne({ IDAPPORTEURS: 100, CAMPAGNE: 2025, IDSV8_PRODUIT: 100, IDZONE_VITICOLE: 100, HLPRO: '100', TAUX: '0.125', ALCLIV: '9' });
    expect(ligne).toMatchObject({ CAMPAGNE: 2025, IDAPPORTEURS: 100, ALCLIV: '12.500000' });
  });

  it('enregistre l’alcool saisi d’une ligne sans taux', async () => {
    const { service } = await preparer();
    const ligne = await service.enregistrerLigne({ IDSV8_VOLUME: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, IDSV8_PRODUIT: 101, IDZONE_VITICOLE: 100, HLPRO: 5, TAUX: 0, ALCLIV: '0.7' });
    expect(ligne).toMatchObject({ IDSV8_VOLUME: 100, HLPRO: 5, ALCLIV: '0.7' });
  });

  it('[COM-R11] Événement 20 : HEnregistre(SV8_VOLUME) en échec → refus « [22] », la ligne reste inchangée', async () => {
    const { service, sv8 } = await preparer();
    sv8.refuser = true;
    const erreur = await refus(service.enregistrerLigne({ IDSV8_VOLUME: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, IDSV8_PRODUIT: 101, IDZONE_VITICOLE: 100, HLPRO: 5, TAUX: 0, ALCLIV: '0.7' }));
    expect([erreur.category, erreur.message]).toEqual(['invalid', '[22]']);
    expect(await sv8.findOne('100')).toMatchObject({ HLPRO: 4 });
    const creation = await refus(service.enregistrerLigne({ IDAPPORTEURS: 100, CAMPAGNE: 2025, IDSV8_PRODUIT: 100, HLPRO: 1 }));
    expect(creation.message).toBe('[22]');
    expect(await sv8.findAll()).toHaveLength(1);
  });

  it('refuse une ligne SV8 introuvable', async () => {
    const { service } = await preparer();
    expect((await refus(service.enregistrerLigne({ IDSV8_VOLUME: 999, IDAPPORTEURS: 100, CAMPAGNE: 2024 }))).category).toBe('not_found');
  });

  it('MAJ_TAUX_SV8 : taux de la zone et du produit, alcool recalculé ; 0 si le couple est inconnu', async () => {
    const { service } = await preparer();
    expect(await service.taux(100, 100, '50', '0', '1')).toEqual({ TAUX: '0.12', ALCLIV: '6.000000' });
    expect(await service.taux(101, 101, '50', '0.3', '1')).toEqual({ TAUX: 0, ALCLIV: '1' });
    expect(await service.taux(0, 101, '50', '0.3', '1')).toEqual({ TAUX: '0.3', ALCLIV: '1' });
  });
});
