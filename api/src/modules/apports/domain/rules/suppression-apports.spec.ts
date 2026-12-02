import {
  annulation,
  controleAvantModifications,
  etapesAvertissement,
  etatDeSelection,
  MESSAGE_APPORTS_EN_TRANSFERT,
  messageContratBloque,
  questionDrm,
  questionFactures,
  questionFinale,
  questionOperation,
  questionRepartition,
  refuserApportsEnTransfert,
  verifierSelectionNonVide,
} from './suppression-apports';

const AUCUN = new Set<string>();

describe('Suppression des apports depuis la liste (Table_APPORTS.Supprimer)', () => {
  it('[APP-R34] aucune ligne sélectionnée : « Aucune ligne sélectionnée dans la liste en cours »', () => {
    expect(() => verifierSelectionNonVide([])).toThrow(expect.objectContaining({ category: 'invalid', message: 'Aucune ligne sélectionnée dans la liste en cours' }));
    expect(() => verifierSelectionNonVide([100])).not.toThrow();
  });

  it('[APP-R29] apport préfacturé (en-tête ou groupement), facturé si une facture porte la préfacture', () => {
    const etat = etatDeSelection([{ IDAPPORTS: 100, IDPREFACTURES_ENTETES_GROUPEMENT: 7 }], new Set(['7']), AUCUN);
    expect(etat).toMatchObject({ prefacture: true, facture: true });
    expect(etatDeSelection([{ IDAPPORTS: 100, IDPREFACTURES_ENTETES: 7 }], AUCUN, AUCUN)).toMatchObject({ prefacture: true, facture: false });
    expect(etatDeSelection([{ IDAPPORTS: 100, IDPREFACTURES_ENTETES: 0 }], new Set(['0']), AUCUN)).toMatchObject({ prefacture: false, facture: false });
  });

  it('[APP-R29] question d’origine : « facturés » ou « pré facturés », opération admin ou annulation', () => {
    expect(questionFactures(true, true)).toBe(
      'La sélection effectuée contient des apports facturés. Confirmez-vous l\'opération de suppression des lignes sélectionnées (admin) ?',
    );
    expect(questionFactures(false, false)).toBe(
      'La sélection effectuée contient des apports pré facturés. Confirmez-vous l\'opération de marquer les lignes sélectionnées comme annulées ?',
    );
  });

  it('[APP-R30] apport généré dans la régie : question avec « supprimez » ou « annulez »', () => {
    expect(etatDeSelection([{ IDAPPORTS: 100, IDOPERATIONS_LIGNES: 3 }], AUCUN, AUCUN).dansOperation).toBe(true);
    expect(questionOperation(false)).toContain('si vous les annulez vous devrez passer un mouvement compensateur dans la régie. Confirmez-vous');
    expect(questionOperation(true)).toContain('si vous les supprimez vous devrez');
  });

  it('[APP-R31] apport réparti (ID_REPARTION > 0) : question de la répartition cave/groupement', () => {
    expect(etatDeSelection([{ IDAPPORTS: 100, ID_REPARTION: 4 }], AUCUN, AUCUN).dansRepartition).toBe(true);
    expect(questionRepartition(true)).toBe(
      "La sélection effectuée contient des apports ayant déjà fait l'objet d'une répartition cave/groupement, si vous les supprimez vous devrez supprimer les apports issus des répartitions et relancer la répartition cave/groupement. Confirmez-vous l'opération de suppression des lignes sélectionnées (admin) ?",
    );
  });

  it('[APP-R32] apport affecté aux transferts de l’apurement SV8 : suppression impossible', () => {
    expect(etatDeSelection([{ IDAPPORTS: 100 }], AUCUN, new Set(['100'])).dansTransfert).toBe(true);
    expect(() => refuserApportsEnTransfert()).toThrow(expect.objectContaining({ category: 'invalid', message: MESSAGE_APPORTS_EN_TRANSFERT }));
  });

  it('[APP-R33] DRM déposée pour le mois de l’apport le plus ancien : dialogue avec le dernier dépôt', () => {
    const etat = etatDeSelection([{ IDAPPORTS: 100, DATE: '2025-04-02' }, { IDAPPORTS: 101, DATE: '2025-03-14' }], AUCUN, AUCUN);
    expect(etat.datePremierSel).toBe('2025-03-14');
    const { apres } = etapesAvertissement(etat, false, '202503', {});
    expect(apres).toEqual([{ question: questionDrm(false, '202503'), confirme: false }]);
    expect(questionDrm(false, '202503')).toBe(
      "La sélection effectuée contient des apports  pour lesquels la DRM a déjà été déposée (dernier dépôt de DRM mars 2025). Confirmez-vous l'opération de marquer les lignes sélectionnées comme annulées",
    );
    expect(etapesAvertissement(etat, false, '202502', {}).apres).toEqual([]);
  });

  it('[APP-R29] [APP-R30] [APP-R31] étapes dans l’ordre de l’origine, chacune confirmée séparément', () => {
    const etat = etatDeSelection([{ IDAPPORTS: 100, IDPREFACTURES_ENTETES: 7, IDOPERATIONS_LIGNES: 3, ID_REPARTION: 4 }], AUCUN, AUCUN);
    const { avant } = etapesAvertissement(etat, true, undefined, { confirmeOperation: true });
    expect(avant.map((e) => e.confirme)).toEqual([false, true, false]);
    expect(avant[0].question).toBe(questionFactures(true, false));
  });

  it('[APP-R35] Controle_Avant_Modifications ne vise pas APPORTS : la suppression n’est jamais bloquée', () => {
    expect(controleAvantModifications('APPORTS')).toBe(true);
    expect(controleAvantModifications('PARTS_HISTORIQUE_MVT')).toBe(false);
  });

  it('[APP-R36] message du contrat bloqué par un autre poste', () => {
    expect(messageContratBloque('A0100')).toBe("Le contrat associé à l'apport A0100 est bloqué par un autre poste. Le libérer pour supprimer cet apport.");
  });

  it('annulation : marque l’apport annulé à la date du jour, un apport déjà annulé reste tel quel', () => {
    expect(annulation({ FLAGAPPORTANNULE: false }, '2025-05-02')).toEqual({ FLAGAPPORTANNULE: true, DATEANNULATION: '2025-05-02' });
    expect(annulation({ FLAGAPPORTANNULE: true }, '2025-05-02')).toBeUndefined();
  });

  it('confirmation finale selon le mode', () => {
    expect(questionFinale(true)).toBe('Confirmez vous la suppression des lignes sélectionnées (admin) ?');
    expect(questionFinale(false)).toBe('Marquer les lignes sélectionnées comme annulées ?');
  });
});
