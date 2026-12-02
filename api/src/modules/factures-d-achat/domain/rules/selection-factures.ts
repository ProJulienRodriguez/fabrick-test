import { BusinessError } from '../../../../core/errors/business-error';
import type { FactureSelectionnee } from '../facture-achat';

/*
 * Règles d'origine sur la sélection de Table_Facture_Achat (Traitement factures d'achat, docs/origine/fenachat_traitement_facture.md).
 */

export const MESSAGE_AUCUNE_FACTURE_A_IMPORTER = 'Veuillez sélectionner une facture à importer.';
export const MESSAGE_UNE_SEULE_FACTURE_A_IMPORTER = "Vous ne pouvez importer qu'une facture à la fois.\nVeuillez modifier votre sélection.";

/** Statut appliqué après l'import (Importe_Facture : Enum_Statut_Destinataire_Facture_Achat.fr_e_invoicing_204, « Prise en charge »). */
export const STATUT_PRISE_EN_CHARGE = 'fr_e_invoicing_204';

/**
 * Importer (Clic) l. 2 : SI Table_Facture_Achat.Select() < 0 → « Veuillez sélectionner une facture à importer. » ;
 * l. 6 : SI Table_Facture_Achat.SelectOccurrence() > 1 → « Vous ne pouvez importer qu'une facture à la fois. /
 * Veuillez modifier votre sélection. ». Renvoie l'UUID de la seule facture sélectionnée.
 */
export function factureAImporter(uuids: readonly string[]): string {
  if (uuids.length === 0) throw new BusinessError('invalid', MESSAGE_AUCUNE_FACTURE_A_IMPORTER);
  if (uuids.length > 1) throw new BusinessError('invalid', MESSAGE_UNE_SEULE_FACTURE_A_IMPORTER);
  return uuids[0];
}

/** sNum += [" - "] + NOFAC, puis SansEspace : numéros séparés par « - », sans espace en tête ni en fin. */
function numerosConcatenes(factures: readonly FactureSelectionnee[]): string {
  return factures
    .map((f) => f.numero)
    .reduce((acc, numero) => (acc === '' ? numero : `${acc} - ${numero}`), '')
    .trim();
}

/**
 * Facture_Deplace_Vers_Bannette : seules les factures qui ne sont pas déjà dans la bannette cible sont déplacées
 * (SansEspace(UUID_BANNETTE) <> SansEspace(sUuidBannette)).
 */
export function facturesADeplacer(selection: readonly FactureSelectionnee[], uuidBannette: string): FactureSelectionnee[] {
  return selection.filter((f) => (f.uuidBannette ?? '').trim() !== uuidBannette.trim());
}

/** Toast de Facture_Deplace_Vers_Bannette, seulement si au moins un numéro (SansEspace(sNumFactureDeplace) <> ""). */
export function messageDeplacement(deplacees: readonly FactureSelectionnee[]): string | undefined {
  const numeros = numerosConcatenes(deplacees);
  return numeros === '' ? undefined : `La demande de déplacement des factures ${numeros} a été envoyée.`;
}

/** Toast de Facture_Applique_Statut, seulement si au moins un numéro (SansEspace(sNumFacture) <> ""). */
export function messageApplicationStatut(factures: readonly FactureSelectionnee[]): string | undefined {
  const numeros = numerosConcatenes(factures);
  return numeros === '' ? undefined : `La demande d'application de statut pour les factures ${numeros} a été envoyée.`;
}
