import { Injectable } from '@nestjs/common';
import { AutorisationPort } from '../../../core/securite/autorisation';
import { dureeVerrouillageMs, exigerMotDePasse, verifierNiveauAccorde } from '../domain/rules/verrouillage';

/** Corps de POST /api/verrouillage/verrouiller (CONTRAT.md). */
export interface DemandeVerrouillage {
  /** SEL_Niveau (3 à l'ouverture de l'écran). */
  niveau: number;
  /** Mot de passe saisi dans Demande_Autorisation ; absent ou vide : la question est posée. */
  motDePasse?: string;
}

/** Verrouillage accordé : niveau verrouillé (LIB_niveau) et durée du décompte (dureeRestant, ms). */
export interface Verrouillage {
  niveau: number;
  /** null : AUTRE CAS d'origine, durée inchangée. */
  dureeMs: number | null;
}

/**
 * Verrouillage du mot de passe › « Verrouiller » et « Renouveler le verrouillage » : les deux appellent renouveller_verrou
 * (docs/origine/fen_verrouiller_mdp.md l. 121-147).
 *
 * Règles d'origine :
 * - [COM-R6] Demande_Autorisation(nNiveau, "Verrouillage") : refus « Accès protégé niveau [n] refusé. » ;
 *   traduite (domain/rules/verrouillage.ts), niveau accordé par le port commun AutorisationPort.
 * - Ouverture : Interception.Affiche(bFatal) = opFinProgramme / opRelanceProgramme → interruption (spécification,
 *   sans identifiant). À reprendre : gestionnaire d'exceptions du poste (ComposantGestionErreurs, Erreur détectée),
 *   remplacé par le filtre d'erreurs du socle ; aucune règle métier à porter ici.
 * - Le décompte (TimerSys, Timer_TempsRestant, libellé « Terminer (MM:SS) ») et « Terminer » (fermeture) sont
 *   des comportements de l'écran : l'interface les reproduit avec la durée renvoyée.
 */
@Injectable()
export class VerrouillageService {
  constructor(private readonly autorisation: AutorisationPort) {}

  async verrouiller(demande: DemandeVerrouillage): Promise<Verrouillage> {
    exigerMotDePasse(demande.motDePasse);
    // [COM-R6]
    verifierNiveauAccorde(await this.autorisation.niveauAccorde(demande.motDePasse), demande.niveau);
    return { niveau: demande.niveau, dureeMs: dureeVerrouillageMs(demande.niveau) };
  }
}
