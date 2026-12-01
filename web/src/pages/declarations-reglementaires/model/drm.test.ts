/*
 * Vérification des règles d'écran de l'édition de la DRM (même convention que les autres tests de pages : vérifié
 * par les types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import type { LigneDrm } from '../../../entities/drm-compteurs-alcool-mensuel';
import {
  aaaamm,
  appliquerDeblocages,
  clesDeverrouillees,
  corpsControle,
  corpsGeneration,
  couleurFeux,
  libelleMois,
  lignesTableau,
  messageApresGeneration,
  moisOuverture,
  optionsSousEntrepositaires,
  pageDeLignes,
  versGestionFeux,
} from './drm';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierReglesDrm(): void {
  // Mois de la DRM (MAJ_AAAAMM)
  attendre(aaaamm('2025', '3') === '202503', 'année puis mois sur deux chiffres');
  attendre(aaaamm('1', '12') === '000112', 'année sur quatre chiffres');
  attendre(aaaamm('', '3') === '', '[COM-R273] année absente : mois vide, signalé par le serveur');
  attendre(aaaamm('2025', '') === '', '[COM-R273] mois absent : mois vide, signalé par le serveur');
  attendre(libelleMois('8') === 'Août' && libelleMois('13') === '', 'libellés des mois (Charge_Combo_Mois)');

  // Ouverture : mois suivant le dernier dépôt, sinon le mois du jour
  const jour = { annee: 2026, mois: 12 };
  attendre(moisOuverture({ prochainMoisDrm: '202502' }, jour).mois === '2' && moisOuverture({ prochainMoisDrm: '202502' }, jour).annee === '2025', 'ouverture : mois suivant le dernier dépôt');
  attendre(moisOuverture({ prochainMoisDrm: '' }, jour).annee === '2026' && moisOuverture(null, jour).mois === '12', 'ouverture : mois du jour sans dépôt');

  // Corps envoyés au serveur
  attendre(corpsControle({ annee: '2025', mois: '3', idSite: '' }).IDSITES_DISTILLERIES === 0, '[COM-R274] site absent : 0 envoyé, signalé par le serveur');
  const tous = corpsGeneration({ annee: '2025', mois: '3', idSite: '110', sousEntrepositaire: 'tous', typeDrm: '1', typeEtat: '2' });
  attendre(tous.tousSousEntrepositaires === true && tous.IDSOUS_ENTREPOSITAIRES === 0 && tous.typeEtat === 2 && tous.AAAAMM === '202503', '« Tous » les sous-entrepositaires');
  attendre(corpsGeneration({ annee: '2025', mois: '3', idSite: '110', sousEntrepositaire: '7', typeDrm: '2', typeEtat: '1' }).IDSOUS_ENTREPOSITAIRES === 7, 'un sous-entrepositaire');

  // Options des sous-entrepositaires
  attendre(optionsSousEntrepositaires([]).length === 1, 'sans sous-entrepositaire : la seule ligne « aucun »');
  const options = optionsSousEntrepositaires([{ IDSOUS_ENTREPOSITAIRES: 2, LIBELLE: 'Beta' }, { IDSOUS_ENTREPOSITAIRES: 1, LIBELLE: 'Alpha' }]);
  attendre(options.map((o) => o.valeur).join('|') === '0|1|2|tous', 'aucun, sous-entrepositaires triés, puis « Tous »');

  // Feux
  const elements = versGestionFeux([
    { cle: 'SITES_DISTILLERIES_DRM', niveau: 2, message: 'Site de distillerie non saisi' },
    { cle: 'VALIDATIONDEPOT_DRM', niveau: 1, message: 'D.R.M de Mars 2025 déjà déposée' },
  ]);
  attendre(elements.every((e) => !e.deblocable), 'Controle_DRM : aucun élément déblocable');
  attendre(couleurFeux(elements) === 'rouge', '[COM-R274] niveau 2 : feu rouge');
  attendre(couleurFeux(elements.slice(1)) === 'orange', '[COM-R276] niveau 1 : feu orange');
  attendre(couleurFeux([]) === 'vert', 'aucun élément : feu vert');
  attendre(clesDeverrouillees(elements).length === 0, 'Déverrouiller : rien à débloquer');
  attendre(couleurFeux(appliquerDeblocages(elements, ['SITES_DISTILLERIES_DRM'])) === 'rouge', 'une clé rendue n’ouvre pas un élément non déblocable');

  // Message après génération
  attendre(messageApresGeneration(elements).texte === 'D.R.M de Mars 2025 déjà déposée', '[COM-R276] avertissement affiché');
  attendre(messageApresGeneration([]).texte === 'Enregistré.', 'génération réussie : « Enregistré. »');

  // Lignes du tableau (RAD_VALIDE)
  const ligne: LigneDrm = {
    IDPRODUITS_DOUANES: 12,
    LIBELLE_PRODUITS_DOUANES: 'Lies',
    ID_CATEGORIE_PRODUIT: 3,
    LIBELLE_UNITE_1: 'hl',
    DRM_LiesVin_En_ALCP: true,
    quantites: {
      ENTREE: { qte: '10.5', piquette: 1, alcoolPuissance: '0.8' },
      CF_SORTIE: { qte: 2, piquette: 0, alcoolPuissance: 0.1 },
      DIVERS_ENTREE: { qte: 4, piquette: 0, alcoolPuissance: 0.3 },
    },
  };
  const lignes = lignesTableau([ligne, { ...ligne, IDPRODUITS_DOUANES: 13, DRM_LiesVin_En_ALCP: false, ID_CATEGORIE_PRODUIT: 0 }]);
  attendre(lignes.length === 3, 'ligne en alcool pur après le produit concerné');
  attendre(lignes[0].valeurs.ENTREES === '10.5' && lignes[0].valeurs.ENTREES_PIQUETTE === 1 && lignes[0].valeurs.ENTREE_DIVERSE === 4, 'correspondance des rubriques');
  attendre(lignes[1].UNITE === 'hlAP' && lignes[1].valeurs.ENTREES === '0.8' && lignes[1].valeurs.CF === 0 && lignes[1].valeurs.ENTREES_PIQUETTE === 0, 'ligne en alcool pur');
  attendre(lignes[0].CATEGORIE === '3' && lignes[2].CATEGORIE === '', 'catégorie : identifiant si > 0');

  // Pagination par 50
  const cent = Array.from({ length: 120 }, (_, i) => i);
  const troisieme = pageDeLignes(cent, 2);
  attendre(pageDeLignes(cent, 0).lignes.length === 50 && troisieme.debut === 101 && troisieme.fin === 120, 'pages de 50 lignes');
}
