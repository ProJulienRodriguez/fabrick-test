import { BusinessError } from '../../../../core/errors/business-error';
import {
  ligneAlcoolObtenuAEnregistrer,
  MESSAGE_ALCOOL_OBTENU_NON_MODIFIE,
  MESSAGE_REPARTITION_NON_MODIFIEE,
  MESSAGE_TRANSFERTS_NON_MODIFIES,
  planifierRepartition,
  verifierAlcoolObtenuModifie,
  verifierRepartitionObtenuModifiee,
  verifierTransfertsModifies,
} from './enregistrement-apurement-sv8';

describe('Enregistrements de l’apurement SV8', () => {
  it('[DEC-R37] aucun transfert modifié : refus avec le message d’origine', () => {
    expect(() => verifierTransfertsModifies(0)).toThrow(new BusinessError('invalid', MESSAGE_TRANSFERTS_NON_MODIFIES));
    expect(() => verifierTransfertsModifies(1)).not.toThrow();
  });

  it('[DEC-R44] aucune répartition de l’alcool obtenu : refus avec le message d’origine', () => {
    expect(() => verifierRepartitionObtenuModifiee(0)).toThrow(MESSAGE_REPARTITION_NON_MODIFIEE);
    expect(() => verifierRepartitionObtenuModifiee(2)).not.toThrow();
  });

  it('Enreg_AlcoolObtenu : aucune ligne modifiée, refus « Aucune modification n’a été effectuée sur l’alcool obtenu »', () => {
    expect(() => verifierAlcoolObtenuModifie(0)).toThrow(MESSAGE_ALCOOL_OBTENU_NON_MODIFIE);
    expect(() => verifierAlcoolObtenuModifie(1)).not.toThrow();
  });

  it('Enregistre_VolAlcool_Obtenu : ligne existante modifiée, ligne absente créée avec DoitEtreAffecte', () => {
    const saisie = { IDSITES_DISTILLERIES: 1, TypeMLV: 'M', HLAlcoolObtenu: 4, DegreObtenu: 6, DegreObtenuNonarrondi: 6.01 };
    const existantes = [{ IDALCOOL_OBTENU: 100, CAMPAGNE: 2025, IDSITES_DISTILLERIES: 1, TypeMLV: 'M' }];
    expect(ligneAlcoolObtenuAEnregistrer(existantes, 2025, saisie)).toEqual({
      id: '100',
      valeurs: { HLAlcoolObtenu: 4, DegreObtenu: 6, DegreObtenuNonarrondi: 6.01 },
    });
    expect(ligneAlcoolObtenuAEnregistrer(existantes, 2026, saisie)).toEqual({
      valeurs: { CAMPAGNE: 2026, IDSITES_DISTILLERIES: 1, TypeMLV: 'M', DoitEtreAffecte: true, HLAlcoolObtenu: 4, DegreObtenu: 6, DegreObtenuNonarrondi: 6.01 },
    });
  });

  it('Enregistrer_Repartition : modifie les apports retrouvés, supprime les autres, ajoute les nouveaux', () => {
    const existantes = [
      { IDAPPORT_TRANSFERT_REPARTITION: 1, IDAPPORT_TRANSFERT: 10, IDAPPORTS: 1 },
      { IDAPPORT_TRANSFERT_REPARTITION: 2, IDAPPORT_TRANSFERT: 10, IDAPPORTS: 2 },
      { IDAPPORT_TRANSFERT_REPARTITION: 3, IDAPPORT_TRANSFERT: 11, IDAPPORTS: 2 },
    ];
    const lie = (IDAPPORTS: number) => ({ IDAPPORTS, POIDSNET: 100, VOLUME: 0, ALCP: 0.5, ALCOOLOBTENU: 0 });
    const plan = planifierRepartition(10, existantes, [lie(1), lie(3)]);
    expect(plan.aModifier).toEqual([{ id: '1', valeurs: { ...lie(1), IDAPPORT_TRANSFERT: 10 } }]);
    expect(plan.aSupprimer).toEqual(['2']);
    expect(plan.aCreer).toEqual([{ ...lie(3), IDAPPORT_TRANSFERT: 10 }]);
  });
});
