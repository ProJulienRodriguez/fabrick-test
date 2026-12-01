import {
  ACTION_AJOUT,
  ACTION_MODIFICATION,
  ACTION_SUPPRESSION,
  controleAvantModifications,
  verifierAvantModifications,
} from './controle-avant-modifications';

// BDD.Controle_Avant_Modifications (docs/origine/procedures.md l. 42-144) : aucun cas pour les tables du lot, renvoie Vrai.
describe('Controle_Avant_Modifications — tables du lot L9', () => {
  it('[COU-R1] Nouveau sur la liste des envois de courriels : EMAILING_ENTETE n’est pas interrompu (action 1)', () => {
    expect(controleAvantModifications('EMAILING_ENTETE', ACTION_AJOUT)).toBe(true);
    expect(() => verifierAvantModifications('EMAILING_ENTETE', ACTION_AJOUT)).not.toThrow();
  });

  it('[COU-R5] Supprimer sur la liste des envois de courriels : EMAILING_ENTETE n’est pas interrompu (action 3)', () => {
    expect(controleAvantModifications('EMAILING_ENTETE', ACTION_SUPPRESSION)).toBe(true);
    expect(() => verifierAvantModifications('EMAILING_ENTETE', ACTION_SUPPRESSION)).not.toThrow();
  });

  it('[COU-R7] Nouveau sur la liste des liens internets : LIEN_INTERNET n’est pas interrompu (action 1)', () => {
    expect(controleAvantModifications('LIEN_INTERNET', ACTION_AJOUT)).toBe(true);
    expect(() => verifierAvantModifications('LIEN_INTERNET', ACTION_AJOUT)).not.toThrow();
  });

  it('[COU-R11] Supprimer sur la liste des liens internets : LIEN_INTERNET n’est pas interrompu (action 3)', () => {
    expect(controleAvantModifications('LIEN_INTERNET', ACTION_SUPPRESSION)).toBe(true);
    expect(() => verifierAvantModifications('LIEN_INTERNET', ACTION_SUPPRESSION)).not.toThrow();
  });

  it('[COU-R12] Nouveau sur la liste des textes courriers : TEXTE_COURRIER n’est pas interrompu (action 1)', () => {
    expect(controleAvantModifications('TEXTE_COURRIER', ACTION_AJOUT)).toBe(true);
    expect(() => verifierAvantModifications('TEXTE_COURRIER', ACTION_AJOUT)).not.toThrow();
  });

  it('[COU-R16] Supprimer sur la liste des textes courriers : TEXTE_COURRIER n’est pas interrompu (action 3)', () => {
    expect(controleAvantModifications('TEXTE_COURRIER', ACTION_SUPPRESSION)).toBe(true);
    expect(() => verifierAvantModifications('TEXTE_COURRIER', ACTION_SUPPRESSION)).not.toThrow();
  });

  it('Modifier / Consulter (action 2) : aucune des tables du lot n’est interrompue', () => {
    for (const table of ['EMAILING_ENTETE', 'LIEN_INTERNET', 'TEXTE_COURRIER'] as const) {
      expect(controleAvantModifications(table, ACTION_MODIFICATION)).toBe(true);
    }
  });
});
