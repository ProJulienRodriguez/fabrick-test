import { comparer } from '../../../../core/persistence/lecture';
import type { Apporteurs } from '../apporteurs';
import type { BasePaiementCollecte } from '../base-paiement-collecte';
import type { FiltreSaisieEnMasse } from './affichage-dr';
import { versEchelle, versTexte, type ValeurDecimale } from './decimal';
import { entier, memeIdentifiant } from './valeurs';

/*
 * ZI_COLLECTE.AFFICHE_COLLECTE (docs/origine/zi_collecte.md l. 70-175) : APPORTEURS LEFT JOIN BASE_PAIEMENT_COLLECTE
 * ON IDAPPORTEURS [AND CAMPAGNE = c] LEFT JOIN FACTURES_ENTETES ON IDPREFACTURES_ENTETES, WHERE IDAPPORTEURS = a si un
 * apporteur est reçu (aucun filtre sur EST_INACTIF ici), ORDER BY Raison_sociale ASC, Campagne DESC.
 */

/** Une ligne de la grille Table_Req_Table_BASE_PAIEMENT_COLLECTE. */
export interface LigneCollecteSaisie {
  IDBASE_PAIEMENT_COLLECTE: number;
  IDAPPORTEURS: number;
  CODE_APPORTEUR: string;
  RAISON_SOCIALE: string;
  CAMPAGNE: number;
  ALCOOL: string;
  TARIF: string;
  MONTANT: string;
  /** FACTURES_ENTETES.NUM_FACTURE de la préfacture liée ('' si aucune). */
  FACTURE: string;
}

const decimal = (valeur: ValeurDecimale): string => versTexte(versEchelle(valeur));

/** `numeroFacture` : NUM_FACTURE de la facture d'une préfacture (lecture de FACTURES_ENTETES, hors du lot). */
export function lignesCollecteSaisie(
  apporteurs: readonly Apporteurs[],
  collectes: readonly BasePaiementCollecte[],
  filtre: FiltreSaisieEnMasse,
  numeroFacture: (idPrefacture: number) => string,
): LigneCollecteSaisie[] {
  const retenus = filtre.IDAPPORTEURS === 0 ? apporteurs : apporteurs.filter((a) => entier(a.IDAPPORTEURS) === filtre.IDAPPORTEURS);
  const lignes: Array<{ apporteur: Apporteurs; collecte: BasePaiementCollecte | undefined; campagne: number }> = [];
  for (const apporteur of retenus) {
    const siennes = collectes.filter(
      (c) => memeIdentifiant(c.IDAPPORTEURS, apporteur.IDAPPORTEURS) && (filtre.CAMPAGNE <= 0 || entier(c.CAMPAGNE) === filtre.CAMPAGNE),
    );
    // SI Campagne d'affectation des parts sociales > 0 ET IDBASE_PAIEMENT_COLLECTE = 0 ALORS CAMPAGNE = Campagne d'affectation des parts sociales SINON la campagne lue.
    if (siennes.length === 0) lignes.push({ apporteur, collecte: undefined, campagne: Math.max(filtre.CAMPAGNE, 0) });
    for (const collecte of siennes) lignes.push({ apporteur, collecte, campagne: entier(collecte.CAMPAGNE) });
  }
  return [...lignes]
    .sort((a, b) => comparer(a.apporteur.RAISON_SOCIALE, b.apporteur.RAISON_SOCIALE) || b.campagne - a.campagne)
    .map(({ apporteur, collecte, campagne }) => ({
      IDBASE_PAIEMENT_COLLECTE: entier(collecte?.IDBASE_PAIEMENT_COLLECTE),
      IDAPPORTEURS: entier(apporteur.IDAPPORTEURS),
      CODE_APPORTEUR: apporteur.CODE_APPORTEUR ?? '',
      RAISON_SOCIALE: apporteur.RAISON_SOCIALE ?? '',
      CAMPAGNE: campagne,
      ALCOOL: decimal(collecte?.ALCOOL),
      TARIF: decimal(collecte?.TARIF),
      MONTANT: decimal(collecte?.MONTANT),
      FACTURE: entier(collecte?.IDPREFACTURES_ENTETES) > 0 ? numeroFacture(entier(collecte?.IDPREFACTURES_ENTETES)) : '',
    }));
}
