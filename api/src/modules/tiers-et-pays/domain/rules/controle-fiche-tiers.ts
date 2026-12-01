import { BusinessError } from '../../../../core/errors/business-error';
import type { FicheTiers, SaisieFiche, ValeurSaisie } from '../fiches-tiers';

/*
 * Fiche client, Fiche courtier, Fiche fournisseur, Fiche transporteur › OK (F5), Nouveau (Ins.) :
 * contrôle des champs obligatoires avant l'enregistrement (création et modification).
 * Origine : <Fiche>.Controle_Fiche_Local (docs/origine/fiche_clients.md l. 745-749,
 * fiche_courtiers.md l. 715-724, fiche_fournisseurs.md l. 715-724, fiche_transporteurs.md l. 745-749)
 * appelle gclFiche:Controle_Champ_Obligatoire_Unitaire (WCP2_CWDFiche_Sur_Modele,
 * docs/origine/procedures-2.md l. 219-284) ; le message est celui de Controle_Champ_Obligatoire
 * (docs/origine/procedures-3.md l. 1797-1811, règle l. 20). Ces règles d'origine ne portent pas d'identifiant.
 */

/**
 * Message d'origine : Erreur(::sModule, "Saisie de la fiche incorrecte.", "Les champs * sont obligatoires.") ;
 * Erreur affiche chacun de ses paramètres sur sa ligne.
 */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte.\nLes champs * sont obligatoires.';

/** Champs marqués « * » contrôlés par Controle_Fiche_Local, dans l'ordre d'origine. */
export const CHAMPS_OBLIGATOIRES: Readonly<Record<FicheTiers, readonly string[]>> = {
  // Fiche client.Controle_Fiche_Local : CODE (« * Code : »), RAISON_SOCIALE (« * Raison sociale : »).
  clients: ['CODE', 'RAISON_SOCIALE'],
  // Fiche courtier.Controle_Fiche_Local : CODE, RAISON_SOCIALE.
  courtiers: ['CODE', 'RAISON_SOCIALE'],
  // Fiche fournisseur.Controle_Fiche_Local : CODE_FOURNISSEUR, RAISON_SOCIALE.
  fournisseurs: ['CODE_FOURNISSEUR', 'RAISON_SOCIALE'],
  // Fiche transporteur.Controle_Fiche_Local : code, RAISON_SOCIALE.
  transporteurs: ['CODE', 'RAISON_SOCIALE'],
};

/**
 * Controle_Champ_Obligatoire_Unitaire, rubrique texte (hRubTexte) : la saisie manque quand
 * `SansEspace(champ) = ""` (espaces de début et de fin retirés).
 */
export function texteManquant(valeur: ValeurSaisie): boolean {
  if (valeur === null || valeur === undefined) return true;
  return String(valeur).trim() === '';
}

/** Champs obligatoires non renseignés, dans l'ordre d'origine (le premier reçoit la reprise de saisie). */
export function champsManquants(fiche: FicheTiers, saisie: SaisieFiche): string[] {
  return CHAMPS_OBLIGATOIRES[fiche].filter((champ) => texteManquant(saisie[champ]));
}

/** Lève l'erreur de saisie d'origine quand un champ « * » de la fiche n'est pas renseigné. */
export function verifierChampsObligatoires(fiche: FicheTiers, saisie: SaisieFiche): void {
  if (champsManquants(fiche, saisie).length > 0) throw new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES);
}
