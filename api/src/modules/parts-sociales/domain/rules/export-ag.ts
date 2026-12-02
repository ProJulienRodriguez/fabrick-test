/*
 * Exportation des parts sociales Invitation AG (Exportation des parts sociales Invitation AG, docs/origine/fen_parts_export_ag.md) : valeurs
 * d'ouverture (Déclarations globales l. 72-77) et lignes de tTabAnalyseCoop (RAD_AFFICHE l. 326-443). Fonctions pures,
 * sans lecture : les données arrivent en paramètre. Ces règles ne portent pas d'identifiant d'origine. Mise en œuvre
 * décidée par le référent technique (DECISIONS.md, « Le back du lot L11 doit-il ajouter une opération pour l'export
 * « Invitation AG » ? », option (a)).
 */

/** Nombre de contacts « invitation AG » repris par apporteur (colonnes Contact1 à Contact3). */
export const CONTACTS_PAR_LIGNE = 3;

/** Apporteur lu par POUR TOUT APPORTEURS SUR CODE_APPORTEUR (colonnes recopiées l. 373-384). */
export interface ApporteurExport {
  idApporteur: number;
  estInactif: boolean;
  codeApporteur: string;
  raisonSociale: string;
  numMandat: string;
  nom: string;
  prenom: string;
  adresse1: string;
  adresse2: string;
  codePostal: string;
  ville: string;
  adresseEmail: string;
}

/** Ligne de la requête rReqapport (l. 345-361) : sommes des apports de la campagne, par apporteur. */
export interface SommeApports {
  idApporteur: number;
  poidsNet: number;
  volumeLies: number;
  volumeVins: number;
}

/** Ligne de Req_Table_APPORTEURS_CONTACTS (l. 395-433) : contact lié à l'apporteur. */
export interface ContactApporteur {
  idApporteur: number;
  idContact: number;
  invitationAg: boolean;
  nom: string;
  prenom: string;
  libelleFonction: string;
  telephonePortable: string;
  adresse1: string;
  adresse2: string;
  codePostal: string;
  ville: string;
  adresseEmail: string;
}

/** Une ligne de tTabAnalyseCoop (structure stAnalyseCoop, l. 22-71), noms des colonnes de l'écran. */
export interface LigneExportAg {
  nIDAPPORTEURS: number;
  bInActif: boolean;
  sCodeApporteur: string;
  sRAISON_SOCIALE: string;
  sNUM_MANDAT: string;
  sNom: string;
  sPRENOM: string;
  sAdresse1: string;
  sAdresse2: string;
  sCodePostal: string;
  sVille: string;
  sAdresseEMail: string;
  nNbreParts: number;
  nPoidMarc: number;
  mVolumelies: number;
  mVolumevins: number;
  sNomContact1: string;
  sPRENOMContact1: string;
  sFonctionContact1: string;
  sTelContact1: string;
  sAdresse1Contact1: string;
  sAdresse2Contact1: string;
  sCodePostalContact1: string;
  sVilleContact1: string;
  sAdresseEMailContact1: string;
  sNomcontact2: string;
  sPRENOMcontact2: string;
  sFonctioncontact2: string;
  sTelcontact2: string;
  sAdresse1contact2: string;
  sAdresse2contact2: string;
  sCodePostalcontact2: string;
  sVillecontact2: string;
  sAdresseEMailcontact2: string;
  sNomcontact3: string;
  sPRENOMcontact3: string;
  sFonctioncontact3: string;
  sTelcontact3: string;
  sAdresse1contact3: string;
  sAdresse2contact3: string;
  sCodePostalcontact3: string;
  sVillecontact3: string;
  sAdresseEMailcontact3: string;
}

/**
 * Déclarations globales l. 75-77 : Campagne = Get_Campagne() (Fonctions_Internes.nCampagneEnCours) ;
 * Date de clôture des parts = Campagne + droite(Parametre_Lit("Dossier[Préférences]", "DateCloturePart"), 4).
 * droite(s, 4) d'une chaîne plus courte rend la chaîne entière (vide si le paramètre est vide).
 */
export function dateClotureParDefaut(campagne: number, valeurParametre: string): string {
  return `${campagne}${valeurParametre.slice(-4)}`;
}

/**
 * l. 362 : nTypeApport est un entier sur 8 octets = Parametre_Lit("Apports[ApurementSV8]", "TypeApport").
 * Conversion WLangage d'une chaîne en entier (déduction) : partie entière, 0 si la valeur n'est pas numérique.
 */
export function typeApportLu(valeurParametre: string): number {
  const valeur = Math.trunc(Number(valeurParametre));
  return Number.isFinite(valeur) ? valeur : 0;
}

/**
 * l. 397-433 : contacts de l'apporteur dont INVITATIONAG est vrai, dans l'ordre de la requête ; seuls les trois
 * premiers remplissent les colonnes Contact1 à Contact3 (nContact = 1, 2, 3).
 */
export function contactsInvitationAg(contacts: readonly ContactApporteur[]): ContactApporteur[] {
  return contacts.filter((c) => c.invitationAg).slice(0, CONTACTS_PAR_LIGNE);
}

type ColonnesContact = Pick<
  LigneExportAg,
  | 'sNomContact1'
  | 'sPRENOMContact1'
  | 'sFonctionContact1'
  | 'sTelContact1'
  | 'sAdresse1Contact1'
  | 'sAdresse2Contact1'
  | 'sCodePostalContact1'
  | 'sVilleContact1'
  | 'sAdresseEMailContact1'
  | 'sNomcontact2'
  | 'sPRENOMcontact2'
  | 'sFonctioncontact2'
  | 'sTelcontact2'
  | 'sAdresse1contact2'
  | 'sAdresse2contact2'
  | 'sCodePostalcontact2'
  | 'sVillecontact2'
  | 'sAdresseEMailcontact2'
  | 'sNomcontact3'
  | 'sPRENOMcontact3'
  | 'sFonctioncontact3'
  | 'sTelcontact3'
  | 'sAdresse1contact3'
  | 'sAdresse2contact3'
  | 'sCodePostalcontact3'
  | 'sVillecontact3'
  | 'sAdresseEMailcontact3'
