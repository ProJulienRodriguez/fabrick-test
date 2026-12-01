/**
 * Fin de campagne (CONTRAT-LOT.md, `POST /api/societe/fin-de-campagne`) : la demande s'enrichit d'un
 * drapeau à chaque question reçue du serveur, dans l'ordre [COM-R184], [COM-R185], [COM-R186]/[COM-R6],
 * [COM-R187].
 */
export interface DemandeFinDeCampagne {
  IdSocieteSoc?: number;
  confirme?: boolean;
  confirmeIrreversible?: boolean;
  motDePasse?: string;
  confirmeRecalculEngagement?: boolean;
}

/** Drapeau de confirmation que l'interface renvoie après un « Oui ». */
export type ConfirmationFinDeCampagne = 'confirme' | 'confirmeIrreversible' | 'confirmeRecalculEngagement';

/**
 * Réponse du serveur : clôture faite (204), question Oui/Non d'origine (409 `confirmation_requise`)
 * ou demande du mot de passe de niveau (409 `autorisation_requise`). Les refus (400, 404, 409 de
 * l'adaptateur provisoire) sont levés en erreur, avec le message de l'API tel quel.
 */
export type ResultatFinDeCampagne =
  | { statut: 'faite' }
  | { statut: 'confirmation_requise'; drapeau: ConfirmationFinDeCampagne; question: string; detail: string }
  | { statut: 'autorisation_requise'; question: string; detail: string };
