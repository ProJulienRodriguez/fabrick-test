/*
 * Vérification des règles d'écran de l'Apurement SV8 (même convention que les autres tests de pages : vérifié par les
 * types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux). La doublure en
 * mémoire du port AlcoolObtenuGateway sert les pages tant que le back n'expose pas la lecture de l'apurement.
 */
import type { AlcoolObtenuGateway, ApporteurApurementSv8, LectureApurementSv8 } from '../../../entities/alcool-obtenu';
import {
  apporteurDeLApport,
  ajouterApports,
  apportsAffectes,
  calculerTotaux,
  resteDuTransfert,
  restesInitiaux,
  retirerApports,
  controlerAjustement,
  couleurFeu,
  recupererTransfertsModifies,
  rendreTransfertsModifies,
  repartirApporteurs,
  retirerApportsLies,
  texteInfoAlcoolObtenu,
  transfertsAEnregistrer,
  transfertsDeLaLigne,
} from './apurement';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

function apporteur(id: number, nom: string, valeurs: Partial<ApporteurApurementSv8>): ApporteurApurementSv8 {
  return { IDAPPORTEURS: id, RAISON_SOCIALE: nom, CODE_APPORTEUR: `C${id}`, apports: [], ...valeurs };
}

/** Doublure en mémoire du port : lecture fixe, contrôle sans élément, enregistrements refusés comme sans modification. */
export function doublureAlcoolObtenu(lecture: LectureApurementSv8): AlcoolObtenuGateway {
  return {
    list: () => Promise.resolve([]),
    create: (input) => Promise.resolve({ ...input }),
    update: (_id, input) => Promise.resolve({ ...input }),
    remove: () => Promise.resolve(),
    lireApurementSv8: () => Promise.resolve(lecture),
    controlerApurementSv8: () => Promise.resolve({ elements: [] }),
    enregistrerApurementSv8: () => Promise.reject(new Error("Aucune modification n'a été effectuée sur l'alcool obtenu")),
    enregistrerAffectationSv8: () => Promise.reject(new Error("Aucune modification n'a été effectuée sur la répartition de l'alcool obtenu")),
  };
}

