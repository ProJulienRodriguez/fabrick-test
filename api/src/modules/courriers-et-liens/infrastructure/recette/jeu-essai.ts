import type { EmailingEntete } from '../../domain/emailing-entete';

/*
 * Copie en mémoire des envois de courriels de database/jeu-essai/courriers-et-liens.sql (table EMAILING_ENTETE),
 * amorcée au démarrage de l'API sans base, pour que la liste des envois montre les mêmes lignes qu'en recette avec
 * base. Données fictives. Les pièces jointes binaires (bytea) ne sont pas reprises : la liste ne les affiche pas.
 */
export const ENVOIS_JEU_ESSAI: readonly EmailingEntete[] = [
  {
    IDEMAILING_ENTETE: 100,
    DATE: '2026-11-02',
    HEURE: '09:30:00',
    LIBELLE: 'Relevé des apports 11/2026',
    OBJETDUMAIL: 'Votre relevé des apports',
    CORPSDUMAIL: 'Bonjour, veuillez trouver ci-joint votre relevé des apports.',
    DEMANDEACCUSEDELECTURE: true,
    PIECEJOINTE_COMPLEMENTAIRE_NOM: 'Notice.pdf',
  },
  {
    IDEMAILING_ENTETE: 101,
    DATE: '2026-11-15',
    HEURE: '14:00:00',
    LIBELLE: 'Convocation assemblée',
    OBJETDUMAIL: 'Convocation',
    CORPSDUMAIL: "Bonjour, vous êtes convoqué à l'assemblée générale.",
    DEMANDEACCUSEDELECTURE: false,
  },
  {
    IDEMAILING_ENTETE: 102,
    DATE: '2026-10-05',
    HEURE: '10:00:00',
    LIBELLE: 'Information producteur',
    OBJETDUMAIL: 'Information',
    CORPSDUMAIL: 'Bonjour.',
    DEMANDEACCUSEDELECTURE: false,
    STATUTENVOI: 'Envoi réussi partiellement',
  },
  // Envois anciens sans ligne de détail : la dernière ligne de la liste, supprimable (« Supprimer (Suppr) »).
  ...[103, 104, 105].map(
    (id, rang): EmailingEntete => ({
      IDEMAILING_ENTETE: id,
      DATE: `2000-01-0${rang + 3}`,
      HEURE: '08:00:00',
      LIBELLE: `Envoi d'essai ancien n° ${rang + 1}`,
      OBJETDUMAIL: 'Essai',
      CORPSDUMAIL: "Bonjour, envoi d'essai sans destinataire.",
      DEMANDEACCUSEDELECTURE: false,
    }),
  ),
];
