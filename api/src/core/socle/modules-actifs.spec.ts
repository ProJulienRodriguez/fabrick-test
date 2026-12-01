import { lireModulesActifs } from '../config/env';
import { ModulesActifsRegles } from './modules-actifs';

describe('ModulesActifsPort (Module_Actif)', () => {
  it('sans réglage, aucun module n’est actif', async () => {
    const modules = new ModulesActifsRegles(lireModulesActifs({}));
    expect(await modules.estActif('Production')).toBe(false);
  });

  it('un module listé dans MODULES_ACTIFS est actif, les autres non', async () => {
    const modules = new ModulesActifsRegles(lireModulesActifs({ MODULES_ACTIFS: ' Production ; Autre ' }));
    expect(await modules.estActif('Production')).toBe(true);
    expect(await modules.estActif('Autre')).toBe(true);
    expect(await modules.estActif('production')).toBe(false);
    expect(await modules.estActif('Absent')).toBe(false);
  });
});
