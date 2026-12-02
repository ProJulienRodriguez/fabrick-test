import { construireFiltreFactures, lireFacturesDeBannette, periodeParDefaut } from './liste-factures';

describe('Liste des factures d’achat (FENACHAT_Traitement_Facture, GFA_Renvoi_Liste_Factures_Dans_Tableau_De_Bannettes)', () => {
  it('[Déclarations globales] la période proposée va du 1er du mois, deux mois plus tôt, à la date du jour', () => {
    expect(periodeParDefaut(new Date(2025, 9, 6))).toEqual({ du: '2025-08-01', au: '2025-10-06' });
  });

  it('[Déclarations globales] en janvier et février, la date du recule sur l’année précédente', () => {
    expect(periodeParDefaut(new Date(2025, 0, 15))).toEqual({ du: '2024-11-01', au: '2025-01-15' });
    expect(periodeParDefaut(new Date(2025, 1, 28))).toEqual({ du: '2024-12-01', au: '2025-02-28' });
    expect(periodeParDefaut(new Date(2025, 2, 1))).toEqual({ du: '2025-01-01', au: '2025-03-01' });
  });

  it('[GFA_Renvoi_Liste_Factures_Dans_Tableau_De_Bannettes] le filtre sur la date de création couvre les journées entières', () => {
    expect(construireFiltreFactures({ typeDate: 1, du: '2025-08-01', au: '2025-10-06' })).toBe(
      'createdAt[gte]=2025-08-01T00:00:00&createdAt[lte]=2025-10-06T23:59:59',
    );
  });

  it('[GFA_Renvoi_Liste_Factures_Dans_Tableau_De_Bannettes] le filtre sur la date de mise à jour, puis le SIREN du fournisseur', () => {
    expect(construireFiltreFactures({ typeDate: 2, du: '2025-08-01', au: '2025-08-31', siren: ' 000000000 ' })).toBe(
      'updatedAt[gte]=2025-08-01T00:00:00&updatedAt[lte]=2025-08-31T23:59:59&data[seller][legalEntitySiren]=000000000',
    );
  });

  it('[GFA_Renvoi_Liste_Factures_Dans_Tableau_De_Bannettes] sans type de date, aucun critère de date ; SIREN vide ignoré', () => {
    expect(construireFiltreFactures({ typeDate: 0, du: '2025-08-01', au: '2025-08-31', siren: '  ' })).toBe('');
    expect(construireFiltreFactures({ typeDate: 0, du: '2025-08-01', au: '2025-08-31', siren: '000000000' })).toBe(
      '&data[seller][legalEntitySiren]=000000000',
    );
  });

  it('[GFA_Renvoi_Liste_Factures_Dans_Tableau_De_Bannettes] lit les colonnes de la liste dans la réponse de Bee-Fact', () => {
    const contenu = {
      results: [
        {
          uuid: 'f1',
          box: { uuid: 'b1', name: 'À traiter' },
          data: {
            id: 'FA-1',
            seller: { name: 'Fournisseur fictif' },
            issueDate: '2025-09-01',
            dueDate: '2025-10-01',
            totals: { vatExclusiveTotalAmount: 100.5, vatInclusiveTotalAmount: '120.60' },
          },
        },
      ],
    };
    expect(lireFacturesDeBannette(contenu)).toEqual([
      {
        uuid: 'f1',
        numero: 'FA-1',
        fournisseur: 'Fournisseur fictif',
        dateFacture: '2025-09-01',
        dateEcheance: '2025-10-01',
        montantHT: '100.5',
        montantTTC: '120.60',
        uuidBannette: 'b1',
        nomBannette: 'À traiter',
        cycleDeVie: '',
      },
    ]);
    expect(lireFacturesDeBannette({})).toEqual([]);
  });
});
