import { z } from 'zod';

/** Cellule saisie dans la table de l'écran : texte (nombre accepté, converti en texte), vide par défaut. */
const cellule = z
  .union([z.string(), z.number()])
  .optional()
  .transform((valeur) => (valeur === undefined ? '' : String(valeur)));

/** Ligne de Table_Contact (colonnes de Importation des contacts). */
export const LigneContactImportSchema = z.object({
  code: cellule,
  nom: cellule,
  prenom: cellule,
  tel1: cellule,
  tel2: cellule,
  telPortable: cellule,
  email: cellule,
  fonction: cellule,
  adresse1: cellule,
  adresse2: cellule,
  codePostal: cellule,
  ville: cellule,
  observation: cellule,
  matricule: cellule,
  invitationAG: cellule,
});

/** Saisie de « Importation des contacts » : nom du fichier choisi et lignes de la table ; plafond de lignes technique. */
export const SaisieImportContactsSchema = z.object({
  nomFichier: z.string().max(260).default(''),
  lignes: z.array(LigneContactImportSchema).max(50000).default([]),
});

/** Réponse à la question d'origine (lue par estConfirme, core/confirmation.ts). */
const confirme = z.union([z.boolean(), z.literal(1), z.literal(0), z.literal('1'), z.literal('0'), z.literal('true'), z.literal('false')]).optional();

/** « Valider » : la saisie, plus la confirmation de la question d'origine. */
export const ImportContactsSchema = SaisieImportContactsSchema.extend({ confirme });

/** « Valider » d'un import sans saisie transmise : la confirmation seule. */
export const ConfirmationImportSchema = z.object({ confirme });
