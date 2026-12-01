import { empreintesConservees, historiqueApresChangement, historiqueInitial } from './historique-mot-de-passe';

describe('Historique des mots de passe (Cree_Histo_MotPasse, Maj_Histo_MotPasse)', () => {
  it('Cree_Histo_MotPasse : ligne datée du jour, empreintes vides', () => {
    expect(historiqueInitial('essai.actif', '2025-10-06')).toEqual({
      Login: 'essai.actif',
      Date_Maj: '2025-10-06',
      MotPasse1: '',
      MotPasse2: '',
      MotPasse3: '',
    });
  });

  it('Maj_Histo_MotPasse : décale les empreintes et range l’ancien mot de passe en MotPasse1', () => {
    const ligne = { IDGPU_HistoMdp: 100, Login: 'essai.actif', Date_Maj: '2025-01-01', MotPasse1: 'e1', MotPasse2: 'e2', MotPasse3: 'e3' };
    expect(historiqueApresChangement(ligne, 'e0', '2025-10-06')).toEqual({ Date_Maj: '2025-10-06', MotPasse1: 'e0', MotPasse2: 'e1', MotPasse3: 'e2' });
  });

  it('empreintes comparées dans l’ordre MotPasse1, MotPasse2, MotPasse3', () => {
    expect(empreintesConservees({ MotPasse1: 'a', MotPasse2: 'b', MotPasse3: 'c' })).toEqual(['a', 'b', 'c']);
    expect(empreintesConservees(undefined)).toEqual([]);
  });
});
