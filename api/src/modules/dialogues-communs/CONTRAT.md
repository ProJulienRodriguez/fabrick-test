# Contrat d'API du module `dialogues-communs` (L20) : opérations ajoutées

Les ressources `/api/pieces_jointes`, `/api/apporteurs`, `/api/declaration_recolte`, `/api/base_paiement_collecte` et
`/api/sv8_volume` gardent leurs opérations génériques (lecture, création, modification, suppression). Les grilles de
saisie en masse (ZI_DR_SV8, ZI_COLLECTE) et la fenêtre interne des pièces jointes appellent les opérations ci-dessous
à la place des écritures génériques : elles portent les règles d'origine (DEC-26).

## Conventions communes

- **Confirmation (question Oui/Non, réponse Non par défaut)** : `409` avec `code: "confirmation_requise"` et la question
  d'origine pour message (`core/confirmation.ts`). L'interface pose la question (`QuestionOuiNon`). Sur Oui, elle
  renvoie la même demande avec `"confirme": true`. Sur Non, elle ne fait rien.
- **Règle non respectée** : `400` avec le message. **Introuvable** : `404`. **Paramètre non lisible** : `501`.
- **Décimaux** (volumes, taux, alcools, montants) : envoyés en nombre ou en chaîne, rendus en chaîne à 6 décimales
  (`"12.500000"`, DEC-33). Identifiants et campagnes : nombres (une chaîne de chiffres est acceptée).
