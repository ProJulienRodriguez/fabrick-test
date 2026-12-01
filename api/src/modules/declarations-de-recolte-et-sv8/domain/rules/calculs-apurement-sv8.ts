/*
 * Calculs de la lecture de l'apurement SV8 (clApurementSV8.Charger_Objet → Charger_DonnesGlobales, docs/origine/procedures.md
 * l. 826-886 et procedures-3.md l. 808-977). Fonctions pures : les apports, transferts, SV8, répartitions et lignes
 * ALCOOL_OBTENU de la campagne sont reçus en paramètre ; rien n'est lu ni écrit ici.
 *
 * Déductions signalées (à relire par l'atelier métier, DECISIONS.md « lecture de l'apurement L10 ») :
 * - clApurementSV8_DetailMLVSite.Charger n'est pas dans l'espace : les agrégats d'apports d'une ligne site × M/L/V
 *   (poids, volume, ALCP analysé / non analysé, nombres d'apports sans degré ou non analysés, groupements, répartis) sont
 *   déduits des noms des colonnes (voir agregerApports) ;
 * - Req_Somme_SV8 (SQL absent) : somme de SV8_VOLUME.ALCLIV par apporteur pour la campagne (déduit du nom) ;
 * - une ligne ALCOOL_OBTENU absente vaut 0 et DoitEtreAffecte = Faux (valeurs par défaut des membres).
 */
import type { AlcoolObtenu } from '../alcool-obtenu';
import type { ApportTransfertRepartition } from '../apport-transfert-repartition';
import type { LigneDetailMlvSite, ResultatControle } from './controles-apurement-sv8';
import type { ApporteurLu, ApportLieLu, ApportLu, LectureApurementSv8, TransfertLu } from './lecture-apurement-sv8';

/** Valeurs de PRODUITS.TypeMLV (DECISIONS-AUTRES-LOTS.md, question L1 sur TypeMLV). */
export const TYPE_MARCS = 'M';
export const TYPE_LIES = 'L';
export const TYPE_VINS = 'V';
export const TYPE_AUTRES_SOLIDES = 'S';

/** Apports_Procedures.Renvoyer_Produit_Est_un_Liquide : PAS sTypeMLV DANS (Marcs, AutresSolide) ; un type vide est liquide. */
export function estUnLiquide(typeMlv: string): boolean {
  return typeMlv !== TYPE_MARCS && typeMlv !== TYPE_AUTRES_SOLIDES;
}

/** Arrondi (WLangage) à `decimales` décimales. */
export const arrondi = (valeur: number, decimales = 0): number => {
  const facteur = 10 ** decimales;
  return Math.round(Number((valeur * facteur).toFixed(6))) / facteur;
};

/** Division (WLangage) : 0 si le diviseur est nul. */
export const division = (a: number, b: number): number => (b === 0 ? 0 : a / b);

export const somme = <T>(liste: readonly T[], valeur: (element: T) => number): number => liste.reduce((total, e) => total + valeur(e), 0);

/** Apports_Procedures.Calculer_Alcool (procedures-4.md l. 2537-2543). */
export function calculerAlcool(typeMlv: string, degre: number, volume: number, poids: number): number {
  return estUnLiquide(typeMlv) ? arrondi((volume * degre) / 100, 4) : arrondi((poids * degre) / 10_000, 4);
}

/** Un apport de la campagne (APPORTS, non annulé, type d'apport SV8). */
export interface ApportSource {
  IDAPPORTS: number;
  NUM_APPORT?: string;
  DATE?: string;
  IDAPPORTEURS?: number;
  IDSITES_DISTILLERIES: number;
  IDPRODUITS?: number;
  TypeMLV: string;
  DEGRE: number;
  POIDSNET: number;
  VOLUME: number;
  ALCP: number;
  FLAGANALYSE: boolean;
  FLAG_FICTIF: boolean;
  ID_REPARTION: number;
  ALCOOLOBTENUHorsTransport: number;
}

/** Un transfert d'apports de la campagne (APPORT_TRANSFERT, type d'apport SV8), TypeMLV lu sur son produit. */
export interface TransfertSource {
  IDAPPORT_TRANSFERT: number;
  LIBELLE?: string;
  DATE_MVT?: string;
  IDSITES_DISTILLERIES_ORIGINE: number;
  IDSITES_DISTILLERIES_DESTINATION: number;
  IDPRODUITS?: number;
  TypeMLV: string;
  POIDSNET: number;
  VOLUME: number;
  ALCP: number;
}

