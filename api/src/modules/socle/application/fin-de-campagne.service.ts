import { Inject, Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { ParametresPort } from '../../../core/socle/ports-du-socle';
import { ClockPort } from '../../../core/time/clock';
import { exigerMotDePasse, verifierNiveauAccorde } from '../domain/rules/autorisation-niveau';
import {
  dureeEngagement,
  exigerConfirmationIrreversible,
  exigerConfirmationRecalculEngagement,
  exigerPremiereConfirmation,
  verifierDateCloturePartsRenseignee,
} from '../domain/rules/fin-de-campagne';
import { verifierFamilleEtClef, verifierParametreDefini } from '../domain/rules/parametre-famille-clef';
import { AutorisationPort } from './ports/autorisation.port';
import { ClotureCampagnePort } from './ports/cloture-campagne.port';
import { DefinitionsParametresPort } from './ports/definitions-parametres.port';
import { SocieteRepository } from './ports/societe.repository';
import { REGLAGES_FIN_DE_CAMPAGNE, type CleParametre, type ReglagesFinDeCampagne } from './reglages-fin-de-campagne';

/** Corps de POST /api/societe/fin-de-campagne (CONTRAT.md). */
export interface DemandeFinDeCampagne {
  IdSocieteSoc: string;
  /** Réponse Oui à [COM-R184]. */
  confirme?: boolean;
  /** Réponse Oui à [COM-R185]. */
  confirmeIrreversible?: boolean;
  /** Réponse Oui à [COM-R187]. */
  confirmeRecalculEngagement?: boolean;
  /** Mot de passe de Demande_Autorisation(3, …) ([COM-R6]). */
  motDePasse?: string;
  utilisateur?: string;
}

/**
 * Fin de campagne (Ecran Principal › Fin de campagne → Menu.Menu_Fin_De_Campagne, source absente).
 * Décision « Question L0 » : contrôles [COM-R182] à [COM-R187] avec leurs messages d'origine, puis
 * appel du port « clôturer la campagne ». L'ordre des contrôles suit la spécification
 * (docs/specs/fen_principale.md l. 511-528) : déduction, le code de Menu_Fin_De_Campagne étant absent.
 *
 * Règles d'origine :
 * - [COM-R182] si Ecrans.MDIRenvoie_Nbre_Fenetres_Ouvertes(Faux) > 0 → « Veuillez fermer toutes les fenêtres
 *   avant de procéder à la fin de campagne. »
 *   À reprendre : compte les fenêtres MDI ouvertes sur le poste ; la cible n'a pas de MDI (DEC-30) et le
 *   serveur ne voit pas les onglets du navigateur (écart signalé au rapport).
 * - [COM-R186] … ET htrouve(SOCIETE) ET Bcampagne_deja_ouverte → « La campagne [nCampagne] a déjà été ouverte.
 *   Le report des compléments Apporteurs ne sera pas effectué. »
 *   La demande d'autorisation (niveau 3) est traduite ([COM-R6]). À reprendre : Bcampagne_deja_ouverte et
 *   nCampagne sont calculés dans Menu_Fin_De_Campagne, source absente (DEC-11) ; avertissement porté par
 *   le traitement de clôture (L16).
 */
@Injectable()
export class FinDeCampagneService {
  constructor(
    private readonly societes: SocieteRepository,
    private readonly parametres: ParametresPort,
    private readonly definitions: DefinitionsParametresPort,
    private readonly autorisation: AutorisationPort,
    private readonly cloture: ClotureCampagnePort,
    private readonly horloge: ClockPort,
    @Inject(REGLAGES_FIN_DE_CAMPAGNE) private readonly reglages: ReglagesFinDeCampagne,
  ) {}

  async executer(demande: DemandeFinDeCampagne): Promise<void> {
    const societe = await this.societes.findOne(demande.IdSocieteSoc);
    if (!societe) throw new BusinessError('not_found', `SOCIETE ${demande.IdSocieteSoc} introuvable`);
    const campagne = Number(societe.CampagneEnCours ?? 0);

    // [COM-R183] (lecture par Parametre_Lit : [COM-R3], [COM-R4], [COM-R5], [COM-R7])
    const cle = this.reglages.dateCloturePartsCle;
    const dateCloture = cle === undefined ? undefined : await this.lireParametre(cle);
    verifierDateCloturePartsRenseignee(dateCloture);

    // [COM-R184], [COM-R185]
    exigerPremiereConfirmation(demande.confirme === true);
    exigerConfirmationIrreversible(demande.confirmeIrreversible === true);

    // [COM-R186] / [COM-R6] : Demande_Autorisation(3, "Fin de campagne", "Saisissez le mot de passe pour confirmer…")
    const motDePasse = demande.motDePasse;
    exigerMotDePasse(motDePasse, `Saisissez le mot de passe pour confirmer la fin de la campagne : ${campagne}`);
    verifierNiveauAccorde(await this.autorisation.niveauAccorde(motDePasse), this.reglages.niveauAutorisation);

    // [COM-R187] : RecalculDate_Fin_Engagement(sDateJour = date du jour, valeur par défaut : déduction)
    const duree = dureeEngagement(await this.lireParametre(this.reglages.dureeEngagementCle));
    const recalcul = exigerConfirmationRecalculEngagement(duree, this.horloge.now(), demande.confirmeRecalculEngagement === true);

    await this.cloture.cloturer({
      idSociete: Number(societe.IdSocieteSoc),
      campagne,
      dateCloturePartsValeur: dateCloture ?? '',
      recalculEngagement: recalcul,
      utilisateur: demande.utilisateur,
    });
  }

  /** Composant_Parametres.Parametre_Lit(sFamille, sClef) avec bSilencieuxSiParamNonDefini = Faux (valeur par défaut). */
  private async lireParametre({ famille, clef }: CleParametre): Promise<string | undefined> {
    verifierFamilleEtClef(famille, clef);
    verifierParametreDefini(famille, clef, await this.definitions.estDefini(famille, clef), false);
    return this.parametres.lire(famille, clef);
  }
}
