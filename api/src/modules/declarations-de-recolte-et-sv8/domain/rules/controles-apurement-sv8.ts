/*
 * Apurement SV8.controles_champs (docs/origine/fen_apurementsv8.md l. 128-550) : feux tricolores de l'apurement SV8,
 * recalculés après chaque action de l'écran (ouverture, Actualiser, affectations, enregistrements). Fonction pure : l'état
 * de l'écran (lignes site × M/L/V, apporteurs, indicateurs de modification) est reçu en paramètre.
 *
 * Niveaux (Ajouter_Element) : 0 = vert (information), 1 = orange, 2 = rouge.
 * Déduction : Controle_Feux(Vrai, Vrai, Faux) d'un feu renvoie Vrai quand aucun de ses éléments n'est orange ou rouge
 * (silencieux, et valeur Faux sur orange) ; les éléments de niveau 0 (degrés non analysés) ne le font pas échouer, ce que
 * confirme [DEC-R30]. Le code de Gestion_FeuxTricolores n'est pas dans l'espace.
 */

/** Feu de l'écran qui reçoit l'élément (FeuxTricolores = bilan global). */
export type NomFeu = 'AlcoolObtenu' | 'Transferts' | 'Degre' | 'RepartitionObtenu' | 'CtrlSV8' | 'Global';

export interface ElementFeu {
  feu: NomFeu;
  cle: string;
  niveau: 0 | 1 | 2;
  message: string;
}

/** Résultat de Controle_TransfertsIn / Controle_TransfertsOut / ControleAlcoolObtenuOK (clApurementSV8). */
export type ResultatControle = -1 | 0 | 1 | 2;

/** Une ligne de Table_tabDetailMLVSite (clApurementSV8_DetailMLVSite). */
export interface LigneDetailMlvSite {
  IDSITES_DISTILLERIES: number;
  /** COL_Site..ValeurAffichée : libellé du site affiché par la combo. */
  libelleSite: string;
  TypeMLV: string;
  KgTotal: number;
  HLTotal: number;
  HLAlcoolObtenu: number;
  ALCPTotal: number;
  NbApportSansDegre: number;
  GPSansDeg: number;
  RepSansDeg: number;
  NbApportNonAnalyse: number;
  GPNonAnalyse: number;
  /** monApurement:Controle_TransfertsIn(site, type). */
  controleTransfertsIn: ResultatControle;
  /** monApurement:Controle_TransfertsOut(site, type). */
  controleTransfertsOut: ResultatControle;
  /** monApurement:ControleAlcoolObtenuOK(site, type). */
  controleAlcoolObtenu: ResultatControle;
}

/** Une ligne de Table_tabApporteurs (clApporteurs_apurementSV8). */
export interface ApporteurSv8 {
  IDAPPORTEURS: number;
  RAISON_SOCIALE: string;
  CODE_APPORTEUR: string;
  rSV8: number;
  rDiffALCP_SV8: number;
  rDiffObtenu_SV8: number;
  rAffectable: number;
}

export interface EtatApurementSv8 {
  /** nIdSiteDistillerieTravail : 0 = tous les sites. */
  idSiteTravail: number;
  /** nPrctMinALCP / nPrctMaxALCP (entiers, L'alcool obtenu doit être compris entre / et). */
  prctMin: number;
  prctMax: number;
  alcoolObtenuModifie: boolean;
  degresModifies: boolean;
  transfertsModifies: boolean;
  lignes: readonly LigneDetailMlvSite[];
  apporteurs: readonly ApporteurSv8[];
}

/** ArrondiSupérieur(valeur, 4) : arrondi vers le haut à 4 décimales (correction des erreurs de virgule flottante). */
export function arrondiSuperieur4(valeur: number): number {
  return Math.ceil(Number((valeur * 10_000).toFixed(6))) / 10_000;
}

/** Bilan des phases, calculé en parcourant les lignes. */
interface Phases {
  nOkAlcoolProduit: 0 | 1 | 2;
  bOkTransferts: boolean;
  bOkDegre: boolean;
  bDegreNonAnalyse: boolean;
  bOkRepartition: boolean;
}