export interface ApporteurSource {
  IDAPPORTEURS: number;
  RAISON_SOCIALE: string;
  CODE_APPORTEUR: string;
  NOCVI_EVV?: string;
  IDSITES_DISTILLERIES?: number;
}

/** Données des autres modules pour la campagne en cours et le type d'apport SV8 (port « données de l'apurement SV8 »). */
export interface SourcesApurementSv8 {
  /** Apports de la campagne, non annulés, du type d'apport SV8 (répartis, fictifs et groupements confondus). */
  apports: ApportSource[];
  /** Transferts de la campagne du type d'apport SV8. */
  transferts: TransfertSource[];
  /** Req_Somme_SV8 : somme de l'alcool livré (ALCLIV) par apporteur, pour la campagne. */
  sommesSv8: Array<{ IDAPPORTEURS: number; ALCLIV: number }>;
  /** Apporteurs cités par les apports ou par SV8_VOLUME. */
  apporteurs: ApporteurSource[];
  /** SITES_DISTILLERIES (POUR TOUT SITES_DISTILLERIES). */
  sites: Array<{ IDSITES_DISTILLERIES: number; LIBELLE?: string }>;
}

export interface ContexteChargement {
  idSiteTravail: number;
  /** Lignes ALCOOL_OBTENU de la campagne en cours. */
  alcoolObtenu: readonly AlcoolObtenu[];
  /** Lignes APPORT_TRANSFERT_REPARTITION. */
  repartitions: readonly ApportTransfertRepartition[];
  /** Paramètre Apports[ApurementSV8] / PasCtrlDateApport. */
  pasCtrlDateApport: boolean;
}

/** Données sélectionnées par Charger_DonnesGlobales. */
interface Selection {
  apportsGlobal: ApportSource[];
  apportsGroupement: ApportSource[];
  transferts: TransfertSource[];
  repartitions: ApportTransfertRepartition[];
}

const estReparti = (a: ApportSource): boolean => a.ID_REPARTION === 0 || a.FLAG_FICTIF;

/**
 * Charger_DonnesGlobales, sélection : apports « ID_REPARTION = 0 OU FLAG_FICTIF = 1 » (tabApportsGlobal) et apports de
 * groupement « ID_REPARTION <> 0 ET FLAG_FICTIF = 0 » (tabApportsGroupementGlobal). Un site choisi limite les transferts à
 * ceux qui en partent ou y arrivent, et les apports aux sites de ces transferts (plus le site), OU liés à ces transferts.
 */
export function selectionnerDonnees(sources: SourcesApurementSv8, idSiteTravail: number, repartitions: readonly ApportTransfertRepartition[]): Selection {
  const tousGlobal = sources.apports.filter(estReparti);
  const tousGroupement = sources.apports.filter((a) => !estReparti(a));
  if (idSiteTravail <= 0) {
    const ids = new Set(sources.transferts.map((t) => t.IDAPPORT_TRANSFERT));
    return {
      apportsGlobal: tousGlobal,
      apportsGroupement: tousGroupement,
      transferts: [...sources.transferts],
      repartitions: repartitions.filter((r) => ids.has(Number(r.IDAPPORT_TRANSFERT))),
    };
  }
  const transferts = sources.transferts.filter(
    (t) => t.IDSITES_DISTILLERIES_ORIGINE === idSiteTravail || t.IDSITES_DISTILLERIES_DESTINATION === idSiteTravail,
  );
  const sites = new Set<number>([idSiteTravail]);
  for (const t of transferts) {
    sites.add(t.IDSITES_DISTILLERIES_ORIGINE);
    sites.add(t.IDSITES_DISTILLERIES_DESTINATION);
  }
  const ids = new Set(transferts.map((t) => t.IDAPPORT_TRANSFERT));
  const liees = repartitions.filter((r) => ids.has(Number(r.IDAPPORT_TRANSFERT)));
  const apportsLies = new Set(liees.map((r) => Number(r.IDAPPORTS)));
  return {
    apportsGlobal: tousGlobal.filter((a) => sites.has(a.IDSITES_DISTILLERIES) || apportsLies.has(a.IDAPPORTS)),
    apportsGroupement: tousGroupement.filter((a) => sites.has(a.IDSITES_DISTILLERIES)),
    transferts,
    repartitions: liees,
  };
}

