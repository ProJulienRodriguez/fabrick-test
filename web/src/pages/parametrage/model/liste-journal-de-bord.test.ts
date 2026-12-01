/*
 * Vérification du modèle de la liste du journal de bord (docs/origine/fen_listejournaldebord.md,
 * Remplir_Liste). Même convention que liste-campagnes.test.ts : vérifié par les types tant que
 * vitest n'est pas ajouté à web/ ; chaque fonction lève une erreur au premier cas faux.
 */
import { filtrerJournal, trierJournal } from './liste-journal-de-bord';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** Remplir_Liste : tri « DateHeureServeur DESC, DateHeureLocale DESC, NumAction DESC » */
export function verifierOrdreJournal(): void {
  const titre = 'Remplir_Liste : ordre du plus récent au plus ancien';
  const lignes = trierJournal([
    { NumAction: 1, DateHeureServeur: '2026-11-18T10:00:00', DateHeureLocale: '2026-11-18T10:00:00' },
    { NumAction: 2, DateHeureServeur: '2026-11-24T10:00:00', DateHeureLocale: '2026-11-24T09:00:00' },
    { NumAction: 3, DateHeureServeur: '2026-11-24T10:00:00', DateHeureLocale: '2026-11-24T11:00:00' },
    { NumAction: 5, DateHeureServeur: '2026-11-24T10:00:00', DateHeureLocale: '2026-11-24T11:00:00' },
  ]);
  attendre(lignes.map((ligne) => ligne.NumAction).join(',') === '5,3,2,1', titre);
}

/** Recherche de la maquette : action, utilisateur ou poste, sans casse */
export function verifierRechercheJournal(): void {
  const lignes = [
    { NumAction: 1, Libelle_Action: 'Sauvegarde de la base', Utilisateur: 'U1', NomMachine: 'POSTE-A' },
    { NumAction: 2, Libelle_Action: 'Recalcul', Utilisateur: 'U2', NomMachine: 'POSTE-B' },
  ];
  attendre(filtrerJournal(lignes, '').length === 2, 'recherche vide : toutes les lignes');
  attendre(filtrerJournal(lignes, 'sauvegarde')[0]?.NumAction === 1, 'recherche sur l\'action');
  attendre(filtrerJournal(lignes, 'poste-b')[0]?.NumAction === 2, 'recherche sur le poste');
  attendre(filtrerJournal(lignes, 'zzz').length === 0, 'aucune ligne trouvée');
}
