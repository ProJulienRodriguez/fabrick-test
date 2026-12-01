/*
 * Contrôles de la page « Génération des opérations d'apport » : feux tricolores des champs de
 * sélection, tenus en mémoire par la page (rien n'est enregistré). Fonctions pures.
 *
 * Les fonctions des feux reprennent l'objet de gestion des feux de l'origine (`Gestion_FeuxTricolores`),
 * avec la même forme que celui que lit la page « Détail des messages » (`{ elements, clesDebloquees }`).
 * À reprendre : ce modèle existe aussi dans le slice du socle (pages/socle/model/feux.ts), qu'une page
 * ne peut pas importer ; demande faite au lead front de le porter dans `shared`.
 */

/** Un message de contrôle (élément de feu tricolore). */
export interface ElementFeu {
  cle: string;
  message: string;
  /** 0 : conforme (vert), 1 : alerte (orange), 2 : erreur bloquante (rouge). */
  niveau: number;
  deblocable: boolean;
  debloquee: boolean;
}

/** Messages de contrôle de la page et clés des erreurs déverrouillées. */
export interface GestionFeux {
  elements: ElementFeu[];
  clesDebloquees: string[];
}

/** Valeurs du sélecteur « Type Marc / Lie / Vin / Autres » acceptées par le contrôle [OPE-R23]. */
export const TYPES_MLV = ['M', 'L', 'V', 'S;F'] as const;

/** État de la page lu par les contrôles. */
export interface EtatControles {
  dateGeneration: string;
  typeMLV: string;
  sitesChoisis: string[];
  /** « Visualiser » a été demandé (`bVisuOK`). */
  visualisationLancee: boolean;
  /** État (`Etat` : 0 correcte, 1 alerte, 2 ou -2 erreur) de chaque opération temporaire. */
  etatsOperations: number[];
}

const JOURS_PAR_MOIS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function bissextile(annee: number): boolean {
  return (annee % 4 === 0 && annee % 100 !== 0) || annee % 400 === 0;
}

/** Équivalent de `DateValide` pour la valeur d'un champ date (« AAAA-MM-JJ ») ; faux pour un champ vide. */
export function dateValide(valeur: string): boolean {
  const jour = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valeur);
  if (!jour) return false;
  const annee = Number(jour[1]);
  const mois = Number(jour[2]);
  const quantieme = Number(jour[3]);
  if (mois < 1 || mois > 12 || quantieme < 1) return false;
  const maximum = mois === 2 && bissextile(annee) ? 29 : JOURS_PAR_MOIS[mois - 1];
  return quantieme <= maximum;
}

/**
 * Borne « Apports du » / « au » : valeur du champ date (« AAAA-MM-JJ », DECISIONS.md l. 967-973), ou saisie
 * au format jj/mm/aaaa (aide du champ), rendue en date « AAAA-MM-JJ » ; `undefined` pour une valeur vide ou
 * qui n'est pas une date valide (origine RAD_AFFICHE : `SI DateValide(Sai_Du)`, une borne invalide est
 * ignorée sans message).
 */
export function borneSaisie(valeur: string): string | undefined {
  const brute = valeur.trim();
  if (dateValide(brute)) return brute;
  const saisie = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(brute);
  if (!saisie) return undefined;
  const iso = `${saisie[3]}-${saisie[2].padStart(2, '0')}-${saisie[1].padStart(2, '0')}`;
  return dateValide(iso) ? iso : undefined;
}

/** Le type choisi est l'une des valeurs du sélecteur. */
export function typeMLVChoisi(typeMLV: string): boolean {
  return (TYPES_MLV as readonly string[]).includes(typeMLV);
}

/**
 * Origine (`Ajouter_Element`) : un message déverrouillable reste déverrouillé si sa clé l'était
 * avant la purge des messages.
 */
function element(cle: string, message: string, deblocable: boolean, clesDebloquees: string[]): ElementFeu {
  return { cle, message, niveau: 2, deblocable, debloquee: deblocable && clesDebloquees.includes(cle) };
}

/** Origine (`TableCherche(COL_ValEtat, n) > 0`) : une opération au moins a cet état. */
function presenceEtat(etats: number[], etat: number): boolean {
  return etats.includes(etat);
}