export const repartitionsDeLApport = (idApport: number, repartitions: readonly ApportTransfertRepartition[]): ApportTransfertRepartition[] =>
  repartitions.filter((r) => Number(r.IDAPPORTS) === idApport);

const repartitionsDuTransfert = (idTransfert: number, repartitions: readonly ApportTransfertRepartition[]): ApportTransfertRepartition[] =>
  repartitions.filter((r) => Number(r.IDAPPORT_TRANSFERT) === idTransfert);

/**
 * clAPPORT_apurementSV8.DonneQteReste (procedures-4.md l. 2575-2598) : volume si liquide, sinon poids net, moins les
 * répartitions de l'apport sur les transferts.
 */
export function resteApport(apport: ApportSource, repartitions: readonly ApportTransfertRepartition[]): number {
  const liquide = estUnLiquide(apport.TypeMLV);
  const depart = liquide ? apport.VOLUME : apport.POIDSNET;
  return depart - somme(repartitionsDeLApport(apport.IDAPPORTS, repartitions), (r) => Number((liquide ? r.VOLUME : r.POIDSNET) ?? 0));
}

/**
 * clAPPORT_TRANSFERT_ApurementSV8.CtrlApportsAffectes (procedures-3.md l. 3085-3103), sans test du degré : le total des
 * apports liés égale la quantité du transfert (volume si liquide, sinon poids net).
 */
export function apportsAffectesAuTransfert(transfert: TransfertSource, repartitions: readonly ApportTransfertRepartition[]): boolean {
  const liees = repartitionsDuTransfert(transfert.IDAPPORT_TRANSFERT, repartitions);
  if (estUnLiquide(transfert.TypeMLV)) return somme(liees, (r) => Number(r.VOLUME ?? 0)) === transfert.VOLUME;
  return somme(liees, (r) => Number(r.POIDSNET ?? 0)) === transfert.POIDSNET;
}

/**
 * clApurementSV8.DegresAffectesSiteMLV (procedures-3.md l. 3137-3149) : Faux dès qu'un apport (ou un apport de groupement)
 * du site et du type porte un degré nul.
 */
export function degresAffectesSiteMlv(site: number, typeMlv: string, selection: Pick<Selection, 'apportsGlobal' | 'apportsGroupement'>): boolean {
  const sansDegre = (a: ApportSource): boolean => a.IDSITES_DISTILLERIES === site && a.TypeMLV === typeMlv && a.DEGRE === 0;
  return !selection.apportsGlobal.some(sansDegre) && !selection.apportsGroupement.some(sansDegre);
}

/**
 * clApurementSV8_DetailMLVSite.Ctrl_transfertIn / Ctrl_transfertOut (procedures-3.md l. 1112-1188) : -1 sans transfert ;
 * 2 dès qu'un transfert non totalement affecté a un degré obtenu nul ou un site d'origine aux degrés non affectés ;
 * 1 si un transfert n'est pas affecté mais peut l'être ; 0 sinon. `degreObtenu` donne le degré à tester pour un transfert.
 */
export function controlerTransfertsDuSens(
  transferts: readonly TransfertSource[],
  degreObtenu: (t: TransfertSource) => number,
  selection: Selection,
): ResultatControle {
  if (transferts.length === 0) return -1;
  let resultat: ResultatControle = 0;
  for (const t of transferts) {
    if (apportsAffectesAuTransfert(t, selection.repartitions)) continue;
    if (degreObtenu(t) === 0 || !degresAffectesSiteMlv(t.IDSITES_DISTILLERIES_ORIGINE, t.TypeMLV, selection)) return 2;
    resultat = 1;
  }
  return resultat;
}

/**
 * clApurementSV8_DetailMLVSite.Ctrl_AlcoolObtenuOK (procedures-3.md l. 1314-1341) : -1 sans apport ni transfert ; 0 si un
 * apport sans reste garde de l'obtenu hors transport, ou l'inverse ; sinon 2 si la répartition vient d'être effectuée
 * (jamais au chargement), 0 si l'obtenu doit être affecté (DoitEtreAffecte), 1 sinon.
 */
