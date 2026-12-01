import { Injectable } from '@nestjs/common';
import {
  apporteursChoisis,
  apporteursDesLignes,
  appliquerEnsembles,
  chercherDansSelection,
  filtrerEmail,
  filtrerPeutEtreSupprime,
  libelleEnsemble,
  libelleTotal,
  verifierSelectionNonVide,
} from '../domain/rules/selection-rapide';
import type {
  CompteurEnsemble,
  CritereOuiNon,
  Ensemble1,
  Ensemble2,
  Ensemble3,
  Ensemble4,
  Ensemble5,
  EtatSelectionRapide,
  ResultatSelectionRapide,
} from '../domain/selection-rapide';
import { SelectionRapideSourcesPort } from './ports/selection-rapide-sources.port';

/** Lectures partagées par un calcul : la campagne en cours n'est lue qu'une fois. */
class Contexte {
  private campagne?: Promise<number>;

  constructor(
    readonly sources: SelectionRapideSourcesPort,
    readonly tous: readonly number[],
  ) {}

  campagneEnCours(): Promise<number> {
    this.campagne ??= this.sources.campagneEnCours();
    return this.campagne;
  }
}

/** CHERCHE_DANS_SELECTION IN / NOT IN d'un critère Oui / Non actif ; inactif : sélection inchangée. */
async function critere(selection: number[], choix: CritereOuiNon, lire: () => Promise<number[]>): Promise<number[]> {
  if (!choix.actif) return selection;
  return chercherDansSelection(selection, await lire(), choix.oui);
}

/**
 * Sélection rapide des apporteurs (Sélection rapide %1) : « Simulation » (Simuler) et « Valider » (RAD_VALIDE).
 *
 * Règles d'origine (docs/origine/fen_sr_apporteurs.md), traduites dans domain/rules/selection-rapide.ts :
 * - Calcule_Ensembles l. 595-931 : ensembles 1 à 5 et leurs critères ;
 * - Appliquer_Ensembles l. 438-508 : combinaison ET / OU, sans ensemble tous les apporteurs d'identifiant > 0,
 *   inversion, Lib_Total ;
 * - Applique_Filtre_A_Liste l. 367-378 : « Valider » sans apporteur retenu → « Aucun enregistrement ne correspond à
 *   cette sélection. ».
 * Non traduit ici :
 * - ensemble 10 « Compléments » (Calcule_Ensemble_Champs_Complementaires, l. 921-928) : service du socle (DEC-29) ;
 * - Gere_cocheOnglet, Sablier, ToastSupprimeTout, ouverture de la liste filtrée (ExécuteTraitement de RAD_AFFICHE) :
 *   comportements de l'écran.
 */
@Injectable()
export class SelectionRapideService {
  constructor(private readonly sources: SelectionRapideSourcesPort) {}

  /** Genere_Selection (Simuler) : identifiants retenus, total et compteurs des ensembles actifs. */
  async simuler(etat: EtatSelectionRapide): Promise<ResultatSelectionRapide> {
    const tous = await this.sources.apporteurs();
    const contexte = new Contexte(this.sources, tous);
    const calculs: Array<[CompteurEnsemble['ensemble'], { actif: boolean }, () => Promise<number[]>]> = [
      [1, etat.ensemble1, () => this.ensemble1(contexte, etat.ensemble1)],
      [2, etat.ensemble2, () => this.ensemble2(contexte, etat.ensemble2)],
      [3, etat.ensemble3, () => this.ensemble3(contexte, etat.ensemble3)],
      [4, etat.ensemble4, () => this.ensemble4(contexte, etat.ensemble4)],
      [5, etat.ensemble5, () => this.ensemble5(contexte, etat.ensemble5)],
    ];
    const ensembles: number[][] = [];
    const compteurs: CompteurEnsemble[] = [];
    for (const [numero, ensemble, calculer] of calculs) {
      if (!ensemble.actif) continue;
      const membres = await calculer();
      ensembles.push(membres);
      compteurs.push({ ensemble: numero, selectionnes: membres.length, total: tous.length, libelle: libelleEnsemble(membres.length, tous.length) });
    }
    const identifiants = appliquerEnsembles(ensembles, etat.operateur, tous, etat.inverser);
    return {
      identifiants,
      selectionnes: identifiants.length,
      total: tous.length,
      libelleTotal: libelleTotal(identifiants.length, tous.length),
      ensembles: compteurs,
    };
  }

