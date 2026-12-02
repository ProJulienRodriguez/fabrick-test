import { dernierCycleDeVie, enleverMouvement, filtrerSurMouvement, lireCycleDeVie, MOUVEMENT_ENTREE_BANNETTE } from './cycle-de-vie';

const etapes = lireCycleDeVie([
  { name: 'app_box_entered', reason: 'Bannette A', statusAt: '2025-09-01T08:00:00+02:00' },
  { name: 'fr_e_invoicing_200', reason: '', statusAt: '2025-09-02T09:00:00+02:00' },
  { name: 'app_box_entered', reason: 'Bannette B', statusAt: '2025-09-03T10:00:00+02:00' },
]);

describe('Cycle de vie d’une facture d’achat', () => {
  it('[GFA_Renvoi_Cycle_De_Vie_Facture] lit le nom, le motif et la date de chaque étape', () => {
    expect(etapes[1]).toEqual({ nom: 'fr_e_invoicing_200', motif: '', date: '2025-09-02' });
    expect(lireCycleDeVie(undefined)).toEqual([]);
  });

  it('[GFA_Enleve_Mouvement_Sur_Cycle_De_Vie] enlève les entrées en bannette ; mouvement vide : rien n’est enlevé', () => {
    expect(enleverMouvement(etapes, MOUVEMENT_ENTREE_BANNETTE).map((e) => e.nom)).toEqual(['fr_e_invoicing_200']);
    expect(enleverMouvement(etapes, ' ')).toHaveLength(3);
  });

  it('[GFA_Filtre_Cycle_De_Vie_Sur_Mouvement] ne garde que les entrées en bannette ; mouvement vide : tout est gardé', () => {
    expect(filtrerSurMouvement(etapes, MOUVEMENT_ENTREE_BANNETTE).map((e) => e.motif)).toEqual(['Bannette A', 'Bannette B']);
    expect(filtrerSurMouvement(etapes, '')).toHaveLength(3);
  });

  it('[Renvoi_Dernier_Cycle_De_Vie] la colonne Cycle de vie montre la dernière étape hors entrées en bannette', () => {
    expect(dernierCycleDeVie(etapes)).toBe('fr_e_invoicing_200');
    expect(dernierCycleDeVie(undefined)).toBe('');
    expect(dernierCycleDeVie(etapes.filter((e) => e.nom === MOUVEMENT_ENTREE_BANNETTE))).toBe('');
  });
});