const sansApports = (l: LigneDetailMlvSite): boolean => l.KgTotal === 0 && l.HLTotal === 0;

/** Alcool produit : [DEC-R6] [DEC-R7] [DEC-R8] [DEC-R9]. Renvoie l'élément éventuel et le niveau de la ligne. */
function controlerAlcoolProduit(l: LigneDetailMlvSite, sLib: string, sCle: string, etat: EtatApurementSv8): ElementFeu | undefined {
  const cle = `ALOB${sCle}`;
  // [DEC-R6] ni kg ni hl, mais de l'alcool obtenu
  if (sansApports(l)) {
    return l.HLAlcoolObtenu === 0 ? undefined : { feu: 'AlcoolObtenu', cle, niveau: 2, message: `${sLib} alcool obtenu saisi sans apports` };
  }
  // [DEC-R7] des apports, mais pas d'alcool obtenu
  if (l.HLAlcoolObtenu === 0) return { feu: 'AlcoolObtenu', cle, niveau: 2, message: `${sLib} non saisi malgré la présence d'apports!` };
  // [DEC-R8] COL_NbApportSansDegre > 0 _OU_ COL_GPSansDeg (non nul)
  if (l.NbApportSansDegre > 0 || l.GPSansDeg !== 0) return { feu: 'AlcoolObtenu', cle, niveau: 1, message: `${sLib} degré à affecter` };
  // [DEC-R9] zone cible, bornes incluses
  const min = arrondiSuperieur4((etat.prctMin * l.ALCPTotal) / 100);
  const max = arrondiSuperieur4((etat.prctMax * l.ALCPTotal) / 100);
  if (min <= l.HLAlcoolObtenu && l.HLAlcoolObtenu <= max) return undefined;
  return { feu: 'AlcoolObtenu', cle, niveau: 2, message: `${sLib} en dehors de la zone cible` };
}

/** Transferts : [DEC-R10] [DEC-R11] (entrants), [DEC-R12] [DEC-R13] (sortants). */
function controlerTransferts(l: LigneDetailMlvSite, sLib: string, sCle: string): ElementFeu[] {
  const elements: ElementFeu[] = [];
  const sens = [
    { resultat: l.controleTransfertsIn, cle: `TrsIn${sCle}`, libelle: 'entrant(s)' },
    { resultat: l.controleTransfertsOut, cle: `TrsOut${sCle}`, libelle: 'sortant(s)' },
  ];
  for (const { resultat, cle, libelle } of sens) {
    if (resultat === 1) {
      elements.push({ feu: 'Transferts', cle, niveau: 2, message: `${sLib}: Transfert(s) ${libelle} non affecté(s) , le traitement peut être lancé)` });
    } else if (resultat === 2) {
      elements.push({
        feu: 'Transferts',
        cle,
        niveau: 2,
        message: `${sLib}: Transfert(s) ${libelle} non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé`,
      });
    }
  }
  return elements;
}

/** Degrés : [DEC-R14] (sans degré, rouge), [DEC-R15] (non analysés, vert). */
function controlerDegres(l: LigneDetailMlvSite, sLib: string, sCle: string): ElementFeu[] {
  const elements: ElementFeu[] = [];
  if (l.NbApportSansDegre > 0 || l.GPSansDeg > 0 || l.RepSansDeg > 0) {
    const total = l.NbApportSansDegre + l.GPSansDeg + l.RepSansDeg;
    elements.push({ feu: 'Degre', cle: `Degre_0${sCle}`, niveau: 2, message: `${sLib}:${total} apports sans degré` });
  }
  if (l.NbApportNonAnalyse > 0 || l.GPNonAnalyse > 0) {
    const total = l.NbApportNonAnalyse + l.GPNonAnalyse;
    elements.push({ feu: 'Degre', cle: `Degre_NA${sCle}`, niveau: 0, message: `${sLib}:${total} apports avec degré non analysé` });
  }
  return elements;
}

