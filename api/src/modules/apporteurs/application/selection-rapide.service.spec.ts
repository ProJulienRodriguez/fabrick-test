import { MESSAGE_AUCUN_ENREGISTREMENT } from '../domain/rules/selection-rapide';
import type { EtatSelectionRapide } from '../domain/selection-rapide';
import { InMemoryCccavet4Repository } from '../infrastructure/persistence/cccavet4.repository';
import { InMemorySelectionRapideSources, type DonneesSelectionRapide } from '../infrastructure/persistence/selection-rapide-sources.en-memoire';
import { messageCritereIndisponible, SourcesSelectionRapideProvisoires } from '../infrastructure/selection-rapide/sources-selection-rapide.provisoire';
import { SelectionRapideService } from './selection-rapide.service';

const INACTIF = { actif: false, oui: true };
const TOUTES = { actif: false, dansLaSelection: false, identifiants: [] };

/** État de l'écran à l'ouverture : aucun ensemble, opérateur ET, sans inversion. */
function etat(modifs: Partial<EtatSelectionRapide> = {}): EtatSelectionRapide {
  return {
    ensemble1: { actif: false, apporteurs: { dansLaSelection: false, identifiants: [] }, peutEtreSupprime: INACTIF, email: { actif: false, choix: -1 } },
    ensemble2: { actif: false, historiqueParts: TOUTES, possedeParts: INACTIF },
    ensemble3: { actif: false, possedeDR: INACTIF, possedeSV8: INACTIF },
    ensemble4: { actif: false, apports: TOUTES, possedeApportsN1: INACTIF },
    ensemble5: { actif: false, rib: TOUTES, possedeRib: INACTIF },
    operateur: 'ET',
    inverser: false,
    ...modifs,
  };
}

const DONNEES: DonneesSelectionRapide = {
  apporteurs: [1, 2, 3, 4, 5],
  nonSupprimables: [1, 2],
  adressesEmail: [
    { id: 1, adresses: ['contact@exemple', null] },
    { id: 2, adresses: ['adresse-sans-arobase', null] },
    { id: 3, adresses: [null, null] },
  ],
  estAdresseEmailValide: (adresse) => adresse.includes('@'),
  campagneEnCours: 2025,
  mouvementsDeParts: [
    { id: 70, idApporteur: 1 },
    { id: 71, idApporteur: 4 },
  ],
  avecParts: { 2025: [1, 2] },
  avecDeclaration: { 2025: [2, 3] },
  avecSv8: { 2025: [3, 4] },
  apports: [
    { id: 80, idApporteur: 2 },
    { id: 81, idApporteur: 5 },
  ],
  avecApports: { 2024: [5] },
  ribs: [
    { id: 100, idApporteur: 1 },
    { id: 101, idApporteur: 1 },
    { id: 102, idApporteur: 3 },
  ],
};

function preparer(donnees: DonneesSelectionRapide = DONNEES) {
  const sources = new InMemorySelectionRapideSources(donnees);
  return { sources, service: new SelectionRapideService(sources) };
}

