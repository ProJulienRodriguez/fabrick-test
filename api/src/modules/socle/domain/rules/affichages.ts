import { BusinessError } from '../../../../core/errors/business-error';
import { exigerConfirmation } from '../../../../core/confirmation';
import type { SysParametresAffichages } from '../sys-parametres-affichages';
import type { SysParametresAffichagesDefaut } from '../sys-parametres-affichages-defaut';

/*
 * Paramétrage des affichages (composant WCP2_CWD_Affichage, docs/origine/procedures-5.md et
 * procedures-6.md). info(a, b) affiche a et b sur deux lignes : jointes ici par un saut de ligne.
 */

export function questionSuppressionAffichage(nom: string): string {
  return `Confirmez vous la suppression de l'affichage ${nom} ?`;
}

export function questionAffectationParDefaut(nom: string): string {
  return `Confirmez vous l'affectation de l'affichage ${nom} comme affichage par défaut ?`;
}

export function questionSuppressionParDefaut(nom: string): string {
  return `Confirmez vous la suppression de l'affichage ${nom} comme affichage par défaut ?`;
}

export const MESSAGE_AUCUN_CHAMP_AFFICHE = 'Aucuns champs sélectionnés en affichage.\nOpération annulée.';
export const MESSAGE_OPTION_REGROUPEMENT = "L'option de regroupement n'a pas été saisi.";
/** Controle_Affichage_A_Supprimer : Dialogue("Confirmez vous la suppression de l'affichage %1 ?") = 1 avant tout contrôle. */
export function exigerConfirmationSuppressionAffichage(nom: string, confirme: boolean): void {
  exigerConfirmation(confirme, questionSuppressionAffichage(nom));
}

/**
 * [COM-R327] SELECT * FROM SYS_Parametres_Affichages_Defaut WHERE IDParametres_Affichages = <id> AND
 * Utilisateurs <> '<login>' : une ligne trouvée → « L'affichage : [nom] est définit par défaut pour
 * l'utilisateur : [FicDonnees.Utilisateurs] Opération annulée ». `defauts` : lignes de l'affichage.
 */
export function verifierAffichageNonParDefautPourAutrui(
  nom: string,
  defauts: readonly SysParametresAffichagesDefaut[],
  login: string,
): void {
  const autre = defauts.find((defaut) => (defaut.Utilisateurs ?? '') !== login);
  if (autre) {
    throw new BusinessError(
      'invalid',
      `L'affichage : ${nom} est définit par défaut pour l'utilisateur : ${autre.Utilisateurs ?? ''}\nOpération annulée`,
    );
  }
}

/**
 * [COM-R328] SELECT * FROM SYS_Parametres_Affichages WHERE Regroupement = '<id>' : une ligne trouvée →
 * « L'affichage : [nom] est définit comme sous grille dans l'affichage : [FicDonnees.Code_Parametres_Affichages]
 * Opération annulée ».
 */
export function verifierAffichageNonSousGrille(nom: string, idAffichage: string, affichages: readonly SysParametresAffichages[]): void {
  const parent = affichages.find((affichage) => affichage.Regroupement === idAffichage);
  if (parent) {
    throw new BusinessError(
      'invalid',
      `L'affichage : ${nom} est définit comme sous grille dans l'affichage : ${parent.Code_Parametres_Affichages ?? ''}\nOpération annulée`,
    );
  }
}

/** [COM-R316] Dialogue("Confirmez vous l'affectation de l'affichage %1 comme affichage par défaut ?") = 2 → abandon. */
export function exigerConfirmationAffectationParDefaut(nom: string, confirme: boolean): void {
  exigerConfirmation(confirme, questionAffectationParDefaut(nom));
}

/** [COM-R319] Dialogue("Confirmez vous la suppression de l'affichage %1 comme affichage par défaut ?") = 2 → abandon. */
export function exigerConfirmationSuppressionParDefaut(nom: string, confirme: boolean): void {
  exigerConfirmation(confirme, questionSuppressionParDefaut(nom));
}

/**
 * Affichages dont l'affectation par défaut de l'utilisateur est retirée avant la nouvelle
 * (Definir_Affichage_Par_Defaut : même TableHF_Lie, Utilisateurs = 'Tous' ou le login). La comparaison
 * à 'Tous' ignore la casse (le schéma met 'TOUS' par défaut : déduction).
 */
export function affichagesDeLaMemeListe(
  affichages: readonly SysParametresAffichages[],
  tableLiee: string | undefined,
  login: string,
): SysParametresAffichages[] {
  return affichages.filter(
    (affichage) =>
      affichage.TableHF_Lie === tableLiee &&
      ((affichage.Utilisateurs ?? '').toUpperCase() === 'TOUS' || affichage.Utilisateurs === login),
  );
}

/**
 * [COM-R323] SI TableOccurrence("Table_Champ_Affiche") < 1 → « Aucuns champs sélectionnés en affichage.
 * Opération annulée. » Enregistre_Affichage_Champs écrit chaque champ affiché sous la forme
 * Champ[1]Largeur et chaque champ masqué Champ[0]0, séparés par « | » : aucun champ « [1] » = aucun champ affiché.
 */
