/*
 * Port « modules actifs » du socle : équivalent de Gestion_Granit.Module_Actif(nModule), qui interroge à l'origine
 * Composant_Securite.S__Option(nModule) (composant sans sources, DEC-11). La licence du logiciel d'origine est sans
 * objet dans la cible (décision « Périmètre du lot L0 », partie 1/2) : la liste des modules actifs est un réglage
 * d'exploitation (env.modulesActifs, variable MODULES_ACTIFS), vide par défaut, donc aucun module actif.
 * À reprendre : sources absentes (DEC-11) — numéros des modules (nModule_*), et règle de S__Option (licence, poste,
 * date) : le module est désigné par le nom de sa constante d'origine sans le préfixe « nModule_ » (ex. « Production »).
 */

/** Port « modules actifs » : Module_Actif(nModule) ; `module` = nom de la constante d'origine sans « nModule_ ». */
export abstract class ModulesActifsPort {
  abstract estActif(module: string): Promise<boolean>;
}

/** Modules actifs réglés (MODULES_ACTIFS) : actif si son nom figure dans la liste (comparaison exacte). */
export class ModulesActifsRegles extends ModulesActifsPort {
  private readonly actifs: ReadonlySet<string>;

  constructor(modules: readonly string[]) {
    super();
    this.actifs = new Set(modules);
  }

  async estActif(module: string): Promise<boolean> {
    return this.actifs.has(module);
  }
}
