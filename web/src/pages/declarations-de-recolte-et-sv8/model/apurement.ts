/*
 * Règles d'écran de l'Apurement SV8 et de ses deux pages filles, en fonctions pures (sans React) :
 * reprises du code d'origine cité au-dessus de chaque fonction. Les règles [DEC-R…] de contrôle restent au serveur.
 */
import type {
  ApportApurementSv8,
  ApportLieApurement,
  ApporteurApurementSv8,
  ElementControleApurementSv8,
  LectureApurementSv8,
  LigneControleApurement,
  TransfertApurementSv8,
} from '../../../entities/alcool-obtenu';
import type { TransfertAEnregistrer } from '../../../entities/apport-transfert-repartition';

export type CouleurFeu = 'rouge' | 'orange' | 'vert';

/** Élément d'un feu, au format attendu par la page Détail des messages (Gestion_FeuxTricolores). */
export interface ElementFeuEcran {
  cle: string;
  niveau: number;
  message: string;
  deblocable: boolean;
  debloquee: boolean;
}

/** Feu allumé (Gerer_Allumage_Feux) : rouge si un élément de niveau 2 non débloqué, orange si un niveau 1, sinon vert. */
export function couleurFeu(elements: ReadonlyArray<Pick<ElementFeuEcran, 'niveau'> & { debloquee?: boolean }>): CouleurFeu {
  if (elements.some((element) => element.niveau >= 2 && !element.debloquee)) return 'rouge';
  if (elements.some((element) => element.niveau === 1)) return 'orange';
  return 'vert';
}

/** Éléments d'un feu de l'Apurement, au format du Détail des messages (Ajouter_Element sans bDeblocable : faux). */
export function elementsDuFeu(elements: ElementControleApurementSv8[], feu: ElementControleApurementSv8['feu']): ElementFeuEcran[] {
  return elements
    .filter((element) => element.feu === feu)
    .map((element) => ({ cle: element.cle, niveau: element.niveau, message: element.message, deblocable: false, debloquee: false }));
}

/** Clé d'une ligne de synthèse (site × M/L/V). */
export function cleLigne(ligne: Pick<LigneControleApurement, 'IDSITES_DISTILLERIES' | 'TypeMLV'>): string {
  return `${ligne.IDSITES_DISTILLERIES}-${ligne.TypeMLV}`;
}

/**
 * Transferts d'une ligne de synthèse (monApurement:ModifierTransferts(bTransfertsIn, nIdSite, sTypeMLV)) :
 * entrants = destination sur le site, sortants = origine sur le site, même type M/L/V.
 * Déduction du nom des paramètres (Modif_Transferts n'est pas dans l'espace) : à relire.
 * Sans site choisi (page ouverte par sa route seule), tous les transferts lus.
 */
export function transfertsDeLaLigne(
  transferts: TransfertApurementSv8[],
  choix: { entrants: boolean; idSite: number; typeMLV: string } | null,
): TransfertApurementSv8[] {
  if (!choix) return transferts;
  return transferts.filter((transfert) => {
    const site = choix.entrants ? transfert.IDSITES_DISTILLERIES_DESTINATION : transfert.IDSITES_DISTILLERIES_ORIGINE;
    return site === choix.idSite && transfert.TypeMLV === choix.typeMLV;
  });
}

/**
 * Renvoyer_Produit_Est_un_Liquide (docs/origine/procedures.md l. 29-31) : liquide sauf marcs et autres solides.
 * Déduction : « M » = marcs (libellés de la maquette) ; le code des autres solides (sTypeProduitMLVA_AutresSolide)
 * n'est pas dans l'espace : à confirmer par l'atelier métier.
 */
export function estLiquide(typeMLV: string): boolean {
  return typeMLV !== 'M';
}

