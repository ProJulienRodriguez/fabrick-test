import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { comparer } from '../../../core/persistence/lecture';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import type { Sv8Volume } from '../domain/sv8-volume';
import { alcoolALivrer, tauxDeLaLigne } from '../domain/rules/calculs-saisie';
import { questionReinitialisationSv8 } from '../domain/rules/confirmations';
import { estNul, type ValeurDecimale } from '../domain/rules/decimal';
import { initialisationSv8Requise, lignesReinitialisees, reinitialisationPossible } from '../domain/rules/saisie-sv8';
import { entier, type ValeurEntiere } from '../domain/rules/valeurs';
import { ecrireDansLeDepot } from './ecriture-du-depot';
import { ApporteursRepository } from './ports/apporteurs.repository';
import { ReferentielSaisiePort } from './ports/referentiel-saisie.port';
import { Sv8VolumeRepository } from './ports/sv8-volume.repository';

/** Détail SV8 d'un apporteur sur une campagne (plan 2 de ZI_DR_SV8). */
export interface DetailSv8 {
  IDAPPORTEURS: number;
  CAMPAGNE: number;
  CODE_APPORTEUR: string;
  RAISON_SOCIALE: string;
  NOCVI_EVV: string;
  /** Zone viticole de l'apporteur (CMB_ZONE_VITICOLE). */
  IDZONE_VITICOLE: number;
  /** Colonne « hectos totaux » visible : APPORTEURS.APPORTEUR_PARTIEL. */
  VOLUME_TOTAL_VISIBLE: boolean;
  lignes: Sv8Volume[];
}

/** Ligne saisie dans la grille SV8 (Table_Req_Table_SV8_VOLUME) : VOLUME → HLPRO, VOLUME_TOTAL → HLTOTAUX. */
export interface SaisieLigneSv8 {
  IDSV8_VOLUME?: ValeurEntiere;
  IDAPPORTEURS: ValeurEntiere;
  CAMPAGNE: ValeurEntiere;
  IDSV8_PRODUIT?: ValeurEntiere;
  IDZONE_VITICOLE?: ValeurEntiere;
  HLPRO?: ValeurDecimale;
  TAUX?: ValeurDecimale;
  ALCLIV?: ValeurDecimale;
  HLTOTAUX?: ValeurDecimale;
}

const introuvable = (id: string): BusinessError => new BusinessError('not_found', `SV8_VOLUME ${id} introuvable`);

/**
 * Fenêtre interne ZI_DR_SV8, détail SV8 (docs/origine/zi_dr_sv8.md) :
 * - AFFICHE_DETAIL_SV8 : lignes SV8 de l'apporteur sur la campagne, triées par produit ; sans ligne et avec une zone,
 *   réinitialisation silencieuse (RAZ_SV8_APPORTEUR(…, Vrai, …)).
 * - CMB_ZONE_VITICOLE (sélection) : la zone de l'apporteur est modifiée (hmodifie), puis RAZ_SV8_APPORTEUR avec la
 *   question « Confirmez-vous la réinitialisation du SV8 sur la zone : … pour la campagne : … ? ».
 * - Événement 20 de la grille SV8 : HEnregistre de la ligne ; ALCLIV = Arrondi(VOLUME * TAUX, 2) si TAUX <> 0.
 * - MAJ_TAUX_SV8 : taux de SV8_ZONE_VITICOLE_PRODUIT au choix du produit ou de la zone.
 * - Supp_SV8 : la question « Confirmez-vous la suppression de la ligne : … ? » ne retire que la ligne de la grille
 *   (l'écriture en base est en commentaire à l'origine) : aucune opération serveur.
 */
@Injectable()
export class SaisieSv8Service {
  constructor(
    private readonly sv8: Sv8VolumeRepository,
    private readonly apporteurs: ApporteursRepository,
    private readonly referentiel: ReferentielSaisiePort,
    private readonly transaction: TransactionPort,
  ) {}

  private async lignesDe(idApporteur: number, campagne: number): Promise<Sv8Volume[]> {
    const lignes = (await this.sv8.findAll()).filter((l) => entier(l.IDAPPORTEURS) === idApporteur && entier(l.CAMPAGNE) === campagne);
    return [...lignes].sort((a, b) => comparer(entier(a.IDSV8_PRODUIT), entier(b.IDSV8_PRODUIT)));
  }

  /** AFFICHE_DETAIL_SV8(nIDAPPORTEURS, nCampagne, bInitialiseSV8_Si_Inexistant = Vrai) : appelé par « Voir ». */
  async voir(idApporteur: number, campagne: number): Promise<DetailSv8> {
    const zone = entier((await this.apporteurs.findOne(String(idApporteur)))?.IDZONE_VITICOLE);
    if (initialisationSv8Requise((await this.lignesDe(idApporteur, campagne)).length, zone, true)) {
      await this.reinitialiser(idApporteur, campagne);
    }
    return this.voirSansInitialiser(idApporteur, campagne);
  }

