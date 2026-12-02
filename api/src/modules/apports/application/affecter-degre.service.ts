import { Injectable } from '@nestjs/common';
import { AutorisationPort } from '../../../core/securite/autorisation';
import {
  apportReparti,
  degreAModifier,
  MESSAGE_NOUVELLE_REPARTITION,
  QUESTION_AFFECTATION_DEGRE,
  verifierLignesSelectionnees,
} from '../domain/rules/affectation-degre';
import { NIVEAU_PROTEGE } from '../domain/rules/autorisation';
import { refuserApportBloque } from '../domain/rules/blocage-apport';
import { demanderAutorisation } from './demande-autorisation';
import { ApportsRepository } from './ports/apports.repository';
import { VerrouEnregistrementPort } from './ports/verrou-enregistrement.port';
import type { CompteRenduTraitement } from './supprimer-apports.service';

/** Corps de POST /api/apports/degres (CONTRAT.md). */
export interface DemandeAffectationDegre {
  ids: ReadonlyArray<number | string>;
  /** SAI_Degre : degré saisi. */
  degre: number;
  motDePasse?: string;
}

/**
 * Modification des degrés › Appliquer (Modification des degrés.Affecter_Degre_Selection, docs/origine/fen_affectation_degre.md
 * l. 371-415, et Appliquer_nouveau_Degre l. 451-459).
 *
 * Règles d'origine traduites (domain/rules/affectation-degre.ts) :
 * - [APP-R50] aucune ligne sélectionnée : « Aucune ligne sélectionnée ».
 * - [COM-R6] Demande_Autorisation(3, "Affectation du degré", "Affecter le degré saisi aux lignes sélectionnées?").
 * - Appliquer_nouveau_Degre : degré d'origine différent du degré saisi → [COM-R12] ZRechercheAvecBlocage(APPORTS) ;
 *   apport introuvable : sauté ; bloqué par un autre poste (VerrouEnregistrementPort) : message d'origine
 *   « L'apport n° … est en cours de modification sur un autre poste » en conflit (l'origine réessaie ; les apports déjà
 *   modifiés le restent, pas de transaction à l'origine) ; sinon DEGRE = degré saisi (HModifie). L'ALCP recalculé par l'écran n'est pas enregistré à l'origine : il ne l'est
 *   pas ici non plus (signalé dans le rapport).
 * - Apport réparti (ID_REPARTION et pas FLAG_FICTIF) : info « Certains des apports modifiés… nouvelle répartition… ».
 */
@Injectable()
export class AffecterDegreService {
  constructor(
    private readonly repository: ApportsRepository,
    private readonly autorisation: AutorisationPort,
    private readonly verrou: VerrouEnregistrementPort,
  ) {}

  async affecter(demande: DemandeAffectationDegre): Promise<CompteRenduTraitement> {
    verifierLignesSelectionnees(demande.ids);
    await demanderAutorisation(this.autorisation, demande.motDePasse, NIVEAU_PROTEGE, QUESTION_AFFECTATION_DEGRE);
    let traites = 0;
    let repartition = false;
    for (const id of demande.ids.map(String)) {
      const apport = await this.repository.findOne(id);
      if (!apport || !degreAModifier(apport.DEGRE, demande.degre)) continue;
      if (!(await this.verrou.bloquer('APPORTS', id))) refuserApportBloque(apport);
      try {
        const modifie = await this.repository.update(id, { DEGRE: demande.degre });
        if (!modifie) continue;
        traites += 1;
        if (apportReparti(modifie)) repartition = true;
      } finally {
        await this.verrou.debloquer('APPORTS', id);
      }
    }
    return { traites, messages: repartition ? [MESSAGE_NOUVELLE_REPARTITION] : [] };
  }
}
