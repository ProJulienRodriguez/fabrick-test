import type { SysChampsComplementsDefinition } from '../sys-champs-complements-definition';
import { colonnesChampsComplementaires, nomColonneChampComplementaire } from './colonnes-champs-complementaires';

/** Définitions FICTIVES. */
const DEFINITIONS: SysChampsComplementsDefinition[] = [
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 103, Complement_Numero: 2, Table_Lie: 'DECLARATION_RECOLTE', Nom_Champ: 'Rendement visé' },
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 100, Complement_Numero: 1, Table_Lie: 'APPORTEURS', Nom_Champ: 'Date d’adhésion' },
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 102, Complement_Numero: 1, Table_Lie: 'DECLARATION_RECOLTE', Nom_Champ: 'Parcelle' },
  { IDSYS_CHAMPS_COMPLEMENTS_DEFINITION: 101, Complement_Numero: 2, Table_Lie: 'APPORTEURS', Nom_Champ: 'Zone libre 1' },
];

describe('Colonnes des champs complémentaires (Renvoyer_Liste_Champs_Complementaires)', () => {
  it('ne garde que les définitions de la table, triées par numéro de complément', () => {
    expect(colonnesChampsComplementaires('DECLARATION_RECOLTE', DEFINITIONS).map((c) => c.definition.Nom_Champ)).toEqual([
      'Parcelle',
      'Rendement visé',
    ]);
  });

  it('écarte les champs dont le nom commence par « Zone libre »', () => {
    expect(colonnesChampsComplementaires('APPORTEURS', DEFINITIONS).map((c) => c.definition.Nom_Champ)).toEqual(['Date d’adhésion']);
  });

  it('nomme chaque colonne « COL_CC_ » suivi de l’identifiant (DonneNomColonne)', () => {
    expect(nomColonneChampComplementaire(102)).toBe('COL_CC_102');
    expect(colonnesChampsComplementaires('APPORTEURS', DEFINITIONS)[0]?.nomColonne).toBe('COL_CC_100');
  });

  it('une table sans définition rend une liste vide, sans modifier la liste reçue', () => {
    const copie = [...DEFINITIONS];
    expect(colonnesChampsComplementaires('CUVES', DEFINITIONS)).toEqual([]);
    expect(DEFINITIONS).toEqual(copie);
  });
});
