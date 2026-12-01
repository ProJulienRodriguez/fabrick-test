/*
 * Vérification du modèle de la liste et de la fiche des transporteurs (docs/origine/fiche_transporteurs.md).
 * Même forme que liste-courtiers.test.ts : `verifierTransporteurs()` lève une erreur au premier cas faux.
 */
import {
  champsObligatoiresManquantsTransporteur,
  retenuesTransport,
  transporteursChoisisDansLOrdre,
  trierTransporteurs,
  valeursInitialesTransporteur,
} from './liste-transporteurs';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierTransporteurs(): void {
  attendre(champsObligatoiresManquantsTransporteur({ CODE: '', RAISON_SOCIALE: 'X' }).join() === 'CODE', 'CODE vide : manquant');
  attendre(champsObligatoiresManquantsTransporteur({ CODE: 'A', RAISON_SOCIALE: '   ' }).join() === 'RAISON_SOCIALE', "raison sociale d'espaces : manquante");
  attendre(champsObligatoiresManquantsTransporteur({ CODE: '', RAISON_SOCIALE: '' }).join() === 'CODE,RAISON_SOCIALE', 'deux champs vides : dans l\'ordre');
  attendre(champsObligatoiresManquantsTransporteur({ CODE: 'A', RAISON_SOCIALE: 'X' }).length === 0, 'deux champs remplis : rien ne manque');
  attendre(valeursInitialesTransporteur().PAYS === 'FRA', 'création : pays FRA proposé');
  attendre(retenuesTransport(true) && !retenuesTransport(false) && !retenuesTransport(null), 'retenues transport');
  attendre(trierTransporteurs([{ IDTRANSPORTEURS: 3 }, { IDTRANSPORTEURS: 1 }]).map((t) => t.IDTRANSPORTEURS).join() === '1,3', 'tri par identifiant');
  attendre(transporteursChoisisDansLOrdre([{ IDTRANSPORTEURS: 2 }, { IDTRANSPORTEURS: 1 }], [1, 2]).join() === '2,1', 'ordre de la table');
}
