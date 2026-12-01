-- Jeu d'essai métier du lot L9 « Courriers et liens » : données fictives, identifiants à partir de 100.
-- Tables : EMAILING_ENTETE, EMAILING_DETAIL, EMAIL_EDITON. Adresses sans domaine, apporteur 1 du jeu fictif.

-- Liste des envois de courriels / Fiche envoi de courriel.
--  100 : courriel avec lignes d'envoi par e-mail (Envoyer : cas qui passe, [COU-R19] question, [COU-R26]/[COU-R27] statut).
--  101 : courriel sans aucune ligne ([COU-R18] : traitement interrompu).
--  102 : courriel déjà envoyé partiellement (statut de l'en-tête visible dans la liste).
INSERT INTO "EMAILING_ENTETE" ("IDEMAILING_ENTETE", "DATE", "HEURE", "LIBELLE", "OBJETDUMAIL", "CORPSDUMAIL", "DEMANDEACCUSEDELECTURE", "PIECEJOINTE_COMPLEMENTAIRE_NOM", "PIECEJOINTE_COMPLEMENTAIRE", "STATUTENVOI")
VALUES
  (100, '2026-11-02', '09:30:00', 'Relevé des apports 11/2026', 'Votre relevé des apports', 'Bonjour, veuillez trouver ci-joint votre relevé des apports.', TRUE, 'Notice.pdf', decode('JVBERi0xLjQK', 'base64'), NULL),
  (101, '2026-11-15', '14:00:00', 'Convocation assemblée', 'Convocation', 'Bonjour, vous êtes convoqué à l''assemblée générale.', FALSE, NULL, NULL, NULL),
  (102, '2026-10-05', '10:00:00', 'Information producteur', 'Information', 'Bonjour.', FALSE, NULL, NULL, 'Envoi réussi partiellement')
ON CONFLICT DO NOTHING;

-- Liste des envois de courriels, « Supprimer (Suppr) » cas nominal : la recette choisit la DERNIÈRE ligne de la liste
-- (tri du plus récent au plus ancien). 103 à 105 sont des envois anciens, plus anciens que tous les autres, qu'aucune
-- ligne EMAILING_DETAIL ne référence : leur suppression passe (« Enregistré. »), alors qu'un envoi qui a des lignes
-- (100, 102, jeu fictif) est refusé par la base (« La suppression a été refusé. »). Trois lignes : la recette peut être
-- rejouée sur une base non remise à neuf. [COU-R2] / [COU-R4] : la ligne choisie puis retirée (Ctrl+clic) donne
-- « Aucune ligne sélectionnée dans la liste en cours ».
INSERT INTO "EMAILING_ENTETE" ("IDEMAILING_ENTETE", "DATE", "HEURE", "LIBELLE", "OBJETDUMAIL", "CORPSDUMAIL", "DEMANDEACCUSEDELECTURE", "STATUTENVOI")
VALUES
  (103, '2000-01-03', '08:00:00', 'Envoi d''essai ancien n° 1', 'Essai', 'Bonjour, envoi d''essai sans destinataire.', FALSE, NULL),
  (104, '2000-01-04', '08:00:00', 'Envoi d''essai ancien n° 2', 'Essai', 'Bonjour, envoi d''essai sans destinataire.', FALSE, NULL),
  (105, '2000-01-05', '08:00:00', 'Envoi d''essai ancien n° 3', 'Essai', 'Bonjour, envoi d''essai sans destinataire.', FALSE, NULL)
ON CONFLICT DO NOTHING;

-- Lignes : 100 et 101 par e-mail (101 sans adresse 2 : cocher l'adresse 2 est refusé, « Adresse email 2 invalide. ») ;
-- 102 par courrier (onglet « Envois par courriers (détail) ») ; 103 et 104 pour le courriel 102.
INSERT INTO "EMAILING_DETAIL" ("IDEMAILING_DETAIL", "IDEMAILING_ENTETE", "IDAPPORTEURS", "ADRESSEEMAIL", "ADRESSEEMAIL2", "ADRESSEEMAIL3", "PIECEJOINTE", "ENVOIPARCOURRIER", "STATUTENVOI")
VALUES
  (100, 100, 1, 'apporteur1@exemple', 'second1@exemple', NULL, decode('JVBERi0xLjQK', 'base64'), FALSE, NULL),
  (101, 100, 1, 'apporteur2@exemple', NULL, NULL, decode('JVBERi0xLjQK', 'base64'), FALSE, NULL),
  (102, 100, 1, NULL, NULL, NULL, decode('JVBERi0xLjQK', 'base64'), TRUE, NULL),
  (103, 102, 1, 'apporteur3@exemple', NULL, NULL, decode('JVBERi0xLjQK', 'base64'), FALSE, 'Envoi réussi'),
  (104, 102, 1, 'apporteur4@exemple', NULL, NULL, decode('JVBERi0xLjQK', 'base64'), FALSE, E'Impossible d''envoyer l''email : \r\nDestinataire refusé.')
ON CONFLICT DO NOTHING;

-- Préparation d'un E-Mail : objet et corps enregistrés par référence d'état (Ecrit_EmailEdition).
-- Une saisie dont le corps contient une tabulation est refusée ([COU-R6]) : cas à saisir en recette.
INSERT INTO "EMAIL_EDITON" ("IDEMAIL_EDITON", "ReferenceEtat", "Objetemail", "CorpsEmail")
VALUES
  (100, 'FA_IF_001', 'Votre facture', 'Bonjour, veuillez trouver ci-joint votre facture.'),
  (101, 'PA-EC-01', 'Votre relevé de parts sociales', 'Bonjour, veuillez trouver ci-joint votre relevé.')
ON CONFLICT DO NOTHING;

-- Liens internet (page « Liens internet », FEN_lien_internet) : la table LIEN_INTERNET est lue par la ressource
-- de son module propriétaire ; ces lignes fictives donnent à la page une liste à afficher, regroupée par famille.
--  100 : site (IDTypeLien = 1, ouverture dans le navigateur), désignation reprise de la maquette fen_lien_internet.
--  101 : site d'une autre famille ; 102 : adresse e-mail (IDTypeLien = 2, ouverture par « mailto: »), sans domaine.
INSERT INTO "LIEN_INTERNET" ("IDLIEN_INTERNET", "IDTypeLien", "Libelle_TypeLien", "Famille", "Designation", "Adresse", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
VALUES
  (100, 1, 'Site', 'Douanes', 'Portail des déclarations douanières', 'https://portail-douane.exemple', '2026-11-02 09:00:00'),
  (101, 1, 'Site', 'Viticulture', 'Portail viticole de la coopérative', 'https://portail-viticole.exemple', '2026-11-02 09:05:00'),
  (102, 2, 'Mail', 'Douanes', 'Service des douanes (messagerie)', 'service.douanes@exemple', '2026-11-02 09:10:00')
ON CONFLICT DO NOTHING;

-- Liste des liens internets (Table_LIEN_INTERNET) : 1 100 liens d'essai (1000 à 2099) pour que [COU-R9]
-- (1 000 lignes sélectionnées ou plus, Ctrl+A → question « Vous avez demandé à passer en modification sur … fiche(s). »)
-- se vérifie, et pour laisser de la marge à « Supprimer (Suppr) — cas nominal », qui supprime la DERNIÈRE ligne
-- (tri par identifiant croissant) lors des recettes en parallèle. Désignation et adresse uniques (contraintes de la
-- base), longueurs 40 et 100 respectées ; adresses sans domaine réel.
INSERT INTO "LIEN_INTERNET" ("IDLIEN_INTERNET", "IDTypeLien", "Libelle_TypeLien", "Famille", "Designation", "Adresse", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
SELECT n, 1, 'Site', 'Essai', 'Lien d''essai n° ' || n, 'https://essai-' || n || '.exemple', TIMESTAMP '2026-01-01 08:00:00'
FROM generate_series(1000, 2099) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"LIEN_INTERNET"', 'IDLIEN_INTERNET'), (SELECT MAX("IDLIEN_INTERNET") FROM "LIEN_INTERNET"));

-- Listes des textes courriers (Table_TEXTE_COURRIER) / Fiche texte courrier : textes fictifs.
--  100 : texte complet (cas qui passe : modification, consultation). 101 : texte sans corps (le texte est facultatif).
--  102 : autre texte. Le code est unique (uq_TEXTE_COURRIER_CODE) : saisir « RELANCE1 » en création est refusé.
INSERT INTO "TEXTE_COURRIER" ("IDTEXTE_COURRIER", "CODE", "LIBELLE", "TEXTE", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
VALUES
  (100, 'RELANCE1', 'Relance de règlement', 'Bonjour, sauf erreur de notre part, votre règlement n''est pas parvenu.', '2026-11-02 09:00:00'),
  (101, 'VOEUX', 'Voeux de fin d''année', NULL, '2026-11-02 09:05:00'),
  (102, 'CONVOC', 'Convocation à l''assemblée', 'Bonjour, vous êtes convoqué à l''assemblée générale.', '2026-11-02 09:10:00')
ON CONFLICT DO NOTHING;

-- 1 100 textes d'essai (1000 à 2099) : [COU-R14] (1 000 lignes sélectionnées ou plus, Ctrl+A) se vérifie, et
-- « Supprimer (Suppr) — cas nominal » (DERNIÈRE ligne, tri par identifiant croissant) a de la marge en parallèle.
-- Code unique de 20 caractères au plus, libellé de 50 au plus.
INSERT INTO "TEXTE_COURRIER" ("IDTEXTE_COURRIER", "CODE", "LIBELLE", "TEXTE", "DATEHEURE_MODIFICATION") OVERRIDING SYSTEM VALUE
SELECT n, 'TC' || n, 'Texte d''essai n° ' || n, 'Texte d''essai.', TIMESTAMP '2026-01-01 08:00:00'
FROM generate_series(1000, 2099) AS n
ON CONFLICT DO NOTHING;
SELECT setval(pg_get_serial_sequence('"TEXTE_COURRIER"', 'IDTEXTE_COURRIER'), (SELECT MAX("IDTEXTE_COURRIER") FROM "TEXTE_COURRIER"));
SELECT setval(pg_get_serial_sequence('"EMAILING_ENTETE"', 'IDEMAILING_ENTETE'), (SELECT MAX("IDEMAILING_ENTETE") FROM "EMAILING_ENTETE"));
SELECT setval(pg_get_serial_sequence('"EMAILING_DETAIL"', 'IDEMAILING_DETAIL'), (SELECT MAX("IDEMAILING_DETAIL") FROM "EMAILING_DETAIL"));
SELECT setval(pg_get_serial_sequence('"EMAIL_EDITON"', 'IDEMAIL_EDITON'), (SELECT MAX("IDEMAIL_EDITON") FROM "EMAIL_EDITON"));
