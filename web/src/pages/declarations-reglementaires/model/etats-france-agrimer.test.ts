/*
 * Vérification des règles d'écran des états France Agrimer (même convention que les autres tests de pages : vérifié
 * par les types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import type { EtatFragrimerEntete } from '../../../entities/etat-fragrimer-entete';
import {
  AUCUNE_LIGNE_SELECTIONNEE,
  CLEF_TYPE_APPORT,
  FAMILLE_TYPE_APPORT,
  LIGNES_PAR_PAGE,
  MODE_CALCUL_AUCUN,
  TYPES_ETAT,
  TYPE_APPORT_NON_PARAMETRE,
  TYPE_ETAT_DISTICRISE,
  TYPE_ETAT_DIVERS,
  TYPE_ETAT_DPLC,
  TYPE_ETAT_EMOVIN,
  TYPE_ETAT_ENLIES,
  TYPE_ETAT_ENMARCS,
  TYPE_ETAT_TOUS,
  campagneEnCours,
  controlesAvantCreation,
  corpsFiche,
  decimalSaisi,
  texteDecimalSaisie,
  ficheVierge,
  libelleModeCalcul,
  libelleTypeEtat,
  lignesFiltrees,
  messageCodeEtatInconnu,
  modesCalculDuType,
  typeApportLimiteAuParametre,
  typeEtatDeAdresse,
  typeMlvDuType,
  lignesSelectionASupprimer,
  lireOuverture,
  lireParametre,
  messageParametreNonDefini,
  messageSuppressionRefusee,
  nombreSaisi,
  nouveauGrise,
  pageDeLignes,
  rangParcouru,
} from './etats-france-agrimer';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const DEFINITIONS = [{ IDSYS_PARAMS_DEFINITIONS: 7, Famille: FAMILLE_TYPE_APPORT, Clef: CLEF_TYPE_APPORT, Valeur_Par_Defaut: '0' }];
const TYPES_APPORT = [{ IDAPPORT_TYPE: 3 }];

export function verifierEtatsFranceAgrimer(): void {
  // [COM-R5] / [COM-R7] paramètre absent des définitions
  const absent = lireParametre([], [], FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT);
  attendre(!absent.defini, '[COM-R7] paire famille / clé absente : paramètre non valide');
  const refusAbsent = controlesAvantCreation(absent, TYPES_APPORT);
  attendre(refusAbsent[0] === "Le paramètre Apports[ApurementSV8] TypeApport n'est pas défini comme un paramètre valide", '[COM-R5] message du paramètre non défini');
  attendre(refusAbsent[1] === TYPE_APPORT_NON_PARAMETRE, '[COM-R5] puis [DR-R10] : la valeur lue est vide');
  attendre(messageParametreNonDefini('A', 'B') === "Le paramètre A B n'est pas défini comme un paramètre valide", '[COM-R5] texte d\'origine');

  // [DR-R10] type d'apport non paramétré
  const parDefaut = lireParametre(DEFINITIONS, [], FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT);
  attendre(parDefaut.valeur === '0', 'sans ligne « TOUS » : valeur par défaut de la définition');
  attendre(controlesAvantCreation(parDefaut, TYPES_APPORT).join() === TYPE_APPORT_NON_PARAMETRE, '[DR-R10] valeur 0 : message');
  const inconnu = lireParametre(DEFINITIONS, [{ IDSYS_PARAMS_DEFINITIONS: 7, Utilisateurs: 'TOUS', Valeur: '9' }], FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT);
  attendre(controlesAvantCreation(inconnu, TYPES_APPORT).join() === TYPE_APPORT_NON_PARAMETRE, '[DR-R10] type d\'apport introuvable : message');
  const negatif = { defini: true, valeur: '-1' };
  attendre(controlesAvantCreation(negatif, [{ IDAPPORT_TYPE: -1 }]).length === 1, '[DR-R10] borne : valeur ≤ 0 refusée même si la ligne existe');
  const bon = lireParametre(DEFINITIONS, [{ IDSYS_PARAMS_DEFINITIONS: 7, Utilisateurs: 'TOUS', Valeur: '3' }], FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT);
  attendre(controlesAvantCreation(bon, TYPES_APPORT).length === 0, '[DR-R10] type d\'apport paramétré et connu : la fiche s\'ouvre');
  const commune = lireParametre(DEFINITIONS, [{ IDSYS_PARAMS_DEFINITIONS: 7, Utilisateurs: '', Valeur: '3' }], FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT);
  attendre(commune.valeur === '3', 'paramètre général : ligne à Utilisateurs vide (socle, Parametre_Lit type « G »)');
  attendre(TYPE_APPORT_NON_PARAMETRE.includes("paramétré (Dans Etats France Agrimer / paramètres / préférences)"), '[DR-R10] deux lignes d\'origine dans un même texte');

  // [DR-R11] / [DR-R12] messages de la suppression
  attendre(AUCUNE_LIGNE_SELECTIONNEE === 'Aucune ligne sélectionnée dans la liste en cours', '[DR-R11] texte d\'origine');
  attendre(messageSuppressionRefusee('Introuvable') === 'La suppression a été refusé. Détail technique du refus : Introuvable', '[DR-R12] refus avec le message de l\'API');

  // RAD_AFFICHE : campagne en cours et type d'état
  attendre(campagneEnCours([{ IdSocieteSoc: 2, CampagneEnCours: 2024 }, { IdSocieteSoc: 1, CampagneEnCours: 2025 }]) === 2025, 'campagne de la première société');
  const lignes: EtatFragrimerEntete[] = [
    { IDETAT_FRAGRIMER_ENTETE: 1, Campagne: 2025, TypeEtat: 'A', LIBELLE: 'Annexe lot 1' },
    { IDETAT_FRAGRIMER_ENTETE: 2, Campagne: 2025, TypeEtat: 'B', LIBELLE: 'Livraison' },
    { IDETAT_FRAGRIMER_ENTETE: 3, Campagne: 2024, TypeEtat: 'A', LIBELLE: 'Ancien' },
  ];
  const sansFiltre = { campagne: 2025, typeEtat: '0', gardees: null, recherche: '' };
  attendre(lignesFiltrees(lignes, sansFiltre).length === 2, 'campagne en cours seulement');
  attendre(lignesFiltrees(lignes, { ...sansFiltre, typeEtat: '0' }).length === 2, 'type « Tous » : aucun filtre de type');
  attendre(lignesFiltrees(lignes, { ...sansFiltre, typeEtat: 'B' }).length === 1, 'type choisi : filtre de type');
  attendre(lignesFiltrees(lignes, { ...sansFiltre, gardees: new Set([2]) }).length === 1, 'Garder : seules les lignes gardées');
  attendre(lignesFiltrees(lignes, { ...sansFiltre, recherche: 'annexe' }).length === 1, 'recherche sur le libellé');
  attendre(lignesFiltrees(lignes, { ...sansFiltre, campagne: undefined }).length === 3, 'campagne inconnue : toutes');
  attendre(nouveauGrise('0') && !nouveauGrise('ENMARCS'), 'Nouveau grisé seulement pour « Tous »');

  // Hypothèse provisoire (registre) : type d'état reçu par l'adresse (contrat avec L0)
  attendre(typeEtatDeAdresse('#/etats-france-agrimer?type=ENLIES') === TYPE_ETAT_ENLIES, 'type reçu par ?type=');
  attendre(typeEtatDeAdresse('#/etats-france-agrimer') === TYPE_ETAT_TOUS, 'sans paramètre : Tous');
  attendre(typeEtatDeAdresse('#/etats-france-agrimer?type=XYZ') === TYPE_ETAT_TOUS, 'code inconnu : Tous, Nouveau grisé');
  attendre(TYPES_ETAT.length === 6 && libelleTypeEtat(TYPE_ETAT_DIVERS) === 'E.M.O. Contrats divers', 'six types d\'état');

  // Remplir_ComboModeCalcul
  const modes = (type: string) => modesCalculDuType(type).map((m) => m.code).join();
  attendre(modes(TYPE_ETAT_ENMARCS) === '0,1,3,4', 'marcs : Aucun, Poids, ALCP, Obtenu');
  attendre(modes(TYPE_ETAT_ENLIES) === '0,2,3,4', 'lies : Aucun, Volume, ALCP, Obtenu');
  attendre(modes(TYPE_ETAT_EMOVIN) === '0,3,4', 'vins : Aucun, ALCP, Obtenu');
  attendre(modes(TYPE_ETAT_DIVERS) === '0,3,5', 'autres : Aucun, ALCP, Coef');
  attendre(libelleModeCalcul(MODE_CALCUL_AUCUN) === 'Aucun', 'mode 0 : Aucun');

  // RADAffiche_Local : type M L V et type d'apport selon le type d'état
  attendre(typeMlvDuType(TYPE_ETAT_ENMARCS) === 'M' && typeMlvDuType(TYPE_ETAT_ENLIES) === 'L', 'marcs M, lies L');
  attendre(typeMlvDuType(TYPE_ETAT_EMOVIN) === 'V' && typeMlvDuType(TYPE_ETAT_DPLC) === 'V' && typeMlvDuType(TYPE_ETAT_DISTICRISE) === 'V', 'vins, D.P.L.C., crise : V');
  attendre(typeMlvDuType(TYPE_ETAT_DIVERS) === '', 'divers : vide');
  attendre(typeApportLimiteAuParametre(TYPE_ETAT_EMOVIN) && !typeApportLimiteAuParametre(TYPE_ETAT_DPLC), 'type d\'apport = paramètre pour marcs, lies, vins');
  attendre(messageCodeEtatInconnu('XYZ') === 'Fiche Etat France Agrimer Code état XYZ inconnu', 'code état inconnu : texte d\'origine');

  // Pagination
  const cent = Array.from({ length: 120 }, (_, i) => i);
  const page = pageDeLignes(cent, 2);
  attendre(page.lignes.length === 20 && page.debut === 101 && page.fin === 120, 'dernière page de 20 lignes');
  attendre(pageDeLignes(cent, 0).lignes.length === LIGNES_PAR_PAGE, '50 lignes au plus par page');
  attendre(pageDeLignes(cent, 9).page === 2, 'page bornée à la dernière');
  attendre(pageDeLignes([], 0).debut === 0, 'liste vide');

  // Fiche
  const ouverture = lireOuverture({ mode: 'Visu', ids: '4|5|6', rang: 1, typeEtat: 'A' });
  attendre(ouverture.mode === 'Visu' && ouverture.ids.join() === '4,5,6' && ouverture.rang === 1, 'valeurs d\'ouverture lues');
  attendre(lireOuverture({}).mode === 'Modif', 'mode par défaut « Modif »');
  attendre(rangParcouru('premier', 2, 3) === 0 && rangParcouru('dernier', 0, 3) === 2, 'Premier, Dernier');
  attendre(rangParcouru('precedent', 0, 3) === 0 && rangParcouru('suivant', 2, 3) === 2, 'Précédent et Suivant bornés');
  attendre(rangParcouru('suivant', 0, 0) === 0, 'aucune fiche à parcourir');
  const vierge = ficheVierge(2025, TYPE_ETAT_ENMARCS);
  attendre(vierge?.LIBELLE === 'Etat Nominatif des Marcs - 2025' && vierge.TypeMLV === 'M' && vierge.Collecte === undefined, 'création : libellé proposé, M, collecte à choisir');
  attendre(ficheVierge(2025, 'XYZ') === undefined, 'création : code inconnu, pas de fiche');
  const corps = corpsFiche({ IDETAT_FRAGRIMER_ENTETE: 4, LIBELLE: 'X', DATEHEURE_MODIFICATION: 'd', Commentaire: '' });
  attendre(Object.keys(corps).join() === 'LIBELLE', 'corps sans identifiant, date de mise à jour ni valeur vide');
  const relu = corpsFiche({ Campagne: '2025', IDAPPORT_TYPE: '3', DateEtat: '2025-03-01T00:00:00.000Z', AlcoolLivre: '12.500000', SoldeAnnexe: false, ...{ NOM_APPORT: 'joint' } } as never);
  attendre(
    relu.Campagne === 2025 && relu.IDAPPORT_TYPE === 3 && relu.DateEtat === '2025-03-01' && relu.AlcoolLivre === '12.500000' && relu.SoldeAnnexe === false && !('NOM_APPORT' in relu),
    'corps aux types du schéma, décimal en chaîne (DEC-33), sans colonne étrangère',
  );
  attendre(decimalSaisi('1 840,50') === '1840.50' && decimalSaisi('0,123456789') === '0.123456789' && decimalSaisi('a') === undefined && decimalSaisi('') === undefined, 'saisie décimale en chaîne au point, sans arrondi (DEC-33)');
  attendre(corpsFiche({ ALCPAAffecter: 3.25 }).ALCPAAffecter === '3.25', 'décimal numérique envoyé en chaîne');
  attendre(texteDecimalSaisie('1840.500000') === '1840,5' && texteDecimalSaisie(3) === '3' && texteDecimalSaisie(undefined) === '', 'décimal proposé à la saisie sans arrondi');
  attendre(nombreSaisi('1 840,50') === 1840.5 && nombreSaisi('') === undefined && nombreSaisi('a') === undefined, 'saisie numérique');
  const selections = [{ e: 4 }, { e: 5 }];
  attendre(lignesSelectionASupprimer(selections, 4, (l) => l.e, false).length === 1, 'sélection vidée : lignes de l\'état supprimées');
  attendre(lignesSelectionASupprimer(selections, 4, (l) => l.e, true).length === 0, 'sélection gardée : rien à supprimer');
}
