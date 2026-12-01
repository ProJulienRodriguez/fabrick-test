-- Jeu d'essai métier du lot L19 (Connexion) : données FICTIVES, identifiants à partir de 100.
-- Chargé avant chaque recette ; INSERT … ON CONFLICT DO NOTHING (rejouable).
-- Les comptes ne sont pas ici : leur table n'est pas encore dans schema.sql (DEC-18) ; les comptes
-- de recette sont amorcés au démarrage (RECETTE_COMPTE_*). Les empreintes ne se calculent pas en SQL :
-- les colonnes MotPasse* restent vides ou portent une valeur masquée qui ne correspond à aucun mot de passe.

-- GPU_HistoMdp :
--  100 essai.actif  : mis à jour récemment → [CON-R15] laisse passer (selon la durée réglée).
--  101 essai.expire : Date_Maj ancienne → [CON-R15] refuse dès qu'une durée est réglée (sans réglage : aucune expiration).
--  102 essai.histo  : trois empreintes masquées (fictives) → décalage de Maj_Histo_MotPasse visible.
INSERT INTO "GPU_HistoMdp" ("IDGPU_HistoMdp", "Login", "Date_Maj", "MotPasse1", "MotPasse2", "MotPasse3") VALUES
  (100, 'essai.actif', '2025-09-15', '', '', ''),
  (101, 'essai.expire', '2020-01-01', '', '', ''),
  (102, 'essai.histo', '2025-06-01', '$masque$1', '$masque$2', '$masque$3')
ON CONFLICT DO NOTHING;
