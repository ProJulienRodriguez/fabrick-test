import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import {
  confirmerImport,
  QUESTION_IMPORT_APPORTEURS,
  QUESTION_IMPORT_APPORTS,
  QUESTION_IMPORT_COLLECTES,
  QUESTION_IMPORT_VIOLES,
} from '../domain/rules/confirmation-import';

/** Refus « pas encore disponible » (501) : message de la cible, absent de l'origine. */
function nonDisponible(traitement: string): BusinessError {
  return new BusinessError('not_implemented', `L'importation ${traitement} n'est pas encore disponible.`);
}

/**
 * « Valider » des imports qui écrivent dans les tables d'autres modules. La confirmation d'origine est appliquée ;
 * le traitement lui-même reste à brancher sur la surface public/ du module propriétaire (DEC-04 : toute écriture
 * passe par le propriétaire), aucune n'existant encore.
 */
@Injectable()
export class ImportsTraitementsService {
  /**
   * Importation des apporteurs.RAD_VALIDE. [IMP-R30] confirmation.
   * À reprendre : Enregistre_APPORTEURS écrit APPORTEURS (module dialogues-communs, L20), APPORTEURS_CONTACTS (module
   * apporteurs, L5) et CONTACTS ; aucune surface public/ d'écriture d'APPORTEURS n'existe.
   */
  async importerApporteurs(confirme: boolean): Promise<never> {
    confirmerImport(confirme, QUESTION_IMPORT_APPORTEURS);
    throw nonDisponible('des apporteurs');
  }

  /**
   * Importation des données de Violes.RAD_VALIDE. [IMP-R42] confirmation.
   * À reprendre : Enregistre_APPORTEURS lit des fichiers texte d'un répertoire du poste (fRépertoireExiste,
   * fChargeTexte) et écrit APPORTEURS et DECLARATION_RECOLTE (module dialogues-communs, L20), sans surface public/.
   */
  async importerVioles(confirme: boolean): Promise<never> {
    confirmerImport(confirme, QUESTION_IMPORT_VIOLES);
    throw nonDisponible('des fichiers de Violes');
  }

  /**
   * Importation des collectes.RAD_VALIDE. [IMP-R34] confirmation.
   * À reprendre : écrit BASE_PAIEMENT_COLLECTE (module dialogues-communs, L20), sans surface public/.
   */
  async importerCollectes(confirme: boolean): Promise<never> {
    confirmerImport(confirme, QUESTION_IMPORT_COLLECTES);
    throw nonDisponible('des collectes');
  }

  /**
   * Importation des apports.RAD_VALIDE. [IMP-R52] confirmation.
   * À reprendre : monModeleImport:Valider_Import (clMODELE_IMPORTAPPORT_ENTETE_BDD, docs/origine/procedures.md
   * l. 801) écrit APPORTS (module apports, L15), sans surface public/ d'écriture.
   */
  async importerApports(confirme: boolean): Promise<never> {
    confirmerImport(confirme, QUESTION_IMPORT_APPORTS);
    throw nonDisponible('des apports');
  }
}
