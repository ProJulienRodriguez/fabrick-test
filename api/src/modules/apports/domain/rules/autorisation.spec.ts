import { exigerMotDePasse, verifierNiveauAccorde } from './autorisation';

describe('Demande d’autorisation (Demande_Autorisation)', () => {
  it('[COM-R6] sans mot de passe, la question revient à l’interface', () => {
    expect(() => exigerMotDePasse('  ')).toThrow(expect.objectContaining({ category: 'conflict', code: 'autorisation_requise', message: 'Mot de passe :' }));
  });

  it('[COM-R6] la question de l’appelant suit « Mot de passe : »', () => {
    expect(() => exigerMotDePasse(undefined, 'Affecter le degré saisi aux lignes sélectionnées?')).toThrow(
      expect.objectContaining({ message: 'Mot de passe :\nAffecter le degré saisi aux lignes sélectionnées?' }),
    );
  });

  it('[COM-R6] niveau accordé entre 1 et le niveau demandé : accepté, bornes incluses', () => {
    expect(() => verifierNiveauAccorde(1, 3)).not.toThrow();
    expect(() => verifierNiveauAccorde(3, 3)).not.toThrow();
  });

  it('[COM-R6] niveau 0 ou supérieur au niveau demandé : « Accès protégé niveau 3 refusé. »', () => {
    expect(() => verifierNiveauAccorde(0, 3)).toThrow(expect.objectContaining({ category: 'invalid', message: 'Accès protégé niveau 3 refusé.' }));
    expect(() => verifierNiveauAccorde(4, 3)).toThrow(expect.objectContaining({ message: 'Accès protégé niveau 3 refusé.' }));
  });
});