export function controlerAlcoolObtenu(
  apports: readonly ApportSource[],
  nombreDeTransferts: number,
  doitEtreAffecte: boolean,
  repartitions: readonly ApportTransfertRepartition[],
): ResultatControle {
  if (apports.length === 0 && nombreDeTransferts === 0) return -1;
  for (const a of apports) {
    const sansReste = resteApport(a, repartitions) === 0;
    if (sansReste !== (a.ALCOOLOBTENUHorsTransport === 0)) return 0;
  }
  return doitEtreAffecte ? 0 : 1;
}

/** ALCOOL_OBTENU de (site, type) pour la campagne en cours (HLitRecherchePremier sur CAMPAGNEIDSITES_DISTILLERIESTypeMLV). */
const obtenuDe = (alcoolObtenu: readonly AlcoolObtenu[], site: number, typeMlv: string): AlcoolObtenu | undefined =>
  alcoolObtenu.find((o) => Number(o.IDSITES_DISTILLERIES) === site && o.TypeMLV === typeMlv);

/** Agrégats des apports d'une ligne site × M/L/V (déduits des noms des colonnes : Charger absent de l'espace). */
export interface AgregatsApports {
  KgApport: number;
  VolApport: number;
  AlcpApport: number;
  AlcpApportAnalyse: number;
  AlcpApportNonAnalyse: number;
  NbApportSansDegre: number;
  NbApportNonAnalyse: number;
  GPSansDeg: number;
  GPNonAnalyse: number;
  RepSansDeg: number;
}

/**
 * Déduction (noms des colonnes de Apurement SV8) : Kg / HL / Total apports = sommes des apports ; Analysé / Non analysé
 * = ALCP des apports avec / sans FLAGANALYSE ; Sans D° = apports non répartis de degré nul ; Répartis sans D° = apports
 * répartis fictifs (ID_REPARTION <> 0) de degré nul ; Nb non analysé = apports de degré non nul sans FLAGANALYSE ; GP sans D°
 * / GP non analysé = mêmes comptes sur les apports des groupements.
 */
export function agregerApports(apports: readonly ApportSource[], groupements: readonly ApportSource[]): AgregatsApports {
  const nonAnalyse = (a: ApportSource): boolean => a.DEGRE !== 0 && !a.FLAGANALYSE;
  return {
    KgApport: somme(apports, (a) => a.POIDSNET),
    VolApport: somme(apports, (a) => a.VOLUME),
    AlcpApport: somme(apports, (a) => a.ALCP),
    AlcpApportAnalyse: somme(apports, (a) => (a.FLAGANALYSE ? a.ALCP : 0)),
    AlcpApportNonAnalyse: somme(apports, (a) => (a.FLAGANALYSE ? 0 : a.ALCP)),
    NbApportSansDegre: apports.filter((a) => a.DEGRE === 0 && a.ID_REPARTION === 0).length,
    NbApportNonAnalyse: apports.filter(nonAnalyse).length,
    GPSansDeg: groupements.filter((a) => a.DEGRE === 0).length,
    GPNonAnalyse: groupements.filter(nonAnalyse).length,
    RepSansDeg: apports.filter((a) => a.DEGRE === 0 && a.ID_REPARTION !== 0).length,
  };
}

/** clAPPORT_TRANSFERT_ApurementSV8.DonneALCP (procedures-4.md l. 1915-1927). */
export function alcpDuTransfert(
  transfert: TransfertSource,
  repartitions: readonly ApportTransfertRepartition[],
  apports: readonly ApportSource[],
): number {
  const liees = repartitionsDuTransfert(transfert.IDAPPORT_TRANSFERT, repartitions);
  if (liees.length === 0) return transfert.ALCP;
  return somme(liees, (r) => {
    const degre = apports.find((a) => a.IDAPPORTS === Number(r.IDAPPORTS))?.DEGRE ?? 0;
    return calculerAlcool(transfert.TypeMLV, degre, Number(r.VOLUME ?? 0), Number(r.POIDSNET ?? 0));
  });
}

