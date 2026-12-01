import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { MESSAGES_REFUS_BASE } from '../../../core/persistence/refus-base';
import type { BasePaiementCollecte } from '../domain/base-paiement-collecte';
import { MESSAGE_CAMPAGNE_SUR_4_CHIFFRES } from '../domain/rules/campagne-saisie';
import { InMemoryApporteursRepository } from '../infrastructure/persistence/apporteurs.repository';
import { InMemoryBasePaiementCollecteRepository } from '../infrastructure/persistence/base-paiement-collecte.repository';
import { ReferentielSaisieEnMemoire } from '../infrastructure/persistence/referentiel-saisie.adapter';
import { SaisieCollecteService } from './saisie-collecte.service';

/** Dépôt en mémoire qui refuse l'écriture comme la base (refus traduit en erreur de saisie par le dépôt). */
class CollectesQuiRefusent extends InMemoryBasePaiementCollecteRepository {
  refuser = false;

  async create(row: Partial<BasePaiementCollecte>): Promise<BasePaiementCollecte> {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.invalide);
    return super.create(row);
  }

  async remove(id: string): Promise<boolean> {
    if (this.refuser) throw new BusinessError('invalid', MESSAGES_REFUS_BASE.lienUtilise);
    return super.remove(id);
  }
}

async function preparer() {
  const apporteurs = new InMemoryApporteursRepository();
  const collectes = new CollectesQuiRefusent();
  await apporteurs.create({ IDAPPORTEURS: 100, CODE_APPORTEUR: 'APP100', RAISON_SOCIALE: 'EARL Essai', EST_INACTIF: false });
  await collectes.create({ IDBASE_PAIEMENT_COLLECTE: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, ALCOOL: 10, TARIF: 2, MONTANT: 20, IDPREFACTURES_ENTETES: 100 });
  const referentiel = new ReferentielSaisieEnMemoire(new Map(), [], new Map([[100, 'FA0000100']]));
  return { collectes, service: new SaisieCollecteService(collectes, apporteurs, referentiel) };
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

describe('SaisieCollecteService (fenêtre interne ZI_COLLECTE)', () => {
  it('liste les lignes de la base avec le numéro de facture (AFFICHE_COLLECTE)', async () => {
    const { service } = await preparer();
    expect(await service.lister({ IDAPPORTEURS: 100, CAMPAGNE: 0 })).toEqual([
      expect.objectContaining({ IDBASE_PAIEMENT_COLLECTE: 100, RAISON_SOCIALE: 'EARL Essai', CAMPAGNE: 2024, FACTURE: 'FA0000100' }),
    ]);
  });

  it('enregistre une ligne nouvelle avec MONTANT = Arrondi(ALCOOL * TARIF, 2)', async () => {
    const { service, collectes } = await preparer();
    const ligne = await service.enregistrer({ IDAPPORTEURS: 100, CAMPAGNE: 2025, ALCOOL: '12.345', TARIF: '3.1' });
    expect(ligne).toMatchObject({ CAMPAGNE: 2025, MONTANT: '38.270000' });
    expect(await collectes.findAll()).toHaveLength(2);
  });

  it('refuse une campagne de moins de 4 chiffres (CAMPAGNE < 1000)', async () => {
    const { service, collectes } = await preparer();
    const erreur = await refus(service.enregistrer({ IDAPPORTEURS: 100, CAMPAGNE: 25, ALCOOL: 1, TARIF: 1 }));
    expect([erreur.category, erreur.message]).toEqual(['invalid', MESSAGE_CAMPAGNE_SUR_4_CHIFFRES]);
    expect(await collectes.findAll()).toHaveLength(1);
  });

  it('n’enregistre pas une ligne nouvelle à la campagne 0 (ligne retirée)', async () => {
    const { service, collectes } = await preparer();
    expect(await service.enregistrer({ IDAPPORTEURS: 100, CAMPAGNE: 0, ALCOOL: 1, TARIF: 1 })).toBeNull();
    expect(await collectes.findAll()).toHaveLength(1);
  });

  it('garde la campagne d’une ligne enregistrée et recalcule le montant si l’alcool change', async () => {
    const { service } = await preparer();
    const ligne = await service.enregistrer({ IDBASE_PAIEMENT_COLLECTE: 100, IDAPPORTEURS: 100, CAMPAGNE: 2030, ALCOOL: 11, TARIF: 2, MONTANT: 20 });
    expect(ligne).toMatchObject({ CAMPAGNE: 2024, MONTANT: '22.000000' });
  });

  it('garde le montant saisi si ni l’alcool ni le tarif ne changent', async () => {
    const { service } = await preparer();
    const ligne = await service.enregistrer({ IDBASE_PAIEMENT_COLLECTE: 100, IDAPPORTEURS: 100, CAMPAGNE: 2024, ALCOOL: 10, TARIF: 2, MONTANT: 21 });
    expect(ligne).toMatchObject({ MONTANT: 21 });
  });

  it('Supp_COLLECTE : pose la question d’origine sans rien supprimer, puis supprime après Oui', async () => {
    const { service, collectes } = await preparer();
    const erreur = await refus(service.supprimer('100', false));
    expect([erreur.category, erreur.code, erreur.message]).toEqual([
      'conflict',
      CODE_CONFIRMATION_REQUISE,
      'Confirmez-vous la suppression de la ligne de collecte de EARL Essai campagne : 2024 ?',
    ]);
    expect(await collectes.findOne('100')).toBeDefined();
    await service.supprimer('100', true);
    expect(await collectes.findOne('100')).toBeUndefined();
  });

  it('[COM-R11] écriture de BASE_PAIEMENT_COLLECTE en échec → refus « [22] » (enregistrement et Supp_COLLECTE après Oui)', async () => {
    const { service, collectes } = await preparer();
    collectes.refuser = true;
    const creation = await refus(service.enregistrer({ IDAPPORTEURS: 100, CAMPAGNE: 2025, ALCOOL: 1, TARIF: 1 }));
    expect([creation.category, creation.message]).toEqual(['invalid', '[22]']);
    const suppression = await refus(service.supprimer('100', true));
    expect([suppression.category, suppression.message]).toEqual(['invalid', '[22]']);
    expect(await collectes.findAll()).toHaveLength(1);
  });

  it('Supp_COLLECTE : ligne introuvable', async () => {
    const { service } = await preparer();
    expect((await refus(service.supprimer('999', true))).category).toBe('not_found');
  });
});
