import { BusinessError } from '../../../../core/errors/business-error';
import type { BonLivraison } from '../bon-livraison';
import { champsObligatoiresManquants, MESSAGE_CHAMPS_OBLIGATOIRES, verifierBonLivraison } from './controle-bon-livraison';

const valide: Partial<BonLivraison> = {
  NUM_ENVELOPPE: 100,
  IDSITES_DISTILLERIES: 1,
  IDAPPORTEURS: 1,
  IDPRODUITS: 1,
  IDTRANSPORTEURS: 1,
  CODEPOSTAL: '99999',
  VILLE: 'Commune d’essai',
  QUANTITE: 12.5,
};

describe('Champs obligatoires du bon de livraison (Fiche_BON_LIVRAISON.Controle_Fiche_Local)', () => {
  it('un bon complet est accepté', () => {
    expect(() => verifierBonLivraison(valide)).not.toThrow();
  });

  it('Controle_Fiche_Local l. 16 : un numéro d’enveloppe à 0 ou absent est refusé', () => {
    expect(() => verifierBonLivraison({ ...valide, NUM_ENVELOPPE: 0 })).toThrow(new BusinessError('invalid', `${MESSAGE_CHAMPS_OBLIGATOIRES} Numéro d'enveloppe`));
  });

  it('Controle_Fiche_Local l. 17 : sans site, refus', () => {
    expect(champsObligatoiresManquants({ ...valide, IDSITES_DISTILLERIES: undefined })).toEqual(['Site']);
  });

  it('Controle_Fiche_Local l. 18 : sans apporteur, refus', () => {
    expect(champsObligatoiresManquants({ ...valide, IDAPPORTEURS: 0 })).toEqual(['Apporteur']);
  });

  it('Controle_Fiche_Local l. 19 : sans produit, refus', () => {
    expect(champsObligatoiresManquants({ ...valide, IDPRODUITS: 0 })).toEqual(['Produit']);
  });

  it('Controle_Fiche_Local l. 20 : sans transporteur, refus', () => {
    expect(champsObligatoiresManquants({ ...valide, IDTRANSPORTEURS: '' as unknown as number })).toEqual(['Transporteur']);
  });

  it('Controle_Fiche_Local l. 21 : une ville vide ou faite d’espaces est refusée (libellé « Commune de dépôt »)', () => {
    expect(champsObligatoiresManquants({ ...valide, VILLE: '  ' })).toEqual(['Commune de dépôt']);
  });

  it('Controle_Fiche_Local l. 22 : une quantité à 0 est refusée ; un identifiant négatif (enregistrement système) est accepté', () => {
    expect(champsObligatoiresManquants({ ...valide, QUANTITE: 0 })).toEqual(['Quantité']);
    expect(champsObligatoiresManquants({ ...valide, IDSITES_DISTILLERIES: -1 })).toEqual([]);
  });

  it('tous les champs vides sont nommés, dans l’ordre de Controle_Fiche_Local', () => {
    expect(() => verifierBonLivraison({})).toThrow(
      `${MESSAGE_CHAMPS_OBLIGATOIRES} Numéro d'enveloppe, Site, Apporteur, Produit, Transporteur, Commune de dépôt, Quantité`,
    );
  });
});