/** Totaux d'un sens de transfert (CalculTotalTransfertsIN / CalculTotalTransfertsOut, procedures-3.md l. 3203-3249). */
function totauxTransferts(transferts: readonly TransfertSource[], selection: Selection): { nb: number; kg: number; vol: number; alcp: number } {
  return {
    nb: transferts.length,
    kg: somme(transferts, (t) => t.POIDSNET),
    vol: somme(transferts, (t) => t.VOLUME),
    alcp: somme(transferts, (t) => alcpDuTransfert(t, selection.repartitions, selection.apportsGlobal)),
  };
}

/** Ligne site × M/L/V rendue par la lecture (colonnes de Table_tabDetailMLVSite). */
export interface LigneDetailCalculee extends LigneDetailMlvSite, AgregatsApports {
  DegreObtenu: number;
  DegreObtenuNonarrondi: number;
  DoitEtreAffecte: boolean;
  AlcpTransfertIn: number;
  AlcpTransfertOut: number;
  KgTransfertIn: number;
  KgTransfertOut: number;
  HLTransfertIn: number;
  HLTransfertOut: number;
  NbTrsIn: number;
  NbTrsOut: number;
  DegreMoyen: number;
}

interface LigneEnCours {
  site: number;
  libelleSite: string;
  typeMlv: string;
}

/** Une ligne de tabDetailMLVSite : agrégats, transferts, CalculTotal (procedures-4.md l. 22-30), contrôles. */
function calculerLigne(ligne: LigneEnCours, selection: Selection, contexte: ContexteChargement, degreDestination: (site: number, type: string) => number | undefined): LigneDetailCalculee {
  const { site, typeMlv } = ligne;
  const memeLigne = (a: ApportSource): boolean => a.IDSITES_DISTILLERIES === site && a.TypeMLV === typeMlv;
  const apports = selection.apportsGlobal.filter(memeLigne);
  const agregats = agregerApports(apports, selection.apportsGroupement.filter(memeLigne));
  const entrants = selection.transferts.filter((t) => t.IDSITES_DISTILLERIES_DESTINATION === site && t.TypeMLV === typeMlv);
  const sortants = selection.transferts.filter((t) => t.IDSITES_DISTILLERIES_ORIGINE === site && t.TypeMLV === typeMlv);
  const tIn = totauxTransferts(entrants, selection);
  const tOut = totauxTransferts(sortants, selection);
  const obtenu = obtenuDe(contexte.alcoolObtenu, site, typeMlv);
  const degreObtenu = Number(obtenu?.DegreObtenu ?? 0);
  const ALCPTotal = arrondi(agregats.AlcpApport + tIn.alcp - tOut.alcp, 4);
  const HLTotal = arrondi(agregats.VolApport + tIn.vol - tOut.vol, 2);
  const KgTotal = arrondi(agregats.KgApport + tIn.kg - tOut.kg);
  const DegreMoyen = estUnLiquide(typeMlv) ? arrondi(100 * division(ALCPTotal, HLTotal), 2) : arrondi(10_000 * division(ALCPTotal, KgTotal), 2);
  // Ctrl_transfertOut lit le degré de la ligne destination ; absente, ALCOOL_OBTENU de (campagne, :nIdSiteDistrillerie,
  // type) — le site de la ligne elle-même, tel quel à l'origine (procedures-3.md l. 1175).
  const degreSortant = (t: TransfertSource): number => degreDestination(t.IDSITES_DISTILLERIES_DESTINATION, typeMlv) ?? degreObtenu;
  return {
    IDSITES_DISTILLERIES: site,
    libelleSite: ligne.libelleSite,
    TypeMLV: typeMlv,
    ...agregats,
    KgTotal,
    HLTotal,
    ALCPTotal,
    DegreMoyen,
    HLAlcoolObtenu: Number(obtenu?.HLAlcoolObtenu ?? 0),
    DegreObtenu: degreObtenu,
    DegreObtenuNonarrondi: Number(obtenu?.DegreObtenuNonarrondi ?? 0),
    DoitEtreAffecte: obtenu?.DoitEtreAffecte === true,
    AlcpTransfertIn: tIn.alcp,
    AlcpTransfertOut: tOut.alcp,
    KgTransfertIn: tIn.kg,
    KgTransfertOut: tOut.kg,
    HLTransfertIn: tIn.vol,
    HLTransfertOut: tOut.vol,
    NbTrsIn: tIn.nb,
    NbTrsOut: tOut.nb,
    controleTransfertsIn: controlerTransfertsDuSens(entrants, () => degreObtenu, selection),
    controleTransfertsOut: controlerTransfertsDuSens(sortants, degreSortant, selection),
    controleAlcoolObtenu: controlerAlcoolObtenu(apports, entrants.length + sortants.length, obtenu?.DoitEtreAffecte === true, selection.repartitions),
  };
}

