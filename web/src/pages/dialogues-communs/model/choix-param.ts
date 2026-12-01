/*
 * Fenêtre d'origine Choix param (docs/origine/
 * composant_champs_complementaires-fen_choix_param.md) : choisir une valeur dans une liste reçue de
 * l'appelant. Fonctions pures, sans état ni date : l'écran (ui/ChoixParam.tsx) les appelle.
 */

/** Paramètres d'ouverture d'origine : Recup_Param(sListe, sValeur, bAutoriseSuppression = faux). */
export interface ParametresChoixParam {
  sListe: string;
  sValeur: string;
  bAutoriseSuppression: boolean;
}

/** Message d'origine de la fermeture de la fenêtre (Dialogue « Voulez-vous supprimer le choix ? »). */
export const QUESTION_SUPPRIMER_CHOIX = 'Voulez-vous supprimer le choix ?';

/** Lit les valeurs transmises par l'appelant à `ouvrir`, avec les valeurs par défaut de Recup_Param. */
export function lireParametres(valeurs: Readonly<Record<string, unknown>>): ParametresChoixParam {
  const texte = (cle: string) => (typeof valeurs[cle] === 'string' ? (valeurs[cle] as string) : '');
  return {
    sListe: texte('sListe'),
    sValeur: texte('sValeur'),
    bAutoriseSuppression: valeurs.bAutoriseSuppression === true,
  };
}

/**
 * Fin d'initialisation : « si sListe="" alors ferme(Fen_Choix_Param) ». Ne s'applique que si l'appelant
 * a transmis la liste (clé `sListe` présente) : ouverte par son adresse, sans appelant, la fenêtre
 * s'affiche vide (déduction, voir le rapport du lot).
 */
export function fermeAOuverture(valeurs: Readonly<Record<string, unknown>>): boolean {
  return 'sListe' in valeurs && lireParametres(valeurs).sListe === '';
}

/**
 * Fin d'initialisation : ExtraitChaîne(sListe, rangPremier/rangSuivant, ";") tant que la sous-chaîne
 * n'est ni EOT ni vide — la lecture s'arrête à la première sous-chaîne vide.
 */
export function decouperListe(sListe: string): string[] {
  const choix: string[] = [];
  for (const sousChaine of sListe.split(';')) {
    if (sousChaine === '') break;
    choix.push(sousChaine);
  }
  return choix;
}

/** « si sValeur<>"" alors ListeSelectPlus(Liste_Param, ListeCherche(Liste_Param, sValeur)) » : rang choisi, ou aucun. */
export function rangPreselectionne(choix: readonly string[], sValeur: string): number[] {
  if (sValeur === '') return [];
  const rang = choix.indexOf(sValeur);
  return rang >= 0 ? [rang] : [];
}

/**
 * Fermeture de la fenêtre sans choix (ValeurRenvoyée = "") :
 * - sValeur vide : renvoie "" ;
 * - sValeur non vide, suppression non autorisée : renvoie sValeur ;
 * - sValeur non vide, suppression autorisée : il faut poser la question (`question`).
 */
export function retourSansChoix(parametres: ParametresChoixParam): { valeur: string } | 'question' {
  if (parametres.sValeur === '') return { valeur: '' };
  if (parametres.bAutoriseSuppression) return 'question';
  return { valeur: parametres.sValeur };
}

/** Réponse à « Voulez-vous supprimer le choix ? » : 1 Supprimer → "", 2 Ne pas supprimer → sValeur. */
export function retourApresQuestion(supprimer: boolean, sValeur: string): string {
  return supprimer ? '' : sValeur;
}