/** Parcours de Table_tabDetailMLVSite : éléments des quatre premiers feux et bilan des phases. */
function controlerLignes(etat: EtatApurementSv8): { elements: ElementFeu[]; phases: Phases } {
  const elements: ElementFeu[] = [];
  const phases: Phases = { nOkAlcoolProduit: 0, bOkTransferts: true, bOkDegre: true, bDegreNonAnalyse: false, bOkRepartition: true };
  for (const l of etat.lignes) {
    const sCle = `${l.IDSITES_DISTILLERIES}_${l.TypeMLV}`;
    const sLib = `${l.libelleSite} (${l.TypeMLV})`;
    const alcool = controlerAlcoolProduit(l, sLib, sCle, etat);
    if (alcool) {
      elements.push(alcool);
      phases.nOkAlcoolProduit = alcool.niveau === 2 ? 2 : (Math.max(1, phases.nOkAlcoolProduit) as 1 | 2);
    }
    const transferts = controlerTransferts(l, sLib, sCle);
    if (transferts.length > 0) phases.bOkTransferts = false;
    const degres = controlerDegres(l, sLib, sCle);
    if (degres.some((e) => e.niveau === 2)) phases.bOkDegre = false;
    if (degres.some((e) => e.niveau === 0)) phases.bDegreNonAnalyse = true;
    elements.push(...transferts, ...degres);
    // [DEC-R16] répartition de l'alcool obtenu à effectuer
    if (l.controleAlcoolObtenu === 0) {
      phases.bOkRepartition = false;
      elements.push({ feu: 'RepartitionObtenu', cle: `Repartiion_AO${sCle}`, niveau: 2, message: `${sLib}: la répartition de l'alcool obtenu doit être effectuée` });
    }
  }
  return { elements, phases };
}

/** monApurement:EstModifie(Vrai, Faux, Faux) : alcool obtenu, degrés ou transferts modifiés et non enregistrés. */
export function phase1Modifiee(etat: Pick<EtatApurementSv8, 'alcoolObtenuModifie' | 'degresModifies' | 'transfertsModifies'>): boolean {
  return etat.alcoolObtenuModifie || etat.degresModifies || etat.transfertsModifies;
}

const anomaliesPrecedentes = (p: Phases): boolean => !p.bOkRepartition || !p.bOkDegre || !p.bOkTransferts || p.nOkAlcoolProduit !== 0;

/** Contrôle SV8 par apporteur : [DEC-R17] [DEC-R18] [DEC-R19], puis bilan [DEC-R20] [DEC-R21] [DEC-R22]. */
function controlerApporteurs(apporteurs: readonly ApporteurSv8[]): ElementFeu[] {
  const elements: ElementFeu[] = [];
  let nOkSV8 = 0;
  for (const a of apporteurs) {
    const sCle = String(a.IDAPPORTEURS);
    const sLib = `${a.RAISON_SOCIALE} (${a.CODE_APPORTEUR})`;
    if (a.rSV8 === 0) {
      nOkSV8 = Math.max(1, nOkSV8);
      continue;
    }
    if (a.rDiffALCP_SV8 < 0) {
      elements.push({ feu: 'CtrlSV8', cle: `${sCle}_ALCP`, niveau: 2, message: `${sLib} : Alcool puissance < SV8 !!!` });
      nOkSV8 = 2;
    }
    // [DEC-R18] (affectable > 0, orange à l'écran) et [DEC-R19] (rouge) : même élément, seule la couleur de la cellule change.
    if (a.rDiffObtenu_SV8 < 0) {
      elements.push({ feu: 'CtrlSV8', cle: `${sCle}_obtenu`, niveau: 2, message: `${sLib} : Alcool obtenu < SV8 !!!` });
      nOkSV8 = 2;
    }
  }
  const bilans: ElementFeu[] = [
    { feu: 'Global', cle: 'CtrlSV8', niveau: 0, message: 'Tous les apporteurs apurent' },
    { feu: 'Global', cle: 'CtrlSV8', niveau: 1, message: "Présence d'apporteurs sans SV8" },
    { feu: 'Global', cle: 'CtrlSV8', niveau: 2, message: "Certains apporteurs n'apurent pas" },
  ];
  elements.push(bilans[nOkSV8]);
  return elements;
}

