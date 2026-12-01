/*
 * Vérification des fonctions de la compilation des expéditions (même convention que drm.test.ts : vérifié par les
 * types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import type { CriteresExpeditionsAlcool, EtatFragrimerEnteteGateway, ExpeditionAlcool } from '../../../entities/etat-fragrimer-entete';
import { parametresExpeditions } from '../../../entities/etat-fragrimer-entete';
import {
  MESSAGES_PARAMETRES,
  campagneSuivante,
  chargerExpeditions,
  lignesCsv,
  optionsSites,
  saisieComplete,
  trierParDate,
  type LigneExpedition,
} from './compilation-expeditions';

/** Doublure en mémoire du port : garde les critères reçus et renvoie les lignes fournies. */
function doublure(lignes: ExpeditionAlcool[]): Pick<EtatFragrimerEnteteGateway, 'expeditionsAlcool'> & { recus: CriteresExpeditionsAlcool[] } {
  const recus: CriteresExpeditionsAlcool[] = [];
  return {
    recus,
    expeditionsAlcool: (criteres) => {
      recus.push(criteres);
      return Promise.resolve(lignes);
    },
  };
}

/** Lecture par le port, avec la doublure en mémoire. */
export async function verifierChargementExpeditions(): Promise<void> {
  const port = doublure([
    { DATE_MVT: '2026-02-17', CAMPAGNE: 2025, VOLUME: '25.3' },
    { DATE_MVT: '2025-09-12', CAMPAGNE: '2025', VOLUME: 42.5 },
  ]);
  const lignes = await chargerExpeditions(port, { campagne: ' ', idSite: '0', dateDu: '2025-09-01', dateAu: '2026-08-31' });
  attendre(lignes.length === 2 && lignes[0].DATE_MVT === '2025-09-12', 'Visualiser : lignes triées par date');
  attendre(lignes[1].CAMPAGNE === '2025', 'Visualiser : campagne numérique convertie en texte');
  attendre(port.recus[0].campagne === undefined, 'Visualiser : campagne vide non transmise');
  attendre(port.recus[0].idSite === undefined, 'Visualiser : site « Tous » (0) non transmis');
  await chargerExpeditions(port, { campagne: '2025', idSite: '3', dateDu: '2025-09-01', dateAu: '2026-08-31' });
  attendre(port.recus[1].campagne === '2025' && port.recus[1].idSite === 3, 'Visualiser : campagne et site transmis');
}

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

function ligne(date: string, client = 'Client A'): LigneExpedition {
  return {
    DATE_MVT: date,
    CAMPAGNE: '2025',
    NOMSITES_DISTILLERIES: 'Site',
    DIESITES_DISTILLERIES: 'FR ••••',
    NOMSOUS_ENTREPOSITAIRE: '',
    DIESOUS_ENTREPOSITAIRE: '',
    NUM_DAE: '25FR ••••',
    CLIENT: client,
    DESTINATAIRE: 'Dest',
    PRODUIT: 'Produit',
    VOLUME: 10,
    DEGRE: 70,
    VOLUMEAP: 7,
  };
}

export function verifierCompilationExpeditions(): void {
  attendre(campagneSuivante('2025') === '2025/2026', 'campagneSuivante : 2025 → 2025/2026');

  const options = optionsSites([
    { IDSITES_DISTILLERIES: 2, LIBELLE: 'Jarnac' },
    { IDSITES_DISTILLERIES: 1, LIBELLE: 'Cognac' },
  ]);
  attendre(options.map((o) => o.libelle).join('|') === 'Tous|Cognac|Jarnac', 'optionsSites : « Tous » puis tri par libellé');
  attendre(options[0].valeur === '0', 'optionsSites : « Tous » vaut 0');

  const source = [ligne('2026-02-17'), ligne('2025-09-12')];
  const triees = trierParDate(source);
  attendre(triees[0].DATE_MVT === '2025-09-12', 'trierParDate : ordre croissant');
  attendre(source[0].DATE_MVT === '2026-02-17', 'trierParDate : entrée non modifiée');

  attendre(lignesCsv([]) === '', 'lignesCsv : vide sans ligne');
  const csv = lignesCsv([ligne('2025-09-12', 'Martin; Fils')]).split('\r\n');
  attendre(csv.length === 2, 'lignesCsv : en-têtes puis une ligne');
  attendre(csv[0].startsWith('Date;Campagne;Campagne 1'), 'lignesCsv : en-têtes');
  attendre(csv[1].includes('"Martin; Fils"'), 'lignesCsv : séparateur protégé');
  attendre(csv[1].includes('2025/2026'), 'lignesCsv : campagne 1');

  attendre(!saisieComplete({ campagne: '', idSite: '0', dateDu: '', dateAu: '2026-08-31' }), 'saisie : date du obligatoire');
  attendre(saisieComplete({ campagne: '', idSite: '0', dateDu: '2025-09-01', dateAu: '2026-08-31' }), 'saisie : période complète');

  attendre(parametresExpeditions({ dateDu: '2025-09-01', dateAu: '2026-08-31', idSite: 0 }) === 'du=2025-09-01&au=2026-08-31', 'requête : site 0 non transmis');

  attendre(MESSAGES_PARAMETRES.length === 10, 'MESSAGES_PARAMETRES : dix messages de la spécification');
}
