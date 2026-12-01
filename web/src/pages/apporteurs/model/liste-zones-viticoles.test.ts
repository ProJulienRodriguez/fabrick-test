/*
 * Vérification du modèle de la liste et de la fiche des zones viticoles (docs/origine/table_zone_viticole.md,
 * docs/origine/fiche_zone_viticole.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que liste-communes.test.ts) : ce fichier est
 * vérifié par les types ; `verifierZonesViticoles()` lève une erreur au premier cas faux et s'enveloppera dans un cas
 * de test quand le lanceur existera.
 */
import {
  aucuneZoneChoisie,
  basculerZone,
  champsZoneManquants,
  demandeConfirmationZones,
  produitsAEcrire,
  produitsDeLaZone,
  questionZonesNombreuses,
  rangZone,
  zonesChoisiesDansLOrdre,
} from './liste-zones-viticoles';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierZonesViticoles(): void {
  attendre(aucuneZoneChoisie(0), '[APP2-R46] [APP2-R48] aucune ligne choisie → message');
  attendre(!aucuneZoneChoisie(1), '[APP2-R46] [APP2-R48] une ligne choisie → pas de message');
  attendre(demandeConfirmationZones(1000), '[APP2-R47] 1 000 lignes choisies (borne incluse) → question');
  attendre(!demandeConfirmationZones(999), '[APP2-R47] 999 lignes choisies → pas de question');
  attendre(
    questionZonesNombreuses(1001) === 'Vous avez demandé à passer en modification sur 1001 fiche(s). Cette opération peut être relativement longue.',
    '[APP2-R47] texte de la question',
  );
  attendre(basculerZone([1, 2], 3, false).join() === '3', 'clic simple : la seule ligne cliquée');
  attendre(basculerZone([1, 2], 2, true).join() === '1', 'Ctrl+clic : la ligne choisie est retirée');
  attendre(zonesChoisiesDansLOrdre([{ IDZONE_VITICOLE: 5 }, { IDZONE_VITICOLE: 3 }], [3, 5]).join() === '5,3', 'ordre de la table');
  attendre(rangZone(9, 3) === 2 && rangZone(-1, 3) === 0 && rangZone(0, 0) === -1, 'parcours borné');
  attendre(champsZoneManquants(' ', 'Libellé') && champsZoneManquants('C', '') && !champsZoneManquants('C', 'L'), 'Controle_Fiche_Local');
  const lues = produitsDeLaZone([{ IDZONE_VITICOLE: 7, IDSV8_PRODUIT: 1, TAUX: 2 }, { IDZONE_VITICOLE: 8, IDSV8_PRODUIT: 2 }], 7);
  attendre(lues.length === 1 && !lues[0].nouvelle, 'RADAffiche_Local : produits de la zone seulement');
  attendre(produitsDeLaZone([{ IDZONE_VITICOLE: 7 }], undefined).length === 0, 'sans zone, aucun produit');
  const ecrits = produitsAEcrire(
    [
      { cle: 'a', IDSV8_PRODUIT: '1', TAUX: '', nouvelle: true },
      { cle: 'b', IDSV8_PRODUIT: '', TAUX: '3', nouvelle: true },
      { cle: 'c', IDSV8_PRODUIT: '2', TAUX: '4', nouvelle: false },
    ],
    9,
  );
  attendre(ecrits.length === 1 && ecrits[0].IDZONE_VITICOLE === 9 && !('TAUX' in ecrits[0]), 'seules les lignes ajoutées avec un produit sont écrites');
}
