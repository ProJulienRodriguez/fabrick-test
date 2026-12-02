/*
 * Contrôles de la page « Importation des apports » (controles_champs, Controles_Plan1,
 * docs/origine/fen_import_apport.md l. 144-162 et 452-501) et gestion de ses feux tricolores
 * (Gerer_Allumage_Feux, Debloquer_TousFeuxRouge, Controle_Feux ; objet des feux de l'origine).
 * Fonctions pures : elles rendent de nouveaux tableaux, sans modifier ceux reçus.
 */
import {
  CHAMP_MODELE,
  controleViable,
  donneElementDetail,
  valeurNumerique,
  type DetailModele,
  type ElementControle,
} from '../../../entities/modele-importapport-detail';
import type { SysParamsDefinitions } from '../../../entities/sys-params-definitions';
import type { SysParamsValeurs } from '../../../entities/sys-params-valeurs';

/** Valeurs par défaut saisies sur la page (identifiants des listes en texte, « 0 » pour aucun). */
export interface ValeursSaisies {
  site: string;
  typeApport: string;
  zone: string;
  typeVin: string;
  produit: string;
  numero: string;
  date: string;
  transporteur: string;
  degre: string;
  produitPaiement: string;
}

/** État de la source « fichier selon un modèle d'importation ». */
export interface EtatSourceFichier {
  /** Modèle choisi (0 : aucun). */
  idModele: number;
  details: readonly DetailModele[];
  valeurs: ValeursSaisies;
  /** Nom du fichier affiché dans le champ « Fichier ». */
  nomFichier: string;
  /** Un fichier a été choisi dans le navigateur et le champ n'a pas été modifié depuis. */
  fichierChoisi: boolean;
}

/** État de la source « base de l'application de quai ». */
export interface EtatSourceQuai {
  du: string;
  au: string;
  base: 1 | 2;
  /** Fichiers des bases n° 1 et n° 2 lus dans les paramètres (Apports[Préférences], WinstarFic1 et WinstarFic2). */
  fichierBase1: string;
  fichierBase2: string;
}

/** Un message de contrôle, avec son état de déverrouillage. */
export interface FeuControle extends ElementControle {
  debloquee: boolean;
}