- Message **de la cible** (absent de l'origine, qui ramène le curseur sans message) : « La campagne doit comporter
  4 chiffres. ».
- **[COM-R11] Échec d'écriture** (HEnregistre, HAjoute, HModifie ou hsupprime refusé par la base) sur
  DECLARATION_RECOLTE, SV8_VOLUME ou BASE_PAIEMENT_COLLECTE : `400` avec le message d'origine « [22] », sur toutes les
  routes de ce module qui écrivent ces tables (génériques comprises). Le texte du message 22 n'est pas fourni : il
  sera remplacé à réception de l'export des messages (DECISIONS.md l. 1833-1837). Les réponses des écritures réussies
  ne changent pas.

## ZI_COLLECTE (fenêtre interne de TABLE_BASE_PAIEMENT_COLLECTE_SAISIE_MASSE)

Valeurs transmises par l'écran appelant (CHARGE_COLLECTE) : apporteur (`0` = tous) et campagne par défaut.

| Route | Entrée | Réponse | Erreurs (origine) |
| --- | --- | --- | --- |
| `GET /api/base_paiement_collecte/saisie?IDAPPORTEURS=&CAMPAGNE=` | apporteur (0 = tous), campagne (0 = toutes) | `200 [{ IDBASE_PAIEMENT_COLLECTE, IDAPPORTEURS, CODE_APPORTEUR, RAISON_SOCIALE, CAMPAGNE, ALCOOL, TARIF, MONTANT, FACTURE }]` | — (AFFICHE_COLLECTE) : un apporteur sans collecte a une ligne vide (`IDBASE_PAIEMENT_COLLECTE: 0`, campagne choisie) ; tri raison sociale puis campagne décroissante |
| `POST /api/base_paiement_collecte/saisie` | `{ IDBASE_PAIEMENT_COLLECTE?, IDAPPORTEURS, CAMPAGNE, ALCOOL, TARIF, MONTANT? }` | `200 { collecte }` (`null` : ligne nouvelle à la campagne 0, rien n'est écrit, retirer la ligne) | 400 « La campagne doit comporter 4 chiffres. » (CAMPAGNE < 1000) ; 404 ligne introuvable. `MONTANT` = Arrondi(ALCOOL × TARIF, 2), recalculé pour une ligne nouvelle ou si l'alcool ou le tarif change ; la campagne d'une ligne enregistrée ne change pas (Événement 20, ALCOOL/TARIF/CAMPAGNE) |
| `POST /api/base_paiement_collecte/:id/supprimer` | `{ confirme }` | `204` | 409 « Confirmez-vous la suppression de la ligne de collecte de <raison sociale> campagne : <campagne> ? » ; 404 (Supp_COLLECTE) |

Événement 19 (ligne nouvelle) : l'interface met l'apporteur reçu et, si la campagne est 0, la campagne choisie (sinon
la campagne en cours, `variables.nCampagneEnCours`, que l'interface tient de l'appelant).

## ZI_DR_SV8 (fenêtre interne de TABLE_DECLARATION_RECOLTE_SV8_SAISIE_MASSE)

Valeurs transmises par l'appelant (CHARGE_DR_SV8) : apporteur (`0` = tous), campagne par défaut, saisie multi-campagne.

| Route | Entrée | Réponse | Erreurs (origine) |
| --- | --- | --- | --- |
| `GET /api/declaration_recolte/saisie/reglages` | — | `200 { IDSV8_PRODUIT_Defaut, IDZONE_VITICOLE_Defaut, RENDEMENT_PREVISIONNEL }` | [COM-R3] 400 « La famille doit être compris entre 0 et 50 caractéres » ; [COM-R4] 400 « La clé doit être compris entre 0 et 50 caractéres » ; [COM-R5] 400 « Le paramètre Apporteurs[DRSV8] <clé> n'est pas défini comme un paramètre valide » ; 501 tant que la lecture des valeurs n'est pas branchée au socle. À appeler à l'ouverture : `IDSV8_PRODUIT_Defaut > 0` rend les colonnes « Volume SV8 » et « Alcool SV8 » saisissables (sinon affichage seul). |
| `GET /api/declaration_recolte/saisie?IDAPPORTEURS=&CAMPAGNE=` | apporteur (0 = tous les actifs), campagne (0 = toutes) | `200 [{ IDDECLARATION_RECOLTE, IDAPPORTEURS, CODE_APPORTEUR, NOCVI_EVV, RAISON_SOCIALE, GROUPEMENT, CAMPAGNE, VOLUME, DEGRE, VOLUME_LIES, SURFACE, ALCOOL_EN_FRANCHISE, RENDEMENT_KG_HL, ALCOOL_APPORTE_AILLEURS, VOLUME_SV8, ALCOOL_SV8, RENDEMENT, POIDSESTIME }]` | — (AFFICHE_DR). `POIDSESTIME` vaut `null` si le rendement prévisionnel ne peut pas être lu. Avec un apporteur et sans campagne, les campagnes SV8 sans déclaration ont une ligne vide. Mettre « Volume SV8 » en orange clair si `VOLUME_SV8 ≠ 0` et `≠ VOLUME` (Événement 21). |
| `POST /api/declaration_recolte/saisie` | `{ IDDECLARATION_RECOLTE?, IDAPPORTEURS, CAMPAGNE, VOLUME, DEGRE, VOLUME_LIES, SURFACE, ALCOOL_EN_FRANCHISE, RENDEMENT_KG_HL, ALCOOL_APPORTE_AILLEURS, VOLUME_SV8, VOLUME_SV8_MODIFIE, ALCOOL_SV8, ALCOOL_SV8_MODIFIE }` | `200 { declaration, VOLUME_SV8, ALCOOL_SV8 }` (`declaration: null` : ligne nouvelle à la campagne 0) | 400 « La campagne doit comporter 4 chiffres. » ; 404 ; [COM-R3]/[COM-R4]/[COM-R5] et 501 si le volume ou l'alcool SV8 est modifié (lecture de SV8_PRODUITDefaut, puis ZONE_VITICOLEDefaut pour un apporteur sans zone) : tout est alors annulé. VALIDE_SAISIE_DR : à appeler à la validation de la ligne (Événement 20) et avant « Voir ». Les drapeaux `…_MODIFIE` reproduisent `..Modifié` ; après la réponse, afficher les `VOLUME_SV8`/`ALCOOL_SV8` rendus et remettre les drapeaux à faux. |
| `POST /api/declaration_recolte/:id/supprimer` | `{ confirme }` | `204` | 409 « Confirmez-vous la suppression de la ligne de déclaration de <raison sociale> campagne : <campagne> ? » ; 404 (Supp_DECLARATION) |
| `POST /api/sv8_volume/voir` | `{ IDAPPORTEURS, CAMPAGNE }` | `200 { IDAPPORTEURS, CAMPAGNE, CODE_APPORTEUR, RAISON_SOCIALE, NOCVI_EVV, IDZONE_VITICOLE, VOLUME_TOTAL_VISIBLE, lignes: SV8_VOLUME[] }` | — (DETAIL_SV8 → AFFICHE_DETAIL_SV8) : sans ligne et avec une zone, le SV8 est créé sans question (un produit de la zone par ligne, avec son taux). Campagne 0 : l'interface met la campagne choisie, sinon la campagne en cours. Colonnes de la grille : VOLUME ↔ `HLPRO`, VOLUME_TOTAL ↔ `HLTOTAUX` (visible si `VOLUME_TOTAL_VISIBLE`). |
| `POST /api/sv8_volume/zone` | `{ IDAPPORTEURS, CAMPAGNE, IDZONE_VITICOLE, confirme }` | `200` détail (comme `voir`) | 409 « Confirmez-vous la réinitialisation du SV8 sur la zone : <libellé de la zone> pour la campagne : <campagne> ? » (CMB_ZONE_VITICOLE → RAZ_SV8_APPORTEUR). Comme à l'origine, la zone de l'apporteur est modifiée **avant** la question : sur Non, la zone reste changée et le SV8 intact. |
| `POST /api/sv8_volume/saisie` | `{ IDSV8_VOLUME?, IDAPPORTEURS, CAMPAGNE, IDSV8_PRODUIT, IDZONE_VITICOLE, HLPRO, TAUX, ALCLIV, HLTOTAUX }` | `200` ligne SV8 | 404 ligne introuvable. `ALCLIV` = Arrondi(HLPRO × TAUX, 2) si `TAUX ≠ 0` (VOLUME/TAUX, sortie ; ALCLIV non saisissable si le taux n'est pas nul) (Événement 20) |
| `GET /api/sv8_volume/taux?IDZONE_VITICOLE=&IDSV8_PRODUIT=&HLPRO=&TAUX=&ALCLIV=` | zone et produit de la ligne, valeurs actuelles | `200 { TAUX, ALCLIV }` | — (MAJ_TAUX_SV8, au choix du produit ou de la zone d'une ligne ; si la zone de la ligne est vide, l'interface met d'abord la zone de CMB_ZONE_VITICOLE) |

Supp_SV8 : la question « Confirmez-vous la suppression de la ligne : <produit> ? » ne retire que la ligne de la grille
(l'écriture en base est en commentaire à l'origine) : aucune route. CAMPAGNE à l'entrée : non saisissable sur une
ligne enregistrée (`IDDECLARATION_RECOLTE > 0`).

**À reprendre** (sources absentes des documents) : colonnes « Poids bon de livraison » (requête Req_BonLivraison_somme) ;
calcul du « Rdt kg/hl » (Renvoi_Rendement_Marcs_Kg_Hl lit REQ_PoidsVolumeApport_Apporteurs) : la valeur saisie est
enregistrée telle quelle ; déclencheur Trigger_SV8_VOLUME. Le message « [22] » de [COM-R11] est rendu tel quel
(conventions communes), en attendant son texte.

## Fen_Interne_Gestion_Pieces_Jointes

| Route | Entrée | Réponse | Erreurs (origine) |
| --- | --- | --- | --- |
| `GET /api/pieces_jointes/liees?Table_Liee=&IDEnreg_Liee=` | table et identifiant de l'enregistrement de la fiche hôte | `200 Pieces_Jointes[]` triées par `Nom_Fichier` | — (Charger_Pieces_Jointes) |
| `POST /api/pieces_jointes/liees` | `{ Table_Liee, IDEnreg_Liee, lignes: [{ IDPieceJointe, Chemin_Partiel, Fichier }] }` : toute la grille | `200 Pieces_Jointes[]` | — (Enregistrer_Pieces_Jointes) : pièces absentes de la grille supprimées (comparaison sans casse ni espaces), lignes `IDPieceJointe: 0` ajoutées sans doublon, `Operateur` = utilisateur de la session. |

## FEN_HISTOVERSION (Fiches de version logiciel)

Consigne du référent (carnet des décisions) : les fiches `FVL*.pdf` du dossier de l'exécutable (fRepExe) viennent d'un
dossier publié par l'API, réglé par `FICHES_VERSION_DOSSIER` (lead back, `core/config/env.ts` ; liste vide sans
réglage). En attendant ce réglage, le module branche une doublure vide (`FichesDeVersionEnMemoire`).

| Route | Entrée | Réponse | Erreurs |
| --- | --- | --- | --- |
| `GET /api/fiches_de_version` | — | `200 [{ nom, lien }]` : fichiers `FVL*.pdf` du dossier (sans sous-dossiers, sans casse), ordre décroissant (ChargeFICFVL, `ListeTrie(listefvl, faux)`) | — |
| `GET /api/fiches_de_version/:nom` | nom court | `200 application/pdf` (affiché dans le navigateur : OuvreFVL / LanceAppliAssociée) | 404 « Fiche de version introuvable. » (message de la cible : absent de l'origine) pour un nom hors masque, avec séparateur ou `..`, ou absent |

L'interface lit la liste par `PiecesJointesGateway.fichesDeVersion()` (port déjà branché par `app/` ; port propre à
séparer par le lead front).

Hors serveur : choix du fichier sur le poste (« Ajouter », contrôle du répertoire racine [DIA-R1] écarté :
DECISIONS.md « Périmètre du lot L20 »), ouverture du fichier (« Voir pièce jointe »), date de modification et
présence du fichier : fichiers du poste (composant local, DEC-15 ; gestion documentaire, DEC-19).
