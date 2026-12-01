import {
  type ApporteurSv8,
  arrondiSuperieur4,
  controlerApurementSv8,
  type ElementFeu,
  type EtatApurementSv8,
  type LigneDetailMlvSite,
} from './controles-apurement-sv8';

/** Ligne conforme : apports, alcool obtenu dans la zone cible (90 % à 110 % de 10 HL AP), tout affecté. */
function ligne(modifs: Partial<LigneDetailMlvSite> = {}): LigneDetailMlvSite {
  return {
    IDSITES_DISTILLERIES: 1,
    libelleSite: 'Site essai',
    TypeMLV: 'M',
    KgTotal: 1000,
    HLTotal: 0,
    HLAlcoolObtenu: 10,
    ALCPTotal: 10,
    NbApportSansDegre: 0,
    GPSansDeg: 0,
    RepSansDeg: 0,
    NbApportNonAnalyse: 0,
    GPNonAnalyse: 0,
    controleTransfertsIn: -1,
    controleTransfertsOut: -1,
    controleAlcoolObtenu: 1,
    ...modifs,
  };
}

function apporteur(modifs: Partial<ApporteurSv8> = {}): ApporteurSv8 {
  return { IDAPPORTEURS: 7, RAISON_SOCIALE: 'Apporteur essai', CODE_APPORTEUR: 'A7', rSV8: 5, rDiffALCP_SV8: 1, rDiffObtenu_SV8: 1, rAffectable: 0, ...modifs };
}

function etat(modifs: Partial<EtatApurementSv8> = {}): EtatApurementSv8 {
  return {
    idSiteTravail: 0,
    prctMin: 90,
    prctMax: 110,
    alcoolObtenuModifie: false,
    degresModifies: false,
    transfertsModifies: false,
    lignes: [ligne()],
    apporteurs: [apporteur()],
    ...modifs,
  };
}

const messages = (elements: ElementFeu[]): string[] => elements.map((e) => e.message);
const element = (elements: ElementFeu[], message: string): ElementFeu | undefined => elements.find((e) => e.message === message);

