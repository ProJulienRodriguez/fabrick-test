import { type DefinitionParametre, ParametresPort } from '../../../../core/socle/ports-du-socle';
import { ecrireParametre } from '../../../socle/public/ecriture-parametre';
import { ControleEcritureParametrePort } from '../../application/ports/controle-ecriture-parametre.port';

/**
 * Port « paramètres » qui contrôle sans enregistrer : définitions et lectures du port du socle, enregistrement sans
 * effet. Provisoire : à remplacer par le contrôle seul demandé au lead back dans socle/public.
 */
class ControleSansEcriture extends ParametresPort {
  constructor(private readonly source: ParametresPort) {
    super();
  }

  definition(famille: string, clef: string): Promise<DefinitionParametre | undefined> {
    return this.source.definition(famille, clef);
  }

  lire(famille: string, clef: string, login?: string): Promise<string | undefined> {
    return this.source.lire(famille, clef, login);
  }

  estDefini(famille: string, clef: string): Promise<boolean> {
    return this.source.estDefini(famille, clef);
  }

  protected async enregistrer(): Promise<void> {
    // Contrôle seul : la ligne est enregistrée par le dépôt du module.
  }
}

/**
 * Contrôles d'écriture du socle ([COM-R127] à [COM-R138], socle/public/ecriture-parametre.ts) appliqués par le port
 * « paramètres » reçu (base, ou ParametresEnMemoire dans les tests), sans rien écrire.
 */
export class ControleEcritureParLeSocle extends ControleEcritureParametrePort {
  constructor(private readonly parametres: ParametresPort) {
    super();
  }

  controler(famille: string, clef: string, valeur: string): Promise<void> {
    return ecrireParametre(new ControleSansEcriture(this.parametres), famille, clef, valeur);
  }
}
