/*
 * Vérification des contrôles de la page « Importation des apports ». Même convention que
 * shared/ui/garder-selection.test.ts : vérifié par les types tant que vitest n'est pas ajouté à web/ ;
 * chaque fonction lève une erreur au premier cas faux.
 */
import { CHAMP_MODELE, chargerModele } from '../../../entities/modele-importapport-detail';
import {
  appliquerDeblocages,
  controleFeux,
  controlesSourceFichier,
  controlesSourceQuai,
  couleurFeux,
  dateValide,
  deverrouillerTous,
  lireParametre,
  type EtatSourceFichier,
  type ValeursSaisies,
} from './controles-import-apports';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const VIDES: ValeursSaisies = { site: '0', typeApport: '0', zone: '0', typeVin: '0', produit: '0', numero: '', date: '', transporteur: '0', degre: '', produitPaiement: '0' };

function etatFichier(partiel: Partial<EtatSourceFichier>): EtatSourceFichier {
  return { idModele: 0, details: chargerModele([], 0), valeurs: VIDES, nomFichier: '', fichierChoisi: false, ...partiel };
}

function messages(liste: Array<{ message: string }>): string[] {
  return liste.map((e) => e.message);
}

/** [IMP-R48] aucun modèle choisi */
export function verifierModeleObligatoire(): void {
  attendre(messages(controlesSourceFichier(etatFichier({}))).includes("Modèle d'import obligatoire !"), '[IMP-R48] aucun modèle');
}

/** [IMP-R49] modèle choisi mais non viable */
export function verifierModeleNonViable(): void {
  const liste = messages(controlesSourceFichier(etatFichier({ idModele: 3, details: chargerModele([], 3) })));
  attendre(liste.includes("Le modèle choisi n'est pas correctement configuré !"), '[IMP-R49] modèle vide');
}

/** [IMP-R47] champ à saisir vide ; produit déverrouillable */
export function verifierChampASaisir(): void {
  const lignes = [
    CHAMP_MODELE.site,
    CHAMP_MODELE.typeApport,
    CHAMP_MODELE.apporteurCode,
    CHAMP_MODELE.zone,
    CHAMP_MODELE.numero,
    CHAMP_MODELE.date,
    'NUM_DOC_ACCOMPAGNEMENT',
    CHAMP_MODELE.transporteur,
    CHAMP_MODELE.poidsNet,
  ].map((NomChamp) => ({ IDMODELE_IMPORTAPPORT_ENTETE: 3, NomChamp, PositionDebut: 1 }));
  const avecProduit = [...lignes, { IDMODELE_IMPORTAPPORT_ENTETE: 3, NomChamp: CHAMP_MODELE.produit, ASaisir: true }];
  const elements = controlesSourceFichier(etatFichier({ idModele: 3, details: chargerModele(avecProduit, 3), nomFichier: 'a', fichierChoisi: true }));
  attendre(elements.length === 1 && elements[0].message === "Produit n'a pas été saisi !" && elements[0].deblocable, '[IMP-R47] produit à saisir');
}

/** [IMP-R50] [IMP-R51] fichier */
export function verifierFichier(): void {
  attendre(messages(controlesSourceFichier(etatFichier({ nomFichier: '  ' }))).includes('Pas de fichier sélectionné !'), '[IMP-R50] aucun fichier');
  attendre(messages(controlesSourceFichier(etatFichier({ nomFichier: 'tickets.csv' }))).includes("Le fichier sélectionné n'existe pas !"), '[IMP-R51] nom sans fichier');
  const choisi = messages(controlesSourceFichier(etatFichier({ nomFichier: 'tickets.csv', fichierChoisi: true })));
  attendre(!choisi.includes("Le fichier sélectionné n'existe pas !") && !choisi.includes('Pas de fichier sélectionné !'), 'fichier choisi');
}

/** [IMP-R43] [IMP-R44] [IMP-R45] [IMP-R46] source de l'application de quai */
export function verifierSourceQuai(): void {
  const liste = messages(controlesSourceQuai({ du: '', au: 'Essai', base: 1, fichierBase1: '', fichierBase2: 'x' }));
  attendre(liste.includes("La date de début n'est pas renseignée !"), '[IMP-R43] date de début');
  attendre(liste.includes("La date de fin n'est pas renseignée !"), '[IMP-R44] date de fin');
  attendre(liste.includes("Le fichier de l'application quai Winstar n°1 n'est pas accessible !"), '[IMP-R45] base n° 1');
  const base2 = messages(controlesSourceQuai({ du: '2026-11-01', au: '2026-11-25', base: 2, fichierBase1: '', fichierBase2: '' }));
  attendre(base2.length === 1 && base2[0] === "Le fichier de l'application quai Winstar n°2 n'est pas accessible !", '[IMP-R46] base n° 2');
}

/** DateValide */
export function verifierDateValide(): void {
  attendre(dateValide('2024-02-29') && !dateValide('2025-02-29') && !dateValide('Essai') && !dateValide(''), 'DateValide');
}

/** Feux : rouge bloquant, puis déverrouillage */
export function verifierFeux(): void {
  const elements = [{ cle: 'Modele_IDPRODUITS', niveau: 2 as const, message: "Produit n'a pas été saisi !", deblocable: true }];
  const feux = appliquerDeblocages(elements, []);
  attendre(couleurFeux(feux) === -2 && !controleFeux(feux), 'rouge déverrouillable');
  const cles = deverrouillerTous(feux, []);
  attendre(controleFeux(appliquerDeblocages(elements, cles)), 'déverrouillé : orange');
  attendre(couleurFeux([]) === 1000, 'sans message');
}

/** [COM-R5] paramètre non défini */
export function verifierParametreNonDefini(): void {
  const lecture = lireParametre([], [], 'Apports[Import]', 'FichierImport');
  attendre(lecture.erreurs.includes("Le paramètre Apports[Import] FichierImport n'est pas défini comme un paramètre valide"), '[COM-R5]');
}
