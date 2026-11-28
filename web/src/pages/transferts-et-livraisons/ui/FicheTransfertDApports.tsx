import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { navigate } from '../../../shared/router';

/**
 * Écran d'origine Fiche_apport_transfert (« Fiche transfert d'apports »), lot L1 — Transferts et livraisons.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function FicheTransfertDApports() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/sys_compteurjdb", () => sysCompteurJDB.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R1] si SAI_LIBELLE ~= "" → le message « Libellé obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R2] si CMB_IDAPPORT_TYPE <= 0 → le message « Type d'apport obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R3] si PAS DateheureValide(dDateHeureTest) → le message « Date du transfert incorrecte » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R4] si CMB_SiteOrigine <= 0 → le message « Site d'origine obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R5] si CMB_SiteDestination <= 0 → le message « Site de destination obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R6] si CMB_SiteDestination > 0 ET CMB_SiteDestination = CMB_SiteOrigine → le message « Les sites d'origine et de destination doivent être différents » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R7] si CMB_Produits <= 0 → le message « Produit obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R8] si PAS (CMB_Produits <= 0) ET HNbEnr(REQ_ProduitsPoidsVolumeDispo) = 0 → le message « Produit non autorisé pour ce type d'apport! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R9] si PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresSolide OU monProduit.TypeMLV = sTypeProduitMLVA_Marcs) ET SAI_POIDSNET = 0 → le message « Poids net obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R10] si PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresSolide OU monProduit.TypeMLV = sTypeProduitMLVA_Marcs) ET PAS (SAI_POIDSNET = 0) ET PAS (arrondi(SAI_POIDSNET) = arrondi(REQ_ProduitsPoidsVolumeDispo.POIDSNET)) ET arrondi(SAI_POIDSNET) > arrondi(REQ_ProduitsPoidsVolumeDispo.POIDSNET) → le message « Le poids saisi est supérieur au poids disponible pour ce produit! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R11] si PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresFluide OU monProduit.TypeMLV = sTypeProduitMLVA_Lies OU monProduit.TypeMLV = sTypeProduitMLVA_Vins) ET SAI_VOLUME = 0 → le message « Volume obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R12] si PAS (CMB_Produits <= 0) ET (monProduit.TypeMLV = sTypeProduitMLVA_AutresFluide OU monProduit.TypeMLV = sTypeProduitMLVA_Lies OU monProduit.TypeMLV = sTypeProduitMLVA_Vins) ET PAS (SAI_VOLUME = 0) ET PAS (Arrondi(SAI_VOLUME, 4) = Arrondi(REQ_ProduitsPoidsVolumeDispo.VOLUME, 4)) ET Arrondi(SAI_VOLUME, 4) > Arrondi(REQ_ProduitsPoidsVolumeDispo.VOLUME, 4) → le message « Le volume saisi est supérieur au volume disponible pour ce produit! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R13] si SAI_Degre = 0 _ET_ Apports_Procedures.Renvoyer_Produit_Est_un_Liquide(monProduit.TypeMLV) → le message « Degré obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R14] si SAI_alcp = 0 _ET_ Apports_Procedures.Renvoyer_Produit_Est_un_Liquide(monProduit.TypeMLV) → le message « Alcool puissance obligatoire! » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R15] si SAI_NUM_TIMBRE ~= "" → le message « N° de timbre absent » est affiché
    // Règle d'origine : [Fiche_apport_transfert/Actualiser_Feux/R16] si SAI_NUM_DOC_ACCOMPAGNEMENT ~= "" → le message « N° d'accompagnement absent » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R1] si PAS Datevalide(dDateHeureOp..PartieDate) → le message « Date de l'opération non valide » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R2] si Datevalide(dDateHeureOp..PartieDate) ET PAS Controle_DepotDRM(:m_AAAAMM) → le message « D.R.M de [sMois] [Gauche(:m_AAAAMM, 4)] déjà déposée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R3] si PAS heureValide(dDateHeureOp..PartieHeure) OU dDateHeureOp..PartieHeure = repete(0, 9) → le message « Heure de l'opération non valide » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R4] si SansEspace(:LIBELLE_OPERATION) = "" → le message « Libelle de l'opération non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R5] si IDTYPE_OPERATION = 0 → le message « Type de l'opération non défini » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R6] si :IDSITES_DISTILLERIES = 0 → le message « Site apporteur non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R7] si :m_IDTYPE_OPERATION = nOperation_Inventaire ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits dans l'inventaire » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R8] si :m_IDTYPE_OPERATION = nOperation_Inventaire ET PAS (:tTab_Lignes_En_Sorties..Occurrence = 0) ET PAS bOk → le message « Aucun produit saisi dans l'inventaire » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R9] si :m_IDTYPE_OPERATION = nOperation_Inventaire ET Droite(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "DateManquant"), 4) <> Droite(:m_DATE_MVT..PartieDate, 4) → le message « Jour et mois de l'opération : [DateVersChaîne(:m_DATE_MVT..PartieDate, "JJ/MM")] ne correspondent pas au paramétrage du jour et mois de manquant : [DateVersChaîne(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "DateManquant"), "JJ/MM")] » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R10] si :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Sorties..Occurrence > 0 → le message « Présence de produits en sortie non autorisé en apport » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R11] si :m_IDTYPE_OPERATION = nOperation_Apport ET :tTab_Lignes_En_Entrees..Occurrence = 0 → le message « Aucun produits en entrée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R12] si :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro de timbre non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R13] si :m_IDTYPE_OPERATION = nOperation_Apport ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro d'accompagnement non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R14] si :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Sorties..Occurrence > 0 → le message « Présence de produits en sortie non autorisé en achat » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R15] si :m_IDTYPE_OPERATION = nOperation_Achat ET :tTab_Lignes_En_Entrees..Occurrence = 0 → le message « Aucun produits en entrée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R16] si :m_IDTYPE_OPERATION = nOperation_Achat ET :IDFOURNISSEURS = 0 → le message « Fournisseur obligatoire en achat » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R17] si :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro de timbre non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R18] si :m_IDTYPE_OPERATION = nOperation_Achat ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro d'accompagnement non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R19] si :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Sorties..Occurrence > 0 → le message « Présence de produits en sortie non autorisé en achat » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R20] si :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :tTab_Lignes_En_Entrees..Occurrence = 0 → le message « Aucun produits en entrée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R21] si :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :IDSITES_DISTILLERIES_EXTERNE = 0 → le message « Site apporteur d'origine non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R22] si :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE → le message « Site apporteur d'origine identique à celui de destination » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R23] si :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro de timbre non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R24] si :m_IDTYPE_OPERATION = nOperation_Relogement_Entree ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro d'accompagnement non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R25] si :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Entrees..Occurrence = 0 → le message « Aucun produits en entrée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R26] si :m_IDTYPE_OPERATION = nOperation_Distillation ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits en sortie » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R27] si :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES) → le message « Compteur alcoolique non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R28] si :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..nom, :IDSITES_DISTILLERIES)) → le message « Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R29] si :m_IDTYPE_OPERATION = nOperation_Distillation ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0) → le message « Compteur alcoolique non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R30] si :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0 → le message « Compteur alcoolique index alcool après à 0 » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R31] si :m_IDTYPE_OPERATION = nOperation_Distillation ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_volume_APRES = 0 → le message « Compteur alcoolique index volume après à 0 » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R32] si :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Entrees..Occurrence = 0 → le message « Aucun produits en entrée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R33] si :m_IDTYPE_OPERATION = nOperation_Repasse ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits en sortie » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R34] si :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES) → le message « Compteur alcoolique non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R35] si :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET :IDSITES_DISTILLERIES > 0 ET PAS (HLitRecherchePremier(COMPTEURS_ALCOOL, COMPTEURS_ALCOOL.IDSITES_DISTILLERIES..Nom, :IDSITES_DISTILLERIES)) → le message « Le site apporteur : [:m_LIBELLE_SITE] ne contient pas de compteur alcoolique » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R36] si :m_IDTYPE_OPERATION = nOperation_Repasse ET :IDCOMPTEURS_ALCOOL = 0 ET PAS (:IDSITES_DISTILLERIES > 0) → le message « Compteur alcoolique non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R37] si :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_ALCOOL_APRES = 0 → le message « Compteur alcoolique index alcool après à 0 » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R38] si :m_IDTYPE_OPERATION = nOperation_Repasse ET PAS (:IDCOMPTEURS_ALCOOL = 0) ET :INDEX_VOLUME_APRES = 0 → le message « Compteur alcoolique index volume après à 0 » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R39] si :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Entrees..Occurrence = 0 → le message « Aucun produits en entrée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R40] si :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits en sortie » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R41] si :m_IDTYPE_OPERATION = nOperation_Dilution_alcoolique ET :NUM_TIMBRE = "" → le message « Numéro de timbre non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R42] si :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Entrees..Occurrence = 0 → le message « Aucun produits en entrée » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R43] si :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits en sortie » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R44] si :m_IDTYPE_OPERATION = nOperation_Embouteillage ET :NUM_TIMBRE = "" → le message « Numéro de timbre non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R45] si :m_IDTYPE_OPERATION = nOperation_Regularisation ET :tTab_Lignes_En_Entrees..Occurrence = 0 ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R46] si :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Entrees..Occurrence > 0 → le message « Présence de produits en entrée non autorisé en relogement sortie » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R47] si :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits en sortie » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R48] si :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :IDSITES_DISTILLERIES_EXTERNE = 0 → le message « Site apporteur de destination non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R49] si :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET :IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE → le message « Site apporteur de destination identique à celui d'origine » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R50] si :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET PAS (:IDSITES_DISTILLERIES_EXTERNE = 0) ET PAS (:IDSITES_DISTILLERIES = :IDSITES_DISTILLERIES_EXTERNE ET :IDSOUS_ENTREPOSITAIRES = :m_IDSOUS_ENTREPOSITAIRES_EXTERNE) ET :m_CODE_SOUS_ENTREPOSITAIRE <> :m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE → le message « Sous entrepositaire : '[:m_CODE_SOUS_ENTREPOSITAIRE]' différent du sous entrepositaire externe : '[:m_CODE_SOUS_ENTREPOSITAIRE_EXTERNE]' » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R51] si :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro de timbre non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R52] si :m_IDTYPE_OPERATION = nOperation_Relogement_Sortie ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro d'accompagnement non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R53] si :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Entrees..Occurrence > 0 → le message « Présence de produits en entrée non autorisé en vente/CF » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R54] si :m_IDTYPE_OPERATION = nOperation_Vente ET :tTab_Lignes_En_Sorties..Occurrence = 0 → le message « Aucun produits en sortie » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R55] si :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDCLIENTS = 0 → le message « Client obligatoire en vente/CF » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R56] si :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro de timbre non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R57] si :m_IDTYPE_OPERATION = nOperation_Vente ET :NUM_TIMBRE = "" ET :NUM_DOC_ACCOMPAGNEMENT = "" → le message « Numéro d'accompagnement non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R58] si :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_SORTIE = 0 → le message « Type de sortie non saisi » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Controle_Operation/R59] si :m_IDTYPE_OPERATION = nOperation_Vente ET :m_IDTYPE_REGIE = 0 → le message « Type de régie non saisi » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function premier() {
    // À reprendre : appel Premier
    setMessage("« Premier » : à réaliser.");
  }

  async function precedent() {
    // À reprendre : appel Precedent
    setMessage("« Precedent » : à réaliser.");
  }

  async function imprimer() {
    // À reprendre : dialogue info
    // À reprendre : appel RADImprime
    setMessage("« Imprimer » : à réaliser.");
  }

  async function suivant() {
    // À reprendre : appel Suivant
    setMessage("« Suivant » : à réaliser.");
  }

  async function dernier() {
    // À reprendre : appel Dernier
    setMessage("« Dernier » : à réaliser.");
  }

  async function nouveauIns() {
    // À reprendre : appel Validation_Creation_Cascade
    setMessage("« Nouveau (Ins.) » : à réaliser.");
  }

  async function fermerAction() {
    // À reprendre : appel Annulation
    setMessage("« Fermer » : à réaliser.");
  }

  async function okF5() {
    // À reprendre : appel Validation
    setMessage("« OK (F5) » : à réaliser.");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R1] si :m_nNumEnr = 0 ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R2] si :m_nNumEnr = hNumEnrInvalide → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R3] si {:m_sNomFichier, indfichier}..Type = hFichierNormal ET :m_nNumEnr = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [CWDManipFic/bLitEnrEnCours/R4] si PAS ({:m_sNomFichier, indfichier}..Type = hFichierNormal) ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue info
    // À reprendre : appel Modifier
    setMessage("« Modifier (Ctrl+M) » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fiche_apport_transfert"}>
      <h1>{"Fiche transfert d'apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Type d'apport:"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_IDAPPORT_TYPE"} value={values["CMB_IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("CMB_IDAPPORT_TYPE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Site d'origine"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_SiteOrigine"} value={values["CMB_SiteOrigine"] ?? ''} onChange={(event) => change("CMB_SiteOrigine", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Site destination"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_SiteDestination"} value={values["CMB_SiteDestination"] ?? ''} onChange={(event) => change("CMB_SiteDestination", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_Transporteur"} value={values["CMB_Transporteur"] ?? ''} onChange={(event) => change("CMB_Transporteur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Recette des douanes"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_Recette"} value={values["CMB_Recette"] ?? ''} onChange={(event) => change("CMB_Recette", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Date de départ"}</span>
          <input data-testid={"SAI_DATE_MVT"} value={values["SAI_DATE_MVT"] ?? ''} onChange={(event) => change("SAI_DATE_MVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Libellé"}</span>
          <input data-testid={"SAI_LIBELLE"} value={values["SAI_LIBELLE"] ?? ''} onChange={(event) => change("SAI_LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de timbre"}</span>
          <input data-testid={"SAI_NUM_TIMBRE"} value={values["SAI_NUM_TIMBRE"] ?? ''} onChange={(event) => change("SAI_NUM_TIMBRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'accompagnement"}</span>
          <input data-testid={"SAI_NUM_DOC_ACCOMPAGNEMENT"} value={values["SAI_NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("SAI_NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net"}</span>
          <input data-testid={"SAI_POIDSNET"} value={values["SAI_POIDSNET"] ?? ''} onChange={(event) => change("SAI_POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input data-testid={"SAI_VOLUME"} value={values["SAI_VOLUME"] ?? ''} onChange={(event) => change("SAI_VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Degré"}</span>
          <input data-testid={"SAI_Degre"} value={values["SAI_Degre"] ?? ''} onChange={(event) => change("SAI_Degre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Alcool Pur"}</span>
          <input data-testid={"SAI_ALCP"} value={values["SAI_ALCP"] ?? ''} onChange={(event) => change("SAI_ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observation"}</span>
          <input data-testid={"OBSERVATION"} value={values["OBSERVATION"] ?? ''} onChange={(event) => change("OBSERVATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de PRODUITS"}</span>
          <input data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODE_PRODUIT"} value={values["CODE_PRODUIT"] ?? ''} onChange={(event) => change("CODE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"TypeMLV"} value={values["TypeMLV"] ?? ''} onChange={(event) => change("TypeMLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Poids (kg)"}</span>
          <input data-testid={"POIDSNET"} value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_Produits"} value={values["CMB_Produits"] ?? ''} onChange={(event) => change("CMB_Produits", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Impression"} checked={values["Int_Impression"] === 'true'} onChange={(event) => change("Int_Impression", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_GENERATION_RELOGEMENT_ENTREE"} checked={values["Int_GENERATION_RELOGEMENT_ENTREE"] === 'true'} onChange={(event) => change("Int_GENERATION_RELOGEMENT_ENTREE", String(event.target.checked))} />
          {"Int_GENERATION_RELOGEMENT_ENTREE"}
        </label>
        <label className="field">
          <span>{"N° Ticket"}</span>
          <input data-testid={"NUM_TICKET"} value={values["NUM_TICKET"] ?? ''} onChange={(event) => change("NUM_TICKET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"date d'arrivée"}</span>
          <input data-testid={"DATE_ARRIVEE"} value={values["DATE_ARRIVEE"] ?? ''} onChange={(event) => change("DATE_ARRIVEE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGFACTURETRANSPORTEUR"} checked={values["FLAGFACTURETRANSPORTEUR"] === 'true'} onChange={(event) => change("FLAGFACTURETRANSPORTEUR", String(event.target.checked))} />
          {"FLAGFACTURETRANSPORTEUR"}
        </label>
        <label className="field">
          <span>{"N° facture"}</span>
          <input data-testid={"NUMFACTURETRANSPORTEUR"} value={values["NUMFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("NUMFACTURETRANSPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date facture"}</span>
          <input data-testid={"DATEFACTURETRANSPORTEUR"} value={values["DATEFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("DATEFACTURETRANSPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"FicheMere_DateMaj"}</span>
          <input data-testid={"FicheMere_DateMaj"} value={values["FicheMere_DateMaj"] ?? ''} onChange={(event) => change("FicheMere_DateMaj", event.target.value)} />
        </label>
      </form>
      {Object.entries(lists)
        .filter(([, rows]) => rows.length > 0)
        .map(([path, rows]) => (
          <table key={path} className="table">
            <caption>{path}</caption>
            <thead>
              <tr>
                {Object.keys(rows[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  {Object.keys(rows[0]).map((key) => (
                    <td key={key}>{String(row[key] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      <div className="actions">
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"Premier"} onClick={() => void premier()}>
          {"Premier"}
        </button>
        <button type="button" data-testid={"Precedent"} onClick={() => void precedent()}>
          {"Precedent"}
        </button>
        <button type="button" data-testid={"Btn_Imprimer_Fiche"} onClick={() => void imprimer()}>
          {"Imprimer"}
        </button>
        <button type="button" data-testid={"Suivant"} onClick={() => void suivant()}>
          {"Suivant"}
        </button>
        <button type="button" data-testid={"Dernier"} onClick={() => void dernier()}>
          {"Dernier"}
        </button>
        <button type="button" data-testid={"Creation_Suivante"} onClick={() => void nouveauIns()}>
          {"Nouveau (Ins.)"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan2"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"OK"} onClick={() => void okF5()}>
          {"OK (F5)"}
        </button>
        <button type="button" data-testid={"Btn_Modifier"} onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
