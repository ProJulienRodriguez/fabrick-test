import { CODE_CONFIRMATION_REQUISE } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionEnMemoire } from '../../../core/persistence/unite-de-travail';
import { MESSAGE_LIGNE_EXISTANTE, QUESTION_PRODUIT_NON_VIN } from '../domain/rules/composition-produits';
import { InMemoryApporttypeProduitZonevitiTypevinRepository } from '../infrastructure/persistence/apporttype-produit-zoneviti-typevin.repository';
import { ProduitsLusEnMemoire } from '../infrastructure/persistence/produits-lus.adapter';
import { ApporttypeProduitZonevitiTypevinService } from './apporttype-produit-zoneviti-typevin.service';

const VIN = 20;
const MARC = 21;
const LIES = 22;

function contexte(): { service: ApporttypeProduitZonevitiTypevinService; depot: InMemoryApporttypeProduitZonevitiTypevinRepository } {
  const depot = new InMemoryApporttypeProduitZonevitiTypevinRepository();
  const produits = new ProduitsLusEnMemoire(
    [
      { IDPRODUITS: VIN, CODE_PRODUIT: 'VIN', LIBELLE: 'Vin de distillation', TypeMLV: 'V', ESTINACTIF: false, IDPRODUITS_DOUANES: 1 },
      { IDPRODUITS: MARC, CODE_PRODUIT: 'MARC', LIBELLE: 'Marc de raisin', TypeMLV: 'M', ESTINACTIF: false, IDPRODUITS_DOUANES: 1 },
      { IDPRODUITS: LIES, CODE_PRODUIT: 'LIES', LIBELLE: 'Lies de vin', TypeMLV: 'L', ESTINACTIF: true, IDPRODUITS_DOUANES: 1 },
    ],
    [{ IDPRODUITS_DOUANES: 1, ID_CATEGORIE_PRODUIT: 1 }],
  );
  return { service: new ApporttypeProduitZonevitiTypevinService(depot, produits, new TransactionEnMemoire()), depot };
}

async function refus(promesse: Promise<unknown>): Promise<BusinessError> {
  try {
    await promesse;
  } catch (erreur) {
    return erreur as BusinessError;
  }
  throw new Error('refus attendu');
}

