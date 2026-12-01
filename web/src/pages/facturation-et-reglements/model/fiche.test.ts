/*
 * Vérification du modèle des fiches du lot (docs/origine/fiche_banques.md, docs/origine/fiche_virements.md).
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que pages/apporteurs/model/fiche-apporteur.test.ts) :
 * ce fichier est vérifié par les types ; `verifierFiches()` lève une erreur au premier cas faux.
 */
import {
  aucuneGenerationCochee,
  bbanEnCases,
  bbanSansEspace,
  champsObligatoiresManquantsBanque,
  champsObligatoiresManquantsCollecte,
  champsObligatoiresManquantsExport,
  champsObligatoiresManquantsRacine,
  champsObligatoiresManquantsTva,
  champsObligatoiresManquantsVirement,
  montantCollecte,
  ribSuitIban,
} from './fiche';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierFiches(): void {
  // Fiche banque — Controle_Fiche_Local l. 921-923 : pays, ville, code postal obligatoires.
  attendre(champsObligatoiresManquantsBanque({}).join(',') === 'IDPAYS,Ville,CodePostal', 'banque vide');
  attendre(champsObligatoiresManquantsBanque({ IDPAYS: 1, Ville: 'X', CodePostal: '00000' }).length === 0, 'banque complète');
  attendre(champsObligatoiresManquantsBanque({ IDPAYS: 1, Ville: '  ', CodePostal: '00000' }).join(',') === 'Ville', 'ville en espaces');
  // Fiche virement — Controle_Fiche_Local l. 733-736 : mode, date, banque, libellé.
  attendre(champsObligatoiresManquantsVirement({}).join(',') === 'IDMODE_REGLEMENT,DATE_VIREMENT,IDBANQUES,LIBELLE', 'virement vide');
  attendre(champsObligatoiresManquantsVirement({ IDMODE_REGLEMENT: 1, DATE_VIREMENT: '2026-01-01', IDBANQUES: 2, LIBELLE: 'L' }).length === 0, 'virement complet');
  // Fiche racine comptable — Controle_Fiche_Local l. 745-749 : code, libellé, racine obligatoires.
  attendre(champsObligatoiresManquantsRacine({}).join(',') === 'CODE,LIBELLE,RACINE_COMPTABLE', 'racine vide');
  attendre(champsObligatoiresManquantsRacine({ CODE: 'C', LIBELLE: 'L', RACINE_COMPTABLE: '411' }).length === 0, 'racine complète');
  // Fiche taux de TVA — Controle_Fiche_Local l. 744-747 : code, libellé obligatoires.
  attendre(champsObligatoiresManquantsTva({}).join(',') === 'CODE,LIBELLE', 'taux de TVA vide');
  attendre(champsObligatoiresManquantsTva({ CODE: 'C', LIBELLE: 'L' }).length === 0, 'taux de TVA complet');
  attendre(champsObligatoiresManquantsTva({ CODE: '', LIBELLE: 'L' }).join(',') === 'CODE', 'taux de TVA sans code');
  // Fiche extraction comptable — Controle_Fiche_Local l. 731-733.
  attendre(champsObligatoiresManquantsExport({}).join(',') === 'DATE_EXPORT,LIBELLE', 'extraction vide');
  attendre(aucuneGenerationCochee({}), 'aucune génération cochée');
  attendre(!aucuneGenerationCochee({ GENERATION_REGLEMENT: true }), 'génération des règlements cochée');
  // DecortiquerBBAN_Complet / Donne_BBAN_complet.
  attendre(bbanEnCases('AAAABBBBCC') === 'AAAA BBBB CC', 'cases du BBAN');
  attendre(bbanSansEspace('AAAA BBBB CC') === 'AAAABBBBCC', 'BBAN sans espace');
  // MAJ_rib : RIB tiré de l'IBAN seulement pour un IBAN français de 23 caractères.
  attendre(ribSuitIban('fr', 'A'.repeat(23)), 'IBAN français');
  attendre(!ribSuitIban('BE', 'A'.repeat(23)), 'IBAN étranger');
  attendre(!ribSuitIban('FR', 'A'.repeat(22)), 'BBAN incomplet');
  // Fiche collecte — Controle_Fiche_Local l. 748-749 : campagne et apporteur obligatoires.
  attendre(champsObligatoiresManquantsCollecte({}).join(',') === 'CAMPAGNE,IDAPPORTEURS', 'collecte vide');
  attendre(champsObligatoiresManquantsCollecte({ CAMPAGNE: '2025' }).join(',') === 'IDAPPORTEURS', 'collecte sans apporteur');
  attendre(champsObligatoiresManquantsCollecte({ CAMPAGNE: 2025, IDAPPORTEURS: 1 }).length === 0, 'collecte complète');
  // Fiche collecte — Maj_Champ : MONTANT = Arrondi(ALCOOL * TARIF, 2), décimal exact (DEC-33).
  attendre(montantCollecte('12.345', '3.1') === '38.27', 'montant arrondi au centime');
  attendre(montantCollecte('0.005', '1') === '0.01', 'demi-centime arrondi loin de zéro');
  attendre(montantCollecte('-0.005', '1') === '-0.01', 'montant négatif');
  attendre(montantCollecte('4', '2,5') === '10.00', 'virgule décimale');
  attendre(montantCollecte('', '2.5') === '0.00', 'alcool vide');
  attendre(montantCollecte('abc', '2') === '', 'saisie non numérique');
}