/** Accès au contrôle SV8 : [DEC-R23] [DEC-R24] [DEC-R25]. */
function controlerAccesCtrlSv8(etat: EtatApurementSv8, phases: Phases): ElementFeu[] {
  if (etat.idSiteTravail > 0) {
    return [{ feu: 'Global', cle: 'CtrlSV8_site', niveau: 1, message: 'Contrôle SV8 / apporteur inaccessible si un seul site sélectionné' }];
  }
  const elements: ElementFeu[] = [];
  if (phase1Modifiee(etat)) {
    elements.push({ feu: 'Global', cle: 'CtrlSV8_modif', niveau: 2, message: 'Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies' });
  }
  if (anomaliesPrecedentes(phases)) {
    elements.push({ feu: 'Global', cle: 'CtrlSV8_erreur', niveau: 2, message: 'Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes' });
  }
  return elements;
}

/** Controle_Feux(Vrai, Vrai, Faux) d'un feu (déduction, voir l'en-tête). */
function feuOk(elements: readonly ElementFeu[], feu: NomFeu): boolean {
  return !elements.some((e) => e.feu === feu && e.niveau >= 1);
}

const global = (cle: string, ok: boolean, messageOk: string, messageKo: string): ElementFeu =>
  ok ? { feu: 'Global', cle, niveau: 0, message: messageOk } : { feu: 'Global', cle, niveau: 2, message: messageKo };

/** Bilan global : [DEC-R26] à [DEC-R35]. */
function bilanGlobal(elements: readonly ElementFeu[], etat: EtatApurementSv8, phases: Phases): ElementFeu[] {
  const bilan: ElementFeu[] = [
    // [DEC-R26] / [DEC-R27]
    global('AlcoolObtenu', feuOk(elements, 'AlcoolObtenu'), 'Alcool obtenu OK', "Anomalies sur l'alcool obtenu"),
    // [DEC-R28] / [DEC-R29]
    global('Transferts', feuOk(elements, 'Transferts'), 'Transferts OK', 'Anomalies sur les transferts'),
  ];
  // [DEC-R30] / [DEC-R31] / [DEC-R32]
  const degreOk = phases.bDegreNonAnalyse ? 'Degrés affectés OK (présence de degrés non analysés)' : 'Degrés affectés OK';
  bilan.push(global('Degre', feuOk(elements, 'Degre'), degreOk, 'Il reste des degrés non affectés'));
  // [DEC-R33] / [DEC-R34] (message « Transferts OK » de l'origine, recopié tel quel)
  bilan.push(global('RepartitionObtenu', feuOk(elements, 'RepartitionObtenu'), 'Transferts OK', "Répartition de l'alcool obtenu à effectuer"));
  // [DEC-R35]
  if (phase1Modifiee(etat)) {
    bilan.push({ feu: 'Global', cle: 'ModifPhase1', niveau: 2, message: "Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu" });
  }
  return bilan;
}

/** controles_champs : éléments des feux, dans l'ordre de l'origine. */
export function controlerApurementSv8(etat: EtatApurementSv8): ElementFeu[] {
  const { elements, phases } = controlerLignes(etat);
  // Contrôle SV8 : seulement si tout est bon, tous sites, sans modification en cours (l. 428).
  const ctrlSv8Accessible = !anomaliesPrecedentes(phases) && etat.idSiteTravail <= 0 && !phase1Modifiee(etat);
  if (ctrlSv8Accessible) elements.push(...controlerApporteurs(etat.apporteurs));
  elements.push(...controlerAccesCtrlSv8(etat, phases));
  elements.push(...bilanGlobal(elements, etat, phases));
  return elements;
}
