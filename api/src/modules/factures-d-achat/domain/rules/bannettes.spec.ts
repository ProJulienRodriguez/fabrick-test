import { bannettesDeTraitement, lireBannettesBeeFact, planSynchronisation } from './bannettes';

const locales = [
  { IDDF_BANNETTE: 100, Nom: 'À traiter', UUID: 'b1', Type: 2 },
  { IDDF_BANNETTE: 101, Nom: 'Ancien nom', UUID: 'b2', Type: 1 },
];

describe('Bannettes de factures d’achat', () => {
  it('[GFA_Renvoi_Liste_Bannettes] lit les bannettes de Bee-Fact et leur type local, 0 si l’UUID est inconnu', () => {
    const distantes = lireBannettesBeeFact([
      { uuid: 'b1', name: 'À traiter' },
      { uuid: 'b3', name: 'Nouvelle' },
    ]);
    expect(bannettesDeTraitement(distantes, locales)).toEqual([
      { uuid: 'b1', nom: 'À traiter', type: 2, aTraiter: true },
      { uuid: 'b3', nom: 'Nouvelle', type: 0, aTraiter: false },
    ]);
  });

  it('[Charge_Liste_Bannette l. 164] seule une bannette de type 2 est posée d’office dans « Bannettes à traiter »', () => {
    const [b2] = bannettesDeTraitement([{ uuid: 'b2', nom: 'Autre' }], locales);
    expect(b2.aTraiter).toBe(false);
  });

  it('[synchronieseBannette] renomme une bannette dont le nom a changé, ajoute une bannette inconnue, garde les autres', () => {
    const plan = planSynchronisation(
      [
        { uuid: 'b1', nom: 'À traiter' },
        { uuid: 'b2', nom: 'Nouveau nom' },
        { uuid: 'b3', nom: 'Nouvelle' },
        { uuid: 'b3', nom: 'Nouvelle' },
      ],
      locales,
    );
    expect(plan).toEqual({ aRenommer: [{ id: '101', nom: 'Nouveau nom' }], aCreer: [{ uuid: 'b3', nom: 'Nouvelle' }] });
  });

  it('[synchronieseBannette] sans bannette renvoyée par Bee-Fact, rien n’est écrit', () => {
    expect(planSynchronisation([], locales)).toEqual({ aRenommer: [], aCreer: [] });
  });
});