/**
 * Charge_SiteDistillerie : un site reçoit ses trois lignes Marcs, Lies, Vins s'il a un apport (tabApportsGlobal) ou un
 * transfert au départ ou à l'arrivée. Un site choisi : ce site seul ; sinon tous les sites.
 */
export function sitesCharges(sources: SourcesApurementSv8, selection: Selection, idSiteTravail: number): LigneEnCours[] {
  const candidats = idSiteTravail > 0 ? sources.sites.filter((s) => s.IDSITES_DISTILLERIES === idSiteTravail) : sources.sites;
  const actifs = candidats.filter(
    (s) =>
      selection.apportsGlobal.some((a) => a.IDSITES_DISTILLERIES === s.IDSITES_DISTILLERIES) ||
      selection.transferts.some((t) => t.IDSITES_DISTILLERIES_ORIGINE === s.IDSITES_DISTILLERIES || t.IDSITES_DISTILLERIES_DESTINATION === s.IDSITES_DISTILLERIES),
  );
  return actifs.flatMap((s) =>
    [TYPE_MARCS, TYPE_LIES, TYPE_VINS].map((typeMlv) => ({ site: s.IDSITES_DISTILLERIES, libelleSite: s.LIBELLE ?? '', typeMlv })),
  );
}

/**
 * monApport:DonneAffectable() / monTransfert:DonneAffectable() (clAPPORT_apurementSV8,
 * clApport_transfert_repartition_appSV8). À reprendre : DonneAffectable absente de l'espace (seuls ses appels sont
 * visibles) ; renvoie 0 (consigne de l'équipe, option b). Seul endroit à remplacer quand le code sera fourni.
 */
export function donneAffectable(): number {
  return 0;
}

/** Fin de calculer_totaux et de CalculerValeurs : SI rAffectable >= 0.0001 ALORS rAffectable -= 0.0001. */
export function deduireMarge(valeur: number): number {
  return valeur >= 0.0001 ? valeur - 0.0001 : valeur;
}

/**
 * calculer_totaux, rAffectable : DonneAffectable de chaque apport dont l'obtenu hors transport est positif, plus celui de
 * chacune de ses répartitions sur les transferts (toujours comptées), puis déduction de 0,0001.
 */
export function affectableDesApports(apports: readonly ApportSource[], repartitions: readonly ApportTransfertRepartition[]): number {
  const total = somme(
    apports,
    (a) => (a.ALCOOLOBTENUHorsTransport > 0 ? donneAffectable() : 0) + somme(repartitionsDeLApport(a.IDAPPORTS, repartitions), () => donneAffectable()),
  );
  return deduireMarge(total);
}

/**
 * clApporteurs_apurementSV8.calculer_totaux (procedures-3.md l. 728-777) : ALCP et alcool obtenu (DonneALCObtenu =
 * obtenu hors transport + obtenu des répartitions) par M/L/V et au total, écarts au SV8, affectable (affectableDesApports :
 * 0 tant que DonneAffectable manque, ce qui donne [DEC-R19] — cellule rouge — au lieu de [DEC-R18] — orange —, même message).
 */