  /** RAD_VALIDE : Genere_Selection puis Applique_Filtre_A_Liste (refus sans apporteur retenu). */
  async valider(etat: EtatSelectionRapide): Promise<ResultatSelectionRapide> {
    const resultat = await this.simuler(etat);
    verifierSelectionNonVide(resultat.identifiants);
    return resultat;
  }

  /** Ensemble 1 « Apporteurs » : l. 624-699. */
  private async ensemble1(contexte: Contexte, ensemble: Ensemble1): Promise<number[]> {
    let selection = apporteursChoisis(contexte.tous, ensemble.apporteurs);
    if (ensemble.peutEtreSupprime.actif) {
      selection = filtrerPeutEtreSupprime(selection, await this.sources.apporteursNonSupprimables(), ensemble.peutEtreSupprime.oui);
    }
    if (ensemble.email.actif && (ensemble.email.choix === 1 || ensemble.email.choix === 2)) {
      const fiches = await this.sources.adressesEmail();
      selection = filtrerEmail(selection, fiches, ensemble.email.choix, (adresse) => this.sources.estAdresseEmailValide(adresse));
    }
    return selection;
  }

  /** Ensemble 2 « Historique parts sociales » / « Possède des parts » : l. 705-749 (campagnes <= campagne en cours). */
  private async ensemble2(contexte: Contexte, ensemble: Ensemble2): Promise<number[]> {
    const lignes = ensemble.historiqueParts.actif ? await this.sources.mouvementsDeParts() : [];
    const selection = apporteursDesLignes(contexte.tous, lignes, ensemble.historiqueParts);
    return critere(selection, ensemble.possedeParts, async () => this.sources.apporteursAvecParts(await contexte.campagneEnCours()));
  }

  /** Ensemble 3 « Possède une DR » / « Possède du SV8 » : l. 753-816 (campagne en cours). */
  private async ensemble3(contexte: Contexte, ensemble: Ensemble3): Promise<number[]> {
    const avecDr = await critere([...contexte.tous], ensemble.possedeDR, async () =>
      this.sources.apporteursAvecDeclaration(await contexte.campagneEnCours()),
    );
    return critere(avecDr, ensemble.possedeSV8, async () => this.sources.apporteursAvecSv8(await contexte.campagneEnCours()));
  }

  /** Ensemble 4 « Apports » / « Possède des apports n-1 » : l. 821-864 (campagne en cours - 1). */
  private async ensemble4(contexte: Contexte, ensemble: Ensemble4): Promise<number[]> {
    const lignes = ensemble.apports.actif ? await this.sources.apports() : [];
    const selection = apporteursDesLignes(contexte.tous, lignes, ensemble.apports);
    return critere(selection, ensemble.possedeApportsN1, async () => this.sources.apporteursAvecApports((await contexte.campagneEnCours()) - 1));
  }

  /** Ensemble 5 « RIB » / « Possède des RIB » : l. 871-908 (CCCAVET4, table du lot). */
  private async ensemble5(contexte: Contexte, ensemble: Ensemble5): Promise<number[]> {
    const ribs = ensemble.rib.actif || ensemble.possedeRib.actif ? await this.sources.ribs() : [];
    const selection = apporteursDesLignes(contexte.tous, ribs, ensemble.rib);
    return critere(selection, ensemble.possedeRib, async () => ribs.map((ligne) => ligne.idApporteur));
  }
}
