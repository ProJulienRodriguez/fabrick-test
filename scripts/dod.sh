#!/bin/sh
# Definition of Done de l'application cible : porte unique, rouge = pas d'intégration.
#   harnais (cliquet, règles) → API (lint, types, architecture, tests, build) → interface.
# Un vert ne compte que si les garde-fous mordent (AGENTS.md, « Attentes »).
# Le harnais arrête tout dès son premier échec ; les étapes de l'API et de l'interface
# tournent toutes, et le bilan final liste celles en échec (code de sortie non nul).
set -eu
cd "$(dirname "$0")/.."

echecs=""
etape() {
	nom="$1"
	shift
	if ! "$@"; then
		echecs="$echecs\n- $nom"
	fi
}

echo "== Harnais =="
node scripts/cliquet.mjs
node scripts/harnais.mjs --verifier

echo "== API =="
etape "api lint" pnpm --filter api lint
etape "api types" pnpm --filter api typecheck
etape "api architecture" pnpm --filter api test:arch
etape "api tests" pnpm --filter api test
etape "api build" pnpm --filter api build

echo "== Interface =="
etape "interface lint" pnpm --filter web lint
etape "interface types" pnpm --filter web typecheck
etape "interface architecture" pnpm --filter web test:arch
etape "interface build" pnpm --filter web build

if [ -n "$echecs" ]; then
	printf "DoD rouge, étapes en échec :%b\n" "$echecs"
	exit 1
fi
echo "DoD verte."
