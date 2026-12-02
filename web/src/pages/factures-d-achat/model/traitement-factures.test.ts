/*
 * Vérification du comportement sans interface de « Traitement factures d'achat ». Même convention que
 * shared/ui/garder-selection.test.ts : vérifié par les types tant que vitest n'est pas ajouté à web/ ;
 * chaque fonction lève une erreur au premier cas faux. Identifiants masqués (aucune donnée réelle).
 */
import type { BannetteAchat } from './factures-achat';
import {
  bannettesATraiterParDefaut,
  basculerSelection,
  dernierePage,
  nomsBannettes,
  pageDeLignes,
  rangsBannettes,
  selectionInitiale,
  selectionnerLigne,
  uuidsBannettes,
} from './traitement-factures';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const BANNETTES: BannetteAchat[] = [
  { uuid: 'uuid-•••-1', nom: 'Bannette A', type: 2, aTraiter: true },
  { uuid: 'uuid-•••-2', nom: 'Bannette B', type: 1, aTraiter: false },
  { uuid: 'uuid-•••-3', nom: 'Bannette C', type: 2, aTraiter: true },
];

/** Bannettes de type 2 posées d'office (Charge_Liste_Bannette) */
export function verifierBannettesParDefaut(): void {
  const titre = 'bannettes de type 2 posées d\'office dans « Bannettes à traiter »';
  const choisies = bannettesATraiterParDefaut(BANNETTES);
  attendre(choisies.join('|') === 'uuid-•••-1|uuid-•••-3', titre);
  attendre(nomsBannettes(BANNETTES, choisies) === 'Bannette A, Bannette C', `${titre} — noms affichés`);
  attendre(rangsBannettes(BANNETTES, choisies).join('|') === '0|2', `${titre} — rangs du dialogue`);
  attendre(uuidsBannettes(BANNETTES, [1]).join('|') === 'uuid-•••-2', `${titre} — retour du dialogue`);
}

/** Clic de ligne : ajoutée, jamais retirée ; case : basculée */
export function verifierSelection(): void {
  const titre = 'sélection d\'une ligne : ajoutée si absente, jamais retirée';
  attendre(selectionnerLigne(['f1'], 'f1').join('|') === 'f1', titre);
  attendre(selectionnerLigne(['f1'], 'f2').join('|') === 'f1|f2', `${titre} — seconde ligne`);
  attendre(basculerSelection(['f1', 'f2'], 'f1').join('|') === 'f2', 'case décochée : ligne retirée');
  attendre(basculerSelection([], 'f1').join('|') === 'f1', 'case cochée : ligne ajoutée');
  attendre(selectionInitiale(['f1', 'f2']).join('|') === 'f1', 'ouverture : première ligne sélectionnée');
  attendre(selectionInitiale([]).length === 0, 'ouverture, liste vide : aucune sélection');
}

/** Pages de 50 lignes au plus */
export function verifierPagination(): void {
  const lignes = Array.from({ length: 120 }, (_, i) => i);
  attendre(pageDeLignes(lignes, 0).length === 50, 'première page : 50 lignes');
  attendre(pageDeLignes(lignes, 2).length === 20, 'dernière page : le reste');
  attendre(dernierePage(120) === 2 && dernierePage(0) === 0 && dernierePage(50) === 0, 'rang de la dernière page');
}
