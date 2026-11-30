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
  champsObligatoiresManquantsExport,
  champsObligatoiresManquantsVirement,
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
}
