import { Inject, Injectable } from '@nestjs/common';
import { exigerConfirmation } from '../../../core/confirmation';
import { BusinessError } from '../../../core/errors/business-error';
import { TransactionPort } from '../../../core/persistence/unite-de-travail';
import { VerrouPort } from '../../../core/persistence/verrou';
import { NumerotationPort, ParametresPort } from '../../../core/socle/ports-du-socle';
import type { FacturesEntetes } from '../domain/factures-entetes';
import type { PrefactureAFacturer } from '../domain/prefacture-a-facturer';
import { nomVerrouPrefacture, prefactureChargee, rejetsDeChargement } from '../domain/rules/chargement-prefacture';
import { controlerPrefacture, etatDesFeux, type EtatPrefacture, type Feu, type TypesPrefacture } from '../domain/rules/controle-prefacture';
import { exigerFeuxPourFacturation } from '../domain/rules/feux-facturation';
import { COMPTEUR_FACTURES, numeroDejaUtilise, numeroFacture, PARAMETRE_PREFIXE_FACTURE, prefixeParCampagne } from '../domain/rules/numero-facture';
import { questionPassageEnFactures, rejetsDePrefacture, verifierAucunRejet, verifierSelectionNonVide } from '../domain/rules/passage-en-factures';
import { FacturesEntetesRepository } from './ports/factures-entetes.repository';
import { PrefacturesLecturePort } from './ports/prefactures-lecture.port';
import { MESSAGE_TYPES_PREFACTURE_INCONNUS, TYPES_PREFACTURE } from './types-prefacture';

/** Préfacture saisie dans la fiche (Fiche préfacture ou Génération des préfactures), à contrôler. */
export interface PrefactureSaisie extends PrefactureAFacturer {
  /** MaFacture_Entete:IDFACTURES_ENTETES : > 0 si la facture est chargée dans la fiche (Est_Facture). */
  IDFACTURES_ENTETES: number;
}

/** Résultat de Controle_Prefacture : feux allumés et état (:m_LibEtat). */
export interface ControlePrefacture {
  etat: EtatPrefacture;
  feux: Feu[];
}

/** Sélection du passage en factures (CO-FA-02) : listes vides = toutes les préfactures non facturées de la campagne. */
export interface DemandePassageEnFactures {
  IDPREFACTURES_ENTETES: number[];
  IDAPPORTEURS: number[];
  confirme: boolean;
}

const introuvable = (id: number): BusinessError => new BusinessError('not_found', `PREFACTURES_ENTETES ${id} introuvable`);

/**
 * Facturation des préfactures (CONTRAT.md du module).
 * Règles d'origine (Cl_Prefacture_Entete, Cl_Facture_entete, Etats.Lance_Edition_CasParticulier_ApresSelection) :
 * - [COM-R294] à [COM-R303] Controle_Prefacture : domain/rules/controle-prefacture.ts ;
 * - [FR-R6] Edition_facture : SI PAS Controle_Feux(Faux, Faux) → arrêt (domain/rules/feux-facturation.ts) ;
 * - Genere_Facture / Valide_Facture / Genere_Num_Facture : facture créée dans une transaction, numéro tiré de
 *   COMPTEURS.COMPTEUR_FACTURES (port « numérotation » du cœur), préfixe de campagne selon le paramètre
 *   « Comptabilité[Préférences] » / « Prefixe_Fact » (port « paramètres » du cœur : [COM-R3] [COM-R4] [COM-R5] y sont
 *   appliquées par Parametre_Lit, src/core/socle/parametre-lit.ts) ;
 * - [COM-R202] à [COM-R206] passage en lot « CO-FA-02 » : domain/rules/passage-en-factures.ts ;
 * - [COM-R41] MonRejet:RejetFin (état des rejets) : domain/rules/passage-en-factures.ts ;
 * - [COM-R304] Charge_Prefacture avec blocage (passage en lot) : domain/rules/chargement-prefacture.ts, verrou nommé
 *   commun du cœur (VerrouPort) ; [COM-R305] préfacture introuvable : 404.
 * Déduction : Genere_Facture recalcule et réenregistre la préfacture (Calcule_Prefacture, Valide_Prefacture) avant de
 * créer la facture ; une préfacture enregistrée dont l'éclaté TVA est à jour ([COM-R299]) donne les mêmes montants :
 * la cible ne réécrit pas PREFACTURES_* (tables d'autres lots) et crée seulement FACTURES_ENTETES.
 */
