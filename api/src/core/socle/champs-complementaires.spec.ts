import { ChampsComplementairesListe } from './champs-complementaires';

describe('port « champs complémentaires » (DEC-29)', () => {
  it('sans contenu fourni, la liste des tables est vide', async () => {
    expect(await new ChampsComplementairesListe().tablesPossedantChampComplementaire()).toEqual([]);
  });

  it('rend les lignes fournies dans leur ordre, colonnes 1 et 3 telles quelles', async () => {
    const lignes = [
      { table: 'TABLE_A', parCampagne: '1' },
      { table: 'TABLE_B', parCampagne: '0' },
      { table: 'TABLE_A', parCampagne: '0' },
    ];
    expect(await new ChampsComplementairesListe(lignes).tablesPossedantChampComplementaire()).toEqual(lignes);
  });

  it('une lecture ne modifie pas la liste du socle', async () => {
    const port = new ChampsComplementairesListe([{ table: 'TABLE_A', parCampagne: '1' }]);
    const lue = await port.tablesPossedantChampComplementaire();
    lue.push({ table: 'TABLE_B', parCampagne: '1' });
    (lue[0] as { parCampagne: string }).parCampagne = '0';
    expect(await port.tablesPossedantChampComplementaire()).toEqual([{ table: 'TABLE_A', parCampagne: '1' }]);
  });
});
