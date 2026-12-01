import { BusinessError } from '../../../../core/errors/business-error';

/*
 * [COM-R11] ZI_DR_SV8 › Voir (docs/specs/zi_dr_sv8.md l. 102) : si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier)
 * → le message « [22] » est affiché. Écritures concernées à l'origine : HEnregistre(SV8_VOLUME) de VALIDE_SAISIE_DR
 * (docs/origine/zi_dr_sv8.md l. 746) et de l'Événement 20 de la grille SV8 (l. 871). Décision DECISIONS.md l. 1833-1837
 * (option b) : refus 400 « [22] », catégorie invalid, sur un échec d'écriture de DECLARATION_RECOLTE, SV8_VOLUME ou
 * BASE_PAIEMENT_COLLECTE ; ce texte n'est écrit nulle part ailleurs dans le module.
 */

/** [COM-R11] texte du message 22 non fourni, à remplacer à réception de l'export des messages. */
export const MESSAGE_ECHEC_ENREGISTREMENT = '[22]';

/**
 * [COM-R11] Échec d'écriture du dépôt (PAS HEnregistre) : un refus de la base, que le dépôt traduit en erreur de saisie
 * (core/persistence/refus-base.ts), devient le message d'origine « [22] ». Toute autre erreur (introuvable, structure
 * absente, panne) est rendue inchangée.
 */
export function echecEnregistrement(erreur: unknown): unknown {
  if (erreur instanceof BusinessError && erreur.category === 'invalid') return new BusinessError('invalid', MESSAGE_ECHEC_ENREGISTREMENT);
  return erreur;
}
