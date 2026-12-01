import { Injectable } from '@nestjs/common';
import {
  analyserParts,
  premiereCampagneControlee,
  verifierSaisiesControle,
  type AnalyseParts,
} from '../domain/rules/controle-sur-dr';
import { ContextePartsPort } from './ports/contexte-parts.port';

/** Paramètres de GET /api/parts_historique_mvt/controle-sur-dr (CONTRAT.md). */
export interface DemandeControle {
  nombreRecoltes: number;
  partPourVolume: number;
  /** Sélection sur apporteurs (BTN_Selection) : vide = tous. */
  apporteurs: readonly number[];
}

/**
 * Contrôle des parts sociales sur déclaration de récolte › « Visualiser » (Contrôle des parts sociales sur déclaration de récolte.RAD_AFFICHE,
 * docs/origine/fen_parts_controle_sur_dr.md l. 308-403) : lecture calculée, rien n'est enregistré.
 * La jauge (Composant_Jauge) est propre au poste : l'interface affiche son propre indicateur d'attente.
 */
@Injectable()
export class ControlePartsSurDrService {
  constructor(private readonly contexte: ContextePartsPort) {}

  async analyser(demande: DemandeControle): Promise<AnalyseParts[]> {
    verifierSaisiesControle(demande.nombreRecoltes, demande.partPourVolume);
    // Variables.nCampagneEnCours ; sans société, 0 (déduction : entier WinDev non renseigné).
    const campagne = (await this.contexte.campagneEnCours()) ?? 0;
    const lignes = await this.contexte.soldesPartsEtDr(premiereCampagneControlee(campagne, demande.nombreRecoltes), demande.apporteurs);
    return analyserParts(lignes, demande.partPourVolume);
  }
}
