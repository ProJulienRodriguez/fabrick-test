import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { compteursAlcoolGateway } from '../../../entities/compteurs-alcool';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Operation_Inventaire (« Opération de manquant/inventaire »), lot L2 — Opérations de cave.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function OperationDeManquantInventaire() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const compteursAlcool = useGateway(compteursAlcoolGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/compteurs_alcool", () => compteursAlcool.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function valider() {
    // Règle d'origine : [Fen_Operation_Inventaire/RAD_VALIDE/R1] si PAS FeuxTricolores.Controle_Feux(Vrai, Faux) → le traitement est interrompu
    // Règle d'origine : [Fen_Operation_Inventaire/RAD_VALIDE/R2] si Dialogue("Confirmez-vous la validation de l'opération ?") = 2 → le message « Confirmez-vous la validation de l'opération ? » est affiché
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
    // Règle d'origine : [Surcharge_WL/HEnregistre/R1] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // À reprendre : création OPERATIONS_ENTETES (ligne ou valeurs à déterminer)
    // À reprendre : modification COMPTEURS_ALCOOL (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function commencerLaSaisie() {
    // Règle d'origine : [Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R1] si MonOperation:IDSITES_DISTILLERIES < 1 → le traitement est interrompu
    // Règle d'origine : [Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R2] si MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES() > 0 ET Dialogue("Une opération de Manquant/Inventaire existe déjà pour : Le mois de : %1 Le site apporteur : %2 Le sous entrepositaire : %3 Opération N° %4 Confirmez-vous la reprise de saisie de cette opération ?", DateVersChaîne(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM + "01", "Mmmm") + " " + Gauche(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM, 4), MonOperation.LIBELLE_SITE, sLibelle_Sous_Entrepositaire, sNUM_OPERATION) = 1 ET PAS MonOperation:Charge_Operation(nIDOPERATIONS_ENTETES, Vrai) → le message « Opération en cours de modification sur un autre poste » est affiché
    // Règle d'origine : [Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R3] si MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES() > 0 ET Dialogue("Une opération de Manquant/Inventaire existe déjà pour : Le mois de : %1 Le site apporteur : %2 Le sous entrepositaire : %3 Opération N° %4 Confirmez-vous la reprise de saisie de cette opération ?", DateVersChaîne(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM + "01", "Mmmm") + " " + Gauche(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM, 4), MonOperation.LIBELLE_SITE, sLibelle_Sous_Entrepositaire, sNUM_OPERATION) = 2 → le message « Une opération de Manquant/Inventaire existe déjà pour : Le mois de : [DateVersChaîne(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM + "01", "Mmmm") + " " + Gauche(MonOPERATIONS_ENTETES:FicDonnees.AAAAMM, 4)] Le site apporteur : [MonOperation.LIBELLE_SITE] Le sous entrepositaire : [sLibelle_Sous_Entrepositaire] Opération N° [sNUM_OPERATION] Confirmez-vous la reprise de saisie de cette opération ? » est affiché
    // Règle d'origine : [Fen_Operation_Inventaire/BtnOK_ENTETE.Clic/R4] si PAS (MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES() > 0) ET Dialogue("Confirmez-vous le début d'inventaire pour : Site apporteur : %1 Sous entrepositaire : %2", MonOperation:LIBELLE_SITE, sLibelle_Sous_Entrepositaire) = 2 → le message « Confirmez-vous le début d'inventaire pour : Site apporteur : [MonOperation:LIBELLE_SITE] Sous entrepositaire : [sLibelle_Sous_Entrepositaire] » est affiché
    // Règle d'origine : [Cl_Operation_Generique/Charge_Operation/R1] si bBloqueOp ET PAS bLectureOK → `MonOperation:Charge_Operation` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Cl_Operation_Generique/Charge_Operation/R2] si PAS (bBloqueOp) ET PAS HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, nIDOPERATIONS_ENTETES) → `MonOperation:Charge_Operation` renvoie Faux (effet sur l'action à observer : l'appelant décide)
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
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel MonOPERATIONS_ENTETES:CHERCHE
    // À reprendre : appel MonOPERATIONS_ENTETES:CHERCHE_DANS_SELECTION
    // À reprendre : appel MonOPERATIONS_ENTETES:ENREGISTREMENTS_TROUVES
    // À reprendre : appel Sablier
    // À reprendre : appel MonOperation:Charge_Operation
    // À reprendre : appel MonOperation:Renvoyer_Nombre_Ligne_Operation
    // À reprendre : appel MonOperation:Renvoyer_Ligne_Operation_Sur_NumLigne
    // À reprendre : appel sablier
    // À reprendre : appel MonOperation.Ajoute_Ligne_Operation
    // À reprendre : appel MonOperation:Renvoyer_Ligne_Operation
    // À reprendre : appel Fixe_Couleur_Ligne_Inventaire
    // À reprendre : appel MonOperation:Controle_Operation
    // À reprendre : appel controles_champs
    setMessage("« Commencer la saisie » : à réaliser.");
  }

  async function btnDetail() {
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Operation_Inventaire"}>
      <h1>{"Opération de manquant/inventaire"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Libellé de l'opération :"}</span>
          <input data-testid={"Sai_LIBELLE_OPERATION"} value={values["Sai_LIBELLE_OPERATION"] ?? ''} onChange={(event) => change("Sai_LIBELLE_OPERATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site apporteur :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sous entrepositaire :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSOUS_ENTREPOSITAIRES"} value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Identifiant de OPERATIONS_LIGNES"}</span>
          <input data-testid={"IDOPERATIONS_LIGNES"} value={values["IDOPERATIONS_LIGNES"] ?? ''} onChange={(event) => change("IDOPERATIONS_LIGNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDOPERATIONS_ENTETES"}</span>
          <input data-testid={"IDOPERATIONS_ENTETES"} value={values["IDOPERATIONS_ENTETES"] ?? ''} onChange={(event) => change("IDOPERATIONS_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPRODUITS"}</span>
          <input data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code produit"}</span>
          <input data-testid={"CODE_PRODUIT"} value={values["CODE_PRODUIT"] ?? ''} onChange={(event) => change("CODE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPRODUITS_DOUANES"}</span>
          <input data-testid={"IDPRODUITS_DOUANES"} value={values["IDPRODUITS_DOUANES"] ?? ''} onChange={(event) => change("IDPRODUITS_DOUANES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit douane"}</span>
          <input data-testid={"LIBELLE_PRODUIT_DOUANE"} value={values["LIBELLE_PRODUIT_DOUANE"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT_DOUANE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ID_CATEGORIE_PRODUIT"}</span>
          <input data-testid={"ID_CATEGORIE_PRODUIT"} value={values["ID_CATEGORIE_PRODUIT"] ?? ''} onChange={(event) => change("ID_CATEGORIE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Catégorie"}</span>
          <input data-testid={"CODE_CATEGORIE_PRODUIT"} value={values["CODE_CATEGORIE_PRODUIT"] ?? ''} onChange={(event) => change("CODE_CATEGORIE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTYPES_DROITS"}</span>
          <input data-testid={"IDTYPES_DROITS"} value={values["IDTYPES_DROITS"] ?? ''} onChange={(event) => change("IDTYPES_DROITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de droit"}</span>
          <input data-testid={"LIBELLE_TYPE_DROIT"} value={values["LIBELLE_TYPE_DROIT"] ?? ''} onChange={(event) => change("LIBELLE_TYPE_DROIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Droit de circulation"}</span>
          <input data-testid={"DROIT_CIRCULATION"} value={values["DROIT_CIRCULATION"] ?? ''} onChange={(event) => change("DROIT_CIRCULATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Droit de sécurité sociale"}</span>
          <input data-testid={"DROIT_SECU"} value={values["DROIT_SECU"] ?? ''} onChange={(event) => change("DROIT_SECU", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDUNITES_STOCKAGES_1"}</span>
          <input data-testid={"IDUNITES_STOCKAGES_1"} value={values["IDUNITES_STOCKAGES_1"] ?? ''} onChange={(event) => change("IDUNITES_STOCKAGES_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité de stockage 1"}</span>
          <input data-testid={"CODE_UNITE_1"} value={values["CODE_UNITE_1"] ?? ''} onChange={(event) => change("CODE_UNITE_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDUNITES_STOCKAGES_2"}</span>
          <input data-testid={"IDUNITES_STOCKAGES_2"} value={values["IDUNITES_STOCKAGES_2"] ?? ''} onChange={(event) => change("IDUNITES_STOCKAGES_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité piquette"}</span>
          <input data-testid={"CODE_UNITE_2"} value={values["CODE_UNITE_2"] ?? ''} onChange={(event) => change("CODE_UNITE_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDFAMILLES_PRODUITS"}</span>
          <input data-testid={"IDFAMILLES_PRODUITS"} value={values["IDFAMILLES_PRODUITS"] ?? ''} onChange={(event) => change("IDFAMILLES_PRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Famille"}</span>
          <input data-testid={"LIBELLE_FAMILLE"} value={values["LIBELLE_FAMILLE"] ?? ''} onChange={(event) => change("LIBELLE_FAMILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool constaté"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Capacité bouteille (l)"}</span>
          <input data-testid={"CAPACITE_BOUTEILLE"} value={values["CAPACITE_BOUTEILLE"] ?? ''} onChange={(event) => change("CAPACITE_BOUTEILLE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"PRODUIT_ENTREE"} checked={values["PRODUIT_ENTREE"] === 'true'} onChange={(event) => change("PRODUIT_ENTREE", String(event.target.checked))} />
          {"Produit en entrée"}
        </label>
        <label className="field">
          <span>{"Qté constatée"}</span>
          <input data-testid={"QTE_CONSTATEE"} value={values["QTE_CONSTATEE"] ?? ''} onChange={(event) => change("QTE_CONSTATEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté piquette constatée"}</span>
          <input data-testid={"QTE_PIQUETTE_CONSTATEE"} value={values["QTE_PIQUETTE_CONSTATEE"] ?? ''} onChange={(event) => change("QTE_PIQUETTE_CONSTATEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"LIBELLE_PRODUIT"} value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité"}</span>
          <input data-testid={"LIBELLE_UNITE_1"} value={values["LIBELLE_UNITE_1"] ?? ''} onChange={(event) => change("LIBELLE_UNITE_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Unité piquette"}</span>
          <input data-testid={"LIBELLE_UNITE_2"} value={values["LIBELLE_UNITE_2"] ?? ''} onChange={(event) => change("LIBELLE_UNITE_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté en stock"}</span>
          <input data-testid={"QTE_STOCK"} value={values["QTE_STOCK"] ?? ''} onChange={(event) => change("QTE_STOCK", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté piquette en stock"}</span>
          <input data-testid={"QTE_PIQUETTE_STOCK"} value={values["QTE_PIQUETTE_STOCK"] ?? ''} onChange={(event) => change("QTE_PIQUETTE_STOCK", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Manquant"}</span>
          <input data-testid={"MANQUANT_QTE"} value={values["MANQUANT_QTE"] ?? ''} onChange={(event) => change("MANQUANT_QTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Manquant piquette"}</span>
          <input data-testid={"MANQUANT_QTE_PIQUETTE"} value={values["MANQUANT_QTE_PIQUETTE"] ?? ''} onChange={(event) => change("MANQUANT_QTE_PIQUETTE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Sel"} checked={values["Sel"] === 'true'} onChange={(event) => change("Sel", String(event.target.checked))} />
          {"sel"}
        </label>
        <label className="field">
          <span>{"Degré en stock"}</span>
          <input data-testid={"DEGRE_STOCK"} value={values["DEGRE_STOCK"] ?? ''} onChange={(event) => change("DEGRE_STOCK", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool en stock"}</span>
          <input data-testid={"ALCOOL_STOCk"} value={values["ALCOOL_STOCk"] ?? ''} onChange={(event) => change("ALCOOL_STOCk", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool constaté"}</span>
          <input data-testid={"ALCOOL_CONSTATE"} value={values["ALCOOL_CONSTATE"] ?? ''} onChange={(event) => change("ALCOOL_CONSTATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool manquant"}</span>
          <input data-testid={"MANQUANT_ALCOOL"} value={values["MANQUANT_ALCOOL"] ?? ''} onChange={(event) => change("MANQUANT_ALCOOL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Impression"} checked={values["Int_Impression"] === 'true'} onChange={(event) => change("Int_Impression", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Année :"}</span>
          <input data-testid={"SaiAnnee"} value={values["SaiAnnee"] ?? ''} onChange={(event) => change("SaiAnnee", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mois :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Mois"} value={values["Cmb_Mois"] ?? ''} onChange={(event) => change("Cmb_Mois", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date de l'inventaire :"}</span>
          <input data-testid={"SaiDateHEURE"} value={values["SaiDateHEURE"] ?? ''} onChange={(event) => change("SaiDateHEURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date de début :"}</span>
          <input data-testid={"SaiDATE_DEBUT"} value={values["SaiDATE_DEBUT"] ?? ''} onChange={(event) => change("SaiDATE_DEBUT", event.target.value)} />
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
        <button type="button" data-testid={"BtnOK"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"BtnOK_ENTETE"} onClick={() => void commencerLaSaisie()}>
          {"Commencer la saisie"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
