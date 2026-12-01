import { z } from 'zod';

/** Identifiant d'une ligne choisie : entier strictement positif. */
const identifiant = z.coerce.number().int().positive();

/** Interrupteur + Oui / Non (SC_<critère>.Int_Sel, .Sel_Oui_Non) ; absent : inactif. */
const critereOuiNon = z.object({ actif: z.boolean().default(false), oui: z.boolean().default(true) }).prefault({});

/**
 * Sélecteur « Tous / Dans la sélection » : à l'origine, « Dans la sélection » n'existe qu'avec des lignes choisies
 * (BTN_Selection, fen_sr_apporteurs.md l. 1514-1518) ; une liste vide est donc refusée.
 */
const SELECTION_SANS_LIGNE = { message: '« Dans la sélection » demande au moins un identifiant choisi', path: ['identifiants'] };
const avecLignes = (choix: { dansLaSelection: boolean; identifiants: number[] }): boolean => !choix.dansLaSelection || choix.identifiants.length > 0;

const choixDeLignes = z
  .object({
    actif: z.boolean().default(false),
    dansLaSelection: z.boolean().default(false),
    identifiants: z.array(identifiant).default([]),
  })
  .refine(avecLignes, SELECTION_SANS_LIGNE)
  .prefault({});

const choixApporteurs = z
  .object({ dansLaSelection: z.boolean().default(false), identifiants: z.array(identifiant).default([]) })
  .refine(avecLignes, SELECTION_SANS_LIGNE)
  .prefault({});

/** Corps de `POST /api/apporteurs/selection-rapide` et `…/valider` : état de l'écran Sélection rapide %1. */
export const SelectionRapideSchema = z.object({
  ensemble1: z
    .object({
      actif: z.boolean().default(false),
      apporteurs: choixApporteurs,
      peutEtreSupprime: critereOuiNon,
      email: z.object({ actif: z.boolean().default(false), choix: z.number().int().default(-1) }).prefault({}),
    })
    .prefault({}),
  ensemble2: z.object({ actif: z.boolean().default(false), historiqueParts: choixDeLignes, possedeParts: critereOuiNon }).prefault({}),
  ensemble3: z.object({ actif: z.boolean().default(false), possedeDR: critereOuiNon, possedeSV8: critereOuiNon }).prefault({}),
  ensemble4: z.object({ actif: z.boolean().default(false), apports: choixDeLignes, possedeApportsN1: critereOuiNon }).prefault({}),
  ensemble5: z.object({ actif: z.boolean().default(false), rib: choixDeLignes, possedeRib: critereOuiNon }).prefault({}),
  operateur: z.enum(['ET', 'OU']).default('ET'),
  inverser: z.boolean().default(false),
});
