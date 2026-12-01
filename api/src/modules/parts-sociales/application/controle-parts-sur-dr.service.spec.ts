import { MESSAGE_PART_POUR_VOLUME_NUL } from '../domain/rules/controle-sur-dr';
import { ContextePartsEnMemoire } from '../infrastructure/persistence/contexte-parts.adapter';
import { ControlePartsSurDrService } from './controle-parts-sur-dr.service';

const soldesDr = [
  { idApporteur: 101, codeApporteur: 'ESS-101', raisonSociale: 'SCEA Essai Beta', soldeParts: 20, soldeDr: 150 },
  { idApporteur: 100, codeApporteur: 'ESS-100', raisonSociale: 'EARL Essai Alpha', soldeParts: 10, soldeDr: 125 },
];

describe('ControlePartsSurDrService (Fen_Parts_Controle_Sur_DR › Visualiser)', () => {
  it('la liste renvoie une ligne par apporteur lu, triée par raison sociale, sur les campagnes demandées', async () => {
    const contexte = new ContextePartsEnMemoire({ campagne: 2025, soldesDr });
    const lignes = await new ControlePartsSurDrService(contexte).analyser({ nombreRecoltes: 4, partPourVolume: 10, apporteurs: [] });
    expect(lignes.map((l) => [l.sCodeApporteur, l.nNbrePartsManquant, l.mVolumeManquant])).toEqual([
      ['ESS-100', 3, 0],
      ['ESS-101', 0, 50],
    ]);
    expect(contexte.controlesDemandes).toEqual([{ premiereCampagne: 2022, apporteurs: [] }]);
  });

  it('Sélection sur apporteurs : seuls les apporteurs choisis sont analysés', async () => {
    const contexte = new ContextePartsEnMemoire({ campagne: 2025, soldesDr });
    const lignes = await new ControlePartsSurDrService(contexte).analyser({ nombreRecoltes: 1, partPourVolume: 10, apporteurs: [101] });
    expect(lignes.map((l) => l.nIDAPPORTEURS)).toEqual([101]);
  });

  it('RAD_AFFICHE l. 25 : un volume par part à 0 est refusé avant toute lecture', async () => {
    const contexte = new ContextePartsEnMemoire({ campagne: 2025, soldesDr });
    await expect(new ControlePartsSurDrService(contexte).analyser({ nombreRecoltes: 4, partPourVolume: 0, apporteurs: [] })).rejects.toThrow(
      MESSAGE_PART_POUR_VOLUME_NUL,
    );
    expect(contexte.controlesDemandes).toEqual([]);
  });
});
