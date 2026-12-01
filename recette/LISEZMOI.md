# Recette de l'application cible — ClientX

4234 scénario(s) de caractérisation, tirés de l'analyse de l'application d'origine (`scenarios.json`), rejoués écran par écran sur l'application réécrite, rangés par lot.

## Lancer

```sh
pnpm install
pnpm exec playwright install chromium   # ou PW_CHANNEL=chrome pour le Chrome du poste
BASE_URL=http://127.0.0.1:5173 pnpm test
```

Les résultats sont écrits dans `resultats-recette.json` : les déposer dans Studio (onglet Pilotage, « Résultats de recette ») pour suivre, lot par lot, les scénarios réussis.

## Conventions attendues de l'interface

- chaque page porte `data-page` = son adresse, et s'ouvre par `#/<adresse>` ;
- les scénarios trouvent un bouton par son texte, un champ par son libellé et une ligne de tableau par l'en-tête de ses colonnes (rôles et libellés accessibles) ;
- après une écriture réussie, `.message` affiche « Enregistré. » ; une règle de gestion affiche son message.

Au départ, les règles ne sont pas écrites : leurs tests échouent, c'est ce qui mesure l'avancement. Les valeurs saisies sont des exemples (« Essai », 1) à remplacer par des jeux de données métier.

## Jeu d'essai

`donnees/jeu-essai.sql` (données **fictives**, deux lignes par table, liaisons vers la ligne 1) est à charger dans la base de l'application avant la recette (Studio le fait) :

```sh
docker compose exec -T db psql -U postgres -d cible < recette/donnees/jeu-essai.sql
```

Dans un tableau, les scénarios sélectionnent la première ligne ; une question Oui/Non reçoit « Oui » (bouton « Oui »).