export function calculerApporteur(source: ApporteurSource, rSV8: number, apports: readonly ApportSource[], repartitions: readonly ApportTransfertRepartition[]): ApporteurLu {
  const obtenuDeLApport = (a: ApportSource): number =>
    a.ALCOOLOBTENUHorsTransport + somme(repartitionsDeLApport(a.IDAPPORTS, repartitions), (r) => Number(r.ALCOOLOBTENU ?? 0));
  const parType = (type: string, valeur: (a: ApportSource) => number): number => somme(apports.filter((a) => a.TypeMLV === type), valeur);
  const rALCP_total = somme(apports, (a) => a.ALCP);
  const rALCObtenu_total = somme(apports, obtenuDeLApport);
  return {
    IDAPPORTEURS: source.IDAPPORTEURS,
    RAISON_SOCIALE: source.RAISON_SOCIALE,
    CODE_APPORTEUR: source.CODE_APPORTEUR,
    IDSITES_DISTILLERIES: source.IDSITES_DISTILLERIES,
    rSV8,
    rALCP_M: parType(TYPE_MARCS, (a) => a.ALCP),
    rALCP_L: parType(TYPE_LIES, (a) => a.ALCP),
    rALCP_V: parType(TYPE_VINS, (a) => a.ALCP),
    rALCP_total,
    rALCObtenu_M: parType(TYPE_MARCS, obtenuDeLApport),
    rALCObtenu_L: parType(TYPE_LIES, obtenuDeLApport),
    rALCObtenu_V: parType(TYPE_VINS, obtenuDeLApport),
    rALCObtenu_total,
    rDiffALCP_SV8: rALCP_total - rSV8,
    rDiffObtenu_SV8: rALCObtenu_total - rSV8,
    rAffectable: affectableDesApports(apports, repartitions),
    apports: apports.map((a) => ({
      IDAPPORTS: a.IDAPPORTS,
      IDSITES_DISTILLERIES: a.IDSITES_DISTILLERIES,
      TypeMLV: a.TypeMLV,
      ALCOOLOBTENUHorsTransport: a.ALCOOLOBTENUHorsTransport,
    })),
  };
}

/**
 * Apporteurs de l'apurement : ceux du SV8 de la campagne (ALCLIV <> 0) OU ceux des apports sélectionnés
 * (SELECTION_RETOUR_DANS_SELECTION … " OR "), avec rSV8 = Req_Somme_SV8.ALCLIV.
 */
export function calculerApporteurs(sources: SourcesApurementSv8, selection: Selection): ApporteurLu[] {
  const ids = new Set<number>(sources.sommesSv8.filter((s) => s.ALCLIV !== 0).map((s) => s.IDAPPORTEURS));
  for (const a of selection.apportsGlobal) if (a.IDAPPORTEURS !== undefined) ids.add(a.IDAPPORTEURS);
  return sources.apporteurs
    .filter((ap) => ids.has(ap.IDAPPORTEURS))
    .map((ap) =>
      calculerApporteur(
        ap,
        sources.sommesSv8.find((s) => s.IDAPPORTEURS === ap.IDAPPORTEURS)?.ALCLIV ?? 0,
        selection.apportsGlobal.filter((a) => a.IDAPPORTEURS === ap.IDAPPORTEURS),
        selection.repartitions,
      ),
    );
}

/** TrierApportsPourTransferts : tabApportsGlobal trié par site, produit, date. */
export function trierApportsPourTransferts(apports: readonly ApportSource[]): ApportSource[] {
  return [...apports].sort(
    (a, b) =>
      a.IDSITES_DISTILLERIES - b.IDSITES_DISTILLERIES || (a.IDPRODUITS ?? 0) - (b.IDPRODUITS ?? 0) || (a.DATE ?? '').localeCompare(b.DATE ?? ''),
  );
}

/**
 * clAPPORT_TRANSFERT_ApurementSV8.RechercheApportsAffectables (procedures.md l. 586-622) : apports du site d'origine et du
 * produit du transfert, datés au plus tard de la date du transfert (ou PasCtrlDateApport, ou apport réparti) ; « sup » si
 * le degré dépasse le degré cible non arrondi, « inf » si le degré est positif sans le dépasser, « tous » dans tous les cas.
 * Une liste « tous » vide correspond au message d'origine « Il n'y a pas d'apports affectable pour les transferts de ce
 * site. » affiché par l'écran.
 */
export function rechercherApportsAffectables(
  transfert: TransfertSource,
  apportsTries: readonly ApportSource[],
  degreCibleNonArrondi: number,
  pasCtrlDateApport: boolean,
): { superieurs: number[]; inferieurs: number[]; tous: number[] } {
  const resultat = { superieurs: [] as number[], inferieurs: [] as number[], tous: [] as number[] };
  const dateTransfert = (transfert.DATE_MVT ?? '').slice(0, 10);
  for (const a of apportsTries) {
    if (a.IDSITES_DISTILLERIES !== transfert.IDSITES_DISTILLERIES_ORIGINE || a.IDPRODUITS !== transfert.IDPRODUITS) continue;
    if (!((a.DATE ?? '') <= dateTransfert || pasCtrlDateApport || a.ID_REPARTION > 0)) continue;
    if (a.DEGRE > degreCibleNonArrondi) resultat.superieurs.push(a.IDAPPORTS);
    else if (a.DEGRE > 0) resultat.inferieurs.push(a.IDAPPORTS);
    resultat.tous.push(a.IDAPPORTS);
  }
  return resultat;
}