describe('controles_champs de l’apurement SV8', () => {
  it('[DEC-R6] alcool obtenu saisi sans apports : feu rouge', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ KgTotal: 0, HLTotal: 0, HLAlcoolObtenu: 3 })] }));
    expect(element(resultat, 'Site essai (M) alcool obtenu saisi sans apports')).toMatchObject({ feu: 'AlcoolObtenu', niveau: 2, cle: 'ALOB1_M' });
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ KgTotal: 0, HLTotal: 0, HLAlcoolObtenu: 0 })] })))).not.toContain(
      'Site essai (M) alcool obtenu saisi sans apports',
    );
  });

  it('[DEC-R7] alcool obtenu non saisi malgré des apports : feu rouge', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ HLAlcoolObtenu: 0 })] }));
    expect(element(resultat, "Site essai (M) non saisi malgré la présence d'apports!")).toMatchObject({ niveau: 2 });
  });

  it('[DEC-R8] apports sans degré : « degré à affecter » en orange', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ GPSansDeg: 1 })] }));
    expect(element(resultat, 'Site essai (M) degré à affecter')).toMatchObject({ feu: 'AlcoolObtenu', niveau: 1 });
  });

  it('[DEC-R9] alcool obtenu hors de la zone cible, bornes incluses', () => {
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ HLAlcoolObtenu: 11.0001 })] })))).toContain('Site essai (M) en dehors de la zone cible');
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ HLAlcoolObtenu: 8.9999 })] })))).toContain('Site essai (M) en dehors de la zone cible');
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ HLAlcoolObtenu: 11 })] })))).not.toContain('Site essai (M) en dehors de la zone cible');
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ HLAlcoolObtenu: 9 })] })))).not.toContain('Site essai (M) en dehors de la zone cible');
    expect(arrondiSuperieur4(0.00001)).toBe(0.0001);
  });

  it('[DEC-R10] transferts entrants non affectés, traitement possible', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ controleTransfertsIn: 1 })] }));
    expect(element(resultat, 'Site essai (M): Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé)')).toMatchObject({
      feu: 'Transferts',
      niveau: 2,
      cle: 'TrsIn1_M',
    });
  });

  it('[DEC-R11] transferts entrants non affectés, traitement impossible', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ controleTransfertsIn: 2 })] }));
    expect(messages(resultat)).toContain(
      "Site essai (M): Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé",
    );
  });

  it('[DEC-R12] transferts sortants non affectés, traitement possible', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ controleTransfertsOut: 1 })] }));
    expect(element(resultat, 'Site essai (M): Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé)')).toMatchObject({ cle: 'TrsOut1_M' });
  });

  it('[DEC-R13] transferts sortants non affectés, traitement impossible', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ controleTransfertsOut: 2 })] }));
    expect(messages(resultat)).toContain(
      "Site essai (M): Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé",
    );
  });

  it('[DEC-R14] apports sans degré : total des trois compteurs, feu rouge', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ NbApportSansDegre: 2, GPSansDeg: 1, RepSansDeg: 3 })] }));
    expect(element(resultat, 'Site essai (M):6 apports sans degré')).toMatchObject({ feu: 'Degre', niveau: 2 });
  });

  it('[DEC-R15] apports au degré non analysé : information verte', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ NbApportNonAnalyse: 1, GPNonAnalyse: 2 })] }));
    expect(element(resultat, 'Site essai (M):3 apports avec degré non analysé')).toMatchObject({ feu: 'Degre', niveau: 0 });
  });

  it('[DEC-R16] répartition de l’alcool obtenu à effectuer', () => {
    const resultat = controlerApurementSv8(etat({ lignes: [ligne({ controleAlcoolObtenu: 0 })] }));
    expect(element(resultat, "Site essai (M): la répartition de l'alcool obtenu doit être effectuée")).toMatchObject({ feu: 'RepartitionObtenu', niveau: 2 });
  });

  it('[DEC-R17] alcool puissance inférieur au SV8 d’un apporteur', () => {
    const resultat = controlerApurementSv8(etat({ apporteurs: [apporteur({ rDiffALCP_SV8: -0.5 })] }));
    expect(element(resultat, 'Apporteur essai (A7) : Alcool puissance < SV8 !!!')).toMatchObject({ feu: 'CtrlSV8', niveau: 2, cle: '7_ALCP' });
  });

  it('[DEC-R18] alcool obtenu inférieur au SV8, part affectable', () => {
    const resultat = controlerApurementSv8(etat({ apporteurs: [apporteur({ rDiffObtenu_SV8: -1, rAffectable: 2 })] }));
    expect(element(resultat, 'Apporteur essai (A7) : Alcool obtenu < SV8 !!!')).toMatchObject({ niveau: 2, cle: '7_obtenu' });
  });

  it('[DEC-R19] alcool obtenu inférieur au SV8, rien d’affectable', () => {
    const resultat = controlerApurementSv8(etat({ apporteurs: [apporteur({ rDiffObtenu_SV8: -1, rAffectable: 0 })] }));
    expect(messages(resultat)).toContain('Apporteur essai (A7) : Alcool obtenu < SV8 !!!');
  });

  it('[DEC-R20] tous les apporteurs apurent', () => {
    expect(element(controlerApurementSv8(etat()), 'Tous les apporteurs apurent')).toMatchObject({ feu: 'Global', niveau: 0 });
  });

  it('[DEC-R21] présence d’apporteurs sans SV8', () => {
    expect(element(controlerApurementSv8(etat({ apporteurs: [apporteur({ rSV8: 0 })] })), "Présence d'apporteurs sans SV8")).toMatchObject({ niveau: 1 });
  });

  it('[DEC-R22] certains apporteurs n’apurent pas ; contrôle SV8 absent si une phase précédente est en anomalie', () => {
    expect(messages(controlerApurementSv8(etat({ apporteurs: [apporteur({ rSV8: 0 }), apporteur({ rDiffALCP_SV8: -1 })] })))).toContain(
      "Certains apporteurs n'apurent pas",
    );
    const enAnomalie = controlerApurementSv8(etat({ lignes: [ligne({ HLAlcoolObtenu: 0 })], apporteurs: [apporteur({ rDiffALCP_SV8: -1 })] }));
    expect(enAnomalie.some((e) => e.feu === 'CtrlSV8' || e.cle === 'CtrlSV8')).toBe(false);
  });

  it('[DEC-R23] un seul site sélectionné : contrôle SV8 inaccessible', () => {
    const resultat = controlerApurementSv8(etat({ idSiteTravail: 3 }));
    expect(element(resultat, 'Contrôle SV8 / apporteur inaccessible si un seul site sélectionné')).toMatchObject({ niveau: 1 });
    expect(messages(resultat)).not.toContain('Tous les apporteurs apurent');
  });

  it('[DEC-R24] modifications non enregistrées : contrôle SV8 inaccessible', () => {
    expect(messages(controlerApurementSv8(etat({ degresModifies: true })))).toContain(
      'Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies',
    );
  });

  it('[DEC-R25] anomalies sur les phases précédentes : contrôle SV8 inaccessible', () => {
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ controleTransfertsIn: 1 })] })))).toContain(
      'Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes',
    );
    expect(messages(controlerApurementSv8(etat()))).not.toContain('Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes');
  });

  it('[DEC-R26] alcool obtenu OK', () => {
    expect(element(controlerApurementSv8(etat()), 'Alcool obtenu OK')).toMatchObject({ niveau: 0 });
  });

  it('[DEC-R27] anomalies sur l’alcool obtenu, y compris sur un feu orange', () => {
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ GPSansDeg: 1 })] })))).toContain("Anomalies sur l'alcool obtenu");
  });

  it('[DEC-R28] transferts OK', () => {
    expect(controlerApurementSv8(etat()).find((e) => e.cle === 'Transferts')).toMatchObject({ message: 'Transferts OK', niveau: 0 });
  });

  it('[DEC-R29] anomalies sur les transferts', () => {
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ controleTransfertsOut: 1 })] })))).toContain('Anomalies sur les transferts');
  });

  it('[DEC-R30] degrés affectés OK avec des degrés non analysés', () => {
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ NbApportNonAnalyse: 1 })] })))).toContain(
      'Degrés affectés OK (présence de degrés non analysés)',
    );
  });

  it('[DEC-R31] degrés affectés OK', () => {
    expect(messages(controlerApurementSv8(etat()))).toContain('Degrés affectés OK');
  });

  it('[DEC-R32] il reste des degrés non affectés', () => {
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ RepSansDeg: 1 })] })))).toContain('Il reste des degrés non affectés');
  });

  it('[DEC-R33] répartition de l’obtenu OK (message « Transferts OK » de l’origine)', () => {
    expect(controlerApurementSv8(etat()).find((e) => e.cle === 'RepartitionObtenu')).toMatchObject({ message: 'Transferts OK', niveau: 0 });
  });

  it('[DEC-R34] répartition de l’alcool obtenu à effectuer', () => {
    expect(messages(controlerApurementSv8(etat({ lignes: [ligne({ controleAlcoolObtenu: 0 })] })))).toContain(
      "Répartition de l'alcool obtenu à effectuer",
    );
  });

  it('[DEC-R35] modifications à enregistrer avant la répartition de l’alcool obtenu', () => {
    const message = "Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu";
    expect(messages(controlerApurementSv8(etat({ transfertsModifies: true })))).toContain(message);
    expect(messages(controlerApurementSv8(etat()))).not.toContain(message);
  });
});
