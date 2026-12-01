/*
 * Ajustement obtenu (Ajustement obtenu) : clAjustementObtenuApporteur.RemplirDetail et
 * clAjustementObtenuDetail.CalculerValeurs (docs/origine/procedures-3.md l. 235-272 et 2882-2922). Fonctions pures : la
 * sélection de l'apurement et les apporteurs calculés sont reçus en paramètre.
 */
import type { ApportTransfertRepartition } from '../apport-transfert-repartition';
import {
  type ApportSource,
  arrondi,
  calculerAlcool,
  calculerApporteurs,
  type ContexteChargement,
  selectionnerDonnees,
  type SourcesApurementSv8,
  deduireMarge,
  division,
  donneAffectable,
  repartitionsDeLApport,
  somme,
  type TransfertSource,
} from './calculs-apurement-sv8';
import type { ApporteurLu } from './lecture-apurement-sv8';

/** Une ligne de :monAjustement.tabDetail (site d'apport × M/L/V). */
export interface LigneAjustement {
  nIdsite: number;
  sTypeMLV: string;
  rAffectable: number;
  rObtenuNonApure: number;
  rObtenuApure: number;
  rALCPNonApure: number;
  rALCPApure: number;
  rDispo: number;
}

interface DetailEnCours {
  nIdsite: number;
  sTypeMLV: string;
  apportsNonApure: ApportSource[];
  trsNonApure: ApportTransfertRepartition[];
  apportsApure: ApportSource[];
  trsApure: ApportTransfertRepartition[];
}

/**
 * clAPPORT_apurementSV8.Calculer_ALCPReste (procedures-4.md l. 1886-1889) : alcool de la quantité restante (DonneQteReste
 * avec bAffectation : volume et poids restants), au degré de l'apport.
 */
export function alcpReste(apport: ApportSource, repartitions: readonly ApportTransfertRepartition[]): number {
  const liees = repartitionsDeLApport(apport.IDAPPORTS, repartitions);
  const volReste = apport.VOLUME - somme(liees, (r) => Number(r.VOLUME ?? 0));
  const pdsReste = apport.POIDSNET - somme(liees, (r) => Number(r.POIDSNET ?? 0));
  return calculerAlcool(apport.TypeMLV, apport.DEGRE, volReste, pdsReste);
}

/**
 * clAjustementObtenuDetail.CalculerValeurs. rAffectable : DonneAffectable des apports et répartitions non apurés (0 tant
 * que DonneAffectable manque, voir calculs-apurement-sv8.ts), moins 0,0001 ; rDispo = Arrondi(Division(rDiffObtenu_SV8 de
 * l'apuré × obtenu apuré, obtenu total de l'apuré), 4), moins 0,0001 s'il atteint 0,0001.
 * Déduction : l'ALCP restant des apports non apurés (rALCPReste, posé par DonneAffectable à l'origine) est calculé par
 * Calculer_ALCPReste, comme pour les apports apurés.
 */
export function calculerValeursAjustement(
  detail: DetailEnCours,
  apure: Pick<ApporteurLu, 'rDiffObtenu_SV8' | 'rALCObtenu_total'>,
  repartitions: readonly ApportTransfertRepartition[],
): LigneAjustement {
  const affectable = somme(detail.apportsNonApure, () => donneAffectable()) + somme(detail.trsNonApure, () => donneAffectable());
  const rObtenuApure =
    somme(detail.apportsApure, (a) => a.ALCOOLOBTENUHorsTransport) + somme(detail.trsApure, (r) => Number(r.ALCOOLOBTENU ?? 0));
  const rDispo = deduireMarge(arrondi(division(apure.rDiffObtenu_SV8 * rObtenuApure, apure.rALCObtenu_total ?? 0), 4));
  return {
    nIdsite: detail.nIdsite,
    sTypeMLV: detail.sTypeMLV,
    rAffectable: deduireMarge(affectable),
    rObtenuNonApure:
      somme(detail.apportsNonApure, (a) => a.ALCOOLOBTENUHorsTransport) + somme(detail.trsNonApure, (r) => Number(r.ALCOOLOBTENU ?? 0)),
    rObtenuApure,
    rALCPNonApure: somme(detail.apportsNonApure, (a) => alcpReste(a, repartitions)) + somme(detail.trsNonApure, (r) => Number(r.ALCP ?? 0)),
    rALCPApure: somme(detail.apportsApure, (a) => alcpReste(a, repartitions)) + somme(detail.trsApure, (r) => Number(r.ALCP ?? 0)),
    rDispo,
  };
}