@Injectable()
export class FacturationService {
  constructor(
    private readonly factures: FacturesEntetesRepository,
    private readonly lecture: PrefacturesLecturePort,
    private readonly numerotation: NumerotationPort,
    private readonly parametres: ParametresPort,
    private readonly transaction: TransactionPort,
    @Inject(TYPES_PREFACTURE) private readonly types: TypesPrefacture | null,
    /** Verrou nommé commun du cœur : blocage de Charge_Prefacture ([COM-R304]). */
    private readonly verrou: VerrouPort,
  ) {}

  /** Controle_Prefacture d'une préfacture saisie (feux de la fiche : Actualiser, Btn_Detail, Actualiser la TVA). */
  async controler(saisie: PrefactureSaisie): Promise<ControlePrefacture> {
    const factureEnBase = saisie.IDPREFACTURES_ENTETES >= 1 && (await this.factureDe(saisie.IDPREFACTURES_ENTETES)) !== undefined;
    const feux = await this.feux(saisie, saisie.IDFACTURES_ENTETES > 0, factureEnBase);
    return { etat: etatDesFeux(feux), feux };
  }

  /**
   * « Edition facture » de la fiche préfacture : Controle_Prefacture, [FR-R6] Controle_Feux(Faux, Faux), puis
   * Genere_Facture. Une préfacture déjà facturée garde sa facture (Genere_Facture ne crée rien).
   */
  async generer(idPrefacture: number, avertissementsConfirmes: boolean): Promise<FacturesEntetes> {
    const prefacture = await this.lecture.prefacture(idPrefacture);
    if (!prefacture) throw introuvable(idPrefacture);
    const facture = await this.factureDe(idPrefacture);
    exigerFeuxPourFacturation(await this.feux(prefacture, facture !== undefined, facture !== undefined), avertissementsConfirmes);
    if (facture) return facture;
    return this.transaction.executer(() => this.genererFacture(prefacture));
  }

  /** Passage en factures « CO-FA-02 » des préfactures non facturées de la campagne en cours. */
  async passerEnFactures(demande: DemandePassageEnFactures): Promise<FacturesEntetes[]> {
    const campagne = (await this.lecture.campagneEnCours()) ?? 0;
    const prefactures = await this.lecture.prefacturesNonFacturees({
      campagne,
      idsPrefactures: demande.IDPREFACTURES_ENTETES,
      idsApporteurs: demande.IDAPPORTEURS,
    });
    verifierSelectionNonVide(prefactures);
    exigerConfirmation(demande.confirme, questionPassageEnFactures(prefactures));
    // POUR TOUT Req_PREFACTURES_ENTETES DepuisFin : chaque préfacture est chargée (avec blocage) et contrôlée.
    const aTraiter = [...prefactures].reverse();
    const verrous: string[] = [];
    try {
      const rejets: string[] = [];
      for (const prefacture of aTraiter) rejets.push(...(await this.chargerEtControler(prefacture, verrous)));
      // [COM-R41] [COM-R205] MonRejet:RejetFin puis « Présence d'anomalie(s)… » : rien n'est facturé.
      verifierAucunRejet(rejets);
      // Genere_Facture(Faux) pour chacune : une transaction par préfacture, comme à l'origine.
      const creees: FacturesEntetes[] = [];
      for (const prefacture of aTraiter) creees.push(await this.transaction.executer(() => this.genererFacture(prefacture)));
      return creees;
    } finally {
      for (const nom of verrous) await this.verrou.liberer(nom);
    }
  }