  /** RAZ_SV8_APPORTEUR, après la question éventuelle : lignes supprimées puis une par produit de la zone de l'apporteur. */
  private async reinitialiser(idApporteur: number, campagne: number): Promise<void> {
    const zone = entier((await this.apporteurs.findOne(String(idApporteur)))?.IDZONE_VITICOLE);
    if (!reinitialisationPossible(zone)) return;
    const produits = await this.referentiel.produitsDeZone(zone);
    await this.transaction.executer(async () => {
      for (const ligne of await this.lignesDe(idApporteur, campagne)) await ecrireDansLeDepot(() => this.sv8.remove(String(entier(ligne.IDSV8_VOLUME))));
      for (const ligne of lignesReinitialisees(campagne, idApporteur, produits)) await ecrireDansLeDepot(() => this.sv8.create(ligne));
    });
  }

  /**
   * CMB_ZONE_VITICOLE › Sélection d'une ligne : SI zone > 0, APPORTEURS.IDZONE_VITICOLE = zone (écrit avant la question,
   * comme à l'origine), puis RAZ_SV8_APPORTEUR(…, bSilencieux = Faux) : 409 avec la question tant que `confirme` est faux.
   */
  async changerZone(idApporteur: number, campagne: number, idZone: number, confirme: boolean): Promise<DetailSv8> {
    if (idZone <= 0) return this.voirSansInitialiser(idApporteur, campagne);
    const apporteur = await this.apporteurs.findOne(String(idApporteur));
    if (apporteur) await this.apporteurs.update(String(idApporteur), { IDZONE_VITICOLE: idZone });
    // RAZ_SV8_APPORTEUR relit l'apporteur : introuvable, sa zone vaut 0 et rien n'est réinitialisé.
    if (!apporteur) return this.voirSansInitialiser(idApporteur, campagne);
    exigerConfirmation(confirme, questionReinitialisationSv8(await this.referentiel.libelleZone(idZone), campagne));
    await this.reinitialiser(idApporteur, campagne);
    return this.voirSansInitialiser(idApporteur, campagne);
  }

  /** AFFICHE_DETAIL_SV8(…, bInitialiseSV8_Si_Inexistant = Faux), appelé à la fin de RAZ_SV8_APPORTEUR. */
  private async voirSansInitialiser(idApporteur: number, campagne: number): Promise<DetailSv8> {
    const apporteur = await this.apporteurs.findOne(String(idApporteur));
    return {
      IDAPPORTEURS: idApporteur,
      CAMPAGNE: campagne,
      CODE_APPORTEUR: apporteur?.CODE_APPORTEUR ?? '',
      RAISON_SOCIALE: apporteur?.RAISON_SOCIALE ?? '',
      NOCVI_EVV: apporteur?.NOCVI_EVV ?? '',
      IDZONE_VITICOLE: entier(apporteur?.IDZONE_VITICOLE),
      VOLUME_TOTAL_VISIBLE: apporteur?.APPORTEUR_PARTIEL === true,
      lignes: await this.lignesDe(idApporteur, campagne),
    };
  }

  /** Événement 20 de la grille SV8 : HEnregistre(SV8_VOLUME) ; la ligne absente n'est pas écrite (« si pas htrouve … retour »). */
  async enregistrerLigne(saisie: SaisieLigneSv8): Promise<Sv8Volume> {
    const id = entier(saisie.IDSV8_VOLUME);
    if (id > 0 && !(await this.sv8.findOne(String(id)))) throw introuvable(String(id));
    const valeurs = {
      IDSV8_PRODUIT: entier(saisie.IDSV8_PRODUIT),
      IDZONE_VITICOLE: entier(saisie.IDZONE_VITICOLE),
      HLPRO: saisie.HLPRO,
      TAUX: saisie.TAUX,
      ALCLIV: alcoolALivrer(saisie.HLPRO, saisie.TAUX, saisie.ALCLIV),
      HLTOTAUX: saisie.HLTOTAUX,
    } as unknown as Partial<Sv8Volume>;
    // [COM-R11] HEnregistre(SV8_VOLUME) refusé → message « [22] » (domain/rules/echec-enregistrement.ts).
    if (id === 0) return ecrireDansLeDepot(() => this.sv8.create({ ...valeurs, CAMPAGNE: entier(saisie.CAMPAGNE), IDAPPORTEURS: entier(saisie.IDAPPORTEURS) }));
    const modifiee = await ecrireDansLeDepot(() => this.sv8.update(String(id), valeurs));
    if (!modifiee) throw introuvable(String(id));
    return modifiee;
  }

  /** MAJ_TAUX_SV8 : taux de la ligne au choix du produit ou de la zone, et l'alcool à livrer recalculé si le taux n'est pas nul. */
  async taux(
    idZone: number,
    idProduit: number,
    volume: ValeurDecimale,
    tauxActuel: ValeurDecimale,
    alcoolActuel: ValeurDecimale,
  ): Promise<{ TAUX: ValeurDecimale; ALCLIV: ValeurDecimale }> {
    const trouve = idZone > 0 && idProduit > 0 ? await this.referentiel.taux(idZone, idProduit) : undefined;
    const taux = tauxDeLaLigne(idZone, idProduit, trouve, tauxActuel);
    const recalcule = idZone > 0 && idProduit > 0 && !estNul(taux);
    return { TAUX: taux, ALCLIV: recalcule ? alcoolALivrer(volume, taux, alcoolActuel) : alcoolActuel };
  }
}
