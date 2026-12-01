import { Injectable } from '@nestjs/common';
import { MESSAGES_PARAMETRE_LIT, verifierFamilleEtClefLues } from '../../../core/socle/parametre-lit';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import { chargerAjustement, type LectureAjustementSv8 } from '../domain/rules/ajustement-obtenu-sv8';
import { chargerApurement, type ContexteChargement, type SourcesApurementSv8 } from '../domain/rules/calculs-apurement-sv8';
import { LECTURE_APUREMENT_VIDE, type LectureApurementSv8, ordonnerLectureApurement } from '../domain/rules/lecture-apurement-sv8';
import { AlcoolObtenuRepository } from './ports/alcool-obtenu.repository';
import { ApportTransfertRepartitionRepository } from './ports/apport-transfert-repartition.repository';
import { CampagneEnCoursPort } from './ports/campagne-en-cours.port';
import { DonneesApurementSv8Port } from './ports/donnees-apurement-sv8.port';

/** Paramètres lus par Charger_DonnesGlobales et RechercheApportsAffectables (docs/origine/procedures*.md). */
export const FAMILLE_APUREMENT = 'Apports[ApurementSV8]';
export const CLEF_TYPE_APPORT = 'TypeApport';
export const CLEF_PAS_CTRL_DATE_APPORT = 'PasCtrlDateApport';

/**
 * Lecture de l'apurement SV8 (Initialiser_Ecran → monApurement:Charger_Objet(nIdSiteDistillerieTravail),
 * docs/origine/fen_apurementsv8.md l. 699-713) : lecture seule, campagne en cours lue par le serveur. Les données des
 * autres modules passent par le port « données de l'apurement SV8 », ALCOOL_OBTENU et APPORT_TRANSFERT_REPARTITION par
 * les dépôts du module ; les calculs sont dans domain/rules/calculs-apurement-sv8.ts.
 */
@Injectable()
export class LectureApurementSv8Service {
  constructor(
    private readonly donnees: DonneesApurementSv8Port,
    private readonly campagneEnCours: CampagneEnCoursPort,
    private readonly alcoolObtenu: AlcoolObtenuRepository,
    private readonly repartitions: ApportTransfertRepartitionRepository,
    private readonly parametres: ParametresPort,
  ) {}

  /**
   * Composant_Parametres.Parametre_Lit : [COM-R3] [COM-R4] longueurs (refus), puis [COM-R5] / [COM-R7] paramètre non
   * défini : le message d'origine est affiché (Erreur) et la lecture continue avec une valeur vide, comme à l'origine.
   */
  private async lireParametre(clef: string, messages: string[], login?: string): Promise<string> {
    verifierFamilleEtClefLues(FAMILLE_APUREMENT, clef);
    if (!(await this.parametres.estDefini(FAMILLE_APUREMENT, clef))) {
      messages.push(MESSAGES_PARAMETRE_LIT.nonDefini(FAMILLE_APUREMENT, clef));
      return '';
    }
    return (await this.parametres.lire(FAMILLE_APUREMENT, clef, login)) ?? '';
  }

  /** Charger_DonnesGlobales : paramètres, données des autres modules, ALCOOL_OBTENU de la campagne, répartitions. */
  private async charger(
    campagne: number,
    idSiteTravail: number,
    login?: string,
  ): Promise<{ sources: SourcesApurementSv8; contexte: ContexteChargement; messages: string[] }> {
    const messages: string[] = [];
    // nIdTypeApportSV8 est un entier ; bPasCtrlDateApport est un booléen (conversion WLangage : "" ou "0" → Faux).
    const typeApport = Math.trunc(Number(await this.lireParametre(CLEF_TYPE_APPORT, messages, login)) || 0);
    const pasCtrl = Number(await this.lireParametre(CLEF_PAS_CTRL_DATE_APPORT, messages, login));
    const sources = await this.donnees.lire(campagne, typeApport);
    const alcoolObtenu = (await this.alcoolObtenu.findAll()).filter((o) => Number(o.CAMPAGNE) === campagne);
    const contexte: ContexteChargement = {
      idSiteTravail,
      alcoolObtenu,
      repartitions: await this.repartitions.findAll(),
      pasCtrlDateApport: Number.isFinite(pasCtrl) && pasCtrl !== 0,
    };
    return { sources, contexte, messages };
  }

  async lire(idSiteTravail: number, login?: string): Promise<LectureApurementSv8> {
    const campagne = await this.campagneEnCours.lire();
    if (campagne === undefined) return LECTURE_APUREMENT_VIDE;
    const { sources, contexte, messages } = await this.charger(campagne, idSiteTravail, login);
    return ordonnerLectureApurement({ ...chargerApurement(sources, contexte), messages });
  }

  /**
   * Ajustement obtenu (Ajuster_SV8Apporteur → Ajustement obtenu → RemplirDetail → CalculerValeurs) : lecture seule,
   * tous les sites (l'onglet du contrôle SV8 n'est accessible que sur tous les sites, [DEC-R23]).
   */
  async lireAjustement(idApporteurApure: number, idApporteurNonApure: number, login?: string): Promise<LectureAjustementSv8> {
    const campagne = await this.campagneEnCours.lire();
    if (campagne === undefined) return { detail: [] };
    const { sources, contexte } = await this.charger(campagne, 0, login);
    return chargerAjustement(sources, contexte, idApporteurApure, idApporteurNonApure);
  }
}
