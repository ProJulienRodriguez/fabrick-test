/** Table d'origine MODELE_IMPORTAPPORT_ENTETE : une ligne, telle que l'API la renvoie (/modele_importapport_entete). */
export interface ModeleImportapportEntete {
  IDMODELE_IMPORTAPPORT_ENTETE?: number;
  CODE?: string;
  LIBELLE?: string;
  Format?: number;
  DelimiteurASCII?: number;
  FormatDate?: string;
  NbLigneEntete?: number;
  DATEHEURE_MODIFICATION?: string;
  DelimiteurClair?: string;
  CoefPoids?: number;
  CoefVolume?: number;
}
