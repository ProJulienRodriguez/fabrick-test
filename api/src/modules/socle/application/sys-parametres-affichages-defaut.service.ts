import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParametresAffichagesDefaut } from '../domain/sys-parametres-affichages-defaut';
import { SysParametresAffichagesDefautRepository } from './ports/sys-parametres-affichages-defaut.repository';

/**
 * Cas d'usage de la ressource SYS_Parametres_Affichages_Defaut. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class SysParametresAffichagesDefautService {
  constructor(private readonly repository: SysParametresAffichagesDefautRepository) {}

  list(): Promise<SysParametresAffichagesDefaut[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParametresAffichagesDefaut> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages_Defaut ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysParametresAffichagesDefaut>): Promise<SysParametresAffichagesDefaut> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [WCP2_CWD_Affichage/Definir_Affichage_Par_Defaut/R1] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Dialogue("Confirmez vous l'affectation de l'affichage %1 comme affichage par défaut ?", {"Table_Affichage.Nom_de_l_affichage", indchamp}) = 2 → le message « Confirmez vous l'affectation de l'affichage [{"Table_Affichage.Nom_de_l_affichage", indchamp}] comme affichage par défaut ? » est affiché
    // - [ComposantGestionErreurs/GererException/R1] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Interception.Affiche(bFatal) = opFinProgramme → le traitement est interrompu
    // - [ComposantGestionErreurs/GererException/R2] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Interception.Affiche(bFatal) = opRelanceProgramme → le traitement est interrompu
    // - [WCP2_CWD_Affichage/Supprimer_Affichage_Par_Defaut/R1] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Dialogue("Confirmez vous la suppression de l'affichage %1 comme affichage par défaut ?", {"Table_Affichage.Nom_de_l_affichage", indchamp}) = 2 → le message « Confirmez vous la suppression de l'affichage [{"Table_Affichage.Nom_de_l_affichage", indchamp}] comme affichage par défaut ? » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParametresAffichagesDefaut>): Promise<SysParametresAffichagesDefaut> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages_Defaut ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [WCP2_CWD_Affichage/Definir_Affichage_Par_Defaut/R1] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Dialogue("Confirmez vous l'affectation de l'affichage %1 comme affichage par défaut ?", {"Table_Affichage.Nom_de_l_affichage", indchamp}) = 2 → le message « Confirmez vous l'affectation de l'affichage [{"Table_Affichage.Nom_de_l_affichage", indchamp}] comme affichage par défaut ? » est affiché
    // - [ComposantGestionErreurs/GererException/R1] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Interception.Affiche(bFatal) = opFinProgramme → le traitement est interrompu
    // - [ComposantGestionErreurs/GererException/R2] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Interception.Affiche(bFatal) = opRelanceProgramme → le traitement est interrompu
    // - [WCP2_CWD_Affichage/Supprimer_Affichage_Par_Defaut/R1] Fen_Affichage › clic droit sur « Affichage » › Définit par défaut : si Dialogue("Confirmez vous la suppression de l'affichage %1 comme affichage par défaut ?", {"Table_Affichage.Nom_de_l_affichage", indchamp}) = 2 → le message « Confirmez vous la suppression de l'affichage [{"Table_Affichage.Nom_de_l_affichage", indchamp}] comme affichage par défaut ? » est affiché
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_Parametres_Affichages_Defaut ${id} introuvable`);
  }
}
