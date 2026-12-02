import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { VerrouPort } from '../../../core/persistence/verrou';
import { ClockPort } from '../../../core/time/clock';
import type { Apports } from '../domain/apports';
import { refuserApportBloque, refuserVerrouillageApports } from '../domain/rules/blocage-apport';
import {
  aDesRepartitions,
  bonifAAppliquer,
  exigerConfirmationBonification,
  ligneHistorique,
  messageApportIntrouvable,
  messageBonificationAppliquee,
  messageRepartitionARefaire,
  verifierBonificationsAAppliquer,
  type ApporteurBonif,
} from '../domain/rules/bonification';
import { ApportsRepository } from './ports/apports.repository';
import { HistoBonificationRepository } from './ports/histo-bonification.repository';
import { VerrouEnregistrementPort } from './ports/verrou-enregistrement.port';

/** Apporteur de la demande : totaux calculés par l'écran et degré bonifié de chacun de ses apports. */
export interface ApporteurABonifier extends ApporteurBonif {
  apports: ReadonlyArray<{ idApport: number | string; degreBonif: number }>;
}

/** Corps de POST /api/apports/bonification-degre (CONTRAT.md). */
export interface DemandeBonification {
  apporteurs: readonly ApporteurABonifier[];
  confirme?: boolean;
}

/** Compte rendu (monRejet) : niveau 1 « Bonifications appliquées », niveau 2 « Répartitions à refaire ». */
export interface CompteRenduBonification {
  bonificationsAppliquees: string[];
  repartitionsARefaire: string[];
}

const VERROUS = ['APPORTS', 'HISTO_BONIFICATION'];
const texte = (v: unknown): string => String(v ?? '');

/**
 * Appliquer la bonification de degré › Valider : clBonificationsApports.ValiderBonif (docs/origine/procedures.md l. 612-722).
 *
 * Règles d'origine traduites (domain/rules/bonification.ts, blocage-apport.ts) :
 * - BonifAAppliquer : apporteur retenu si rALCPTotal <> rALCPBonif ; [COM-R42] aucun : « Aucune bonification à appliquer ».
 * - [COM-R43] confirmation « Appliquer les bonifications à N apporteurs, sur M apports? » (M : apports non analysés).
 * - [COM-R44] HBloqueFichier(APPORTS) et HBloqueFichier(HISTO_BONIFICATION) : verrous nommés du cœur ; en échec, le OuiNon
 *   d'origine en conflit (réessayer = renvoyer la demande).
 * - Transaction du cœur (HTransactionDébut / Fin / Annule). Pour chaque apport non analysé : [COM-R45] [COM-R12]
 *   ZRechercheAvecBlocage ; introuvable : tout est annulé (l'origine annule sans message ; message de la cible) ; bloqué :
 *   message d'origine en conflit ; sinon DEGRE = degré bonifié, puis ligne de HISTO_BONIFICATION (degré et ALCP avant /
 *   après, historique précédent) et chaînage IDHISTO_BONIFICATION_SUIVANTE de l'historique précédent.
 * - [COM-R46] ADesRepartitions → ligne « Répartitions à refaire » ; [COM-R41] RejetFin : compte rendu renvoyé.
 * - Déduction : REQ_ChercherDernierHistoBonif (SQL absent) lue comme l'historique de plus grand IDHISTO_BONIFICATION de l'apport.
 * - À reprendre : calcul des degrés bonifiés et des totaux (Appliquer_Bonif, CalculerTotaux, CalculerMinMax, P_ALCPBonif :
 *   absents de docs/origine) ; ils sont fournis par l'écran.
 */
@Injectable()
export class BonificationDegreService {
  constructor(
    private readonly apports: ApportsRepository,
    private readonly historiques: HistoBonificationRepository,
    private readonly verrou: VerrouPort,
    private readonly enregistrements: VerrouEnregistrementPort,
    private readonly transaction: TransactionPort,
    private readonly clock: ClockPort,
  ) {}

  async appliquer(demande: DemandeBonification): Promise<CompteRenduBonification> {
    const aBonifier = demande.apporteurs.filter(bonifAAppliquer);
    verifierBonificationsAAppliquer(aBonifier.length);
    exigerConfirmationBonification(demande.confirme === true, aBonifier.length, await this.nombreNonAnalyses(aBonifier));
    await this.verrouiller();
    try {
      return await this.transaction.executer(() => this.bonifier(aBonifier));
    } finally {
      for (const nom of VERROUS) await this.verrou.liberer(nom);
    }
  }

  /** nNbApports += monApporteur:nNbNonAnalyses. */
  private async nombreNonAnalyses(apporteurs: readonly ApporteurABonifier[]): Promise<number> {
    let nombre = 0;
    for (const apporteur of apporteurs) {
      for (const { idApport } of apporteur.apports) {
        if ((await this.apports.findOne(texte(idApport)))?.FLAGANALYSE !== true) nombre += 1;
      }
    }
    return nombre;
  }

  private async verrouiller(): Promise<void> {
    const pris: string[] = [];
    for (const nom of VERROUS) {
      if (await this.verrou.prendre(nom)) {
        pris.push(nom);
        continue;
      }
      for (const tenu of pris) await this.verrou.liberer(tenu);
      refuserVerrouillageApports();
    }
  }

  private async bonifier(apporteurs: readonly ApporteurABonifier[]): Promise<CompteRenduBonification> {
    const compteRendu: CompteRenduBonification = { bonificationsAppliquees: [], repartitionsARefaire: [] };
    for (const apporteur of apporteurs) {
      const lus: Apports[] = [];
      for (const { idApport, degreBonif } of apporteur.apports) lus.push(await this.bonifierApport(texte(idApport), degreBonif));
      compteRendu.bonificationsAppliquees.push(messageBonificationAppliquee(apporteur));
      if (aDesRepartitions(lus)) compteRendu.repartitionsARefaire.push(messageRepartitionARefaire(apporteur));
    }
    return compteRendu;
  }

  /** Un apport : bonifié s'il n'est pas analysé ; rend l'apport tel qu'il est lu (pour ADesRepartitions). */
  private async bonifierApport(id: string, degreBonif: number): Promise<Apports> {
    const apport = await this.apports.findOne(id);
    if (!apport) throw new BusinessError('conflict', messageApportIntrouvable(id));
    if (apport.FLAGANALYSE === true) return apport;
    if (!(await this.enregistrements.bloquer('APPORTS', id))) refuserApportBloque(apport);
    try {
      const modifie = await this.apports.update(id, { DEGRE: degreBonif });
      if (!modifie) throw new BusinessError('conflict', messageApportIntrouvable(id));
      await this.historiser(apport, degreBonif, modifie.ALCP);
      return apport;
    } finally {
      await this.enregistrements.debloquer('APPORTS', id);
    }
  }

  private async historiser(apport: Apports, degreBonif: number, alcpApres: number | undefined): Promise<void> {
    const precedent = (
      await this.historiques.findPage({ page: 1, taille: 1, filtres: { IDAPPORTS: texte(apport.IDAPPORTS) }, tri: { propriete: 'IDHISTO_BONIFICATION', sens: 'desc' } })
    ).elements[0];
    const idPrecedent = precedent?.IDHISTO_BONIFICATION;
    const ajoute = await this.historiques.create(ligneHistorique(apport, degreBonif, alcpApres, idPrecedent, this.clock.now()));
    if (idPrecedent !== undefined) await this.historiques.update(texte(idPrecedent), { IDHISTO_BONIFICATION_SUIVANTE: ajoute.IDHISTO_BONIFICATION });
  }
}
