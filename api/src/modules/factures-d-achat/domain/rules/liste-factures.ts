import type { FactureAchat } from '../facture-achat';

/*
 * Règles d'origine de la liste des factures d'achat :
 * - Traitement factures d'achat, Déclarations globales : Date_Au = date du jour ; Date_Du = 1er du mois, deux mois plus tôt.
 * - Gestion_Achat.GFA_Renvoi_Liste_Factures_Dans_Tableau_De_Bannettes (docs/origine/procedures.md) : filtre envoyé à
 *   Bee-Fact (bornes du jour 00:00:00 et 23:59:59, type de date, SIREN du fournisseur) et lecture des factures renvoyées.
 */

/** Période proposée à l'ouverture de l'écran. */
export interface Periode {
  /** Date_Du, AAAA-MM-JJ. */
  readonly du: string;
  /** Date_Au, AAAA-MM-JJ. */
  readonly au: string;
}

const deuxChiffres = (n: number): string => String(n).padStart(2, '0');

/** Date_Au = dDate (date du jour) ; dDate..jour = 1 ; dDate..mois -= 2 ; Date_Du = dDate. `aujourdhui` vient de l'horloge. */
export function periodeParDefaut(aujourdhui: Date): Periode {
  const annee = aujourdhui.getFullYear();
  const mois = aujourdhui.getMonth() + 1;
  const au = `${annee}-${deuxChiffres(mois)}-${deuxChiffres(aujourdhui.getDate())}`;
  const moisDu = mois - 2 <= 0 ? mois - 2 + 12 : mois - 2;
  const anneeDu = mois - 2 <= 0 ? annee - 1 : annee;
  return { du: `${anneeDu}-${deuxChiffres(moisDu)}-01`, au };
}

/** Critères de la liste : SEL_Date (1 = date de création, 2 = date de mise à jour, autre = aucune), Date_Du, Date_Au, SIREN. */
export interface CriteresFactures {
  readonly typeDate: number;
  readonly du: string;
  readonly au: string;
  readonly siren?: string;
}

/**
 * Filtre de GFA_Renvoi_Liste_Factures_Dans_Tableau_De_Bannettes, mot pour mot : date du à 00:00:00, date au à 23:59:59
 * (Renvoyer_DateHeure_ISO8601 : « AAAA-MM-JJTHH:mm:SS », sans fuseau) ; le SIREN est ajouté précédé de « & » même sans
 * critère de date, comme à l'origine.
 */
export function construireFiltreFactures(criteres: CriteresFactures): string {
  const du = `${criteres.du}T00:00:00`;
  const au = `${criteres.au}T23:59:59`;
  let filtre = '';
  if (criteres.typeDate === 1) filtre += `createdAt[gte]=${du}&createdAt[lte]=${au}`;
  else if (criteres.typeDate === 2) filtre += `updatedAt[gte]=${du}&updatedAt[lte]=${au}`;
  const siren = (criteres.siren ?? '').trim();
  if (siren !== '') filtre += `&data[seller][legalEntitySiren]=${siren}`;
  return filtre;
}

type Objet = Record<string, unknown>;

const objet = (valeur: unknown): Objet => (valeur !== null && typeof valeur === 'object' ? (valeur as Objet) : {});
const texte = (valeur: unknown): string => (valeur === undefined || valeur === null ? '' : String(valeur));
const montant = (valeur: unknown): string => (valeur === undefined || valeur === null || valeur === '' ? '0' : String(valeur));

/**
 * Factures d'une bannette (jsonContenuBanette.results) : uuid, data.id, data.seller.name, data.issueDate, data.dueDate,
 * box.uuid, box.name, data.totals.vatExclusiveTotalAmount et vatInclusiveTotalAmount. Cycle de vie laissé vide :
 * il est calculé ensuite (Charge_Tableau_Cycle_De_Vie).
 */
export function lireFacturesDeBannette(contenu: unknown): FactureAchat[] {
  const resultats = objet(contenu).results;
  if (!Array.isArray(resultats)) return [];
  return resultats.map((element) => {
    const ligne = objet(element);
    const donnees = objet(ligne.data);
    const bannette = objet(ligne.box);
    const totaux = objet(donnees.totals);
    return {
      uuid: texte(ligne.uuid),
      numero: texte(donnees.id),
      fournisseur: texte(objet(donnees.seller).name),
      dateFacture: texte(donnees.issueDate),
      dateEcheance: texte(donnees.dueDate),
      montantHT: montant(totaux.vatExclusiveTotalAmount),
      montantTTC: montant(totaux.vatInclusiveTotalAmount),
      uuidBannette: texte(bannette.uuid),
      nomBannette: texte(bannette.name),
      cycleDeVie: '',
    };
  });
}