/** CtrlApportsAffectes (docs/origine/procedures-3.md l. 3085-3103) : apports liés égaux à la quantité transférée. */
export function apportsAffectes(transfert: TransfertApurementSv8): boolean {
  const volume = transfert.apportsLies.reduce((total, lie) => total + nombre(lie.VOLUME), 0);
  const poids = transfert.apportsLies.reduce((total, lie) => total + nombre(lie.POIDSNET), 0);
  return estLiquide(transfert.TypeMLV) ? volume === nombre(transfert.VOLUME) : poids === nombre(transfert.POIDSNET);
}

/** Apporteur d'un apport, d'après les apports des apporteurs de la lecture. */
export function apporteurDeLApport(apporteurs: ApporteurApurementSv8[], idApport: number): ApporteurApurementSv8 | undefined {
  return apporteurs.find((apporteur) => apporteur.apports.some((apport) => apport.IDAPPORTS === idApport));
}

function parRaisonSociale(a: ApporteurApurementSv8, b: ApporteurApurementSv8): number {
  return a.RAISON_SOCIALE.localeCompare(b.RAISON_SOCIALE, 'fr');
}

function nombre(valeur: number | string | undefined): number {
  if (valeur === undefined || valeur === '') return 0;
  const lu = typeof valeur === 'number' ? valeur : Number(String(valeur).replace(',', '.'));
  return Number.isFinite(lu) ? lu : 0;
}

/**
 * Listes de l'Ajustement obtenu (Charge_Donnees, docs/origine/fen_ajustementobtenu_sv8.md l. 270-308) :
 * rDiffObtenu_SV8 > 0 → apporteur qui apure, sinon qui n'apure pas ; avec « Tous », la liste des apporteurs
 * qui n'apurent pas reçoit tous les apporteurs. Tri par raison sociale.
 */
export function repartirApporteurs(apporteurs: ApporteurApurementSv8[], tous: boolean): { apure: ApporteurApurementSv8[]; nonApure: ApporteurApurementSv8[] } {
  const apure = apporteurs.filter((apporteur) => nombre(apporteur.rDiffObtenu_SV8) > 0);
  const nonApure = tous ? apporteurs : apporteurs.filter((apporteur) => nombre(apporteur.rDiffObtenu_SV8) <= 0);
  return { apure: [...apure].sort(parRaisonSociale), nonApure: [...nonApure].sort(parRaisonSociale) };
}

/** Ligne du détail de l'ajustement (clAjustementObtenuDetail) : valeurs calculées par CalculerValeurs. */
export interface DetailAjustement {
  libelle: string;
  cle: string;
  rDispo: number;
  rAffectable: number;
  rAtransferer: number;
}

/** Totaux de l'ajustement (clAjustementObtenuApporteur.CalculerTotaux, docs/origine/procedures-3.md l. 346-360). */
export function calculerTotaux(
  apure: ApporteurApurementSv8 | null,
  nonApure: ApporteurApurementSv8 | null,
  detail: DetailAjustement[],
): { rTransfereTotal: number; rManquantEnCours: number; rUtilisableEnCours: number } {
  const rTransfereTotal = detail.reduce((total, ligne) => total + ligne.rAtransferer, 0);
  return {
    rTransfereTotal,
    rManquantEnCours: nonApure ? nombre(nonApure.rALCObtenu_total) + rTransfereTotal - nombre(nonApure.rSV8) : 0,
    rUtilisableEnCours: apure ? nombre(apure.rALCObtenu_total) - rTransfereTotal - nombre(apure.rSV8) : 0,
  };
}

/** Contrôles des lignes du détail (boucle de Controler, l. 407-423). */
function controlerDetail(detail: DetailAjustement[]): ElementFeuEcran[] {
  return detail.flatMap((ligne) => {
    const elements: ElementFeuEcran[] = [];
    // [COM-R26] si mAtransferer > mAffectable
    if (ligne.rAtransferer > ligne.rAffectable) {
      elements.push({ cle: ligne.cle, niveau: 2, message: `${ligne.libelle} : Valeur à transférer supérieure à l'affectable`, deblocable: true, debloquee: false });
    }
    // [COM-R27] si mAtransferer > mDispo
    if (ligne.rAtransferer > ligne.rDispo) {
      elements.push({ cle: ligne.cle, niveau: 2, message: `${ligne.libelle} : Valeur à transférer supérieure à l'attribuable`, deblocable: false, debloquee: false });
    }
    return elements;
  });
}

