/*
 * Circuit du document : ligne d'une étape du circuit, telle que la liste de l'écran l'affiche.
 * Origine : procédure de chargement de la liste de l'écran (lecture des étapes de l'objet, triées par numéro).
 *
 * Reporté (DEC-19, jalon J9) : gestion documentaire — les tables des étapes du circuit, des documents et des
 * objets relèvent du lot dédié (DECISIONS.md, « Question EQ-BACK ») : aucune entité front ne les porte encore,
 * la liste reste vide.
 */

/** Une étape du circuit (colonnes de la liste d'origine). */
export interface EtapeCircuit {
  id: number;
  idObjet: number;
  noLigne: number;
  idServiceOrigine: number;
  serviceOrigine: string;
  idResponsableOrigine: number;
  responsableOrigine: string;
  dateDemande: string;
  delai: string;
  idServiceDestination: number;
  serviceDestination: string;
  idResponsableDestination: number;
  responsableDestination: string;
  dateReception: string;
  commentaire: string;
  statut: number;
  idDoc: number;
}

/** Libellé du statut d'une étape (origine : 0, 1, 2, 3, sinon « Inconnu »). */
export function libelleStatut(statut: number): string {
  switch (statut) {
    case 0:
      return 'Non validé';
    case 1:
      return 'Validé';
    case 2:
      return 'Refusé';
    case 3:
      return 'Archivé';
    default:
      return 'Inconnu';
  }
}

/**
 * État des boutons (origine : contrôle des boutons, appelé après chargement et à chaque sélection de ligne).
 * `archive` : l'objet du circuit est archivé ; `droit` : l'utilisateur a le droit sur le circuit de la table.
 */
export function etatBoutons(entree: {
  archive: boolean;
  superviseur: boolean;
  droit: boolean;
  nombreLignes: number;
  ligneSelectionneeEstDerniere: boolean;
}): { nouveau: boolean; supprimer: boolean; modifier: boolean } {
  let actif = !(entree.archive && !entree.superviseur);
  if (!entree.droit) actif = false;
  let modifier = actif;
  if (modifier && ((!entree.ligneSelectionneeEstDerniere && !entree.superviseur) || entree.nombreLignes === 0)) {
    modifier = false;
  }
  const supprimer = actif && entree.nombreLignes > 0;
  return { nouveau: actif, supprimer, modifier };
}
