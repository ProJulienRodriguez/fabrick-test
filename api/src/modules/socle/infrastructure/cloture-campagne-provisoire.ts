import { BusinessError } from '../../../core/errors/business-error';
import type { JournalPort } from '../../../core/socle/ports-du-socle';
import { ClotureCampagnePort, type DemandeClotureCampagne } from '../application/ports/cloture-campagne.port';

/**
 * Message de la cible, ABSENT de l'origine (décision « Question L0 ») : la clôture n'est pas encore livrée.
 */
export const MESSAGE_CLOTURE_NON_LIVREE =
  "La fin de campagne n'est pas encore disponible : le traitement de clôture sera livré avec la gestion des campagnes. Aucune donnée n'a été modifiée.";

/** Libellé inscrit au journal de bord (Libelle_Action, 50 caractères). */
export const ACTION_JOURNAL_FIN_DE_CAMPAGNE = 'Fin de campagne refusée';

/**
 * À reprendre : adaptateur provisoire, demandé par l'équipe (décision « Question L0 ») — ne modifie
 * aucune donnée, inscrit le refus au journal de bord et renvoie un refus métier explicite (jamais un 501).
 * Le lot L16 le remplacera par sa surface public/ (traitement de Menu.Menu_Fin_De_Campagne).
 */
export class ClotureCampagneNonLivree extends ClotureCampagnePort {
  constructor(private readonly journal: JournalPort) {
    super();
  }

  async cloturer(demande: DemandeClotureCampagne): Promise<void> {
    await this.journal.inscrire({
      action: ACTION_JOURNAL_FIN_DE_CAMPAGNE,
      divers1: `Campagne ${demande.campagne}`,
      divers2: `Société ${demande.idSociete}`,
      commentaire: MESSAGE_CLOTURE_NON_LIVREE,
      utilisateur: demande.utilisateur,
    });
    throw new BusinessError('conflict', MESSAGE_CLOTURE_NON_LIVREE);
  }
}