/** Contrôle de l'ajustement (clAjustementObtenuApporteur.Controler, docs/origine/procedures.md l. 383-442). */
export function controlerAjustement(
  apure: ApporteurApurementSv8 | null,
  nonApure: ApporteurApurementSv8 | null,
  detail: DetailAjustement[],
): ElementFeuEcran[] {
  const elements: ElementFeuEcran[] = [];
  const ajouter = (cle: string, niveau: number, message: string, deblocable: boolean) => elements.push({ cle, niveau, message, deblocable, debloquee: false });
  // [COM-R23] si monApporteurApure = Null → « Il faut sélectionner un apporteur qui apure »
  if (!apure) ajouter('PasApure', 2, 'Il faut sélectionner un apporteur qui apure', false);
  // [COM-R24] si monApporteurnonApure = Null → « Il faut sélectionner un apporteur qui n'apure pas »
  if (!nonApure) ajouter('PasNonApure', 2, "Il faut sélectionner un apporteur qui n'apure pas", false);
  if (!apure || !nonApure) return elements;
  // [COM-R25] même apporteur des deux côtés
  if (apure.IDAPPORTEURS === nonApure.IDAPPORTEURS) ajouter('MemeApporteurs', 2, "L'apporteur receveur est le même que l'apporteur donneur", false);
  elements.push(...controlerDetail(detail));
  const saisie = detail.some((ligne) => ligne.rAtransferer !== 0);
  const { rTransfereTotal } = calculerTotaux(apure, nonApure, detail);
  const obtenuReceveur = nombre(nonApure.rALCObtenu_total) + rTransfereTotal;
  // [COM-R28] obtenu du receveur + transféré >= alcool puissance total du receveur
  if (obtenuReceveur >= nombre(nonApure.rALCP_total)) ajouter('DepassementALCP', 2, "L'alcool obtenu serait supérieur à l'alcool puissance !", true);
  // [COM-R29] obtenu du donneur - transféré < SV8 du donneur
  if (nombre(apure.rALCObtenu_total) - rTransfereTotal < nombre(apure.rSV8)) ajouter('DesapurementApure', 2, "L'apporteur qui apure n'apurerait plus !", false);
  // [COM-R30] / [COM-R31] obtenu du receveur + transféré >= SV8 du receveur
  if (obtenuReceveur >= nombre(nonApure.rSV8)) ajouter('Apurement', 0, "L'apporteur pourra apurer !", false);
  else ajouter('Apurement', 1, "L'apporteur n'apurera pas !", false);
  // [COM-R32] si PAS bSaisie → « Aucune valeur n'a été saisie! »
  if (!saisie) ajouter('PasSaisie', 2, "Aucune valeur n'a été saisie!", false);
  return elements;
}

/**
 * Texte d'information de la répartition de l'alcool obtenu (fin de controles_champs, docs/origine/fen_apurementsv8.md
 * l. 528-539) : « Il faut enregistrer… » si l'alcool obtenu est modifié (EstModifie(Vrai, Faux, Faux)), précédé de
 * « La répartition… doit être effectuée » si bOkRepartition est faux, c'est-à-dire si un élément de niveau 2 du feu
 * RepartitionObtenu existe (l. 341-347). Le séparateur [rc+rc+rc] n'est ajouté que si les deux textes existent.
 */
export function texteInfoAlcoolObtenu(elements: ReadonlyArray<ElementControleApurementSv8>, modifie: boolean): string {
  let texte = modifie ? "Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu" : '';
  const okRepartition = !elements.some((element) => element.feu === 'RepartitionObtenu' && element.niveau >= 2);
  if (!okRepartition) {
    texte = "La répartition de l'alcool obtenu doit être effectuée" + (texte === '' ? '' : `\n\n\n${texte}`);
  }
  return texte;
}

