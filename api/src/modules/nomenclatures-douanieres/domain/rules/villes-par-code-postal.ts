import type { Zcodespostaux } from '../zcodespostaux';

/*
 * Super-champ « code postal + ville » (SC_CP_Ville) de Fiche recette douanière
 * (docs/origine/fiche_viti_recettes_douanes.md). Ces règles n'ont pas d'identifiant à l'origine.
 *
 * SAI_CODEPOSTAL — Sortie du champ (l. 1043-1064 ; SC_CP_Ville — Sortie du champ, l. 867-882) :
 * - SI SAI_CODEPOSTAL ~= "" : la ville est vidée (COMBO_ZCODESPOSTAUX = ""), aucune recherche.
 *   « ~= » (égalité souple WLangage) : un code postal fait d'espaces est vide.
 * - SINON : « Select IDZCODESPOSTAUX, CodePostal, Ville From ZCODESPOSTAUX Where CodePostal like '<cp>*' »,
 *   le code postal saisi est concaténé tel quel : les villes dont le code postal commence par la saisie.
 * - SI HNbEnr(FicZCODESPOSTAUX) = 1 : cette ville est sélectionnée d'office ; sinon la liste s'ouvre pour choisir.
 *
 * COMBO_ZCODESPOSTAUX — Sortie du champ (l. 943-978) :
 * - SI ville affichée <> "" ET HLitRecherchePremier(ZCODESPOSTAUX, Ville, ville) trouve : SAI_CODEPOSTAL prend le code
 *   postal de la ville (COMBO_ZCODESPOSTAUX.COL_CodePostal ; ici celui de la première ligne trouvée, déduction).
 * - SI ville affichée <> "" ET introuvable ET (PAS bAutoriseVilleSansCP OU SAI_CODEPOSTAL ~= "") : ComboOuvre +
 *   RepriseSaisie(COMBO_ZCODESPOSTAUX) — refus sans message, la liste se rouvre, rien n'est écrit.
 * - SI ville affichée = "" : SAI_CODEPOSTAL = "" et RepriseSaisie(SAI_CODEPOSTAL).
 *
 * À reprendre : option désactivée par hypothèse ; table ZCODESPOSTAUX sans lot propriétaire
 * (docs/decisions-architecture.md l. 230). Branche d'ajout d'une ville inconnue (l. 951-972), atteinte seulement si
 * bAutoriseVilleSansCP est vrai et le code postal saisi : question « La ville '%1' n'est pas référencée dans la table
 * des villes existantes. Confirmez-vous votre saisie et son ajout dans la table des villes  ? » ; sur « Valider »,
 * HAjoute(ZCODESPOSTAUX) avec CodePostal = SAI_CODEPOSTAL, Ville = ville affichée, Département = Gauche(CodePostal, 2).
 *
 * À reprendre : la liste de la combo à l'entrée dans le champ ville (REQ_CP, l. 896-921) — la requête REQ_CP n'est
 * pas dans l'espace (ni son filtre quand le code postal est vide, ni son tri).
 */

/**
 * Hypothèse (consigne de l'équipe, carnet des décisions) : bAutoriseVilleSansCP n'est déclarée nulle part dans
 * l'espace (probable variable globale du code projet) ; elle vaut faux. Aucune écriture dans la table de référence
 * partagée ; réversible en changeant cette constante (ou remplacée par un paramètre si l'expert WinDev en cite un).
 */
export const AUTORISE_VILLE_SANS_CP = false;

/** Code postal vide au sens de « SAI_CODEPOSTAL ~= "" ». */
export function codePostalVide(codePostal: string | undefined | null): boolean {
  return (codePostal ?? '').trim() === '';
}

/** Villes dont le code postal commence par la saisie (« CodePostal like '<cp>*' ») ; aucune si la saisie est vide. */
export function villesParCodePostal(lignes: readonly Zcodespostaux[], codePostal: string | undefined | null): Zcodespostaux[] {
  if (codePostalVide(codePostal)) return [];
  const prefixe = String(codePostal);
  return lignes.filter((ligne) => typeof ligne.CodePostal === 'string' && ligne.CodePostal.startsWith(prefixe));
}

/** Ville sélectionnée d'office : la seule trouvée (HNbEnr = 1), sinon aucune (la liste s'ouvre). */
export function villeSelectionneeDOffice(villes: readonly Zcodespostaux[]): Zcodespostaux | null {
  return villes.length === 1 ? villes[0] : null;
}

/** Issue de la sortie du champ ville : ce que l'écran fait ensuite. */
export type ControleVille =
  /** Ville référencée : le code postal prend celui de la ville. */
  | { resultat: 'trouvee'; codePostal: string; ville: Zcodespostaux }
  /** Ville inconnue refusée : la liste se rouvre, le curseur reste sur la ville, rien n'est écrit. */
  | { resultat: 'refusee'; codePostal: string }
  /** Ville vide : le code postal est vidé, le curseur passe au code postal. */
  | { resultat: 'vide'; codePostal: '' };

/** COMBO_ZCODESPOSTAUX — Sortie du champ (l. 943-978), branche d'ajout exclue (voir « À reprendre »). */
export function controlerVille(
  lignes: readonly Zcodespostaux[],
  villeAffichee: string | undefined | null,
  codePostal: string | undefined | null,
  autoriseVilleSansCP: boolean = AUTORISE_VILLE_SANS_CP,
): ControleVille {
  const ville = villeAffichee ?? '';
  if (ville === '') return { resultat: 'vide', codePostal: '' };
  const trouvee = lignes.find((ligne) => ligne.Ville === ville);
  if (trouvee) return { resultat: 'trouvee', codePostal: trouvee.CodePostal ?? '', ville: trouvee };
  if (!autoriseVilleSansCP || codePostalVide(codePostal)) return { resultat: 'refusee', codePostal: codePostal ?? '' };
  // À reprendre : ajout de la ville après confirmation (option désactivée par hypothèse, voir en tête du fichier) ;
  // tant qu'il n'est pas traduit, la ville inconnue reste refusée.
  return { resultat: 'refusee', codePostal: codePostal ?? '' };
}
