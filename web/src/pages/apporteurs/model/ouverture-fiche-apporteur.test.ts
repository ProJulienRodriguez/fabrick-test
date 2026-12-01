/*
 * Vérification de l'ouverture de la fiche apporteur depuis la liste des apporteurs (docs/specs/fiche_apporteurs.md,
 * « Accès » : Consulter, Modifier (Ctrl+M), Nouveau (Inser) ; docs/origine/fiche_apporteurs.md, Déclarations globales).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-apporteur.test.ts) : ce fichier
 * est vérifié par les types ; `verifierOuvertureFicheApporteur()` lève une erreur au premier cas faux.
 */
import type { Apporteurs } from '../../../entities/apporteurs';
import { ficheEnLectureSeule, lireOuvertureFicheApporteur, parcoursApresCreation, parcoursFicheApporteur } from './ouverture-fiche-apporteur';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const APPORTEURS: Apporteurs[] = [{ IDAPPORTEURS: 1 }, { IDAPPORTEURS: 2 }, { IDAPPORTEURS: 3 }, { IDAPPORTEURS: 4 }];

const idsDe = (lignes: readonly Apporteurs[]) => lignes.map((a) => a.IDAPPORTEURS).join(',');

export function verifierOuvertureFicheApporteur(): void {
  // Accès direct par l'adresse : valeurs par défaut de l'origine (« Modif », filtre vide).
  const direct = lireOuvertureFicheApporteur({});
  attendre(direct.mode === 'Modif' && direct.ids === null, 'accès direct : modification, sans filtre');
  const tous = parcoursFicheApporteur(APPORTEURS, direct.ids);
  attendre(idsDe(tous.parcours) === '1,2,3,4' && tous.rang === 0, 'accès direct : tous les apporteurs, premier affiché');

  // Modifier (Ctrl+M) : identifiants séparés par « | », parcours limité au filtre, dans l'ordre reçu.
  const modif = lireOuvertureFicheApporteur({ mode: 'Modif', ids: '3|1' });
  attendre(modif.mode === 'Modif' && modif.ids?.join(',') === '3,1', 'Modifier : mode et identifiants reçus');
  const filtre = parcoursFicheApporteur(APPORTEURS, modif.ids);
  attendre(idsDe(filtre.parcours) === '3,1' && filtre.rang === 0 && filtre.absents.length === 0, 'Modifier : premier identifiant affiché, ordre reçu');

  // Consulter : même apporteur, en consultation.
  const visu = lireOuvertureFicheApporteur({ mode: 'Visu', ids: '2' });
  attendre(visu.mode === 'Visu' && idsDe(parcoursFicheApporteur(APPORTEURS, visu.ids).parcours) === '2', 'Consulter : apporteur reçu, consultation');

  // Nouveau (Inser) : création, sans filtre (identifiants vides).
  const creation = lireOuvertureFicheApporteur({ mode: 'Création', ids: '' });
  attendre(creation.mode === 'Création' && creation.ids === null, 'Nouveau : création, sans filtre');

  // Identifiant demandé absent des apporteurs lus : signalé, jamais attendu.
  const absent = parcoursFicheApporteur(APPORTEURS, [9, 2]);
  attendre(idsDe(absent.parcours) === '2' && absent.absents.join(',') === '9', 'identifiant absent : écarté et signalé');
  const aucun = parcoursFicheApporteur(APPORTEURS, [9]);
  attendre(aucun.parcours.length === 0 && aucun.absents.join(',') === '9', 'aucun identifiant trouvé : parcours vide');

  // Fiche non modifiable : consultation, ou aucun apporteur demandé trouvé (liste lue).
  attendre(ficheEnLectureSeule('Visu', [2], 1, true), 'Consulter : non modifiable');
  attendre(!ficheEnLectureSeule('Modif', [2], 1, true), 'Modifier : modifiable');
  attendre(ficheEnLectureSeule('Modif', [9], 0, true), 'Modifier, apporteur introuvable : non modifiable');
  attendre(!ficheEnLectureSeule('Modif', null, 0, true), 'accès direct sans apporteur : modifiable (création possible)');
  attendre(!ficheEnLectureSeule('Création', null, 0, true), 'Nouveau : modifiable');

  // Nouveau (Ins.) puis OK : l'apporteur créé est parcouru, à la fin du filtre reçu ou de tous les apporteurs.
  const avecFiltre = parcoursApresCreation([3, 1], 7, 4);
  attendre(avecFiltre.filtre?.join(',') === '3,1,7' && avecFiltre.rang === 2, 'création avec filtre : ajouté en fin de filtre');
  const sansFiltre = parcoursApresCreation(null, 7, 4);
  attendre(sansFiltre.filtre === null && sansFiltre.rang === 4, 'création sans filtre : dernier de tous les apporteurs');

  // Mode inconnu et identifiants illisibles : modification sans filtre.
  const inconnu = lireOuvertureFicheApporteur({ mode: 'Autre', ids: 'x||0' });
  attendre(inconnu.mode === 'Modif' && inconnu.ids === null, 'valeurs illisibles : modification, sans filtre');
}
