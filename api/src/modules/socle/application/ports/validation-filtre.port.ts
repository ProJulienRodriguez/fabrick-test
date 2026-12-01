/**
 * Test d'un filtre d'affichage avant son enregistrement (Enregistre_Affichage_Filtres) : à l'origine,
 * Genere_Filtre_SQL_Depuis_ChaineParametre(sFiltre) puis HFiltre(<fichier de la liste>, sFiltreSQL) ; un filtre
 * SQL vide, une clé de parcours vide ou une exception rendent le filtre invalide ([COM-R325]).
 */
export abstract class ValidationFiltrePort {
  /** `tableLiee` : SYS_Parametres_Affichages.TableHF_Lie ; `filtre` : chaîne enregistrée dans Filtre. */
  abstract estValide(tableLiee: string, filtre: string): Promise<boolean>;
}
