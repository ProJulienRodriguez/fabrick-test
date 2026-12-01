import { questionReinitialisationSv8, questionSuppressionCollecte, questionSuppressionDeclaration } from './confirmations';

describe('questions Oui/Non des grilles de saisie en masse', () => {
  it('ZI_COLLECTE.Supp_COLLECTE : question d’origine', () => {
    expect(questionSuppressionCollecte('EARL Essai', 2025)).toBe('Confirmez-vous la suppression de la ligne de collecte de EARL Essai campagne : 2025 ?');
  });

  it('ZI_DR_SV8.Supp_DECLARATION : question d’origine', () => {
    expect(questionSuppressionDeclaration('EARL Essai', '2024')).toBe(
      'Confirmez-vous la suppression de la ligne de déclaration de EARL Essai campagne : 2024 ?',
    );
  });

  it('ZI_DR_SV8.RAZ_SV8_APPORTEUR : question d’origine', () => {
    expect(questionReinitialisationSv8('Zone essai', 2025)).toBe('Confirmez-vous la réinitialisation du SV8 sur la zone : Zone essai pour la campagne : 2025 ?');
  });
});