describe('SelectionRapideService (Fen_SR_Apporteurs : « Simulation » et « Valider »)', () => {
  it('Appliquer_Ensembles l. 471-472 et 508 : sans ensemble, tous les apporteurs d’identifiant > 0 et « Apporteur(s) sélectionné(s) : n/total »', async () => {
    const { service, sources } = preparer({ ...DONNEES, apporteurs: [0, 1, 2, 3, 4, 5] });
    const resultat = await service.simuler(etat());
    expect(resultat).toEqual({ identifiants: [1, 2, 3, 4, 5], selectionnes: 5, total: 6, libelleTotal: 'Apporteur(s) sélectionné(s) : 5/6', ensembles: [] });
    expect(sources.lectures).toEqual(['apporteurs']);
  });

  it('Calcule_Ensembles l. 625-629 et 698 : ensemble 1 « Dans la sélection » garde les apporteurs choisis, compteur « Apporteur(s) : n/total »', async () => {
    const { service } = preparer();
    const resultat = await service.simuler(etat({ ensemble1: { ...etat().ensemble1, actif: true, apporteurs: { dansLaSelection: true, identifiants: [2, 4] } } }));
    expect(resultat.identifiants).toEqual([2, 4]);
    expect(resultat.ensembles).toEqual([{ ensemble: 1, selectionnes: 2, total: 5, libelle: 'Apporteur(s) : 2/5' }]);
  });

  it('Calcule_Ensembles l. 632-664 : « Peut être supprimé » Oui retient les apporteurs sans liaison d’intégrité interdite, Non les autres', async () => {
    const { service } = preparer();
    const oui = etat({ ensemble1: { ...etat().ensemble1, actif: true, peutEtreSupprime: { actif: true, oui: true } } });
    expect((await service.simuler(oui)).identifiants).toEqual([3, 4, 5]);
    const non = etat({ ensemble1: { ...etat().ensemble1, actif: true, peutEtreSupprime: { actif: true, oui: false } } });
    expect((await service.simuler(non)).identifiants).toEqual([1, 2]);
  });

  it('Calcule_Ensembles l. 667-692 : « E-mail » cas 1 adresse valide, cas 2 adresse invalide (Verifications_Adresse_Email)', async () => {
    const { service } = preparer();
    const cas = (choix: number) => etat({ ensemble1: { ...etat().ensemble1, actif: true, email: { actif: true, choix } } });
    expect((await service.simuler(cas(1))).identifiants).toEqual([1]);
    expect((await service.simuler(cas(2))).identifiants).toEqual([2]);
  });

  it('Calcule_Ensembles l. 705-749 : ensemble 2, historique des parts choisi puis « Possède des parts » jusqu’à la campagne en cours', async () => {
    const { service, sources } = preparer();
    const ensemble2 = { actif: true, historiqueParts: { actif: true, dansLaSelection: true, identifiants: [70, 71] }, possedeParts: { actif: true, oui: true } };
    const resultat = await service.simuler(etat({ ensemble2 }));
    expect(resultat.identifiants).toEqual([1]);
    expect(sources.lectures).toContain('apporteursAvecParts(2025)');
    const sansParts = await service.simuler(etat({ ensemble2: { ...ensemble2, possedeParts: { actif: true, oui: false } } }));
    expect(sansParts.identifiants).toEqual([4]);
  });

  it('Calcule_Ensembles l. 753-816 : ensemble 3, « Possède une DR » puis « Possède du SV8 » de la campagne en cours', async () => {
    const { service } = preparer();
    const dr = await service.simuler(etat({ ensemble3: { actif: true, possedeDR: { actif: true, oui: true }, possedeSV8: INACTIF } }));
    expect(dr.identifiants).toEqual([2, 3]);
    const drEtSv8 = await service.simuler(etat({ ensemble3: { actif: true, possedeDR: { actif: true, oui: true }, possedeSV8: { actif: true, oui: true } } }));
    expect(drEtSv8.identifiants).toEqual([3]);
    const sansSv8 = await service.simuler(etat({ ensemble3: { actif: true, possedeDR: INACTIF, possedeSV8: { actif: true, oui: false } } }));
    expect(sansSv8.identifiants).toEqual([1, 2, 5]);
  });

  it('Calcule_Ensembles l. 821-864 : ensemble 4, apports choisis et « Possède des apports n-1 » (campagne en cours - 1)', async () => {
    const { service, sources } = preparer();
    const apports = await service.simuler(etat({ ensemble4: { actif: true, apports: { actif: true, dansLaSelection: false, identifiants: [] }, possedeApportsN1: INACTIF } }));
    expect(apports.identifiants).toEqual([2, 5]);
    const n1 = await service.simuler(etat({ ensemble4: { actif: true, apports: TOUTES, possedeApportsN1: { actif: true, oui: true } } }));
    expect(n1.identifiants).toEqual([5]);
    expect(sources.lectures).toContain('apporteursAvecApports(2024)');
  });

  it('Calcule_Ensembles l. 871-908 : ensemble 5, RIB choisis, « Possède des RIB » Oui et Non', async () => {
    const { service } = preparer();
    const choisis = await service.simuler(etat({ ensemble5: { actif: true, rib: { actif: true, dansLaSelection: true, identifiants: [102] }, possedeRib: INACTIF } }));
    expect(choisis.identifiants).toEqual([3]);
    const avec = await service.simuler(etat({ ensemble5: { actif: true, rib: TOUTES, possedeRib: { actif: true, oui: true } } }));
    expect(avec.identifiants).toEqual([1, 3]);
    expect(avec.ensembles).toEqual([{ ensemble: 5, selectionnes: 2, total: 5, libelle: 'Apporteur(s) : 2/5' }]);
    const sans = await service.simuler(etat({ ensemble5: { actif: true, rib: TOUTES, possedeRib: { actif: true, oui: false } } }));
    expect(sans.identifiants).toEqual([2, 4, 5]);
  });

  it('Appliquer_Ensembles l. 456-463 : ensembles 3 et 5 combinés en ET (intersection) puis en OU (union)', async () => {
    const { service } = preparer();
    const ensemble3 = { actif: true, possedeDR: { actif: true, oui: true }, possedeSV8: INACTIF };
    const ensemble5 = { actif: true, rib: TOUTES, possedeRib: { actif: true, oui: true } };
    const et = await service.simuler(etat({ ensemble3, ensemble5, operateur: 'ET' }));
    expect(et.identifiants).toEqual([3]);
    expect(et.ensembles.map((e) => e.libelle)).toEqual(['Apporteur(s) : 2/5', 'Apporteur(s) : 2/5']);
    const ou = await service.simuler(etat({ ensemble3, ensemble5, operateur: 'OU' }));
    expect(ou.identifiants).toEqual([1, 2, 3]);
  });

  it('Appliquer_Ensembles l. 476-478 : Int_Inv_Sel inverse la sélection calculée', async () => {
    const { service } = preparer();
    const resultat = await service.simuler(etat({ ensemble5: { actif: true, rib: TOUTES, possedeRib: { actif: true, oui: true } }, inverser: true }));
    expect(resultat.identifiants).toEqual([2, 4, 5]);
    expect(resultat.libelleTotal).toBe('Apporteur(s) sélectionné(s) : 3/5');
  });

  it('Applique_Filtre_A_Liste l. 367-378 : « Valider » sans apporteur retenu est refusé avec « Aucun enregistrement ne correspond à cette sélection. »', async () => {
    const { service } = preparer();
    const vide = etat({ ensemble1: { ...etat().ensemble1, actif: true, apporteurs: { dansLaSelection: true, identifiants: [99] } } });
    await expect(service.valider(vide)).rejects.toMatchObject({ category: 'invalid', message: MESSAGE_AUCUN_ENREGISTREMENT });
    await expect(service.valider(etat())).resolves.toMatchObject({ selectionnes: 5 });
  });

  it('Un critère inactif ne lit pas sa table (seules les lectures utiles sont demandées)', async () => {
    const { service, sources } = preparer();
    await service.simuler(etat({ ensemble3: { actif: true, possedeDR: INACTIF, possedeSV8: INACTIF } }));
    expect(sources.lectures).toEqual(['apporteurs']);
  });

  it('Sans surface du propriétaire (DEC-31), la sélection est refusée en 501 au lieu de lire la table d’un autre lot', async () => {
    const service = new SelectionRapideService(new SourcesSelectionRapideProvisoires(new InMemoryCccavet4Repository()));
    await expect(service.simuler(etat())).rejects.toMatchObject({ category: 'not_implemented', message: messageCritereIndisponible('Apporteurs') });
  });
});