function controlesOperations(etat: EtatControles, clesDebloquees: string[]): ElementFeu[] {
  if (!etat.visualisationLancee) {
    // [OPE-R28]
    return [element('VISU_MANQUANT', "Visualisation des opérations d'apport non lancée", false, clesDebloquees)];
  }
  if (etat.etatsOperations.length === 0) {
    // [OPE-R25]
    return [element('OPERATION_MANQUANT', 'Aucune opération à générer', false, clesDebloquees)];
  }
  if (!presenceEtat(etat.etatsOperations, 2)) return [];
  if (!presenceEtat(etat.etatsOperations, 0) && !presenceEtat(etat.etatsOperations, 1)) {
    // [OPE-R26] tout est en erreur : erreur non déverrouillable.
    return [element('OPERATION_TOUT_ERREUR', 'Toutes les opérations sont en erreur', false, clesDebloquees)];
  }
  // [OPE-R27] des opérations ne sont pas en erreur : erreur déverrouillable.
  return [element('OPERATION_ERREUR', "Présence d'opérations en erreur", true, clesDebloquees)];
}

/**
 * Origine (`controles_champs`) : messages purgés sans oublier les erreurs déverrouillées
 * (`Purger_Elements(Faux)`), puis contrôles des champs de sélection et des opérations.
 */
export function controlerChamps(etat: EtatControles, clesDebloquees: string[]): GestionFeux {
  const elements: ElementFeu[] = [];
  // [OPE-R22]
  if (!dateValide(etat.dateGeneration)) {
    elements.push(element('DATE_MANQUANT', 'Date de génération non sélectionnée', false, clesDebloquees));
  }
  // [OPE-R23]
  if (!typeMLVChoisi(etat.typeMLV)) {
    elements.push(element('MLV_MANQUANT', 'Type Marc/Lie/Vin/Autres non sélectionné', false, clesDebloquees));
  }
  // [OPE-R24]
  if (etat.sitesChoisis.length < 1) {
    elements.push(element('SITE_MANQUANT', 'Site non sélectionné', false, clesDebloquees));
  }
  elements.push(...controlesOperations(etat, clesDebloquees));
  return { elements, clesDebloquees };
}

/** Origine (`Visualiser..Grisé`) : la sélection n'est pas complète. */
export function selectionIncomplete(etat: EtatControles): boolean {
  return !dateValide(etat.dateGeneration) || !typeMLVChoisi(etat.typeMLV) || etat.sitesChoisis.length < 1;
}

function comparerBooleens(a: boolean, b: boolean): number {
  return Number(a) - Number(b);
}

/** Origine (`HierarchiserElements`) : tri sur « -nNiveau;bDesactivable;bDesactive;sCle;sMessage ». */
export function hierarchiser(gestion: GestionFeux): ElementFeu[] {
  return [...gestion.elements].sort(
    (a, b) =>
      b.niveau - a.niveau ||
      comparerBooleens(a.deblocable, b.deblocable) ||
      comparerBooleens(a.debloquee, b.debloquee) ||
      a.cle.localeCompare(b.cle) ||
      a.message.localeCompare(b.message),
  );
}

/** Origine (`Donne_CouleurAAfficher`) : 0 vert, 1 orange, 2 rouge, -2 rouge déverrouillable, 1000 sans message. */
export function couleurAAfficher(gestion: GestionFeux): number {
  const premier = hierarchiser(gestion)[0];
  if (!premier) return 1000;
  if (premier.niveau === 0) return 0;
  if (premier.niveau === 1) return 1;
  if (premier.niveau !== 2) return 1000;
  if (!premier.deblocable) return 2;
  return premier.debloquee ? 1 : -2;
}

/** Origine (`Controle_Feux(Vrai)`, silencieux) : faux sur rouge, vrai sinon. */
export function controleFeuxSilencieux(gestion: GestionFeux): boolean {
  const couleur = couleurAAfficher(gestion);
  return couleur !== 2 && couleur !== -2;
}

/** Origine (`Presence_Deverouillables`) : une erreur bloquante déverrouillable n'est pas déverrouillée. */
export function presenceDeverrouillables(gestion: GestionFeux): boolean {
  return gestion.elements.some((e) => e.niveau === 2 && e.deblocable && !e.debloquee);
}

/* ---- Sélection des apports et opérations temporaires (procédures de la page d'origine) ---- */

