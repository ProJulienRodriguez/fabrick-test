/*
 * Vérification du modèle de la liste et de la fiche des volumes SV8 (docs/origine/table_sv8_volume.md,
 * docs/origine/fiche_sv8_volume.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que liste-produits-sv8.test.ts) : ce fichier
 * est vérifié par les types ; `verifierVolumesSv8()` lève une erreur au premier cas faux et s'enveloppera dans un cas
 * de test quand le lanceur existera.
 */
import { aucuneLigneChoisie, demandeConfirmationSelectionLongue } from './liste-declarations';
import {
  alcoolALivrer,
  alcoolALivrerGrise,
  champsVolumeManquants,
  hectosTotauxVisible,
  idVolume,
  joindreVolumes,
  produitsDeLaZone,
  tauxDuCouple,
  trierVolumes,
  valeurSaisie,
} from './liste-volumes-sv8';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierVolumesSv8(): void {
  attendre(aucuneLigneChoisie(0) && !aucuneLigneChoisie(1), '[DEC-R60] [DEC-R62] aucune ligne choisie → message ; une ligne → pas de message');
  attendre(demandeConfirmationSelectionLongue(1000) && !demandeConfirmationSelectionLongue(999), '[DEC-R61] question à partir de 1 000 lignes (borne incluse)');

  attendre(idVolume({ IDSV8_VOLUME: 7 }) === 7 && idVolume({}) === undefined, 'identifiant connu ou absent');
  attendre(trierVolumes([{ IDSV8_VOLUME: 5 }, { IDSV8_VOLUME: 3 }]).map(idVolume).join() === '3,5', 'tri par identifiant');

  const jointes = joindreVolumes(
    [{ IDSV8_VOLUME: 1, IDSV8_PRODUIT: 10, IDAPPORTEURS: 20, IDZONE_VITICOLE: 30 }, { IDSV8_VOLUME: 2, IDSV8_PRODUIT: 99 }],
    [{ IDSV8_PRODUIT: 10, LIBELLE: 'Marcs' }],
    [{ IDAPPORTEURS: 20, CODE_APPORTEUR: 'A20', RAISON_SOCIALE: 'Essai', NOCVI_EVV: 'CVI' }],
    [{ IDZONE_VITICOLE: 30, LIBELLE: 'Zone' }],
  );
  attendre(
    jointes[0].LIBELLE_PRODUIT === 'Marcs' && jointes[0].CODE_APPORTEUR === 'A20' && jointes[0].Raison_sociale === 'Essai' &&
      jointes[0].LIBELLE_ZONE_VITICOLE === 'Zone' && jointes[0].NoCVI_EVV === 'CVI',
    'Req_Table_SV8_VOLUME : produit, apporteur et zone joints',
  );
  attendre(jointes[1].LIBELLE_PRODUIT === undefined && jointes.length === 2, 'liaison absente : colonne vide, ligne gardée');

  const liens = [
    { IDZONE_VITICOLE: 1, IDSV8_PRODUIT: 10, TAUX: 0.15 },
    { IDZONE_VITICOLE: 2, IDSV8_PRODUIT: 11, TAUX: 0.25 },
    { IDZONE_VITICOLE: 1, IDSV8_PRODUIT: 99, TAUX: 0.3 },
  ];
  const produits = [{ IDSV8_PRODUIT: 10, LIBELLE: 'Marcs' }, { IDSV8_PRODUIT: 11, LIBELLE: 'Lies' }];
  const options = produitsDeLaZone(liens, produits, 1);
  attendre(options.length === 1 && options[0].valeur === '10' && options[0].libelle === 'Marcs', 'Filtre_Combo_Produit_Sur_Zone : produits existants de la zone');
  attendre(produitsDeLaZone(liens, produits, undefined).length === 0, 'Filtre_Combo_Produit_Sur_Zone : sans zone, aucun produit');

  attendre(tauxDuCouple(liens, 2, 11) === 0.25, 'Recherche_Taux : couple trouvé');
  attendre(tauxDuCouple(liens, 2, 10) === undefined && tauxDuCouple(liens, undefined, 10) === undefined, 'Recherche_Taux : couple absent ou incomplet');

  attendre(alcoolALivrer(10, 0.12) === 1.2, 'Maj_Champs : TAUX <> 0 → ALCLIV = Arrondi(HLPRO * TAUX, 2)');
  attendre(alcoolALivrer(1.005, 1) === 1.01 && alcoolALivrer(-1.005, 1) === -1.01, 'Maj_Champs : la moitié s\'éloigne de zéro');
  attendre(alcoolALivrer(10, 0) === undefined, 'Maj_Champs : TAUX = 0 → ALCLIV inchangé');
  attendre(alcoolALivrerGrise(0.1, 'Modif') && !alcoolALivrerGrise(0, 'Modif') && alcoolALivrerGrise(0, 'Visu'), 'Maj_Champs : ALCLIV grisé');
  attendre(hectosTotauxVisible({ APPORTEUR_PARTIEL: true }) && !hectosTotauxVisible({ APPORTEUR_PARTIEL: false }) && !hectosTotauxVisible(undefined), 'Maj_Champs : HLTOTAUX visible si apporteur partiel');

  attendre(valeurSaisie('1,5') === 1.5 && valeurSaisie('abc') === 0 && valeurSaisie('') === 0, 'Val : saisie numérique');
  attendre(!champsVolumeManquants('2025', '1', '10', '1'), 'Controle_Fiche_Local : fiche complète acceptée');
  attendre(champsVolumeManquants('', '1', '10', '1') && champsVolumeManquants('2025', '', '10', '1'), 'Controle_Fiche_Local : campagne ou apporteur manquant refusé');
  attendre(champsVolumeManquants('2025', '1', '', '1') && champsVolumeManquants('2025', '1', '10', ''), 'Controle_Fiche_Local : produit ou zone manquant refusé');
}