describe('ApporttypeProduitZonevitiTypevinService — onglet « Produits d’apport » de Fiche_APPORT_TYPE', () => {
  describe('critères d’acceptation', () => {
    it('la liste renvoie les lignes enregistrées', async () => {
      const { service, depot } = contexte();
      await depot.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN });
      await depot.create({ IDAPPORT_TYPE: 6, IDPRODUITS: MARC });
      expect(await service.list()).toHaveLength(2);
    });

    it('Remplir_Table_Produits : la composition d’un type d’apport ne montre que ses lignes', async () => {
      const { service, depot } = contexte();
      await depot.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN });
      await depot.create({ IDAPPORT_TYPE: 6, IDPRODUITS: MARC });
      expect((await service.composition(5)).map((l) => l.IDPRODUITS)).toEqual([VIN]);
      expect(await service.composition(0)).toEqual([]);
    });

    it('une saisie valide est enregistrée (produit vin lié à un type de vin)', async () => {
      const { service } = contexte();
      const ligne = await service.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN, DEGMINI: 8, DEGMAXI: 12, DEGOBL: true });
      expect(await service.get(String(ligne.IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN))).toMatchObject({ IDPRODUITS: VIN, DEGMINI: 8 });
    });

    it('une ligne inconnue est introuvable (404)', async () => {
      const { service } = contexte();
      await expect(service.get('999')).rejects.toMatchObject({ category: 'not_found' });
      await expect(service.remove('999')).rejects.toMatchObject({ category: 'not_found' });
    });
  });

  describe('Fiche_APPORT_TYPE.AjouterModifier_Selection l. 64 — produit non vin lié à un type de vin', () => {
    it('à l’ajout, demande la confirmation d’origine (409 confirmation_requise) sans rien enregistrer', async () => {
      const { service, depot } = contexte();
      const erreur = await refus(service.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: MARC }));
      expect(erreur).toMatchObject({ category: 'conflict', code: CODE_CONFIRMATION_REQUISE, message: QUESTION_PRODUIT_NON_VIN });
      expect(await depot.findAll()).toEqual([]);
    });

    it('sur Oui (ligne renvoyée sans type de vin), la ligne est enregistrée sans type de vin', async () => {
      const { service } = contexte();
      const ligne = await service.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 0, IDPRODUITS: MARC });
      expect(ligne.IDTYPEVIN).toBeNull();
    });

    it('en modification, changer le produit pour un produit non vin demande la confirmation', async () => {
      const { service } = contexte();
      const ligne = await service.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN });
      await expect(service.update(String(ligne.IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN), { IDPRODUITS: MARC })).rejects.toThrow(QUESTION_PRODUIT_NON_VIN);
    });

    it('enregistrer-composition : confirmé, la ligne ajoutée est enregistrée sans type de vin', async () => {
      const { service } = contexte();
      await expect(service.enregistrerComposition(5, [{ IDTYPEVIN: 1, IDPRODUITS: MARC }], false)).rejects.toThrow(QUESTION_PRODUIT_NON_VIN);
      const composition = await service.enregistrerComposition(5, [{ IDTYPEVIN: 1, IDPRODUITS: MARC }], true);
      expect(composition).toEqual([expect.objectContaining({ IDAPPORT_TYPE: 5, IDTYPEVIN: null, IDPRODUITS: MARC })]);
    });
  });

  describe('Fiche_APPORT_TYPE.AjouterModifier_Selection — « Cette ligne existe déjà »', () => {
    it('à l’ajout, refuse une ligne de même type de vin, produit et zone dans le même type d’apport (400)', async () => {
      const { service } = contexte();
      await service.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN, IDZONE_VITICOLE: 3 });
      const erreur = await refus(service.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN, IDZONE_VITICOLE: 3 }));
      expect(erreur).toMatchObject({ category: 'invalid', message: MESSAGE_LIGNE_EXISTANTE });
    });

    it('accepte la même ligne dans un autre type d’apport', async () => {
      const { service } = contexte();
      await service.create({ IDAPPORT_TYPE: 5, IDPRODUITS: MARC });
      await expect(service.create({ IDAPPORT_TYPE: 6, IDPRODUITS: MARC })).resolves.toMatchObject({ IDAPPORT_TYPE: 6 });
    });

    it('en modification, refuse de donner à une ligne la clé d’une autre ; modifier ses degrés reste permis', async () => {
      const { service } = contexte();
      await service.create({ IDAPPORT_TYPE: 5, IDPRODUITS: MARC });
      const ligne = await service.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN });
      const id = String(ligne.IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN);
      await expect(service.update(id, { DEGMINI: 9 })).resolves.toMatchObject({ DEGMINI: 9 });
      await expect(service.update(id, { IDTYPEVIN: 0, IDPRODUITS: MARC })).rejects.toThrow(MESSAGE_LIGNE_EXISTANTE);
    });

    it('enregistrer-composition : deux lignes de même clé sont refusées, rien n’est écrit', async () => {
      const { service, depot } = contexte();
      await depot.create({ IDAPPORT_TYPE: 5, IDPRODUITS: VIN, IDTYPEVIN: 1 });
      await expect(service.enregistrerComposition(5, [{ IDPRODUITS: MARC }, { IDPRODUITS: MARC }], false)).rejects.toThrow(MESSAGE_LIGNE_EXISTANTE);
      expect(await depot.findAll()).toEqual([expect.objectContaining({ IDPRODUITS: VIN })]);
    });
  });

  describe('Fiche_APPORT_TYPE.RADApres_Enregistrement — enregistrement de la composition', () => {
    it('met à jour les lignes retrouvées, supprime les retirées, crée les ajoutées, sans toucher aux autres types', async () => {
      const { service, depot } = contexte();
      const gardee = await depot.create({ IDAPPORT_TYPE: 5, IDTYPEVIN: 1, IDPRODUITS: VIN, DEGMINI: 8 });
      await depot.create({ IDAPPORT_TYPE: 5, IDPRODUITS: LIES });
      await depot.create({ IDAPPORT_TYPE: 6, IDPRODUITS: LIES });
      const composition = await service.enregistrerComposition(
        5,
        [
          { IDTYPEVIN: 1, IDPRODUITS: VIN, DEGMINI: 9, DEGMAXI: 13, DEGOBL: true },
          { IDPRODUITS: MARC, IDZONE_VITICOLE: 3 },
        ],
        false,
      );
      expect(composition).toEqual([
        expect.objectContaining({ IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN: gardee.IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN, DEGMINI: 9, DEGMAXI: 13, DEGOBL: true }),
        expect.objectContaining({ IDAPPORT_TYPE: 5, IDPRODUITS: MARC, IDZONE_VITICOLE: 3 }),
      ]);
      expect(await service.composition(6)).toHaveLength(1);
    });

    it('CopierDepuis_Type : la composition lue d’un autre type, enregistrée telle quelle, est recopiée', async () => {
      const { service } = contexte();
      await service.enregistrerComposition(6, [{ IDTYPEVIN: 1, IDPRODUITS: VIN, DEGMINI: 9 }, { IDPRODUITS: MARC }], false);
      const source = await service.composition(6);
      const lignes = source.map(({ IDTYPEVIN, IDPRODUITS, IDZONE_VITICOLE, DEGMINI, DEGMAXI, DEGOBL }) => ({ IDTYPEVIN, IDPRODUITS, IDZONE_VITICOLE, DEGMINI, DEGMAXI, DEGOBL }));
      const copie = await service.enregistrerComposition(5, lignes, false);
      expect(copie.map((l) => [l.IDAPPORT_TYPE, l.IDPRODUITS])).toEqual([[5, VIN], [5, MARC]]);
    });
  });

  it('AjouterModifier_Selection l. 978-984 : la liste « Produit » ne propose que les produits actifs avec un TypeMLV', async () => {
    const { service } = contexte();
    expect((await service.produitsProposes()).map((p) => p.CODE_PRODUIT)).toEqual(['MARC', 'VIN']);
  });
});
