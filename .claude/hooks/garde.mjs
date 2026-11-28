#!/usr/bin/env node
/*
 * Hook PreToolUse du harnais : refuse aux agents les commandes, fichiers et contenus interdits par
 * harnais/regles.json. Code de sortie 2 : refus, le message (stderr) est lu par l'agent.
 * Ne pas modifier (hook « harnais-protege ») : les règles se gèrent depuis Studio.
 */
import { readFileSync } from 'node:fs';

const entree = JSON.parse(readFileSync(0, 'utf8'));
const harnais = JSON.parse(readFileSync(new URL('../../harnais/regles.json', import.meta.url), 'utf8'));
const regles = harnais.regles.filter((regle) => regle.active);
const outil = entree.tool_name ?? '';
const parametres = entree.tool_input ?? {};
const ECRITURE = ['Edit', 'Write', 'MultiEdit', 'NotebookEdit'];

function refuser(regle) {
  process.stderr.write(`Refusé par le harnais (${regle.id}) : ${regle.message}\n`);
  process.exit(2);
}

const correspond = (regle, texte) => Boolean(texte) && new RegExp(regle.motif, 'i').test(texte);
const deType = (type) => regles.filter((regle) => regle.type === type);

if (outil === 'Bash') {
  for (const regle of deType('commande-interdite')) if (correspond(regle, parametres.command)) refuser(regle);
  // Un fichier protégé en lecture ne se lit pas non plus par une commande.
  for (const regle of deType('fichier-protege').filter((r) => r.acces !== 'ecriture')) {
    if (correspond(regle, parametres.command)) refuser(regle);
  }
}

const chemin = parametres.file_path ?? parametres.notebook_path ?? parametres.path;
const ecrit = ECRITURE.includes(outil);
for (const regle of deType('fichier-protege')) {
  if ((regle.acces !== 'ecriture' || ecrit) && correspond(regle, chemin)) refuser(regle);
}

if (ecrit) {
  const contenu = [parametres.content, parametres.new_string, parametres.new_source, ...(parametres.edits ?? []).map((e) => e.new_string)]
    .filter(Boolean)
    .join('\n');
  for (const regle of deType('contenu-interdit')) if (correspond(regle, contenu)) refuser(regle);
}

process.exit(0);
