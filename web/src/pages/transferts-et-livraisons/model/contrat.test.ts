/*
 * Vérification du modèle de la liste et de la fiche des contrats (docs/origine/table_contrat.md, fiche_contrat.md).
 *
 * Même convention que les autres modèles d'écran : tant que vitest n'est pas ajouté à web/, ce fichier n'est vérifié
 * que par les types ; chaque fonction lève une erreur au premier cas faux.
 */
import {
  calculerAlcoolPur,
  calculerMinMax,
  champsObligatoiresManquants,
  degreVolumeDepuisAlcool,
  demandeConfirmationLignesNombreuses,
  recapitulatif,
  refusChampsObligatoires,
  soldeEtPourcentage,
} from './contrat';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

/** [TRA-R29] question à partir de 1 000 lignes choisies */
export function verifierLignesNombreuses(): void {
  const titre = '[Table_CONTRAT.Ouvre_Fiche/TRA-R29] question à partir de 1 000 fiches';
  attendre(!demandeConfirmationLignesNombreuses(999), `${titre} — 999 : pas de question`);
  attendre(demandeConfirmationLignesNombreuses(1000), `${titre} — 1 000 : question (borne incluse)`);
}

/** Fiche contrat.Controle_Fiche_Local : champs obligatoires */
export function verifierChampsObligatoires(): void {
  const complet = { IDAPPORTEURS: '1', IDZONE_VITICOLE: '1', IDAPPORT_TYPE: '1', NUMC: '100', TypeMLV: 'M', IDTYPEVIN: '' };
  attendre(refusChampsObligatoires(complet) === undefined, 'contrat de marcs complet : enregistré, type de vin non exigé');
  attendre(
    champsObligatoiresManquants({ ...complet, TypeMLV: 'V' }).join('|') === 'Type de vin',
    '[Controle_Fiche_Local l. 23] vins sans type de vin : refusé',
  );
  attendre(champsObligatoiresManquants({ ...complet, NUMC: '0' }).join('|') === 'Numéro de contrat', '[l. 20] numéro de contrat à 0 : refusé');
  attendre(
    champsObligatoiresManquants({}).join('|') === "Apporteur|Zone viticole|Type d'apport|Numéro de contrat|Type de produit",
    'fiche vide : tous les champs, dans l’ordre de l’origine',
  );
}

/** Fiche contrat.calculer_MinMax, calculer_AlcoolPur, calculer_DegVolume_From_Alcool */
export function verifierCalculs(): void {
  const sansType = calculerMinMax(undefined, 100, 10, 10);
  attendre(sansType.volMin === 0 && sansType.volMax === 999999.99 && sansType.degMax === 99.99, 'sans type d’apport : bornes ouvertes');
  const bornes = calculerMinMax({ TVM: 10, TVP: 99.99, TDM: 0, TDP: 2, TAM: 99.99, TAP: 0 }, 100, 10, 10);
  attendre(bornes.volMin === 90 && bornes.volMax === 999999.99, 'volume : taux 10 % et 99,99');
  attendre(bornes.degMin === 10 && bornes.degMax === 12, 'degré : taux 0 et + 2');
  attendre(bornes.apMin === 0 && bornes.apMax === 10, 'alcool pur : taux 99,99 et 0');
  attendre(calculerMinMax({ TDM: 12 }, 0, 10, 0).degMin === 0, 'degré minimum jamais négatif');
  attendre(calculerAlcoolPur(10, 120) === 12, 'alcool pur = degré × volume / 100');
  attendre(degreVolumeDepuisAlcool(0, 0, 5) === undefined, 'volume et degré à 0 : rien ne change');
  const depuisAlcool = degreVolumeDepuisAlcool(120, 10, 6);
  attendre(depuisAlcool?.degre === 5 && depuisAlcool.volume === 120, 'volume saisi : degré recalculé');
  attendre(degreVolumeDepuisAlcool(0, 10, 6)?.volume === 60, 'volume à 0 : volume recalculé depuis le degré');
}

/** Fiche contrat.MAJ_OngletRecap ; Liste des contrats, événement 21 */
export function verifierRecapitulatif(): void {
  const recap = recapitulatif(
    [
      { DATE: '2025-03-02', VOLUME: 20, ALCP: 2 },
      { DATE: '2025-02-01', VOLUME: 30, ALCP: 3 },
      { DATE: '2025-01-01', VOLUME: 99, ALCP: 9, FLAGAPPORTANNULE: true },
    ],
    40,
    10,
  );
  attendre(recap.nombre === 2 && recap.premier === '2025-02-01' && recap.dernier === '2025-03-02', 'apports annulés exclus, dates');
  attendre(recap.volumeReste === 0 && recap.alcoolReste === 5 && recap.degre === 10, 'reste jamais négatif, degré moyen');
  attendre(soldeEtPourcentage(0, 5).pourcentage === 0, 'pourcentage sans volume souscrit : 0');
}