  /**
   * Charge_Prefacture(nIDPREFACTURES_ENTETES) avec bBloqueOp = Vrai ([COM-R304], verrou commun du cœur), puis
   * Controle_Feux(Vrai) : rejets [COM-R203] [COM-R204]. Le verrou obtenu est noté pour être rendu en fin de traitement.
   */
  private async chargerEtControler(prefacture: PrefactureAFacturer, verrous: string[]): Promise<string[]> {
    const nom = nomVerrouPrefacture(prefacture.IDPREFACTURES_ENTETES);
    const verrouObtenu = await this.verrou.prendre(nom);
    if (verrouObtenu) verrous.push(nom);
    // La préfacture vient de la sélection (Req_PREFACTURES_ENTETES) : elle est trouvée.
    if (!prefactureChargee(true, verrouObtenu, true)) return rejetsDeChargement(prefacture.NUM_PREFACTURE, false);
    const facturee = (await this.factureDe(prefacture.IDPREFACTURES_ENTETES)) !== undefined;
    return rejetsDePrefacture(prefacture.NUM_PREFACTURE, await this.feux(prefacture, facturee, facturee), facturee);
  }

  /**
   * Genere_Facture (dans la transaction) : la préfacture est recontrôlée (facturée entre-temps par un autre poste :
   * [COM-R303]), puis Valide_Facture crée FACTURES_ENTETES (numéro, DATE_FACTURE = DATE_PREFACTURE).
   */
  private async genererFacture(prefacture: PrefactureAFacturer): Promise<FacturesEntetes> {
    const factureEnBase = (await this.factureDe(prefacture.IDPREFACTURES_ENTETES)) !== undefined;
    exigerFeuxPourFacturation(await this.feux(prefacture, false, factureEnBase), true);
    return this.factures.create({
      IDPREFACTURES_ENTETES: prefacture.IDPREFACTURES_ENTETES,
      NUM_FACTURE: await this.numeroSuivant(prefacture.CAMPAGNE),
      DATE_FACTURE: prefacture.DATE_PREFACTURE,
    });
  }

  /** Genere_Num_Facture : compteur suivant tant que le numéro est déjà porté par une facture. */
  private async numeroSuivant(campagne: number): Promise<string> {
    const avecPrefixe = prefixeParCampagne(await this.parametres.lire(PARAMETRE_PREFIXE_FACTURE.famille, PARAMETRE_PREFIXE_FACTURE.clef));
    const existants = (await this.factures.findAll()).map((f) => String(f.NUM_FACTURE ?? ''));
    let numero = numeroFacture(await this.numerotation.suivant(COMPTEUR_FACTURES), campagne, avecPrefixe);
    while (numeroDejaUtilise(numero, existants)) {
      numero = numeroFacture(await this.numerotation.suivant(COMPTEUR_FACTURES), campagne, avecPrefixe);
    }
    return numero;
  }

  /** Controle_Prefacture avec ses lectures (TVA_TAUX) ; sans les constantes de type, contrôle impossible (501). */
  private async feux(prefacture: PrefactureAFacturer, estFacture: boolean, factureEnBase: boolean): Promise<Feu[]> {
    if (!this.types) throw new BusinessError('not_implemented', MESSAGE_TYPES_PREFACTURE_INCONNUS);
    const tauxEnVigueur = await this.lecture.tauxEnVigueur(prefacture.detailsTva.map((d) => d.IDTVA_TAUX));
    return controlerPrefacture(prefacture, { types: this.types, tauxEnVigueur, estFacture, factureEnBase });
  }

  /** HLitRecherchePremier(FACTURES_ENTETES, IDPREFACTURES_ENTETES, id). */
  private async factureDe(idPrefacture: number): Promise<FacturesEntetes | undefined> {
    return (await this.factures.findAll()).find((f) => Number(f.IDPREFACTURES_ENTETES) === idPrefacture);
  }
}
