#!/usr/bin/env node
/*
 * Rendu des règles actives du harnais (harnais/REGLES.md), lu par les agents (CLAUDE.md).
 * `--verifier` : échoue si REGLES.md n'est pas à jour de harnais/regles.json (lancé par la dod).
 * Ne pas modifier (hook « harnais-protege »).
 */
import { readFileSync, writeFileSync } from 'node:fs';

const fichier = (nom) => new URL(`../harnais/${nom}`, import.meta.url);
const { regles } = JSON.parse(readFileSync(fichier('regles.json'), 'utf8'));
const SECTIONS = [
  ['consigne-agent', 'Consignes'],
  ['syntaxe-interdite', 'Interdits dans le code'],
  ['import-interdit', 'Imports interdits'],
  ['regle-lint', 'Lint bloquant'],
  ['commande-interdite', 'Commandes refusées aux agents'],
  ['fichier-protege', 'Fichiers protégés'],
  ['contenu-interdit', 'Contenus refusés aux agents'],
];

function texte(regle) {
  if (regle.type === 'consigne-agent') return regle.texte ?? '';
  if (regle.type === 'regle-lint') return `\`${regle.regle ?? ''}\``;
  return regle.message ?? '';
}

function rendu() {
  let out =
    '# Règles du harnais\n\n> Généré depuis `harnais/regles.json` par `node scripts/harnais.mjs` : ne pas modifier à la main. Les règles se gèrent depuis Studio (onglet Harnais).\n';
  for (const [type, titre] of SECTIONS) {
    const liste = regles.filter((regle) => regle.active && regle.type === type);
    if (liste.length === 0) continue;
    out += `\n## ${titre}\n\n`;
    for (const regle of liste) {
      const zones = (regle.zones ?? []).length === 0 || type === 'regle-lint' ? '' : ` (zones : ${regle.zones.join(', ')})`;
      out += `- ${texte(regle)}${zones} — \`${regle.id}\`\n`;
    }
  }
  const eteintes = regles.filter((regle) => !regle.active);
  if (eteintes.length > 0) {
    out += '\n## Règles désactivées\n\n';
    for (const regle of eteintes) out += `- \`${regle.id}\` : ${regle.desactivation?.raison ?? ''}\n`;
  }
  return out;
}

const attendu = rendu();
if (process.argv.includes('--verifier')) {
  const actuel = readFileSync(fichier('REGLES.md'), 'utf8');
  if (actuel !== attendu) {
    console.error('✗ harnais/REGLES.md n’est pas à jour : lancer `node scripts/harnais.mjs`.');
    process.exit(1);
  }
  console.log('✓ harnais/REGLES.md à jour.');
} else {
  writeFileSync(fichier('REGLES.md'), attendu);
  console.log('✓ harnais/REGLES.md régénéré.');
}
