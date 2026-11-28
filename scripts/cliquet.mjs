#!/usr/bin/env node
/*
 * Le cliquet du harnais, vérifié par un outil : la dette de harnais/regles.json ne dépasse jamais
 * la référence (harnais/cliquet.json) ; aucune règle de la référence ne disparaît ; une règle
 * désactivée porte sa raison (desactivation.raison). `--abaisser` abaisse la référence quand de la
 * dette est soldée — elle ne s'élève jamais.
 * Ne pas modifier (hook « harnais-protege »).
 */
import { readFileSync, writeFileSync } from 'node:fs';

const fichier = (nom) => new URL(`../harnais/${nom}`, import.meta.url);
const lire = (nom) => JSON.parse(readFileSync(fichier(nom), 'utf8'));
const regles = lire('regles.json');
const reference = lire('cliquet.json');
const problemes = [];

for (const [liste, entrees] of Object.entries(regles.dette ?? {})) {
  const permises = new Set(reference.dette?.[liste] ?? []);
  for (const entree of entrees) {
    if (!permises.has(entree)) problemes.push(`dette « ${liste} » : ${entree} ajoutée (la dette ne fait que décroître)`);
  }
}
const ids = new Set(regles.regles.map((regle) => regle.id));
for (const id of reference.regles ?? []) {
  if (!ids.has(id)) problemes.push(`règle ${id} supprimée : la désactiver avec une raison plutôt que la supprimer`);
}
for (const regle of regles.regles) {
  if (!regle.active && !regle.desactivation?.raison?.trim()) problemes.push(`règle ${regle.id} désactivée sans raison`);
}

if (problemes.length > 0) {
  console.error('✗ Cliquet du harnais :');
  for (const probleme of problemes) console.error(`  - ${probleme}`);
  process.exit(1);
}

const total = Object.values(regles.dette ?? {}).reduce((somme, entrees) => somme + entrees.length, 0);
if (process.argv.includes('--abaisser')) {
  writeFileSync(fichier('cliquet.json'), `${JSON.stringify({ ...reference, dette: regles.dette, regles: [...ids] }, null, 2)}\n`);
  console.log(`✓ Référence du cliquet abaissée : ${total} entrée(s) de dette.`);
} else {
  console.log(`✓ Cliquet du harnais : ${total} entrée(s) de dette, aucune ajoutée ; ${ids.size} règle(s).`);
}