/**
 * RemplirDetail : seulement si les deux apporteurs existent. Pour chacun, un apport à obtenu hors transport positif va sur
 * la ligne (site de l'apport, M/L/V) ; chacune de ses répartitions va sur la ligne (site destination du transfert, M/L/V de
 * l'apport). Les lignes sont créées dans l'ordre de rencontre (DonneLigneDetail avec création), puis CalculerValeurs.
 */
export function remplirDetailAjustement(
  apportsApure: readonly ApportSource[],
  apportsNonApure: readonly ApportSource[],
  apure: Pick<ApporteurLu, 'rDiffObtenu_SV8' | 'rALCObtenu_total'>,
  transferts: readonly TransfertSource[],
  repartitions: readonly ApportTransfertRepartition[],
): LigneAjustement[] {
  const details: DetailEnCours[] = [];
  const ligne = (site: number, type: string): DetailEnCours => {
    const trouvee = details.find((d) => d.nIdsite === site && d.sTypeMLV === type);
    if (trouvee) return trouvee;
    const nouvelle: DetailEnCours = { nIdsite: site, sTypeMLV: type, apportsNonApure: [], trsNonApure: [], apportsApure: [], trsApure: [] };
    details.push(nouvelle);
    return nouvelle;
  };
  const destination = (r: ApportTransfertRepartition): number =>
    transferts.find((t) => t.IDAPPORT_TRANSFERT === Number(r.IDAPPORT_TRANSFERT))?.IDSITES_DISTILLERIES_DESTINATION ?? 0;
  const parcourir = (apports: readonly ApportSource[], cleApports: 'apportsApure' | 'apportsNonApure', cleTrs: 'trsApure' | 'trsNonApure'): void => {
    for (const a of apports) {
      if (a.ALCOOLOBTENUHorsTransport > 0) ligne(a.IDSITES_DISTILLERIES, a.TypeMLV)[cleApports].push(a);
      for (const r of repartitionsDeLApport(a.IDAPPORTS, repartitions)) ligne(destination(r), a.TypeMLV)[cleTrs].push(r);
    }
  };
  parcourir(apportsNonApure, 'apportsNonApure', 'trsNonApure');
  parcourir(apportsApure, 'apportsApure', 'trsApure');
  return details.map((d) => calculerValeursAjustement(d, apure, repartitions));
}

/** Données de l'écran Ajustement obtenu : les deux apporteurs (totaux de calculer_totaux) et le détail. */
export interface LectureAjustementSv8 {
  apporteurApure?: ApporteurLu;
  apporteurNonApure?: ApporteurLu;
  detail: LigneAjustement[];
}

/**
 * Ajuster_SV8Apporteur ouvre Ajustement obtenu avec l'apporteur choisi d'un côté et 0 de l'autre ; l'apporteur
 * absent (0 ou inconnu) vaut Null, et le détail reste vide (RemplirDetail exige les deux apporteurs).
 */
export function chargerAjustement(sources: SourcesApurementSv8, contexte: ContexteChargement, idApure: number, idNonApure: number): LectureAjustementSv8 {
  const selection = selectionnerDonnees(sources, contexte.idSiteTravail, contexte.repartitions);
  const apporteurs = calculerApporteurs(sources, selection);
  const apporteurApure = apporteurs.find((a) => a.IDAPPORTEURS === idApure);
  const apporteurNonApure = apporteurs.find((a) => a.IDAPPORTEURS === idNonApure);
  if (!apporteurApure || !apporteurNonApure) return { apporteurApure, apporteurNonApure, detail: [] };
  const apportsDe = (id: number): ApportSource[] => selection.apportsGlobal.filter((a) => a.IDAPPORTEURS === id);
  return {
    apporteurApure,
    apporteurNonApure,
    detail: remplirDetailAjustement(apportsDe(idApure), apportsDe(idNonApure), apporteurApure, selection.transferts, selection.repartitions),
  };
}
