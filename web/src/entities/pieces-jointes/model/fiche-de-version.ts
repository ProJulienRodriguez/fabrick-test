/** Fiche de version logiciel (Fiches de version logiciel, LISTE_FVL), telle que l'API la renvoie (/fiches_de_version). */
export interface FicheDeVersion {
  /** Nom court du fichier (fExtraitChemin(..., fFichier)), affiché dans la liste. */
  nom: string;
  /** Lien du document (gLien), ouvert dans un nouvel onglet. */
  lien: string;
}
