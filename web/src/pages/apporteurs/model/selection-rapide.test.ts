/*
 * Vérification du corps de la sélection rapide (CONTRAT-LOT.md, `/api/apporteurs/selection-rapide`) et du filtre
 * transmis à la liste des apporteurs (docs/origine/fen_sr_apporteurs.md, Applique_Filtre_A_Liste).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-apporteur.test.ts) : ce fichier
 * est vérifié par les types ; `verifierSelectionRapide()` lève une erreur au premier cas faux.
 */
import {
  demandeSelectionRapide,
  filtreApporteursRecu,
  oublierFiltreApporteurs,
  transmettreFiltreApporteurs,
  type EtatSelection,
} from './selection-rapide';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const ETAT: EtatSelection = {
  ensembles: { 1: false, 2: false, 3: false, 4: false, 5: true },
  selections: { 1: '1', 2: '1', 4: '1', 5: '2' },
  filtres: { peutEtreSupprime: true, email: true, parts: false, declaration: false, sv8: false, apportsN1: true, rib: true },
  ouiNon: { peutEtreSupprime: '', email: '', parts: '', declaration: '', sv8: '', apportsN1: '2', rib: '1' },
  historiqueCapital: false,
  filtreApports: false,
  filtreRib: true,
  operateur: '2',
  inverse: true,
};

export function verifierSelectionRapide(): void {
  const demande = demandeSelectionRapide(ETAT);
  attendre(demande.ensemble5?.actif === true && demande.ensemble1?.actif === false, 'ensembles actifs repris');
  attendre(demande.ensemble5?.possedeRib?.actif === true && demande.ensemble5.possedeRib.oui, 'critère Oui');
  attendre(demande.ensemble4?.possedeApportsN1?.oui === false, 'critère Non (choix 2)');
  attendre(demande.ensemble1?.peutEtreSupprime?.oui === false, '« Peut être supprimé » : Oui sur le choix 1 seulement');
  attendre(demande.ensemble1?.email?.actif === false, 'e-mail sans choix : sans effet');
  attendre(demande.ensemble5?.rib?.dansLaSelection === false, '« Dans la sélection » sans ligne choisie : « Tous »');
  attendre(demande.ensemble5?.rib?.actif === true, 'interrupteur « Filtrer sur les RIB » repris');
  attendre(demande.operateur === 'OU' && demande.inverser === true, 'opérateur et inversion');
  transmettreFiltreApporteurs([3, 1]);
  attendre(filtreApporteursRecu()?.has(3) === true, 'filtre transmis à la liste');
  oublierFiltreApporteurs();
  attendre(filtreApporteursRecu() === null, 'filtre oublié');
}
