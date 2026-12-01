import { BusinessError } from '../../../../core/errors/business-error';
import {
  estTableParCampagne,
  MESSAGE_NOM_CHAMP_OBLIGATOIRE,
  valeurMultiCampagneEnregistree,
  verifierNomChampRenseigne,
  type TableAChampsComplementaires,
} from './champ-complementaire';

/** Liste FICTIVE (la liste réelle de Fonctions_Internes n'est pas dans les sources). */
const LISTE: TableAChampsComplementaires[] = [
  { table: 'APPORTEURS', parCampagne: '0' },
  { table: 'DECLARATION_RECOLTE', parCampagne: '1' },
  { table: 'DECLARATION_RECOLTE', parCampagne: '0' },
];

function erreurDe(action: () => void): BusinessError | undefined {
  try {
    action();
  } catch (erreur) {
    return erreur as BusinessError;
  }
  return undefined;
}

describe('Règles des champs complémentaires (Compléments › OK)', () => {
  it('[COM-R277] refuse un nom de champ vide avec le message d’origine', () => {
    const erreur = erreurDe(() => verifierNomChampRenseigne(''));
    expect(erreur).toBeInstanceOf(BusinessError);
    expect(erreur?.category).toBe('invalid');
    expect(erreur?.message).toBe(MESSAGE_NOM_CHAMP_OBLIGATOIRE);
  });

  it('[COM-R277] refuse un nom de champ absent (null) comme un nom vide', () => {
    expect(erreurDe(() => verifierNomChampRenseigne(null))?.message).toBe(MESSAGE_NOM_CHAMP_OBLIGATOIRE);
  });

  it('[COM-R277] accepte un nom de champ renseigné, même fait d’espaces (comparaison exacte avec "")', () => {
    expect(erreurDe(() => verifierNomChampRenseigne('Couleur du lot'))).toBeUndefined();
    expect(erreurDe(() => verifierNomChampRenseigne(' '))).toBeUndefined();
  });

  it('[COM-R113] une table de la liste marquée « 1 » en colonne 3 est gérée par campagne', () => {
    expect(estTableParCampagne('DECLARATION_RECOLTE', LISTE)).toBe(true);
  });

  it('[COM-R113] une table marquée autrement que « 1 » n’est pas gérée par campagne', () => {
    expect(estTableParCampagne('APPORTEURS', LISTE)).toBe(false);
  });

  it('[COM-R113] une table absente de la liste (ou vide) renvoie Faux', () => {
    expect(estTableParCampagne('CUVES', LISTE)).toBe(false);
    expect(estTableParCampagne('', LISTE)).toBe(false);
  });

  it('[COM-R113] seule la première occurrence de la table compte (tcLinéairePremier)', () => {
    const inverse: TableAChampsComplementaires[] = [
      { table: 'DECLARATION_RECOLTE', parCampagne: '0' },
      { table: 'DECLARATION_RECOLTE', parCampagne: '1' },
    ];
    expect(estTableParCampagne('DECLARATION_RECOLTE', inverse)).toBe(false);
  });

  it('[COM-R113] ValeurMultiCampagne est forcée à faux pour une table par campagne, gardée sinon', () => {
    expect(valeurMultiCampagneEnregistree(true, true)).toBe(false);
    expect(valeurMultiCampagneEnregistree(true, false)).toBe(true);
  });
});
