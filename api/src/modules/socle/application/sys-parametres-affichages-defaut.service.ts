import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { SysParametresAffichagesDefaut } from '../domain/sys-parametres-affichages-defaut';
import {
  affichagesDeLaMemeListe,
  exigerConfirmationAffectationParDefaut,
  exigerConfirmationSuppressionParDefaut,
} from '../domain/rules/affichages';
import { SysParametresAffichagesDefautRepository } from './ports/sys-parametres-affichages-defaut.repository';
import { SysParametresAffichagesRepository } from './ports/sys-parametres-affichages.repository';

/** Contexte d'une affectation ou d'un retrait : réponse à la question d'origine et utilisateur connecté. */
export interface DemandeAffichageParDefaut {
  confirme?: boolean;
  login?: string;
}

/**
 * Cas d'usage de la ressource SYS_Parametres_Affichages_Defaut. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 *
 * Les actions de l'écran Affichage › « Définit par défaut » portent leurs règles : definirParDefaut ([COM-R316]) et
 * retirerParDefaut ([COM-R319]) (CONTRAT.md) ; create et remove restent les écritures génériques.
 *
 * [COM-R317] / [COM-R318] Affichage › Définit par défaut : si Interception.Affiche(bFatal) = opFinProgramme /
 * opRelanceProgramme → le traitement est interrompu. Dans la cible : toute erreur levée pendant definirParDefaut
 * ou retirerParDefaut interrompt le traitement (aucune écriture ensuite) et passe par le filtre d'erreurs du socle
 * (vérifié par les tests du service).
 */
@Injectable()
export class SysParametresAffichagesDefautService {
  constructor(
    private readonly repository: SysParametresAffichagesDefautRepository,
    private readonly affichages: SysParametresAffichagesRepository,
  ) {}

  list(): Promise<SysParametresAffichagesDefaut[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<SysParametresAffichagesDefaut> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages_Defaut ${id} introuvable`);
    return row;
  }

  create(input: Partial<SysParametresAffichagesDefaut>): Promise<SysParametresAffichagesDefaut> {
    // Règles d'origine [COM-R316] à [COM-R319] : traduites dans definirParDefaut et retirerParDefaut.
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<SysParametresAffichagesDefaut>): Promise<SysParametresAffichagesDefaut> {
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `SYS_Parametres_Affichages_Defaut ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    // Règles d'origine [COM-R316] à [COM-R319] : traduites dans definirParDefaut et retirerParDefaut.
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `SYS_Parametres_Affichages_Defaut ${id} introuvable`);
  }

  /**
   * WCP2_CWD_Affichage.Definir_Affichage_Par_Defaut.
   * [COM-R316] Dialogue("Confirmez vous l'affectation de l'affichage %1 comme affichage par défaut ?") = 2 → abandon.
   */
  async definirParDefaut(idAffichage: string, demande: DemandeAffichageParDefaut): Promise<SysParametresAffichagesDefaut> {
    const affichage = await this.affichages.findOne(idAffichage);
    if (!affichage) throw new BusinessError('not_found', `SYS_Parametres_Affichages ${idAffichage} introuvable`);
    exigerConfirmationAffectationParDefaut(affichage.Code_Parametres_Affichages ?? '', demande.confirme === true);
    const login = demande.login ?? '';
    // « on balaye l'ensemble des affichage pour enlever un autre affichage par defaut »
    const memeListe = new Set(
      affichagesDeLaMemeListe(await this.affichages.findAll(), affichage.TableHF_Lie, login).map((a) => String(a.IDParametres_Affichages)),
    );
    for (const defaut of await this.repository.findAll()) {
      if (defaut.Utilisateurs === login && memeListe.has(String(defaut.IDParametres_Affichages))) {
        await this.repository.remove(String(defaut.IDParametres_Affichages_Defaut));
      }
    }
    return this.repository.create({ IDParametres_Affichages: affichage.IDParametres_Affichages, Utilisateurs: login });
  }

  /**
   * WCP2_CWD_Affichage.Supprimer_Affichage_Par_Defaut.
   * [COM-R319] Dialogue("Confirmez vous la suppression de l'affichage %1 comme affichage par défaut ?") = 2 → abandon.
   */
  async retirerParDefaut(id: string, demande: DemandeAffichageParDefaut): Promise<void> {
    const row = await this.get(id);
    const affichage = await this.affichages.findOne(String(row.IDParametres_Affichages ?? ''));
    exigerConfirmationSuppressionParDefaut(affichage?.Code_Parametres_Affichages ?? '', demande.confirme === true);
    await this.remove(id);
  }
}