export function verifierChampsAffiches(colonnes: string): void {
  const affiches = colonnes.split('|').filter((colonne) => /^[^[]+\[1\]/.test(colonne));
  if (affiches.length < 1) throw new BusinessError('invalid', MESSAGE_AUCUN_CHAMP_AFFICHE);
}

export const MESSAGE_AUCUNE_COULEUR = 'Aucuns champs sélectionnés.\nOpération annulée.';
export const MESSAGE_FILTRE_INVALIDE = 'Le filtre généré est invalide.\nOpération annulée';

/**
 * Une ligne de la grille Table_Couleurs (Affichage) : Champs (valeur affichée de la combo), Criteres
 * (indice du critère), Valeurs, Textes et Lignes (couleurs ; 0 = non définie).
 */
export interface LigneCouleur {
  Champs: string;
  Criteres: number;
  Valeurs: string;
  Textes: number;
  Lignes: number;
}

/**
 * [COM-R324] SI TableOccurrence("Table_Couleurs") < 1 → info("Aucuns champs sélectionnés.", "Opération annulée.")
 * puis RETOUR (Enregistre_Affichage_Couleurs) : la grille transmise par l'écran est vide.
 */
export function verifierCouleursSaisies(lignes: readonly LigneCouleur[]): void {
  if (lignes.length < 1) throw new BusinessError('invalid', MESSAGE_AUCUNE_COULEUR);
}

function couleurOuTransparente(couleur: number): number {
  // « si pas de couleurs definies couleurs transparentes affectées »
  return couleur === 0 ? -1 : couleur;
}

/**
 * Valeur de SYS_Parametres_Affichages.Couleurs composée par Enregistre_Affichage_Couleurs : seules les lignes
 * où Champs > 0, Criteres > 1 et Valeurs <> "" sont écrites, sous la forme Champ[critère][valeur][texte]ligne,
 * séparées par « | ». Champs > 0 (indice de combo) se lit ici « champ choisi », non vide (déduction).
 */
export function composerCouleurs(lignes: readonly LigneCouleur[]): string {
  return lignes
    .filter((ligne) => ligne.Champs !== '' && ligne.Criteres > 1 && ligne.Valeurs !== '')
    .map(
      (ligne) =>
        `${ligne.Champs}[${ligne.Criteres}][${ligne.Valeurs}][${couleurOuTransparente(ligne.Textes)}]${couleurOuTransparente(ligne.Lignes)}`,
    )
    .join('|');
}

/** Une ligne de la grille Table_Filtres (Affichage) : Champs, Conditions, Criteres, Valeurs. */
export interface LigneFiltre {
  Champs: string;
  Conditions: number;
  Criteres: number;
  Valeurs: string;
}

/**
 * Valeur de SYS_Parametres_Affichages.Filtre composée par Enregistre_Affichage_Filtres : « <AUCUN> n'est pas
 * enregistré » (Criteres > 1 seulement) ; première ligne 0[Champ][critère]valeur, suivantes
 * condition[Champ][critère]valeur, séparées par « | ».
 */
export function composerFiltre(lignes: readonly LigneFiltre[]): string {
  return lignes
    .filter((ligne) => ligne.Criteres > 1)
    .map((ligne, rang) => `${rang === 0 ? 0 : ligne.Conditions}[${ligne.Champs}][${ligne.Criteres}]${ligne.Valeurs}`)
    .join('|');
}

/**
 * [COM-R325] SI sCleParcour = "" ET sFiltre <> "" → info("Le filtre généré est invalide.", "Opération annulée")
 * (Enregistre_Affichage_Filtres). `filtreAccepte` : résultat du test du filtre (HFiltre sur le filtre SQL généré,
 * vide en cas d'exception), fourni par l'appelant ; un filtre vide n'est pas testé.
 */
export function verifierFiltreValide(filtre: string, filtreAccepte: boolean): void {
  if (filtre !== '' && !filtreAccepte) throw new BusinessError('invalid', MESSAGE_FILTRE_INVALIDE);
}

/**
 * [COM-R326] SI {"Cmb_Sous_Grille.IDAffichage"} < 1 ET {"Cmb_Champs"} > 1 ET {"Cmb_Options_Regroupements"} < 1
 * → « L'option de regroupement n'a pas été saisi. » Enregistre_Affichage_Regroupements écrit l'identifiant de
 * la sous-grille, ou Champ[option]champs…, ou rien : un regroupement par champ dont l'option n'est pas un
 * nombre >= 1 est refusé (lecture du format enregistré : déduction).
 */
export function verifierOptionRegroupement(regroupement: string): void {
  if (regroupement === '' || /^\d+$/.test(regroupement)) return;
  const option = /^[^[]+\[([^\]]*)\]/.exec(regroupement)?.[1];
  const valeur = Number((option ?? '').trim());
  if (option === undefined || option.trim() === '' || !Number.isFinite(valeur) || valeur < 1) {
    throw new BusinessError('invalid', MESSAGE_OPTION_REGROUPEMENT);
  }
}
