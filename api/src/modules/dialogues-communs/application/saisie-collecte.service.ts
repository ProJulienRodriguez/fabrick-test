import { Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import type { BasePaiementCollecte } from '../domain/base-paiement-collecte';
import { lignesCollecteSaisie, type LigneCollecteSaisie } from '../domain/rules/affichage-collecte';
import type { FiltreSaisieEnMasse } from '../domain/rules/affichage-dr';
import { montantCollecte } from '../domain/rules/calculs-saisie';
import { campagneRetenue, campagneRetireLaLigne, verifierCampagneSaisie } from '../domain/rules/campagne-saisie';
import { questionSuppressionCollecte } from '../domain/rules/confirmations';
import { versEchelle, type ValeurDecimale } from '../domain/rules/decimal';
import { entier, type ValeurEntiere } from '../domain/rules/valeurs';
import { ecrireDansLeDepot } from './ecriture-du-depot';
import { ApporteursRepository } from './ports/apporteurs.repository';
import { BasePaiementCollecteRepository } from './ports/base-paiement-collecte.repository';
import { ReferentielSaisiePort } from './ports/referentiel-saisie.port';

/** Ligne saisie dans la grille ZI_COLLECTE (Table_Req_Table_BASE_PAIEMENT_COLLECTE). */
export interface SaisieCollecte {
  IDBASE_PAIEMENT_COLLECTE?: ValeurEntiere;
  IDAPPORTEURS: ValeurEntiere;
  CAMPAGNE: ValeurEntiere;
  ALCOOL?: ValeurDecimale;
  TARIF?: ValeurDecimale;
  MONTANT?: ValeurDecimale;
}

const introuvable = (id: string): BusinessError => new BusinessError('not_found', `BASE_PAIEMENT_COLLECTE ${id} introuvable`);

/**
 * Fenêtre interne ZI_COLLECTE (saisie en masse de la collecte, ouverte par Collecte).
 * Règles d'origine (docs/origine/zi_collecte.md) :
 * - AFFICHE_COLLECTE : lignes de la grille (domain/rules/affichage-collecte.ts).
 * - Événement 20 : enregistrement de la ligne (HModifie si IDBASE_PAIEMENT_COLLECTE > 0, sinon HAjoute).
 * - ALCOOL / TARIF (sortie) : MONTANT = Arrondi(ALCOOL * TARIF, 2).
 * - CAMPAGNE (entrée / sortie) : campagne non modifiable sur une ligne enregistrée ; 0 retire la ligne ; < 1000 refusée.
 * - Supp_COLLECTE : question « Confirmez-vous la suppression de la ligne de collecte de … campagne : … ? », puis hsupprime.
 * - [COM-R11] écriture de BASE_PAIEMENT_COLLECTE refusée par la base → message « [22] » (domain/rules/echec-enregistrement.ts,
 *   DECISIONS.md l. 1833-1837).
 */
@Injectable()
export class SaisieCollecteService {
  constructor(
    private readonly collectes: BasePaiementCollecteRepository,
    private readonly apporteurs: ApporteursRepository,
    private readonly referentiel: ReferentielSaisiePort,
  ) {}

  async lister(filtre: FiltreSaisieEnMasse): Promise<LigneCollecteSaisie[]> {
    const [apporteurs, collectes] = await Promise.all([this.apporteurs.findAll(), this.collectes.findAll()]);
    const prefactures = [...new Set(collectes.map((c) => entier(c.IDPREFACTURES_ENTETES)).filter((id) => id > 0))];
    const factures = await this.referentiel.numerosFacture(prefactures);
    return lignesCollecteSaisie(apporteurs, collectes, filtre, (id) => factures.get(id) ?? '');
  }

  /** Rend la ligne enregistrée, ou null si la ligne nouvelle a une campagne à 0 (retirée de la grille sans écriture). */
  async enregistrer(saisie: SaisieCollecte): Promise<BasePaiementCollecte | null> {
    const id = entier(saisie.IDBASE_PAIEMENT_COLLECTE);
    const existante = id > 0 ? await this.collectes.findOne(String(id)) : undefined;
    if (id > 0 && !existante) throw introuvable(String(id));
    const campagne = campagneRetenue(existante?.CAMPAGNE, saisie.CAMPAGNE, existante !== undefined);
    if (campagneRetireLaLigne(campagne)) {
      if (existante) await ecrireDansLeDepot(() => this.collectes.remove(String(id)));
      return null;
    }
    verifierCampagneSaisie(campagne);
    const valeurs: Partial<BasePaiementCollecte> = {
      IDAPPORTEURS: entier(saisie.IDAPPORTEURS),
      CAMPAGNE: campagne,
      ALCOOL: saisie.ALCOOL as number,
      TARIF: saisie.TARIF as number,
      MONTANT: this.montantRetenu(saisie, existante) as number,
    };
    if (!existante) return ecrireDansLeDepot(() => this.collectes.create(valeurs));
    const modifiee = await ecrireDansLeDepot(() => this.collectes.update(String(id), valeurs));
    if (!modifiee) throw introuvable(String(id));
    return modifiee;
  }

  /**
   * MONTANT recalculé à la sortie d'ALCOOL ou de TARIF : recalculé pour une ligne nouvelle ou si l'alcool ou le tarif
   * change ; sinon le montant saisi est gardé (déduction : la colonne Montant reste saisissable à l'origine).
   */
  private montantRetenu(saisie: SaisieCollecte, existante: BasePaiementCollecte | undefined): ValeurDecimale {
    const change =
      !existante ||
      saisie.MONTANT === undefined ||
      versEchelle(saisie.ALCOOL) !== versEchelle(existante.ALCOOL) ||
      versEchelle(saisie.TARIF) !== versEchelle(existante.TARIF);
    return change ? montantCollecte(saisie.ALCOOL, saisie.TARIF) : saisie.MONTANT;
  }

  async supprimer(id: string, confirme: boolean): Promise<void> {
    const collecte = await this.collectes.findOne(id);
    if (!collecte) throw introuvable(id);
    const apporteur = await this.apporteurs.findOne(String(entier(collecte.IDAPPORTEURS)));
    exigerConfirmation(confirme, questionSuppressionCollecte(apporteur?.RAISON_SOCIALE, collecte.CAMPAGNE));
    if (!(await ecrireDansLeDepot(() => this.collectes.remove(id)))) throw introuvable(id);
  }
}
