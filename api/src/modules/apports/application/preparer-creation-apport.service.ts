import { Injectable } from '@nestjs/common';
import { ClockPort } from '../../../core/time/clock';
import { avertissementsCreation, verifierCreationApport, type SaisieCreationApport } from '../domain/rules/creation-apport';
import { dateDuJour } from './demande-autorisation';

/** Réponse de POST /api/apports/preparer-creation : saisie acceptée, avertissements (feux orange) à afficher. */
export interface CreationPreparee {
  saisie: SaisieCreationApport;
  avertissements: string[];
}

/**
 * Création d'apports › Valider (Création d'apports.RAD_VALIDE et controles_champs, docs/origine/fen_creationapports.md
 * l. 106-203) : contrôle de la saisie avant l'ouverture de la fiche ; rien n'est enregistré (EcranVersSource).
 *
 * Règles d'origine traduites (domain/rules/creation-apport.ts) : feux rouges « Site d'apport obligatoire », « Type d'apport
 * obligatoire », « Type de produit obligatoire », « Date d'apport obligatoire » ; feu orange « Le mois et l'année de l'apport
 * ne correspond au mois et année en cours » (gDate lue comme la date du jour de l'horloge : déduction).
 * À reprendre :
 * - types de produit proposés selon les produits du type d'apport (APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN, interface SQL non
 *   décrite) ;
 * - feu orange « Date d'apport en dehors des périodes paramétrées dans le type d'apport » (renvoi_periode_apport_valide :
 *   périodes du type d'apport, paramétrage d'un autre lot).
 */
@Injectable()
export class PreparerCreationApportService {
  constructor(private readonly clock: ClockPort) {}

  preparer(saisie: SaisieCreationApport): CreationPreparee {
    verifierCreationApport(saisie);
    return { saisie, avertissements: avertissementsCreation(saisie, dateDuJour(this.clock.now())) };
  }
}