export function verifierReglesApurement(): void {
  attendre(couleurFeu([{ niveau: 2 }]) === 'rouge', 'niveau 2 : feu rouge');
  attendre(couleurFeu([{ niveau: 2, debloquee: true }]) === 'vert', 'niveau 2 débloqué : feu vert');
  attendre(couleurFeu([{ niveau: 1 }, { niveau: 0 }]) === 'orange', 'niveau 1 : feu orange');
  attendre(couleurFeu([]) === 'vert', 'aucun élément : feu vert');

  const a = apporteur(1, 'Beta', { rDiffObtenu_SV8: 2, rSV8: 10, rALCObtenu_total: 12 });
  const b = apporteur(2, 'Alpha', { rDiffObtenu_SV8: 0, rSV8: 10, rALCObtenu_total: 9, rALCP_total: 11 });
  const listes = repartirApporteurs([a, b], false);
  attendre(listes.apure.length === 1 && listes.apure[0].IDAPPORTEURS === 1, 'rDiffObtenu_SV8 > 0 : apure');
  attendre(listes.nonApure.length === 1 && listes.nonApure[0].IDAPPORTEURS === 2, 'rDiffObtenu_SV8 = 0 : n’apure pas');
  attendre(repartirApporteurs([a, b], true).nonApure[0].RAISON_SOCIALE === 'Alpha', '« Tous » : tous les apporteurs, triés');

  // [COM-R23] / [COM-R24]
  const sansChoix = controlerAjustement(null, null, []);
  attendre(sansChoix.map((e) => e.message).join('|') === "Il faut sélectionner un apporteur qui apure|Il faut sélectionner un apporteur qui n'apure pas", '[COM-R23] [COM-R24]');
  // [COM-R25]
  attendre(controlerAjustement(a, a, []).some((e) => e.message === "L'apporteur receveur est le même que l'apporteur donneur"), '[COM-R25]');
  // [COM-R26] [COM-R27] [COM-R30] [COM-R31] [COM-R32]
  const detail = [{ libelle: 'Site - Vins', cle: '1_V', rDispo: 1, rAffectable: 0.5, rAtransferer: 1 }];
  const elements = controlerAjustement(a, b, detail);
  attendre(elements.some((e) => e.message === "Site - Vins : Valeur à transférer supérieure à l'affectable"), '[COM-R26]');
  attendre(!elements.some((e) => e.message.endsWith("supérieure à l'attribuable")), '[COM-R27] : borne non stricte');
  attendre(elements.some((e) => e.message === "L'apporteur pourra apurer !" && e.niveau === 0), '[COM-R30] : 9 + 1 >= 10');
  attendre(!elements.some((e) => e.message === "Aucune valeur n'a été saisie!"), '[COM-R32] : valeur saisie');
  attendre(controlerAjustement(a, b, []).some((e) => e.message === "L'apporteur n'apurera pas !" && e.niveau === 1), '[COM-R31]');
  attendre(controlerAjustement(a, b, []).some((e) => e.message === "Aucune valeur n'a été saisie!"), '[COM-R32]');
  // [COM-R28] : 9 + 2 >= 11 ; [COM-R29] : 12 - 2 < 10 est faux
  const deux = [{ libelle: 'Site - Vins', cle: '1_V', rDispo: 5, rAffectable: 5, rAtransferer: 2 }];
  attendre(controlerAjustement(a, b, deux).some((e) => e.message === "L'alcool obtenu serait supérieur à l'alcool puissance !"), '[COM-R28]');
  attendre(!controlerAjustement(a, b, deux).some((e) => e.message === "L'apporteur qui apure n'apurerait plus !"), '[COM-R29] : 10 n’est pas < 10');

  const totaux = calculerTotaux(a, b, deux);
  attendre(totaux.rTransfereTotal === 2 && totaux.rManquantEnCours === 1 && totaux.rUtilisableEnCours === 0, 'CalculerTotaux');

  const transferts = [
    { IDAPPORT_TRANSFERT: 1, IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2, TypeMLV: 'V', apportsLies: [] },
    { IDAPPORT_TRANSFERT: 2, IDSITES_DISTILLERIES_ORIGINE: 2, IDSITES_DISTILLERIES_DESTINATION: 1, TypeMLV: 'V', apportsLies: [] },
  ];
  attendre(transfertsDeLaLigne(transferts, { entrants: true, idSite: 2, typeMLV: 'V' })[0].IDAPPORT_TRANSFERT === 1, 'transferts entrants du site');
  attendre(transfertsDeLaLigne(transferts, { entrants: false, idSite: 2, typeMLV: 'V' })[0].IDAPPORT_TRANSFERT === 2, 'transferts sortants du site');
  attendre(transfertsDeLaLigne(transferts, null).length === 2, 'sans choix : tous les transferts');

  // [DEC-R56] CtrlApportsAffectes : volume pour un liquide, poids pour les marcs
  const vins = { IDAPPORT_TRANSFERT: 3, IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2, TypeMLV: 'V', VOLUME: 10, apportsLies: [{ IDAPPORTS: 7, VOLUME: 6 }, { IDAPPORTS: 8, VOLUME: 4 }] };
  attendre(apportsAffectes(vins), 'vins : 6 + 4 = 10 affecté');
  attendre(!apportsAffectes({ ...vins, VOLUME: 11 }), 'vins : 10 ≠ 11 pas totalement affecté');
  const marcs = { ...vins, TypeMLV: 'M', POIDSNET: 500, apportsLies: [{ IDAPPORTS: 7, POIDSNET: 500, VOLUME: 0 }] };
  attendre(apportsAffectes(marcs), 'marcs : poids comparé');
  attendre(apporteurDeLApport([apporteur(9, 'Gamma', { apports: [{ IDAPPORTS: 7, IDSITES_DISTILLERIES: 1, TypeMLV: 'V' }] })], 7)?.IDAPPORTEURS === 9, 'apporteur de l’apport');

  // RetirerApport : retrait par identifiant de répartition (à défaut, d'apport)
  const lies = { ...vins, apportsLies: [{ IDAPPORTS: 7, IDAPPORT_TRANSFERT_REPARTITION: 70, VOLUME: 6 }, { IDAPPORTS: 8, IDAPPORT_TRANSFERT_REPARTITION: 80, VOLUME: 4 }, { IDAPPORTS: 9, VOLUME: 0 }] };
  const unRetire = retirerApportsLies(lies, [70]);
  attendre(unRetire.apportsLies.length === 2 && unRetire.apportsLies[0].IDAPPORTS === 8, 'RetirerApport : une ligne retirée');
  attendre(retirerApportsLies(lies, [70, 80, 9]).apportsLies.length === 0, 'RetirerApport : plusieurs lignes retirées');
  attendre(lies.apportsLies.length === 3, 'RetirerApport : transfert de départ inchangé');
  // [DEC-R56] transfert non totalement affecté après retrait
  attendre(apportsAffectes(lies) && !apportsAffectes(unRetire), '[DEC-R56] transfert non totalement affecté après retrait');

  // AjouterApport : quantité affectée = le plus petit entre le reste de l'apport et le reste du transfert
  const aAffecter = { IDAPPORT_TRANSFERT: 4, IDSITES_DISTILLERIES_ORIGINE: 1, IDSITES_DISTILLERIES_DESTINATION: 2, TypeMLV: 'V', VOLUME: 10, apportsLies: [] };
  const apportsGlobal = [
    { IDAPPORTS: 20, IDSITES_DISTILLERIES: 1, TypeMLV: 'V', VOLUME: 6, reste: 6 },
    { IDAPPORTS: 21, IDSITES_DISTILLERIES: 1, TypeMLV: 'V', VOLUME: 8, reste: 8 },
    { IDAPPORTS: 22, IDSITES_DISTILLERIES: 1, TypeMLV: 'V', VOLUME: 3, reste: 0 },
  ];
  const restes = restesInitiaux(apportsGlobal);
  attendre(resteDuTransfert(aAffecter) === 10, 'DonneQteReste du transfert');
  const ajout = ajouterApports(aAffecter, [20, 21], apportsGlobal, restes);
  attendre(ajout.transfert.apportsLies.map((lie) => lie.VOLUME).join('|') === '6|4', 'AjouterApport : tout l’apport, puis le reste du transfert');
  attendre(ajout.restes[20] === 0 && ajout.restes[21] === 4, 'AjouterApport : restes des apports débités');
  attendre(apportsAffectes(ajout.transfert), 'AjouterApport : transfert totalement affecté');
  attendre(aAffecter.apportsLies.length === 0 && restes[20] === 6, 'AjouterApport : état de départ inchangé');
  // [COM-R15] si rQteReste <= 0 → AjouterApport renvoie Faux
  attendre(ajouterApports(ajout.transfert, [21], apportsGlobal, ajout.restes).transfert.apportsLies.length === 2, '[COM-R15] transfert déjà totalement affecté : rien n’est ajouté');
  // [COM-R16] apport absent de tabApportsGlobal
  attendre(ajouterApports(aAffecter, [99], apportsGlobal, restes).transfert.apportsLies.length === 0, '[COM-R16] apport inconnu : rien n’est ajouté');
  // [COM-R17] si PAS (DonneQteReste(bLiquide) > 0)
  attendre(ajouterApports(aAffecter, [22], apportsGlobal, restes).transfert.apportsLies.length === 0, '[COM-R17] apport sans reste : rien n’est ajouté');
  // Apport déjà lié : la quantité augmente
  const partiel = ajouterApports({ ...aAffecter, VOLUME: 12 }, [20], apportsGlobal, { 20: 2 });
  const complete = ajouterApports(partiel.transfert, [20], apportsGlobal, { 20: 3 });
  attendre(complete.transfert.apportsLies.length === 1 && complete.transfert.apportsLies[0].VOLUME === 5, 'AjouterApport : apport déjà lié augmenté');
  // RetirerApport : le reste de l'apport est rendu
  const retrait = retirerApports(ajout.transfert, [21], ajout.restes);
  attendre(retrait.restes[21] === 8 && retrait.transfert.apportsLies.length === 1, 'RetirerApport : reste de l’apport rendu');

  // Retour des transferts modifiés vers l'Apurement, lu une seule fois
  rendreTransfertsModifies([unRetire]);
  attendre(recupererTransfertsModifies()?.length === 1 && recupererTransfertsModifies() === null, 'retour des transferts modifiés lu une fois');

  // Texte d'information de la répartition (controles_champs l. 528-539)
  const repartitionAFaire = [{ feu: 'RepartitionObtenu' as const, cle: 'Repartiion_AO1V', niveau: 2, message: 'x' }];
  attendre(texteInfoAlcoolObtenu([], false) === '', 'information : vide sans anomalie ni modification');
  attendre(texteInfoAlcoolObtenu(repartitionAFaire, false) === "La répartition de l'alcool obtenu doit être effectuée", 'information : répartition à effectuer');
  attendre(
    texteInfoAlcoolObtenu(repartitionAFaire, true) === "La répartition de l'alcool obtenu doit être effectuée\n\n\nIl faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu",
    'information : répartition et modification',
  );

  // Transferts à enregistrer : liste complète des apports liés, sans l'identifiant de répartition
  const aEnregistrer = transfertsAEnregistrer([lies]);
  attendre(aEnregistrer[0].IDAPPORT_TRANSFERT === 3 && aEnregistrer[0].apportsLies.length === 3 && aEnregistrer[0].apportsLies[0].VOLUME === 6, 'transferts à enregistrer');
}