>;

const VIDE: Pick<ContactApporteur, 'nom' | 'prenom' | 'libelleFonction' | 'telephonePortable' | 'adresse1' | 'adresse2' | 'codePostal' | 'ville' | 'adresseEmail'> = {
  nom: '',
  prenom: '',
  libelleFonction: '',
  telephonePortable: '',
  adresse1: '',
  adresse2: '',
  codePostal: '',
  ville: '',
  adresseEmail: '',
};

/** l. 400-432 : colonnes Contact1 à Contact3 (NOM, PRENOM, LIBELLE_FONCTION, TELEPHONEPORTABLE, adresse, ADRESSEEMAIL). */
function colonnesContacts(contacts: readonly ContactApporteur[]): ColonnesContact {
  const [c1 = VIDE, c2 = VIDE, c3 = VIDE] = contactsInvitationAg(contacts);
  return {
    sNomContact1: c1.nom,
    sPRENOMContact1: c1.prenom,
    sFonctionContact1: c1.libelleFonction,
    sTelContact1: c1.telephonePortable,
    sAdresse1Contact1: c1.adresse1,
    sAdresse2Contact1: c1.adresse2,
    sCodePostalContact1: c1.codePostal,
    sVilleContact1: c1.ville,
    sAdresseEMailContact1: c1.adresseEmail,
    sNomcontact2: c2.nom,
    sPRENOMcontact2: c2.prenom,
    sFonctioncontact2: c2.libelleFonction,
    sTelcontact2: c2.telephonePortable,
    sAdresse1contact2: c2.adresse1,
    sAdresse2contact2: c2.adresse2,
    sCodePostalcontact2: c2.codePostal,
    sVillecontact2: c2.ville,
    sAdresseEMailcontact2: c2.adresseEmail,
    sNomcontact3: c3.nom,
    sPRENOMcontact3: c3.prenom,
    sFonctioncontact3: c3.libelleFonction,
    sTelcontact3: c3.telephonePortable,
    sAdresse1contact3: c3.adresse1,
    sAdresse2contact3: c3.adresse2,
    sCodePostalcontact3: c3.codePostal,
    sVillecontact3: c3.ville,
    sAdresseEMailcontact3: c3.adresseEmail,
  };
}

/** Données lues pour RAD_AFFICHE, toutes pour la même campagne. */
export interface DonneesExportAg {
  /** Apporteurs, inactifs compris, dans l'ordre de CODE_APPORTEUR. */
  apporteurs: readonly ApporteurExport[];
  /** Renvoi_Solde_Parts_Sociales(IDAPPORTEURS, Campagne) par apporteur (absent : 0). */
  soldes: ReadonlyMap<number, number>;
  /** rReqapport : sommes des apports non annulés de la campagne et du type d'apport. */
  apports: readonly SommeApports[];
  /** Req_Table_APPORTEURS_CONTACTS de tous les apporteurs, dans l'ordre de la requête. */
  contacts: readonly ContactApporteur[];
}

/** l. 389-391 : sommes de l'apporteur si rReqapport le trouve, 0 sinon (valeurs par défaut de la structure). */
function sommesDe(apports: readonly SommeApports[], idApporteur: number): Pick<LigneExportAg, 'nPoidMarc' | 'mVolumelies' | 'mVolumevins'> {
  const somme = apports.find((a) => a.idApporteur === idApporteur);
  return { nPoidMarc: Math.trunc(somme?.poidsNet ?? 0), mVolumelies: somme?.volumeLies ?? 0, mVolumevins: somme?.volumeVins ?? 0 };
}

/**
 * RAD_AFFICHE l. 368-441 : une ligne par apporteur dont le solde de parts de la campagne est différent de 0 (l. 371,
 * inactifs compris), avec ses colonnes (l. 373-385), ses sommes d'apports (l. 387-392) et ses trois premiers contacts
 * « invitation AG » (l. 394-433) ; tableau trié par raison sociale (TableauTrie, ttMembre, l. 439).
 */
export function lignesExportAg(donnees: DonneesExportAg): LigneExportAg[] {
  const lignes: LigneExportAg[] = [];
  for (const a of donnees.apporteurs) {
    const parts = Math.trunc(donnees.soldes.get(a.idApporteur) ?? 0);
    if (parts === 0) continue;
    lignes.push({
      nIDAPPORTEURS: a.idApporteur,
      bInActif: a.estInactif,
      sCodeApporteur: a.codeApporteur,
      sRAISON_SOCIALE: a.raisonSociale,
      sNUM_MANDAT: a.numMandat,
      sNom: a.nom,
      sPRENOM: a.prenom,
      sAdresse1: a.adresse1,
      sAdresse2: a.adresse2,
      sCodePostal: a.codePostal,
      sVille: a.ville,
      sAdresseEMail: a.adresseEmail,
      nNbreParts: parts,
      ...sommesDe(donnees.apports, a.idApporteur),
      ...colonnesContacts(donnees.contacts.filter((c) => c.idApporteur === a.idApporteur)),
    });
  }
  return [...lignes].sort((x, y) => x.sRAISON_SOCIALE.localeCompare(y.sRAISON_SOCIALE, 'fr'));
}
