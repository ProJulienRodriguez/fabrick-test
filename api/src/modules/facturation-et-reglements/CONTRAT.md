# Contrat d'API — lot L8 « Facturation et règlements »

Opérations ajoutées au CRUD de `openapi.json` (`/api/banques`, `/api/factures_entetes`). Préfixe commun : `/api`.

## Conventions

- **Règle non respectée** : `400`, message d'origine. **Introuvable** : `404`.
- **Feux rouges** (`Controle_Feux(Faux, Faux)`, [FR-R6]) : `400`, message « Il y a des erreurs bloquantes. » suivi, une
  ligne chacun, des messages des feux rouges.
- **Feux orange** : `409`, `code: "avertissements_a_confirmer"`, message « Il y a des avertissements.↵Valider ? ».
  L'interface affiche le détail des feux (`/controler-prefacture`), pose la question (`QuestionOuiNon`) et, sur Oui,
  renvoie la même demande avec `confirmeAvertissements: true`.
- **Confirmation** (Dialogue de l'origine) : `409`, `code: "confirmation_requise"`, message = question d'origine ; sur
  « Passer les préfactures en facture », renvoyer la demande avec `confirme: true` ; sur « Annuler », ne rien faire.
- **Types de préfacture** (`PREFACTURES_ENTETES.TYPE`) : 1 Collecte, 2 Apport, 3 Manuel (DECODE de
  `Renvoyer_SQL_ListeSelection`, docs/origine/procedures-7.md l. 426), 4 Regroupement (hypothèse du référent,
  DECISIONS.md ; aucun libellé à l'origine). Toute autre valeur allume [COM-R294]. Valeurs définies à un seul endroit :
  `application/types-prefacture.ts`.
- Les retours à la ligne des messages sont des `\n`.

## POST /api/factures_entetes/controler-prefacture

Feux de la fiche préfacture (`Controle_Prefacture`) : boutons « Actualiser », « Actualiser la TVA », `Btn_Detail`, et
état des images vert / orange / rouge. Lecture calculée, aucune écriture.

Corps (tout facultatif, défaut 0 ou vide) :

```json
{
  "IDPREFACTURES_ENTETES": 110, "IDFACTURES_ENTETES": 0, "NUM_PREFACTURE": "PF-ESS-110",
  "TYPE": 1, "CAMPAGNE": 2025, "DATE_PREFACTURE": "2025-09-15", "IDAPPORTEURS": 1,
  "MONTANT_HT": 1000, "MONTANT_TVA": 0, "MONTANT_TTC": 1000,
  "nombreLignes": 1, "detailsTva": [{ "IDTVA_TAUX": 100, "TVA_TAUX": 20 }],
  "MONTANT_COLLECTE": 0, "IDPREFACTURES_ENTETES_COLLECTE": 0
}
```

`IDFACTURES_ENTETES` > 0 : la fiche affiche une préfacture facturée (`Est_Facture`). `nombreLignes` et `detailsTva` :
lignes et éclaté TVA de la fiche. `MONTANT_COLLECTE` et `IDPREFACTURES_ENTETES_COLLECTE` : préfacture de collecte en
création (génération des préfactures).

Réponse `200` : `{ "etat": "OK" | "Orange" | "Rouge", "feux": [{ "cle": "Pas_De_CAMPAGNE", "niveau": 2, "message": "Campagne non renseignée" }] }`
(niveau 2 rouge, 1 orange).

| Règle | Feu | Message |
| --- | --- | --- |
| [COM-R294] | rouge | Type de préfacture non renseigné |
| [COM-R295] | rouge | Campagne non renseignée |
| [COM-R296] | rouge | Date de préfacture non renseignée |
| [COM-R297] | rouge | Apporteur non renseigné |
| [COM-R298] | rouge | Aucune ligne de produit dans la préfacture |
| [COM-R299] | rouge | Les taux de TVA de la préfacture ne sont pas à jour, veuillez recalculer la TVA (taux de l'éclaté ≠ `TVA_TAUX.TAUX`, préfacture non facturée) |
| [COM-R300] | orange | Montant TTC à 0 |
| [COM-R301] | orange | Montant HT (…) différent du montant collecte (…) (collecte en création) |
| [COM-R302] | orange | La collecte a déjà générée une préfacture (collecte en création) |
| [COM-R303] | rouge | La préfacture a déjà été facturée (enregistrée, affichée sans facture, facture présente en base) |

Origine : `Cl_Prefacture_Entete.Controle_Prefacture` (docs/origine/procedures.md l. 424-519).

## POST /api/factures_entetes/generer

Fiche préfacture › Edition › « Edition facture » : `Controle_Prefacture`, `Controle_Feux(Faux, Faux)`, puis
`Genere_Facture`.

Corps : `{ "IDPREFACTURES_ENTETES": 110, "confirmeAvertissements": true }` (`confirmeAvertissements` facultatif).

Réponse `201` : la facture (`FacturesEntetes`) — créée avec `NUM_FACTURE` (compteur `COMPTEURS.COMPTEUR_FACTURES`,
« 09d », ou deux derniers chiffres de la campagne + « 07d » si le paramètre `Comptabilité[Préférences]` /
`Prefixe_Fact` vaut 1 ; un numéro déjà porté est sauté) et `DATE_FACTURE` = date de la préfacture. Une préfacture déjà
facturée rend sa facture existante, sans en créer.

Erreurs : `404` préfacture introuvable ([COM-R305]) ; `400` feux rouges ; `409 avertissements_a_confirmer` ; `400`
« Le paramètre Comptabilité[Préférences] Prefixe_Fact n'est pas défini comme un paramètre valide » ([COM-R5]) ; `400`
« La préfacture a déjà été facturée » si un autre poste l'a facturée entre-temps ([COM-R303]).

L'édition du document de la facture (`Lance_Edition`) n'est pas faite : pas de service d'édition dans le cœur.

## POST /api/factures_entetes/generer-lot

Liste des préfactures › édition « CO-FA-02 » : passage en factures des préfactures **non facturées de la campagne en
cours** (`SOCIETE.CampagneEnCours`).

Corps : `{ "IDPREFACTURES_ENTETES": [110, 112], "IDAPPORTEURS": [], "confirme": true }` — listes vides ou absentes =
pas de filtre.

Réponse `201` : `{ "factures": [FacturesEntetes, …] }`.

| Étape | Règle | Réponse |
| --- | --- | --- |
| Aucune préfacture | [COM-R206] | `400` « Aucune Préfacture ne correspond à la sélection » |
| Chargement avec blocage | [COM-R304] | chaque préfacture est prise sous le verrou nommé commun `PREFACTURES_ENTETES/<id>` ; tenue par un autre traitement, elle donne le rejet « Préfacture N ° … ↵Préfacture en cours de traitement sur un autre poste » (phrase de la cible : aucun message à l'origine), donc le `400` des anomalies. Les verrous sont rendus en fin de traitement. |
| Confirmation | [COM-R202] | `409 confirmation_requise` « Confirmez-vous le passage de N préfactures en factures ? Total H.T=    1 234,75 € Total T.V.A= … € Total T.T.C= … € » |
| Anomalies | [COM-R203] [COM-R204] [COM-R205] | `400` « Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s).↵Traitement annulé. », ligne vide, puis un rejet par ligne : « Préfacture N ° … ↵<message du feu rouge> » ou « Préfacture N ° … déjà facturée ». Rien n'est créé. La liste des rejets tient lieu de l'état des rejets de `RejetFin` ([COM-R41]). |
| Facturation | Genere_Facture(Faux) | une facture par préfacture (une transaction chacune), feux orange admis |

Origine : `Etats.Lance_Edition_CasParticulier_ApresSelection`, cas « CO-FA-02 » (docs/origine/procedures-4.md l. 173-255).

## POST /api/factures_entetes (CRUD)

Inchangé (contrat `openapi.json`) : aucun contrôle. À l'origine, une facture n'est créée que par `Genere_Facture` :
l'interface du lot crée les factures par `/generer` ou `/generer-lot`, jamais par ce CRUD.
