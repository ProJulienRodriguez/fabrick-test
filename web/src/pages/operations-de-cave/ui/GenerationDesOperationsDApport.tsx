import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_Generation_Operation_Apport_sur_Apport (« Génération des opérations d'apport »), lot L2 — Opérations de cave.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function GenerationDesOperationsDApport() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function selectionSurTypeDApport() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_APPORT_TYPE_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    navigate("liste-des-types-d-apport");
  }

  async function annulerLaSelection() {
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R1] si DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R2] si PAS (Sel_TypeMLV DANS ("M", "L", "V", "S;F")) → le message « Type Marc/Lie/Vin/Autres non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R3] si ListeSelect(IDSITES_DISTILLERIES) < 1 → le message « Site non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R4] si bVisuOK ET tTabOperations..Occurrence = 0 → le message « Aucune opération à générer » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R5] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les opérations sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R6] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence d'opérations en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R7] si PAS (bVisuOK) → le message « Visualisation des opérations d'apport non lancée » est affiché
    // À reprendre : appel Affiche_Operations
    // À reprendre : appel controles_champs
    setMessage("« Annuler la sélection » : à réaliser.");
  }

  async function visualiser() {
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R1] si DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R2] si PAS (Sel_TypeMLV DANS ("M", "L", "V", "S;F")) → le message « Type Marc/Lie/Vin/Autres non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R3] si ListeSelect(IDSITES_DISTILLERIES) < 1 → le message « Site non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R4] si bVisuOK ET tTabOperations..Occurrence = 0 → le message « Aucune opération à générer » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R5] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les opérations sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R6] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence d'opérations en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R7] si PAS (bVisuOK) → le message « Visualisation des opérations d'apport non lancée » est affiché
    // À reprendre : appel FeuxTricolores.Purger_Elements
    // À reprendre : appel RAD_AFFICHE
    setMessage("« Visualiser » : à réaliser.");
  }

  async function bouton() {
    setMessage("« Bouton » : à réaliser.");
  }

  async function bouton2() {
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/Btn_Ajout_Apport.Clic/R1] si table_apports[nIndexLigne].ESTINACTIF = Vrai → le message « Apports Le produit de l'apport sélectionné est inactif. La ligne est ignorée. » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R1] si DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R2] si PAS (Sel_TypeMLV DANS ("M", "L", "V", "S;F")) → le message « Type Marc/Lie/Vin/Autres non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R3] si ListeSelect(IDSITES_DISTILLERIES) < 1 → le message « Site non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R4] si bVisuOK ET tTabOperations..Occurrence = 0 → le message « Aucune opération à générer » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R5] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les opérations sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R6] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence d'opérations en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R7] si PAS (bVisuOK) → le message « Visualisation des opérations d'apport non lancée » est affiché
    // À reprendre : dialogue erreur
    // À reprendre : appel Composant_Jauge.Jauge_Ouvre
    // À reprendre : appel Composant_Jauge.Jauge_Avance
    // À reprendre : appel erreur
    // À reprendre : appel DateHeure_Vers_Chaine
    // À reprendre : appel Composant_Jauge.Jauge_Ferme
    // À reprendre : appel Affiche_Operations
    setMessage("« Bouton » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/RAD_VALIDE/R1] si Dialogue("Confirmez-vous la génération des opérations d'apports ?") = 2 → le message « Confirmez-vous la génération des opérations d'apports ? » est affiché
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue Info
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R1] si DateValide(Sai_Date_Generation) = Faux → le message « Date de génération non sélectionnée » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R2] si PAS (Sel_TypeMLV DANS ("M", "L", "V", "S;F")) → le message « Type Marc/Lie/Vin/Autres non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R3] si ListeSelect(IDSITES_DISTILLERIES) < 1 → le message « Site non sélectionné » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R4] si bVisuOK ET tTabOperations..Occurrence = 0 → le message « Aucune opération à générer » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R5] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1 → le message « Toutes les opérations sont en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R6] si bVisuOK ET PAS (tTabOperations..Occurrence = 0) ET TableCherche(COL_ValEtat, 2) > 0 ET PAS (TableCherche(COL_ValEtat, 0) < 1 ET TableCherche(COL_ValEtat, 1) < 1) → le message « Présence d'opérations en erreur » est affiché
    // Règle d'origine : [Fen_Generation_Operation_Apport_sur_Apport/controles_champs/R7] si PAS (bVisuOK) → le message « Visualisation des opérations d'apport non lancée » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_Generation_Operation_Apport_sur_Apport"}>
      <h1>{"Génération des opérations d'apport"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel"} value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"ValEtat"}</span>
          <input data-testid={"COL_ValEtat"} value={values["COL_ValEtat"] ?? ''} onChange={(event) => change("COL_ValEtat", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IndexTableau"}</span>
          <input data-testid={"IndexTableau"} value={values["IndexTableau"] ?? ''} onChange={(event) => change("IndexTableau", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDOPERATIONS_LIGNES"}</span>
          <input data-testid={"IDOPERATIONS_LIGNES"} value={values["IDOPERATIONS_LIGNES"] ?? ''} onChange={(event) => change("IDOPERATIONS_LIGNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"Site"} value={values["Site"] ?? ''} onChange={(event) => change("Site", event.target.value)} />
        </label>
        <label className="field">
          <span>{"QTE"}</span>
          <input data-testid={"Produit"} value={values["Produit"] ?? ''} onChange={(event) => change("Produit", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté"}</span>
          <input data-testid={"QTE"} value={values["QTE"] ?? ''} onChange={(event) => change("QTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool puissance"}</span>
          <input data-testid={"ALCOOL_PUISSANCE"} value={values["ALCOOL_PUISSANCE"] ?? ''} onChange={(event) => change("ALCOOL_PUISSANCE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° opération temporaire"}</span>
          <input data-testid={"NUM_OPERATION"} value={values["NUM_OPERATION"] ?? ''} onChange={(event) => change("NUM_OPERATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"Lib_OP"} value={values["Lib_OP"] ?? ''} onChange={(event) => change("Lib_OP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date de génération :"}</span>
          <input data-testid={"Sai_Date_Generation"} value={values["Sai_Date_Generation"] ?? ''} onChange={(event) => change("Sai_Date_Generation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apports du :"}</span>
          <input data-testid={"Sai_Du"} value={values["Sai_Du"] ?? ''} onChange={(event) => change("Sai_Du", event.target.value)} />
        </label>
        <label className="field">
          <span>{"au :"}</span>
          <input data-testid={"Sai_Au"} value={values["Sai_Au"] ?? ''} onChange={(event) => change("Sai_Au", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de APPORTS"}</span>
          <input data-testid={"IDAPPORTS"} value={values["IDAPPORTS"] ?? ''} onChange={(event) => change("IDAPPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site"}</span>
          <input data-testid={"LIBELLE_SITEDISTI"} value={values["LIBELLE_SITEDISTI"] ?? ''} onChange={(event) => change("LIBELLE_SITEDISTI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE"} value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° apport"}</span>
          <input data-testid={"NUM_APPORT"} value={values["NUM_APPORT"] ?? ''} onChange={(event) => change("NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apport"}</span>
          <input data-testid={"LIBELLE_APPORTTYPE"} value={values["LIBELLE_APPORTTYPE"] ?? ''} onChange={(event) => change("LIBELLE_APPORTTYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone viti"}</span>
          <input data-testid={"LIBELLE_ZONE"} value={values["LIBELLE_ZONE"] ?? ''} onChange={(event) => change("LIBELLE_ZONE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE_PRODUIT"} value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type vin"}</span>
          <input data-testid={"LIBELLE_TYPEVIN"} value={values["LIBELLE_TYPEVIN"] ?? ''} onChange={(event) => change("LIBELLE_TYPEVIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type M L V A"}</span>
          <input data-testid={"TYPEMLV"} value={values["TYPEMLV"] ?? ''} onChange={(event) => change("TYPEMLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net"}</span>
          <input data-testid={"POIDSNET"} value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"DEGRE"} value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur"}</span>
          <input data-testid={"ALCP"} value={values["ALCP"] ?? ''} onChange={(event) => change("ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids brut"}</span>
          <input data-testid={"POIDSBRUT"} value={values["POIDSBRUT"] ?? ''} onChange={(event) => change("POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tare"}</span>
          <input data-testid={"TARE"} value={values["TARE"] ?? ''} onChange={(event) => change("TARE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré Analyse"}</span>
          <input data-testid={"DEGREA"} value={values["DEGREA"] ?? ''} onChange={(event) => change("DEGREA", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"TRANSPORT_ADHERENT"} checked={values["TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"Transport adhérent"}
        </label>
        <label className="field">
          <span>{"Numéro d'accompagnement"}</span>
          <input data-testid={"NUM_DOC_ACCOMPAGNEMENT"} value={values["NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Départ"}</span>
          <input data-testid={"NUEMPD"} value={values["NUEMPD"] ?? ''} onChange={(event) => change("NUEMPD", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Arrivé"}</span>
          <input data-testid={"NUEMPA"} value={values["NUEMPA"] ?? ''} onChange={(event) => change("NUEMPA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          <input data-testid={"RAISON_SOCIALE_COURTIER"} value={values["RAISON_SOCIALE_COURTIER"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_COURTIER", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Net réservé AF"}</span>
          <input data-testid={"NETRAF"} value={values["NETRAF"] ?? ''} onChange={(event) => change("NETRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur réservé AF"}</span>
          <input data-testid={"ALCRAF"} value={values["ALCRAF"] ?? ''} onChange={(event) => change("ALCRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Net livré AF"}</span>
          <input data-testid={"NETLAF"} value={values["NETLAF"] ?? ''} onChange={(event) => change("NETLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur livré AF"}</span>
          <input data-testid={"ALCLAF"} value={values["ALCLAF"] ?? ''} onChange={(event) => change("ALCLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Facturé ou soldé (Numéro Facture)"}</span>
          <input data-testid={"FLFACTURE"} value={values["FLFACTURE"] ?? ''} onChange={(event) => change("FLFACTURE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGANALYSE"} checked={values["FLAGANALYSE"] === 'true'} onChange={(event) => change("FLAGANALYSE", String(event.target.checked))} />
          {"Analyse O/N"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGAPPORTANNULE"} checked={values["FLAGAPPORTANNULE"] === 'true'} onChange={(event) => change("FLAGAPPORTANNULE", String(event.target.checked))} />
          {"Apport annulé"}
        </label>
        <label className="field">
          <span>{"N° apport annulé"}</span>
          <input data-testid={"NUM_APPORTANNULE"} value={values["NUM_APPORTANNULE"] ?? ''} onChange={(event) => change("NUM_APPORTANNULE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date annulation apport"}</span>
          <input data-testid={"DATEANNULATION"} value={values["DATEANNULATION"] ?? ''} onChange={(event) => change("DATEANNULATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Marcs"}</span>
          <input data-testid={"POIDSNETM"} value={values["POIDSNETM"] ?? ''} onChange={(event) => change("POIDSNETM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Autres Solides"}</span>
          <input data-testid={"POIDSNETS"} value={values["POIDSNETS"] ?? ''} onChange={(event) => change("POIDSNETS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Lies"}</span>
          <input data-testid={"VOLUMEL"} value={values["VOLUMEL"] ?? ''} onChange={(event) => change("VOLUMEL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Vins"}</span>
          <input data-testid={"VOLUMEV"} value={values["VOLUMEV"] ?? ''} onChange={(event) => change("VOLUMEV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Autres Fluides"}</span>
          <input data-testid={"VOLUMEF"} value={values["VOLUMEF"] ?? ''} onChange={(event) => change("VOLUMEF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Marcs"}</span>
          <input data-testid={"ALCPM"} value={values["ALCPM"] ?? ''} onChange={(event) => change("ALCPM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Lies"}</span>
          <input data-testid={"ALCPL"} value={values["ALCPL"] ?? ''} onChange={(event) => change("ALCPL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Vins"}</span>
          <input data-testid={"ALCPV"} value={values["ALCPV"] ?? ''} onChange={(event) => change("ALCPV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Fluides"}</span>
          <input data-testid={"ALCPF"} value={values["ALCPF"] ?? ''} onChange={(event) => change("ALCPF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Solides"}</span>
          <input data-testid={"ALCPS"} value={values["ALCPS"] ?? ''} onChange={(event) => change("ALCPS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDZONE_VITICOLE"}</span>
          <input data-testid={"IDZONE_VITICOLE"} value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTYPEVIN"}</span>
          <input data-testid={"IDTYPEVIN"} value={values["IDTYPEVIN"] ?? ''} onChange={(event) => change("IDTYPEVIN", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAG_FICTIF"} checked={values["FLAG_FICTIF"] === 'true'} onChange={(event) => change("FLAG_FICTIF", String(event.target.checked))} />
          {"Apport fictif"}
        </label>
        <label className="field">
          <span>{"IDAPPORT_TYPE"}</span>
          <input data-testid={"IDAPPORT_TYPE"} value={values["IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("IDAPPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPRODUITS"}</span>
          <input data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSITES_DISTILLERIES"}</span>
          <input data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSOUS_ENTREPOSITAIRES"}</span>
          <input data-testid={"IDSOUS_ENTREPOSITAIRES"} value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTRANSPORTEURS"}</span>
          <input data-testid={"IDTRANSPORTEURS"} value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"TRANSPORTEUR"} value={values["TRANSPORTEUR"] ?? ''} onChange={(event) => change("TRANSPORTEUR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N° répartition"}</span>
          <input data-testid={"ID_REPARTION"} value={values["ID_REPARTION"] ?? ''} onChange={(event) => change("ID_REPARTION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit de paiement"}</span>
          <input data-testid={"LIBELLE_PDT_PAIEMENT"} value={values["LIBELLE_PDT_PAIEMENT"] ?? ''} onChange={(event) => change("LIBELLE_PDT_PAIEMENT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Flag"} checked={values["Flag"] === 'true'} onChange={(event) => change("Flag", String(event.target.checked))} />
          {"Flag"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ESTINACTIF"} checked={values["ESTINACTIF"] === 'true'} onChange={(event) => change("ESTINACTIF", String(event.target.checked))} />
          {"Inactif"}
        </label>
        <label className="field">
          <span>{"Site apporteur :"}</span>
          <input data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_TypeMLV"} value={values["Sel_TypeMLV"] ?? ''} onChange={(event) => change("Sel_TypeMLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Une_Entree_Par_Apport"} checked={values["Int_Une_Entree_Par_Apport"] === 'true'} onChange={(event) => change("Int_Une_Entree_Par_Apport", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_DateGenerationSurApport"} checked={values["Int_DateGenerationSurApport"] === 'true'} onChange={(event) => change("Int_DateGenerationSurApport", String(event.target.checked))} />
          {"Interrupteur"}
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
        <button type="button" data-testid={"BTN_Selection"} onClick={() => void selectionSurTypeDApport()}>
          {"Sélection sur type d'apport"}
        </button>
        <button type="button" data-testid={"Btn_Annuler_Selection"} onClick={() => void annulerLaSelection()}>
          {"Annuler la sélection"}
        </button>
        <button type="button" data-testid={"Btn_Voir"} onClick={() => void visualiser()}>
          {"Visualiser"}
        </button>
        <button type="button" data-testid={"BTN_Etat"} onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"Btn_Ajout_Apport"} onClick={() => void bouton2()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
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
