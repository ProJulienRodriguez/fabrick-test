import {
  type ControleEcritureParametre,
  type DefinitionParametre,
  type EcritureParametre,
  type FamilleEtClefParametre,
  ParametresEnMemoire,
  ParametresPort,
} from '../../../../core/socle/ports-du-socle';
import { CLEF_DEPOT_DRM, FAMILLE_DEPOT_DRM } from '../../domain/rules/depot-drm';

/**
 * Jeu d'essai du paramètre « Dossier[Options] » DRMDEPOTAAAAMM, repris de database/jeu-essai/socle.sql (définition 100,
 * l. 99 : type « G », niveau 1, aucun type de valeur ; valeur 100, l. 119 : « 202501 »). Données FICTIVES du jeu
 * d'essai, jamais une valeur d'origine.
 */
export const DEPOT_DRM_JEU_ESSAI = '202501';

/**
 * Port « paramètres » du lot quand l'API tourne sans base (API en mémoire de la recette) : le paramètre du dépôt de la
 * DRM est lu et écrit en mémoire, comme le jeu d'essai du socle le pose sur la base ; tout autre paramètre (TypeApport…)
 * reste celui du socle (doublure de recette ou non branché, 501). Les contrôles d'écriture [COM-R127] à [COM-R138]
 * s'appliquent de même (ParametresPort.ecrire). Avec une base, ce port n'est pas utilisé.
 * À reprendre (lead back) : le paramètre manque à la doublure du socle (core/socle/parametres-recette.ts) ; quand il y
 * sera, ce port du lot pourra être retiré.
 */
export class ParametreDepotDrmSansBase extends ParametresPort {
  private readonly depot = new ParametresEnMemoire([[FAMILLE_DEPOT_DRM, CLEF_DEPOT_DRM, DEPOT_DRM_JEU_ESSAI]]);

  constructor(private readonly socle: ParametresPort) {
    super();
  }

  private porte(famille: string, clef: string): ParametresPort {
    return famille === FAMILLE_DEPOT_DRM && clef === CLEF_DEPOT_DRM ? this.depot : this.socle;
  }

  async lire(famille: string, clef: string, login?: string): Promise<string | undefined> {
    return this.porte(famille, clef).lire(famille, clef, login);
  }

  async estDefini(famille: string, clef: string): Promise<boolean> {
    return this.porte(famille, clef).estDefini(famille, clef);
  }

  async definition(famille: string, clef: string): Promise<DefinitionParametre | undefined> {
    return this.porte(famille, clef).definition(famille, clef);
  }

  async familleEtClef(idDefinition: number): Promise<FamilleEtClefParametre | undefined> {
    return this.socle.familleEtClef(idDefinition);
  }

  async controler(ecriture: EcritureParametre, controler: ControleEcritureParametre): Promise<void> {
    return this.porte(ecriture.famille, ecriture.clef).controler(ecriture, controler);
  }

  async ecrire(ecriture: EcritureParametre, controler: ControleEcritureParametre): Promise<void> {
    return this.porte(ecriture.famille, ecriture.clef).ecrire(ecriture, controler);
  }

  /** Jamais appelé : `ecrire` est confié au port qui tient le paramètre, qui contrôle puis enregistre. */
  protected async enregistrer(ecriture: EcritureParametre): Promise<void> {
    await this.ecrire(ecriture, () => undefined);
  }
}
