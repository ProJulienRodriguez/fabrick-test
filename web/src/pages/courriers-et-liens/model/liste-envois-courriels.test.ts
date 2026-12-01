/*
 * Vérification du modèle de la liste des envois de courriels (docs/origine/table_emailing_entete.md).
 * Même convention que fiche-envoi-courriel.test.ts : vérifié par les types ; chaque `verifier…()` lève une
 * erreur au premier cas faux.
 */
import {
  basculerSelection,
  demandeConfirmationSelectionLongue,
  filtrerEnvois,
  MESSAGE_AUCUNE_LIGNE,
  questionSelectionLongue,
  selectionDansLOrdre,
  tonStatut,
  trierEnvois,
} from './liste-envois-courriels';

function egal(titre: string, obtenu: unknown, attendu: unknown): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${titre} : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
  }
}

const LIGNES = [
  { IDEMAILING_ENTETE: 1, DATE: '2026-11-03', HEURE: '16:42:00', LIBELLE: 'Préfactures', OBJETDUMAIL: 'Vos préfactures', STATUTENVOI: 'Envoi échoué' },
  { IDEMAILING_ENTETE: 2, DATE: '2026-11-12', HEURE: '09:30:00', LIBELLE: 'Convocation', OBJETDUMAIL: 'Assemblée', STATUTENVOI: 'Envoi réussi' },
  { IDEMAILING_ENTETE: 3, DATE: '2026-11-12', HEURE: '14:05:00', LIBELLE: 'Relevés', OBJETDUMAIL: 'Relevé', STATUTENVOI: '' },
];

/** [COU-R2] et [COU-R4] : message d'origine mot pour mot */
export function verifierMessageAucuneLigne(): void {
  egal('message', MESSAGE_AUCUNE_LIGNE, 'Aucune ligne sélectionnée dans la liste en cours');
}

/** [COU-R3] : seuil de 1000 inclus */
export function verifierSelectionLongue(): void {
  egal('999', demandeConfirmationSelectionLongue(999), false);
  egal('1000', demandeConfirmationSelectionLongue(1000), true);
  egal('question', questionSelectionLongue(1000), 'Vous avez demandé à passer en modification sur 1000 fiche(s). Cette opération peut être relativement longue.');
}

/** Tri du plus récent au plus ancien */
export function verifierTri(): void {
  egal('tri', trierEnvois(LIGNES).map((l) => l.IDEMAILING_ENTETE), [3, 2, 1]);
  egal('copie', LIGNES.map((l) => l.IDEMAILING_ENTETE), [1, 2, 3]);
}

/** Recherche et puces de statut */
export function verifierFiltres(): void {
  egal('recherche libellé', filtrerEnvois(LIGNES, 'convoc', 'tous').map((l) => l.IDEMAILING_ENTETE), [2]);
  egal('recherche objet', filtrerEnvois(LIGNES, 'préfact', 'tous').map((l) => l.IDEMAILING_ENTETE), [1]);
  egal('envoyés', filtrerEnvois(LIGNES, '', 'envoyes').map((l) => l.IDEMAILING_ENTETE), [2]);
  egal('en attente', filtrerEnvois(LIGNES, '', 'attente').map((l) => l.IDEMAILING_ENTETE), [3]);
  egal('en erreur', filtrerEnvois(LIGNES, '', 'erreur').map((l) => l.IDEMAILING_ENTETE), [1]);
  egal('ton', [tonStatut('Envoi réussi'), tonStatut('Envoi réussi partiellement'), tonStatut('Envoi échoué'), tonStatut('')], ['succes', 'alerte', 'danger', undefined]);
}

/** Sélection : clic seul, Ctrl+clic, ordre de la table */
export function verifierSelection(): void {
  egal('clic', basculerSelection([1, 2], 3, false), [3]);
  egal('ajout', basculerSelection([1], 3, true), [1, 3]);
  egal('retrait', basculerSelection([1, 3], 3, true), [1]);
  egal('ordre', selectionDansLOrdre(LIGNES, [3, 1], (l) => l.IDEMAILING_ENTETE), [1, 3]);
}