/** `DateValide` sur la valeur d'une saisie de date (AAAA-MM-JJ) : date du calendrier, sans lire l'heure du poste. */
export function dateValide(valeur: string): boolean {
  const morceaux = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valeur.trim());
  if (!morceaux) return false;
  const annee = Number(morceaux[1]);
  const mois = Number(morceaux[2]);
  const jour = Number(morceaux[3]);
  if (mois < 1 || mois > 12 || jour < 1) return false;
  const bissextile = (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
  const jours = [31, bissextile ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return jour <= jours[mois - 1];
}

function identifiant(valeur: string): number {
  const n = Number(valeur);
  return Number.isFinite(n) ? n : 0;
}

/** Valeur saisie et condition « saisie » de chaque champ à saisir, dans l'ordre de Controles_Plan1 (l. 476-488). */
function champsASaisir(v: ValeursSaisies): Array<{ nomChamp: string; saisi: boolean; deverrouillable: boolean }> {
  const zone = identifiant(v.zone);
  return [
    { nomChamp: CHAMP_MODELE.site, saisi: identifiant(v.site) > 0, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.typeApport, saisi: identifiant(v.typeApport) > 0, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.zone, saisi: zone > 0 || zone === -1, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.typeVin, saisi: identifiant(v.typeVin) > 0, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.numero, saisi: valeurNumerique(v.numero) !== 0, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.date, saisi: dateValide(v.date), deverrouillable: false },
    { nomChamp: CHAMP_MODELE.transporteur, saisi: identifiant(v.transporteur) > 0, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.degre, saisi: valeurNumerique(v.degre) !== 0, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.flagAnalyse, saisi: true, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.transportAdherent, saisi: true, deverrouillable: false },
    { nomChamp: CHAMP_MODELE.produitPaiement, saisi: identifiant(v.produitPaiement) > 0, deverrouillable: true },
    { nomChamp: CHAMP_MODELE.produit, saisi: identifiant(v.produit) > 0, deverrouillable: true },
  ];
}

function controlesModele(etat: EtatSourceFichier): ElementControle[] {
  // [IMP-R48]
  if (etat.idModele <= 0) return [{ cle: 'Modele', niveau: 2, message: "Modèle d'import obligatoire !", deblocable: false }];
  // [IMP-R49] Les messages de ControleViable vont dans un objet des feux local à Controles_Plan1
  // (`maGestionFeux est un Gestion_FeuxTricolores`, l. 469), distinct des feux de la page : l'origine ne les
  // affiche pas ici (déduction du code, signalée). Seul le message ci-dessous allume les feux de la page.
  if (!controleViable(etat.details).viable) {
    return [{ cle: 'Modele', niveau: 2, message: "Le modèle choisi n'est pas correctement configuré !", deblocable: false }];
  }
  const elements: ElementControle[] = [];
  for (const champ of champsASaisir(etat.valeurs)) {
    // [COM-R123] champ absent du modèle : Info(« … inexistant !!!!! ») à l'origine ; la liste fixe du modèle
    // contient tous les champs contrôlés, ce cas ne se produit pas.
    const detail = donneElementDetail(etat.details, champ.nomChamp);
    // [IMP-R47] champ « à saisir » du modèle laissé vide ; déverrouillable pour le produit et le produit de paiement
    if (detail?.aSaisir && !champ.saisi) {
      elements.push({ cle: `Modele_${champ.nomChamp}`, niveau: 2, message: `${detail.libelle} n'a pas été saisi !`, deblocable: champ.deverrouillable });
    }
  }
  // À reprendre : `monDetailModele:sValeurSaisie = sValeur` (mémorisation des valeurs saisies dans le modèle) sert
  // à la lecture du fichier, qui n'a aucune opération dans les contrats.
  return elements;
}

/** Controles_Plan1 : modèle, champs à saisir, puis fichier. */
export function controlesSourceFichier(etat: EtatSourceFichier): ElementControle[] {
  const elements = controlesModele(etat);
  // [IMP-R50] `SC_SelecteurFichier ~~ ""` : champ vide (espaces ignorés) et aucun fichier choisi
  if (etat.nomFichier.trim() === '' && !etat.fichierChoisi) {
    elements.push({ cle: 'Fichier', niveau: 2, message: 'Pas de fichier sélectionné !', deblocable: false });
  } else if (!etat.fichierChoisi) {
    // [IMP-R51] fFichierExiste : dans le navigateur, un nom sans fichier choisi ne désigne aucun fichier
    // lisible (équivalent web, déduction ; le nom vient du paramètre Apports[Import] FichierImport ou de la saisie).
    elements.push({ cle: 'Fichier', niveau: 2, message: "Le fichier sélectionné n'existe pas !", deblocable: false });
  }
  return elements;
}

/** controles_champs, cas 2 et 3 : source « base de l'application de quai ». */
export function controlesSourceQuai(etat: EtatSourceQuai): ElementControle[] {
  const elements: ElementControle[] = [];
  // [IMP-R43]
  if (!dateValide(etat.du)) elements.push({ cle: 'Date1', niveau: 2, message: "La date de début n'est pas renseignée !", deblocable: false });
  // [IMP-R44]
  if (!dateValide(etat.au)) elements.push({ cle: 'Date2', niveau: 2, message: "La date de fin n'est pas renseignée !", deblocable: false });
  // [IMP-R45] [IMP-R46] fFichierExiste(paramètre) : un paramètre vide ne désigne aucun fichier.
  // À reprendre : un paramètre renseigné désigne un fichier du poste de l'application de quai, dont l'existence
  // ne peut être vérifiée que côté serveur (aucune opération dans les contrats) : aucun feu dans ce cas.
  if (etat.base === 1 && etat.fichierBase1.trim() === '') {
    elements.push({ cle: 'Répertoire', niveau: 2, message: "Le fichier de l'application quai Winstar n°1 n'est pas accessible !", deblocable: false });
  }
  if (etat.base === 2 && etat.fichierBase2.trim() === '') {
    elements.push({ cle: 'Répertoire', niveau: 2, message: "Le fichier de l'application quai Winstar n°2 n'est pas accessible !", deblocable: false });
  }
  return elements;
}

/** Purger_Elements(faux) puis Ajouter_Element : les clés déjà déverrouillées le restent. */
export function appliquerDeblocages(elements: readonly ElementControle[], clesDebloquees: readonly string[]): FeuControle[] {
  return elements.map((e) => ({ ...e, debloquee: e.deblocable && clesDebloquees.includes(e.cle) }));
}

function comparerBooleens(a: boolean, b: boolean): number {
  return Number(a) - Number(b);
}

/**
 * Donne_CouleurAAfficher de l'objet des feux : couleur du premier message trié sur
 * « -niveau ; déverrouillable ; déverrouillé ; clé ; message » : 1 orange, 2 rouge, -2 rouge déverrouillable,
 * 1000 sans message (même règle que la page « Détail des messages »).
 */
export function couleurFeux(feux: readonly FeuControle[]): number {
  const premier = [...feux].sort(
    (a, b) =>
      b.niveau - a.niveau ||
      comparerBooleens(a.deblocable, b.deblocable) ||
      comparerBooleens(a.debloquee, b.debloquee) ||
      a.cle.localeCompare(b.cle) ||
      a.message.localeCompare(b.message),
  )[0];
  if (!premier) return 1000;
  if (premier.niveau === 1) return 1;
  if (!premier.deblocable) return 2;
  return premier.debloquee ? 1 : -2;
}

/** Controle_Feux : faux tant qu'un feu reste rouge (2 ou -2). */
export function controleFeux(feux: readonly FeuControle[]): boolean {
  const couleur = couleurFeux(feux);
  return couleur !== 2 && couleur !== -2;
}

/** Debloquer_TousFeuxRouge : toute erreur bloquante déverrouillable est déverrouillée. */
export function deverrouillerTous(feux: readonly FeuControle[], clesDebloquees: readonly string[]): string[] {
  const cles = [...clesDebloquees];
  for (const feu of feux) {
    if (feu.niveau === 2 && feu.deblocable && !cles.includes(feu.cle)) cles.push(feu.cle);
  }
  return cles;
}

/** Données de la page utiles aux contrôles. */
export interface EtatPage {
  source: EtatSourceFichier;
  du: string;
  au: string;
  base: 1 | 2;
  /** Paramètres lus (définitions et valeurs) ; `null` tant qu'ils ne sont pas chargés. */
  parametres: { definitions: readonly SysParamsDefinitions[]; valeurs: readonly SysParamsValeurs[] } | null;
  clesDebloquees: readonly string[];
}

/** Feux de la page : ceux de chaque source, l'ensemble, et les erreurs de lecture des paramètres. */
export interface FeuxPage {
  feuxFichier: FeuControle[];
  feuxQuai: FeuControle[];
  feux: FeuControle[];
  erreursParametres: string[];
}

/**
 * controles_champs des deux sources. Le fichier de la base de quai est lu pour la base choisie seulement
 * (`SI Sél_BaseWinstar[n]`) ; la source de quai n'est contrôlée qu'une fois les paramètres chargés.
 */
export function feuxDeLaPage(etat: EtatPage): FeuxPage {
  const feuxFichier = appliquerDeblocages(controlesSourceFichier(etat.source), etat.clesDebloquees);
  if (!etat.parametres) return { feuxFichier, feuxQuai: [], feux: feuxFichier, erreursParametres: [] };
  const { definitions, valeurs } = etat.parametres;
  const lectureFichierImport = lireParametre(definitions, valeurs, 'Apports[Import]', 'FichierImport');
  const lectureBase = lireParametre(definitions, valeurs, 'Apports[Préférences]', etat.base === 1 ? 'WinstarFic1' : 'WinstarFic2');
  const fichierBase = lectureBase.valeur;
  const feuxQuai = appliquerDeblocages(
    controlesSourceQuai({ du: etat.du, au: etat.au, base: etat.base, fichierBase1: fichierBase, fichierBase2: fichierBase }),
    etat.clesDebloquees,
  );
  return {
    feuxFichier,
    feuxQuai,
    feux: [...feuxFichier, ...feuxQuai],
    erreursParametres: [...lectureFichierImport.erreurs, ...lectureBase.erreurs],
  };
}

/** Lecture d'un paramètre (Parametre_Lit,docs/origine/procedures.md l. 1701-1727) : valeur et erreurs affichées. */
export interface LectureParametre {
  valeur: string;
  erreurs: string[];
}

/**
 * Parametre_Lit : contrôles de la famille et de la clé, puis valeur. Hypothèse (registre, lecture de paramètre
 * selon l'utilisateur) : la ligne sans utilisateur ou « TOUS », sinon la valeur par défaut de la définition.
 * À reprendre : la ligne de l'utilisateur ou du poste, la campagne et la société (lot L19, DEC-13).
 */
export function lireParametre(
  definitions: readonly SysParamsDefinitions[],
  valeurs: readonly SysParamsValeurs[],
  famille: string,
  clef: string,
): LectureParametre {
  const erreurs: string[] = [];
  // [COM-R3] [COM-R4] les familles et clés lues par la page sont fixes : ces deux messages ne paraissent pas.
  if (famille.length === 0 || famille.length > 50) erreurs.push('La famille doit être compris entre 0 et 50 caractéres');
  if (clef.length === 0 || clef.length > 50) erreurs.push('La clé doit être compris entre 0 et 50 caractéres');
  // [COM-R7] Est_Parametre_Valide : définition de la famille et de la clé
  const definition = definitions.find((d) => d.Famille === famille && d.Clef === clef);
  if (!definition) {
    // [COM-R5]
    erreurs.push(`Le paramètre ${famille} ${clef} n'est pas défini comme un paramètre valide`);
    return { valeur: '', erreurs };
  }
  const ligne = valeurs.find(
    (v) => v.IDSYS_PARAMS_DEFINITIONS === definition.IDSYS_PARAMS_DEFINITIONS && (!v.Utilisateurs || v.Utilisateurs === 'TOUS'),
  );
  return { valeur: ligne?.Valeur ?? definition.Valeur_Par_Defaut ?? '', erreurs };
}