/** Libellés du sélecteur « Type Marc / Lie / Vin / Autres », par valeur. */
export const LIBELLES_TYPES_MLV: Record<string, string> = {
  M: 'Marcs',
  L: 'Lies',
  V: 'Vins',
  'S;F': 'Autres (solides et fluides)',
};

/** Interrupteurs « Une entrée par apport » et « Date de génération sur la date de l'apport ». */
export interface InterrupteursGeneration {
  uneEntree: boolean;
  dateSurApport: boolean;
}

/** Origine (`Maj_Champs`) : sans « Une entrée par apport », la date de l'apport n'est pas retenue. */
export function majChamps(etat: InterrupteursGeneration): InterrupteursGeneration {
  return { uneEntree: etat.uneEntree, dateSurApport: etat.uneEntree && etat.dateSurApport };
}

/** Origine (`Sel_TypeMLV`, à chaque modification) : une entrée par apport sauf pour les marcs. */
export function interrupteursDuType(typeMLV: string): InterrupteursGeneration {
  const uneEntree = typeMLV !== 'M';
  return majChamps({ uneEntree, dateSurApport: uneEntree });
}

/** Origine (`Int_Une_Entree_Par_Apport`, à chaque modification) : la date de l'apport suit l'interrupteur. */
export function interrupteursDeUneEntree(uneEntree: boolean): InterrupteursGeneration {
  return majChamps({ uneEntree, dateSurApport: uneEntree });
}

/** Apport de la liste, réduit à ce que l'ajout lit. */
export interface ApportChoisi {
  id: number;
  inactif: boolean;
}

/**
 * Origine (`Ajouter les apports sélectionnés`) : les apports choisis, parcourus du dernier au premier ; un apport dont le
 * produit est inactif est ignoré ([OPE-R29]), un apport déjà ajouté (`Flag`) n'est pas repris.
 */
export function apportsAAjouter(choisis: ApportChoisi[], dejaAjoutes: number[]): { ajoutes: number[]; inactifs: number } {
  const ajoutes: number[] = [];
  let inactifs = 0;
  for (const apport of [...choisis].reverse()) {
    if (apport.inactif) {
      inactifs += 1;
    } else if (!dejaAjoutes.includes(apport.id) && !ajoutes.includes(apport.id)) {
      ajoutes.push(apport.id);
    }
  }
  return { ajoutes, inactifs };
}

/** Origine (`NumériqueVersChaîne(nCompteurOP, "09d")`) : numéro temporaire sur 9 chiffres. */
export function numeroOperation(rang: number): string {
  return String(rang).padStart(9, '0');
}

/** Opération temporaire réduite à ce que le tri lit. */
export interface OperationTriable {
  etat: number;
  site: string;
}

/** Origine (`TableauTrie(tTabOperations, ttMembre, "-m_Etat;m_LIBELLE_SITE")`) : état décroissant, puis site. */
export function trierOperations<T>(operations: T[], cle: (operation: T) => OperationTriable): T[] {
  return [...operations].sort((a, b) => {
    const x = cle(a);
    const y = cle(b);
    return y.etat - x.etat || x.site.localeCompare(y.site);
  });
}

/** Origine (`Affiche_Operations`) : couleur de la ligne selon l'état de l'opération. */
export function tonEtat(etat: number): 'succes' | 'alerte' | 'danger' {
  if (etat === 1) return 'alerte';
  if (etat === 2 || etat === -2) return 'danger';
  return 'succes';
}

/** Origine (`Gerer_Allumage_Feux`) : feu allumé, d'après le code couleur des messages. */
export function feuAllume(gestion: GestionFeux): 'vert' | 'orange' | 'rouge' {
  const couleur = couleurAAfficher(gestion);
  if (couleur === 1) return 'orange';
  if (couleur === 2 || couleur === -2) return 'rouge';
  return 'vert';
}

/** Origine (`Debloquer_TousFeuxRouge`) : toute erreur bloquante déverrouillable est déverrouillée. */
export function deverrouillerTous(gestion: GestionFeux): GestionFeux {
  let clesDebloquees = gestion.clesDebloquees;
  const elements = gestion.elements.map((e) => {
    if (e.niveau !== 2 || !e.deblocable) return e;
    if (!clesDebloquees.includes(e.cle)) clesDebloquees = [...clesDebloquees, e.cle];
    return { ...e, debloquee: true };
  });
  return { elements, clesDebloquees };
}
