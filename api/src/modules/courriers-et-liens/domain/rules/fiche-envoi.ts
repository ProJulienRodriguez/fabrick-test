import { BusinessError } from '../../../../core/errors/business-error';
import { sansEspace } from './texte-wlangage';

/*
 * Fiche envoi de courriel (Fiche envoi de courriel) : contrôle de la fiche avant enregistrement (OK (F5),
 * Nouveau (Ins.)). Source : docs/origine/fiche_emailing_entete.md, Controle_Fiche_Local (l. 781-784), qui appelle
 * gclFiche:Controle_Champ_Obligatoire_Unitaire(DATE) ; message de Controle_Champ_Obligatoire
 * (docs/origine/procedures-3.md l. 2744 : Erreur(::sModule, "Saisie de la fiche incorrecte.", "Les champs * sont obligatoires.")).
 */

/** Message d'origine (deux paramètres d'Erreur, affichés sur deux lignes). */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte.\nLes champs * sont obligatoires.';

/** Controle_Fiche_Local : la date (« * Date : ») est obligatoire ; vide ou seulement des espaces = manquante. */
export function verifierDateRenseignee(date: unknown): void {
  if (sansEspace(date) === '') throw new BusinessError('invalid', MESSAGE_CHAMPS_OBLIGATOIRES);
}
