/*
 * Test de la règle d'origine Affiche_Logo_SelonDate (docs/origine/fen_entree.md l. 105-193) et de la
 * lecture du paramètre « logo évènementiel » dans les lignes chargées.
 *
 * À reprendre : l'interface (web/) n'a pas de lanceur de tests (aucune dépendance de test dans
 * web/package.json, aucune étape de tests de l'interface dans scripts/dod.sh). Hypothèse de l'équipe
 * (option b, à revoir par le lead front et la revue d'architecture, ADR-08) : ce fichier reste vérifié
 * par les types seulement. Demandé au lead front : un lanceur (vitest, par exemple), un script `composant-securite-test`
 * dans web/package.json et une étape « interface tests » dans scripts/dod.sh (depuis Studio). Il suffira
 * alors d'envelopper `verifierLogoDuJour()`, qui lève une erreur au premier cas faux, dans un cas de test.
 */
import { CLEF_LOGO, FAMILLE_LOGO, lireParametreDansLignes, logoAffiche, logoDeLaDate, paques, type CleVariante } from './logo-du-jour';

interface CasDate {
  titre: string;
  date: string;
  attendu: CleVariante;
  bulle?: string;
}

/** Bornes de chaque cas du « selon sDate » de l'origine (incluses) et les jours voisins. */
const CAS_DATES: readonly CasDate[] = [
  { titre: 'Noël, première borne 1222', date: '2026-12-22', attendu: 'noel', bulle: 'Joyeux Noël !' },
  { titre: 'Noël, dernière borne 1225', date: '2026-12-25', attendu: 'noel' },
  { titre: 'entre Noël et Nouvel An (1226) : logo normal', date: '2026-12-26', attendu: 'normal', bulle: '' },
  { titre: 'Nouvel An 1228', date: '2026-12-28', attendu: 'nouvel-an', bulle: 'Bonne année !' },
  { titre: 'Nouvel An 0103', date: '2027-01-03', attendu: 'nouvel-an' },
  { titre: 'après Nouvel An (0104) : logo normal', date: '2027-01-04', attendu: 'normal' },
  { titre: 'Halloween 1025', date: '2026-10-25', attendu: 'halloween', bulle: 'Halloween, vive les sorcières mouhahahahaa !!!' },
  { titre: 'Halloween 1101', date: '2026-11-01', attendu: 'halloween' },
  { titre: 'printemps 0318', date: '2026-03-18', attendu: 'printemps', bulle: "Tiens tiens tiens, c'est le printemps qui vient !" },
  { titre: 'été 0625', date: '2026-06-25', attendu: 'ete', bulle: "Voilà l'été, voilà l'été !" },
  { titre: 'Saint-Valentin 0212', date: '2026-02-12', attendu: 'saint-valentin', bulle: 'Bonne fête les amoureux !' },
  { titre: 'Saint-Valentin, après 0214 : logo normal', date: '2026-02-15', attendu: 'normal' },
  { titre: 'automne 0918', date: '2026-09-18', attendu: 'automne', bulle: "C'est l'automne\nLes feuilles mortes se ramassent à la pelle..." },
  { titre: 'hiver 1221', date: '2026-12-21', attendu: 'hiver', bulle: "Brrr c'est l'hiver!" },
  { titre: '1er avril (2027, hors période de Pâques)', date: '2027-04-01', attendu: 'premier-avril', bulle: "POISSON D'AVRIIIIIIIIIIL !!!" },
  // Pâques l'emporte sur le « selon » : le 1er avril 2026 est 4 jours avant Pâques (5 avril).
  { titre: '1er avril 2026, dans la période de Pâques', date: '2026-04-01', attendu: 'paques' },
  { titre: 'hors période (25 novembre) : logo normal', date: '2026-11-25', attendu: 'normal', bulle: '' },
  // Pâques 2026 : 5 avril. 0 <= DateDifférence(date, Pâques) <= 5.
  { titre: 'Pâques même', date: '2026-04-05', attendu: 'paques', bulle: 'Joyeuses Pâques !' },
  { titre: '5 jours avant Pâques', date: '2026-03-31', attendu: 'paques' },
  { titre: '6 jours avant Pâques : logo normal', date: '2026-03-30', attendu: 'normal' },
  { titre: 'lendemain de Pâques : logo normal', date: '2026-04-06', attendu: 'normal' },
  { titre: 'date illisible : logo normal', date: '25/11/2026', attendu: 'normal' },
];

function egal(titre: string, obtenu: unknown, attendu: unknown): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${titre} : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
  }
}

export function verifierLogoDuJour(): void {
  egal('Pâques 2026', paques(2026), [4, 5]);
  egal('Pâques 2027', paques(2027), [3, 28]);
  for (const cas of CAS_DATES) {
    const logo = logoDeLaDate(cas.date);
    egal(`Affiche_Logo_SelonDate — ${cas.titre}`, logo.cle, cas.attendu);
    if (cas.bulle !== undefined) egal(`Affiche_Logo_SelonDate — bulle, ${cas.titre}`, logo.bulle, cas.bulle);
  }

  // bChercherLogo = (Parametre_lit(...) = "1") ou bDemanderDate.
  egal('paramètre à « 1 » : logo de la date', logoAffiche('2026-12-24', '1', false).cle, 'noel');
  egal('paramètre à « 0 » : logo normal', logoAffiche('2026-12-24', '0', false), { cle: 'normal', bulle: '' });
  egal('paramètre vide, date demandée : logo de la date', logoAffiche('2026-12-24', '', true).cle, 'noel');

  const definitions = [{ IDSYS_PARAMS_DEFINITIONS: 7, Famille: FAMILLE_LOGO, Clef: CLEF_LOGO, Valeur_Par_Defaut: '0' }];
  egal('valeur enregistrée retenue', lireParametreDansLignes(definitions, [{ IDSYS_PARAMS_DEFINITIONS: 7, Valeur: '1' }], FAMILLE_LOGO, CLEF_LOGO), { valeur: '1', messages: [] });
  egal('sans valeur enregistrée : valeur par défaut', lireParametreDansLignes(definitions, [{ IDSYS_PARAMS_DEFINITIONS: 8, Valeur: '1' }], FAMILLE_LOGO, CLEF_LOGO), { valeur: '0', messages: [] });
  // [COM-R5] paramètre non défini : message d'origine, valeur vide.
  egal('[COM-R5] paramètre non défini', lireParametreDansLignes([], [], FAMILLE_LOGO, CLEF_LOGO), {
    valeur: '',
    messages: [`Le paramètre ${FAMILLE_LOGO} ${CLEF_LOGO} n'est pas défini comme un paramètre valide`],
  });
}
