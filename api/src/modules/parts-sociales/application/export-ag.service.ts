import { Injectable } from '@nestjs/common';
import { MESSAGES_PARAMETRE_LIT, verifierFamilleEtClefLues } from '../../../core/socle/parametre-lit';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import { dateClotureParDefaut, lignesExportAg, typeApportLu, type LigneExportAg } from '../domain/rules/export-ag';
import { ContextePartsPort } from './ports/contexte-parts.port';
import { LecturesExportAgPort } from './ports/lectures-export-ag.port';

/** Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "DateCloturePart") (Déclarations globales l. 76). */
export const FAMILLE_DOSSIER_PREFERENCES = 'Dossier[Préférences]';
export const CLEF_DATE_CLOTURE_PART = 'DateCloturePart';
/** Composant_Parametres.Parametre_Lit("Apports[ApurementSV8]", "TypeApport") (RAD_AFFICHE l. 362). */
export const FAMILLE_APUREMENT_SV8 = 'Apports[ApurementSV8]';
export const CLEF_TYPE_APPORT = 'TypeApport';

/** Réponse de GET /api/parts_historique_mvt/export-ag (CONTRAT.md). */
export interface ExportAg {
  /** Campagne des lignes (Campagne) : celle demandée, sinon la campagne en cours. */
  campagne: number;
  /** Date de clôture des parts proposée à l'ouverture (campagne en cours + 4 derniers caractères de DateCloturePart). */
  dateCloture: string;
  /** Messages d'origine affichés sans arrêter la lecture ([COM-R5] paramètre non défini). */
  messages: string[];
  /** tTabAnalyseCoop. */
  lignes: LigneExportAg[];
}

/**
 * Exportation des parts sociales Invitation AG (Exportation des parts sociales Invitation AG) : valeurs d'ouverture (Déclarations globales) et
 * « Visualiser » (RAD_AFFICHE, docs/origine/fen_parts_export_ag.md l. 326-443). Lecture calculée, rien n'est enregistré.
 *
 * Règles d'origine (docs/specs/fen_parts_export_ag.md, « Règles de gestion et critères d'acceptation ») :
 * - Parametre_Lit à l'ouverture (DateCloturePart) et à « Visualiser » (TypeApport) : [COM-R3] [COM-R4] longueurs de la
 *   famille et de la clé (constantes, jamais refusées : hors périmètre, DECISIONS.md « Périmètre du lot L11 ») ; [COM-R5]
 *   paramètre non défini → message d'origine (Erreur), la lecture continue avec une valeur vide, comme à l'origine.
 * - Contrôles d'écriture d'un paramètre relevés « à l'ouverture » (« Famille : … Clé : … », booléen, numérique, bornes,
 *   date) : déduction, ils viennent des procédures d'affichage appelées à l'ouverture (Table_Securise_Export_Table,
 *   Initialise_Taille_Fenetre, EcrChargeModeLoupe), qui enregistrent des réglages d'écran du poste ; l'écran n'écrit
 *   aucun paramètre métier, rien à contrôler côté serveur.
 * - La jauge (Composant_Jauge), les feux tricolores (MC_FeuxTricolores, controles_champs vide) et « Valider »
 *   (RAD_VALIDE vide) n'ont pas d'effet métier ; l'export de la table vers un fichier (Table_Securise_Export_Table) revient
 *   à l'interface.
 */
@Injectable()
export class ExportAgService {
  constructor(
    private readonly lectures: LecturesExportAgPort,
    private readonly contexte: ContextePartsPort,
    private readonly parametres: ParametresPort,
  ) {}

  async lire(campagneDemandee?: number): Promise<ExportAg> {
    const messages: string[] = [];
    // Get_Campagne() = Fonctions_Internes.nCampagneEnCours ; sans société, 0 (déduction : entier WinDev non renseigné).
    const campagneEnCours = (await this.contexte.campagneEnCours()) ?? 0;
    const dateCloture = dateClotureParDefaut(campagneEnCours, await this.lireParametre(FAMILLE_DOSSIER_PREFERENCES, CLEF_DATE_CLOTURE_PART, messages));
    const campagne = campagneDemandee ?? campagneEnCours;
    const typeApport = typeApportLu(await this.lireParametre(FAMILLE_APUREMENT_SV8, CLEF_TYPE_APPORT, messages));
    const lignes = lignesExportAg({
      apporteurs: await this.lectures.apporteurs(),
      soldes: await this.lectures.soldesParts(campagne),
      apports: await this.lectures.sommesApports(campagne, typeApport),
      contacts: await this.lectures.contacts(),
    });
    return { campagne, dateCloture, messages, lignes };
  }

  /** Parametre_Lit : [COM-R3] [COM-R4] (refus), puis [COM-R5] message et valeur vide si le paramètre n'est pas défini. */
  private async lireParametre(famille: string, clef: string, messages: string[]): Promise<string> {
    verifierFamilleEtClefLues(famille, clef);
    if (!(await this.parametres.estDefini(famille, clef))) {
      messages.push(MESSAGES_PARAMETRE_LIT.nonDefini(famille, clef));
      return '';
    }
    return (await this.parametres.lire(famille, clef)) ?? '';
  }
}
