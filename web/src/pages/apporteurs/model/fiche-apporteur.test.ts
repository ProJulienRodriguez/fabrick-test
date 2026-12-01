/*
 * Vérification du modèle de la fiche apporteur et de la fiche RIB/IBAN (docs/origine/fiche_apporteurs.md,
 * docs/origine/fiche_cccavet4.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-societe.test.ts) : ce
 * fichier est vérifié par les types ; `verifierFicheApporteur()` lève une erreur au premier cas faux et
 * s'enveloppera dans un cas de test quand le lanceur existera.
 */
import type { Apporteurs } from '../../../entities/apporteurs';
import {
  MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR,
  bbanEnCases,
  bbanSansEspace,
  champsObligatoiresManquantsApporteur,
  completerExploitation,
  controleMatricule,
  copierApporteurDansExploitation,
  deverrouillerMessages,
  exploitationDifferente,
  feuAffiche,
} from './fiche-apporteur';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierFicheApporteur(): void {
  // OK (F5) et Nouveau (Ins.) — champs obligatoires (Controle_Fiche_Local) : tous vides, dans l'ordre d'origine.
  attendre(
    champsObligatoiresManquantsApporteur({}).join(',') === 'CODE_APPORTEUR,RAISON_SOCIALE,IDTYPE_APPORTEUR,IDPAYS,VILLE,CODEPOSTAL',
    'OK (F5) — champs obligatoires : ordre du contrôle',
  );
  attendre(MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR === 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', 'OK (F5) — message');
  const complete: Apporteurs = { CODE_APPORTEUR: 'A', RAISON_SOCIALE: 'B', IDTYPE_APPORTEUR: 1, IDPAYS: 1, VILLE: 'Ville A', CODEPOSTAL: '00100' };
  attendre(champsObligatoiresManquantsApporteur(complete).length === 0, 'OK (F5) — fiche complète');
  attendre(champsObligatoiresManquantsApporteur({ ...complete, CODE_APPORTEUR: '  ' }).join(',') === 'CODE_APPORTEUR', 'OK (F5) — code fait d’espaces');
  attendre(champsObligatoiresManquantsApporteur({ ...complete, IDPAYS: 0 }).join(',') === 'IDPAYS', 'OK (F5) — pays à 0');

  // [APP2-R38] Copier les informations de l'apporteur dans l'exploitation.
  const fiche: Apporteurs = { ...complete, NOM: 'Nom A', TELEPHONE1: '01', NOME: 'Autre' };
  const copie = copierApporteurDansExploitation(fiche);
  attendre(copie.NOME === 'Nom A' && copie.TELEPHONE1E === '01' && copie.VILLEE === 'Ville A', '[APP2-R38] copie des champs');
  attendre(exploitationDifferente(fiche) && !exploitationDifferente(copie), 'Validation_Local — exploitation différente');
  attendre(completerExploitation({ NOM: 'X' }, 'NOM').NOME === 'X', 'MAj_Champs_Exploitation — champ vide complété');
  attendre(completerExploitation({ NOM: 'X', NOME: 'Y' }, 'NOM').NOME === 'Y', 'MAj_Champs_Exploitation — champ rempli gardé');

  // [APP2-R44] Matricule déjà utilisé par un autre apporteur : feu rouge déverrouillable.
  const autres: Apporteurs[] = [{ IDAPPORTEURS: 2, NUM_MANDAT: 'M1', CODE_APPORTEUR: 'C2', RAISON_SOCIALE: 'R2' }];
  const feu = controleMatricule({ IDAPPORTEURS: 1, NUM_MANDAT: 'M1' }, autres);
  attendre(feu?.message === "Matricule : M1 déjà utilisé par l'apporteur C2 R2", '[APP2-R44] message');
  attendre(controleMatricule({ IDAPPORTEURS: 2, NUM_MANDAT: 'M1' }, autres) === null, '[APP2-R44] même apporteur');
  attendre(feu !== null && feuAffiche([feu]) === 'rouge' && feuAffiche(deverrouillerMessages([feu])) === 'orange', 'Déverrouiller — rouge vers orange');

  // Fiche RIB/IBAN : BBAN en cases de 4, enregistré sans espace.
  attendre(bbanEnCases('ABCDEFGHI') === 'ABCD EFGH I', 'RADAffiche_Local — BBAN en cases');
  attendre(bbanSansEspace('AB CD ') === 'ABCD', 'Donne_BBAN_complet — sans espace');
}