const versApportLie = (r: ApportTransfertRepartition): ApportLieLu => ({
  IDAPPORT_TRANSFERT_REPARTITION: r.IDAPPORT_TRANSFERT_REPARTITION,
  IDAPPORTS: Number(r.IDAPPORTS),
  POIDSNET: Number(r.POIDSNET ?? 0),
  VOLUME: Number(r.VOLUME ?? 0),
  ALCP: Number(r.ALCP ?? 0),
  ALCOOLOBTENU: Number(r.ALCOOLOBTENU ?? 0),
});

/**
 * Charger_Objet complet : sélection, lignes site × M/L/V, apporteurs, transferts (avec degré cible — DonneDegréNonArrondi :
 * ligne destination, sinon ALCOOL_OBTENU du site d'origine, tel quel à l'origine — et apports affectables), apports (reste).
 */
export function chargerApurement(sources: SourcesApurementSv8, contexte: ContexteChargement): LectureApurementSv8 {
  const selection = selectionnerDonnees(sources, contexte.idSiteTravail, contexte.repartitions);
  const charges = sitesCharges(sources, selection, contexte.idSiteTravail);
  const chargee = (site: number, type: string): boolean => charges.some((c) => c.site === site && c.typeMlv === type);
  const degreDestination = (site: number, type: string): number | undefined =>
    chargee(site, type) ? Number(obtenuDe(contexte.alcoolObtenu, site, type)?.DegreObtenu ?? 0) : undefined;
  const lignes = charges.map((c) => calculerLigne(c, selection, contexte, degreDestination));
  const apportsTries = trierApportsPourTransferts(selection.apportsGlobal);
  const transferts: TransfertLu[] = selection.transferts.map((t) => {
    const siteCible = chargee(t.IDSITES_DISTILLERIES_DESTINATION, t.TypeMLV) ? t.IDSITES_DISTILLERIES_DESTINATION : t.IDSITES_DISTILLERIES_ORIGINE;
    const cible = obtenuDe(contexte.alcoolObtenu, siteCible, t.TypeMLV);
    const degreCibleNonArrondi = Number(cible?.DegreObtenuNonarrondi ?? 0);
    return {
      ...t,
      degreCible: Number(cible?.DegreObtenu ?? 0),
      degreCibleNonArrondi,
      apportsAffectables: rechercherApportsAffectables(t, apportsTries, degreCibleNonArrondi, contexte.pasCtrlDateApport),
      apportsLies: repartitionsDuTransfert(t.IDAPPORT_TRANSFERT, selection.repartitions).map(versApportLie),
    };
  });
  const apporteursParId = new Map(sources.apporteurs.map((a) => [a.IDAPPORTEURS, a]));
  const apports: ApportLu[] = apportsTries.map((a) => {
    const apporteur = a.IDAPPORTEURS === undefined ? undefined : apporteursParId.get(a.IDAPPORTEURS);
    return {
      IDAPPORTS: a.IDAPPORTS,
      NUM_APPORT: a.NUM_APPORT,
      DATE: a.DATE,
      IDSITES_DISTILLERIES: a.IDSITES_DISTILLERIES,
      IDPRODUITS: a.IDPRODUITS,
      TypeMLV: a.TypeMLV,
      DEGRE: a.DEGRE,
      POIDSNET: a.POIDSNET,
      VOLUME: a.VOLUME,
      ID_REPARTION: a.ID_REPARTION,
      apporteur: apporteur && { IDAPPORTEURS: apporteur.IDAPPORTEURS, RAISON_SOCIALE: apporteur.RAISON_SOCIALE, CODE_APPORTEUR: apporteur.CODE_APPORTEUR },
      reste: resteApport(a, selection.repartitions),
    };
  });
  return { lignes, apporteurs: calculerApporteurs(sources, selection), transferts, apports };
}
