/*
 * Vérification du filtre des apports (docs/origine/fenpopup_filtreapports.md et docs/origine/procedures.md).
 * Les règles d'origine n'ont pas d'identifiant : les titres citent la procédure d'origine.
 *
 * À reprendre : l'interface n'a pas encore de lanceur de tests (DECISIONS.md, lanceur de tests web) : ce fichier est
 * vérifié par les types ; `verifierFiltreApports()` lève une erreur au premier cas faux.
 */
import {
  filtreActif,
  filtreVide,
  gererMLV,
  interrupteursDuFiltre,
  produitsAffiches,
  brouillonEnCours,
  garderBrouillon,
  oublierBrouillon,
  saisieDuFiltre,
  tranche,
  validerFiltre,
  type Interrupteurs,
} from './filtre-apports';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const AUCUN: Interrupteurs = { marcs: false, lies: false, vins: false, fluides: false, solides: false, tous: false, tousGrise: false };

export function verifierFiltreApports(): void {
  const zero = gererMLV(AUCUN);
  attendre(zero.tous && zero.tousGrise, 'Gerer_MLV : aucune famille cochée, « Tous » coché et grisé');
  const cinq = gererMLV({ ...AUCUN, marcs: true, lies: true, vins: true, fluides: true, solides: true });
  attendre(cinq.tous && !cinq.marcs && !cinq.solides, 'Gerer_MLV : cinq familles cochées, « Tous » et familles décochées');
  const deux = gererMLV({ ...AUCUN, vins: true, lies: true, tous: true, tousGrise: true });
  attendre(!deux.tous && !deux.tousGrise && deux.vins && deux.lies, 'Gerer_MLV : deux familles, « Tous » décoché et actif');
  const force = gererMLV({ ...AUCUN, vins: true }, true);
  attendre(force.tous && !force.vins, 'Gerer_MLV(vrai) : « Tous » imposé');

  const vide = filtreVide(4);
  attendre(vide.idSiteApport === 4 && vide.idSiteApporteur === 0 && vide.flagFictif === 1, 'RAZ_Filtre : valeurs initiales');
  attendre(vide.typesMLV.length === 0 && vide.dateDebut === '', 'RAZ_Filtre : listes et dates vidées');

  attendre(interrupteursDuFiltre({ ...vide, typesMLV: ['V'] }).vins, 'afficher_Filtre : interrupteur repris du filtre');
  const produits = [{ TypeMLV: 'V' }, { TypeMLV: 'M' }];
  attendre(produitsAffiches(produits, { ...AUCUN, vins: true }).length === 1, 'Table des produits : familles cochées');
  attendre(produitsAffiches(produits, zero).length === 2, 'Table des produits : « Tous » sans filtre');

  const saisie = {
    idSiteApport: 2,
    idSiteApporteur: 3,
    dateDebut: '2026-09-01',
    dateFin: '',
    flagFictif: 2 as const,
    inter: { ...AUCUN, vins: true, marcs: true },
    idProduitsCoches: [112],
    idTypesApporteurCoches: [1],
    idTypesApport: [],
    idApporteurs: [],
  };
  const sansDefaut = validerFiltre(saisie);
  attendre(sansDefaut.idSiteApport === 2, 'Valider_Filtre : site de la liste sans site par défaut');
  attendre(sansDefaut.typesMLV.join('') === 'MV', 'Valider_Filtre : familles dans l’ordre d’origine');
  attendre(validerFiltre(saisie, 7).idSiteApport === 7, 'Valider_Filtre : site par défaut imposé');

  attendre(!filtreActif(filtreVide()), 'bFiltreActif : filtre vide inactif');
  attendre(filtreActif({ ...filtreVide(), flagFictif: 2 }), 'bFiltreActif : apports fictifs > 1');
  attendre(filtreActif({ ...filtreVide(), dateFin: '2026-02-28' }), 'bFiltreActif : date valide');
  attendre(!filtreActif({ ...filtreVide(), dateFin: '2026-02-30' }), 'bFiltreActif : date invalide ignorée');

  const page = tranche(Array.from({ length: 120 }, (_, rang) => rang), 2);
  attendre(page.lignes.length === 20 && page.debut === 101 && page.fin === 120, 'pages de 50 lignes');

  garderBrouillon(sansDefaut);
  attendre(brouillonEnCours() === sansDefaut, 'brouillon gardé');
  oublierBrouillon();
  attendre(brouillonEnCours() === null, 'brouillon oublié');

  const reprise = saisieDuFiltre({ ...vide, idProduits: [112] }, 0);
  attendre(reprise.idSiteApport === 4 && reprise.idProduitsCoches[0] === 112 && reprise.inter.tous, 'afficher_Filtre : saisie reprise du filtre');
  attendre(saisieDuFiltre(vide, 9).idSiteApport === 9, 'afficher_Filtre : site par défaut imposé');
}