/** Transferts modifiés au format de `POST /apport_transfert_repartition/enregistrer` (liste complète des apports liés). */
export function transfertsAEnregistrer(transferts: ReadonlyArray<TransfertApurementSv8>): TransfertAEnregistrer[] {
  return transferts.map((transfert) => ({
    IDAPPORT_TRANSFERT: transfert.IDAPPORT_TRANSFERT,
    apportsLies: transfert.apportsLies.map((lie) => ({
      IDAPPORTS: lie.IDAPPORTS,
      POIDSNET: lie.POIDSNET,
      VOLUME: lie.VOLUME,
      ALCP: lie.ALCP,
      ALCOOLOBTENU: lie.ALCOOLOBTENU,
    })),
  }));
}

/** Lecture vide (avant la réponse du serveur). */
export const LECTURE_VIDE: LectureApurementSv8 = { lignes: [], apporteurs: [], transferts: [], apports: [] };

/**
 * Valeurs transmises par l'Apurement SV8 à ses pages filles, comme les paramètres de MaFenêtre à l'origine
 * (lecture, ligne de transferts choisie, apporteurs choisis). Une page ouverte par sa route seule n'en reçoit pas :
 * elle relit l'apurement.
 */
let transmis: {
  lecture: LectureApurementSv8;
  transferts?: { entrants: boolean; idSite: number; typeMLV: string };
  apporteurs?: { idApure: number; idNonApure: number };
} | null = null;

export function transmettreApurement(valeurs: NonNullable<typeof transmis>): void {
  transmis = valeurs;
}

/** Valeurs transmises, lues une seule fois. */
export function recevoirApurement(): typeof transmis {
  const recu = transmis;
  transmis = null;
  return recu;
}

/**
 * RetirerApport (docs/origine/procedures.md l. 656-691) : le transfert sans les apports liés dont l'identifiant de
 * répartition (à défaut, l'identifiant d'apport) est dans la liste. Le transfert reçu n'est pas modifié.
 */
export function retirerApportsLies(transfert: TransfertApurementSv8, idsRepartition: ReadonlyArray<number>): TransfertApurementSv8 {
  return {
    ...transfert,
    apportsLies: transfert.apportsLies.filter((lie) => !idsRepartition.includes(lie.IDAPPORT_TRANSFERT_REPARTITION ?? lie.IDAPPORTS)),
  };
}

/** Reste de chaque apport (par IDAPPORTS) pendant la session : partagé entre les transferts. */
export type RestesApports = Readonly<Record<number, number>>;

/** Restes au chargement, calculés par le serveur (DonneQteReste de l'apport). */
export function restesInitiaux(apports: ReadonlyArray<ApportApurementSv8>): RestesApports {
  return Object.fromEntries(apports.map((apport) => [apport.IDAPPORTS, nombre(apport.reste)]));
}

/** Arrondi d'un monétaire WinDev (4 décimales), pour éviter les écarts de calcul en virgule flottante. */
function monetaire(valeur: number): number {
  return Math.round(valeur * 10000) / 10000;
}

/** Quantité d'un apport lié : volume pour un liquide, sinon poids. */
function quantiteLiee(lie: ApportLieApurement, liquide: boolean): number {
  return nombre(liquide ? lie.VOLUME : lie.POIDSNET);
}

/** DonneQteReste du transfert (docs/origine/procedures-3.md l. 525-538) : quantité transférée moins les apports liés. */
export function resteDuTransfert(transfert: TransfertApurementSv8): number {
  const liquide = estLiquide(transfert.TypeMLV);
  const total = nombre(liquide ? transfert.VOLUME : transfert.POIDSNET);
  return monetaire(transfert.apportsLies.reduce((reste, lie) => reste - quantiteLiee(lie, liquide), total));
}

/**
 * AjouterSelection → monTransfertEnCours:AjouterApport pour chaque apport coché (docs/origine/procedures.md
 * l. 727-795), en état de session : la quantité affectée est le plus petit entre le reste de l'apport et le reste du
 * transfert ; un apport déjà lié au transfert voit sa quantité augmenter. Rien n'est modifié en place.
 */
