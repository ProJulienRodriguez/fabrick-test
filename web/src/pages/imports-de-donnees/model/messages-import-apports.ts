/*
 * Messages d'origine de la page « Importation des apports », listés dans ses replis (maquette
 * docs/maquettes/fen_import_apport.html). Textes d'origine (docs/specs/fen_import_apport.md,
 * docs/origine/fen_import_apport.md, docs/origine/procedures.md), sans correction.
 */
import type { MessageDocumente } from '../../../shared/ui';

const ACTIONS = 'Ouverture, Sélectionner le fichier, Suivant, Actualiser';

export const MESSAGES_CONTROLE: MessageDocumente[] = [
  { nature: 'Contrôle', texte: "Modèle d'import obligatoire !", contexte: `${ACTIONS} · aucun modèle choisi` },
  { nature: 'Contrôle', texte: "Le modèle choisi n'est pas correctement configuré !", contexte: 'Mêmes actions · modèle incomplet' },
  { nature: 'Contrôle', texte: 'Pas de fichier sélectionné !', contexte: 'Mêmes actions · aucun fichier choisi' },
  { nature: 'Contrôle', texte: "Le fichier sélectionné n'existe pas !", contexte: 'Mêmes actions · aucun fichier choisi pour le nom affiché' },
  { nature: 'Contrôle', texte: "[champ] n'a pas été saisi !", contexte: 'Mêmes actions · valeur par défaut « à saisir » laissée vide' },
  { nature: 'Contrôle', texte: 'Valeur par défaut du champ [champ] incorrecte', contexte: 'Contrôle du modèle · valeur par défaut invalide' },
  { nature: 'Contrôle', texte: 'Paramétrage du champ [champ] obligatoire', contexte: 'Contrôle du modèle · champ obligatoire absent' },
  { nature: 'Contrôle', texte: "Identification de l'apporteur (code ou CVI) obligatoire", contexte: 'Contrôle du modèle · ni code ni CVI' },
  {
    nature: 'Contrôle',
    texte: "Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps",
    contexte: 'Contrôle du modèle · code et CVI',
  },
  {
    nature: 'Avertissement',
    texte: 'Paramétrer le poids brut, la tare et le poids net peut entraîner des incohérences',
    contexte: 'Contrôle du modèle · les trois poids',
  },
  { nature: 'Contrôle', texte: 'Le poids brut est paramétré mais pas la tare', contexte: 'Contrôle du modèle · poids brut sans tare' },
  { nature: 'Contrôle', texte: 'La tare est paramétrée mais pas le poids brut', contexte: 'Contrôle du modèle · tare sans poids brut' },
  { nature: 'Contrôle', texte: 'Aucun poids, ni le volume ne sont paramétrés', contexte: 'Contrôle du modèle · aucun poids' },
  { nature: 'Contrôle', texte: 'Le numéro par défaut doit être supérieur à 0 !', contexte: "Contrôle du modèle · n° d'apport par défaut nul ou négatif" },
  { nature: 'Contrôle', texte: "La date de début n'est pas renseignée !", contexte: 'Source application de quai · « Apports du » vide' },
  { nature: 'Contrôle', texte: "La date de fin n'est pas renseignée !", contexte: 'Source application de quai · « Au » vide' },
  {
    nature: 'Contrôle',
    texte: "Le fichier de l'application quai Winstar n°1 n'est pas accessible !",
    contexte: 'Source application de quai · base n° 1 (même message pour la base n° 2)',
  },
  { nature: 'Information', texte: 'pas encore, développé', contexte: 'Suivant · modèle au format Excel' },
  { nature: 'Information', texte: 'cas [format] inattendu', contexte: 'Suivant · format de modèle inconnu' },
  { nature: 'Erreur', texte: '[message d’erreur du système]', contexte: 'Suivant · ouverture du fichier impossible' },
  { nature: 'Question', texte: "Valider l'import des tickets valides?", contexte: 'Valider · avant d’écrire les apports' },
  { nature: 'Erreur', texte: "Importation d'apports Erreur à l'ouverture de la transaction [détail]", contexte: 'Valider · transaction impossible' },
  { nature: 'Erreur', texte: "Importation d'apports Erreur lors de l'écriture de l'apport ligne [ligne]", contexte: 'Valider · écriture refusée' },
];

export const MESSAGES_PARAMETRES: MessageDocumente[] = [
  { nature: 'Erreur', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Lecture ou écriture d’un paramètre · famille vide ou trop longue' },
  { nature: 'Erreur', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Lecture ou écriture d’un paramètre · clé vide ou trop longue' },
  {
    nature: 'Erreur',
    texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] La valeur doit être comprise entre 0 et 255 caractéres',
    contexte: 'Écriture d’un paramètre · valeur trop longue',
  },
  { nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Paramètre inconnu des définitions' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être un booléen (0,1)', contexte: 'Écriture d’un paramètre booléen' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être numérique', contexte: 'Écriture d’un paramètre numérique' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre]', contexte: 'Écriture · trop de décimales' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne minimum : [borne]', contexte: 'Écriture · sous la borne minimum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne maximum : [borne]', contexte: 'Écriture · au-dessus de la borne maximum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être une date', contexte: 'Écriture d’un paramètre date' },
];