export function ajouterApports(
  transfert: TransfertApurementSv8,
  idsApports: ReadonlyArray<number>,
  apports: ReadonlyArray<ApportApurementSv8>,
  restes: RestesApports,
): { transfert: TransfertApurementSv8; restes: RestesApports } {
  const liquide = estLiquide(transfert.TypeMLV);
  let apportsLies = [...transfert.apportsLies];
  const nouveauxRestes: Record<number, number> = { ...restes };
  for (const idApport of idsApports) {
    const rQteReste = resteDuTransfert({ ...transfert, apportsLies });
    // [COM-R15] si rQteReste <= 0 → AjouterApport renvoie Faux
    if (rQteReste <= 0) continue;
    // [COM-R16] si TableauCherche(tabApportsGlobal, …, nIdApportAAjouter) <= 0 → AjouterApport renvoie Faux
    if (!apports.some((apport) => apport.IDAPPORTS === idApport)) continue;
    const rQteApport = nombre(nouveauxRestes[idApport]);
    // [COM-R17] si PAS (monApportAAffecter:DonneQteReste(bLiquide) > 0) → AjouterApport renvoie Faux
    if (!(rQteApport > 0)) continue;
    const rQteAAffecter = rQteApport > rQteReste ? rQteReste : rQteApport;
    const augmenter = (lie: ApportLieApurement): ApportLieApurement => {
      const quantite = monetaire(quantiteLiee(lie, liquide) + rQteAAffecter);
      return liquide ? { ...lie, VOLUME: quantite } : { ...lie, POIDSNET: quantite };
    };
    // Répartition déjà présente pour ce transfert et cet apport : sa quantité augmente ; sinon, elle est ajoutée.
    const existant = apportsLies.findIndex((lie) => lie.IDAPPORTS === idApport);
    apportsLies = existant >= 0
      ? apportsLies.map((lie, indice) => (indice === existant ? augmenter(lie) : lie))
      : [...apportsLies, augmenter({ IDAPPORTS: idApport })];
    nouveauxRestes[idApport] = monetaire(rQteApport - rQteAAffecter);
  }
  return { transfert: { ...transfert, apportsLies }, restes: nouveauxRestes };
}

/**
 * RetirerSelection → RetirerApport pour chaque ligne cochée : la répartition retirée n'est plus déduite du reste de
 * son apport (suppression de monApport:tabTransfertRepartition, procedures.md l. 664-666).
 */
export function retirerApports(
  transfert: TransfertApurementSv8,
  idsRepartition: ReadonlyArray<number>,
  restes: RestesApports,
): { transfert: TransfertApurementSv8; restes: RestesApports } {
  const liquide = estLiquide(transfert.TypeMLV);
  const nouveauxRestes: Record<number, number> = { ...restes };
  for (const lie of transfert.apportsLies) {
    if (idsRepartition.includes(lie.IDAPPORT_TRANSFERT_REPARTITION ?? lie.IDAPPORTS)) {
      nouveauxRestes[lie.IDAPPORTS] = monetaire(nombre(nouveauxRestes[lie.IDAPPORTS]) + quantiteLiee(lie, liquide));
    }
  }
  return { transfert: retirerApportsLies(transfert, idsRepartition), restes: nouveauxRestes };
}

/**
 * Retour des transferts modifiés vers l'Apurement SV8 (DireTransfertModife et objet monApurementSV8 partagé en
 * mémoire à l'origine). L'Apurement les reprend une seule fois, puis les enregistre.
 */
let transfertsModifies: TransfertApurementSv8[] | null = null;

export function rendreTransfertsModifies(transferts: TransfertApurementSv8[]): void {
  transfertsModifies = transferts;
}

/** Transferts modifiés rendus par la page Modification des transferts, lus une seule fois. */
export function recupererTransfertsModifies(): TransfertApurementSv8[] | null {
  const recus = transfertsModifies;
  transfertsModifies = null;
  return recus;
}
