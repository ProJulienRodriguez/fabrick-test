import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_RepartitionCaveGroupement (« Répartition Cave-groupement »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function RepartitionCaveGroupement() {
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

  async function aucun() {
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R1] si CMB_IDAPPORT_TYPE..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R2] si TableOccurrence(Table_tTabGroupement) = 0 → le message « Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R3] si monGroupement.bSel ET monGroupement.nIDTRANSPORTEURS < 1 ET nTypeRepartition = 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE] transporteur non affecté » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R4] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des tickets répartis et facturés. [sLibelle] Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R5] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET PAS (HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0) → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des répartitions. Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R6] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabApport_Alcool_Pur_A_Zero) > 0 → le message « Présence de tickets sans alcool puissance dans la répartition. » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R7] si bOk = Faux → le message « Aucun Groupement/Cave n'a été sélectionné » est affiché
    // À reprendre : appel Tous_Aucun
    setMessage("« Aucun » : à réaliser.");
  }

  async function tous() {
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R1] si CMB_IDAPPORT_TYPE..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R2] si TableOccurrence(Table_tTabGroupement) = 0 → le message « Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R3] si monGroupement.bSel ET monGroupement.nIDTRANSPORTEURS < 1 ET nTypeRepartition = 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE] transporteur non affecté » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R4] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des tickets répartis et facturés. [sLibelle] Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R5] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET PAS (HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0) → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des répartitions. Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R6] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabApport_Alcool_Pur_A_Zero) > 0 → le message « Présence de tickets sans alcool puissance dans la répartition. » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R7] si bOk = Faux → le message « Aucun Groupement/Cave n'a été sélectionné » est affiché
    // À reprendre : appel Tous_Aucun
    setMessage("« Tous » : à réaliser.");
  }

  async function valider() {
    // Règle d'origine : [Fen_RepartitionCaveGroupement/RAD_VALIDE/R1] si PAS FeuxTricolores.Controle_Feux(Vrai, Faux) → le traitement est interrompu
    // Règle d'origine : [Fen_RepartitionCaveGroupement/RAD_VALIDE/R2] si Dialogue("Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ?") = 2 → le message « Confirmez-Vous la génération des répartitions des Groupement(s)/Cave(s) sélectionnées ? » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/RAD_VALIDE/R3] si HErreurBlocage() = Vrai ET OuiNon("Le verrouillage des apports a échoué", "Un autre poste doit être en train de travailler sur les apports", "Voulez vous réessayer?") <> Oui → le message « Le verrouillage des apports a échoué Un autre poste doit être en train de travailler sur les apports Voulez vous réessayer? » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/RAD_VALIDE/R4] si MonGroupe:bSel ET Verifier_Groupe_Sans_FrAgri(MonGroupe, monRejetRepartition, nNiveauRejet) ET PAS Procedures_Globales_ClientX.ZRechercheAvecBlocage(APPORTS..Nom, APPORTS.IDAPPORTS..Nom, nIdApport) → le message « Répartition Cave/Groupement Opération annulée » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `Procedures_Globales_ClientX.ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Surcharge_WL/HEnregistre/R1] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // Règle d'origine : [clREJETSIMPORTS/RejetFin/R1] si TableauOccurrence(:ttabelements) > 0 → `monRejetRepartition:RejetFin` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : suppression APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : modification APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : création APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : création SYS_CompteurJDB (ligne ou valeurs à déterminer)
    // À reprendre : suppression SYS_CompteurJDB (ligne ou valeurs à déterminer)
    // À reprendre : création JOURNAL_DE_BORD (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : appel RAD_VALIDE
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail() {
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R1] si CMB_IDAPPORT_TYPE..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R2] si TableOccurrence(Table_tTabGroupement) = 0 → le message « Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R3] si monGroupement.bSel ET monGroupement.nIDTRANSPORTEURS < 1 ET nTypeRepartition = 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE] transporteur non affecté » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R4] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des tickets répartis et facturés. [sLibelle] Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R5] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET PAS (HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0) → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des répartitions. Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R6] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabApport_Alcool_Pur_A_Zero) > 0 → le message « Présence de tickets sans alcool puissance dans la répartition. » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R7] si bOk = Faux → le message « Aucun Groupement/Cave n'a été sélectionné » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R1] si CMB_IDAPPORT_TYPE..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R2] si TableOccurrence(Table_tTabGroupement) = 0 → le message « Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R3] si monGroupement.bSel ET monGroupement.nIDTRANSPORTEURS < 1 ET nTypeRepartition = 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE] transporteur non affecté » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R4] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des tickets répartis et facturés. [sLibelle] Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R5] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET PAS (HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0) → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des répartitions. Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R6] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabApport_Alcool_Pur_A_Zero) > 0 → le message « Présence de tickets sans alcool puissance dans la répartition. » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R7] si bOk = Faux → le message « Aucun Groupement/Cave n'a été sélectionné » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R1] si CMB_IDAPPORT_TYPE..ValeurMémorisée < 1 → le message « Type d'apport non sélectionné » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R2] si TableOccurrence(Table_tTabGroupement) = 0 → le message « Aucuns ticket valide sur un Groupement/Cave pour réaliser une répartition » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R3] si monGroupement.bSel ET monGroupement.nIDTRANSPORTEURS < 1 ET nTypeRepartition = 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE] transporteur non affecté » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R4] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0 → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des tickets répartis et facturés. [sLibelle] Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R5] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabID_REPARTION) > 0 ET PAS (HNbEnr(sdAPPORTS_REPARTIS_DEJA_FACTURES) > 0) → le message « Site : '[monGroupement.sLIBELLE_SITES_DISTILLERIES]' Groupement/Cave : '[monGroupement.sRAISON_SOCIALE]' inclue des apports ayant déjà généré des répartitions. Ces répartitions seront annulées » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R6] si monGroupement.bSel ET TableauOccurrence(monGroupement.tTabApport_Alcool_Pur_A_Zero) > 0 → le message « Présence de tickets sans alcool puissance dans la répartition. » est affiché
    // Règle d'origine : [Fen_RepartitionCaveGroupement/controles_champs/R7] si bOk = Faux → le message « Aucun Groupement/Cave n'a été sélectionné » est affiché
    // À reprendre : appel controles_champs
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_RepartitionCaveGroupement"}>
      <h1>{"Répartition Cave-groupement"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Type d'apport:"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_IDAPPORT_TYPE"} value={values["CMB_IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("CMB_IDAPPORT_TYPE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Site"}</span>
          <input data-testid={"sLIBELLE_SITES_DISTILLERIES"} value={values["sLIBELLE_SITES_DISTILLERIES"] ?? ''} onChange={(event) => change("sLIBELLE_SITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Groupement/Cave"}</span>
          <input data-testid={"sRAISON_SOCIALE"} value={values["sRAISON_SOCIALE"] ?? ''} onChange={(event) => change("sRAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Sel"} checked={values["Sel"] === 'true'} onChange={(event) => change("Sel", String(event.target.checked))} />
          {"Sel"}
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDTRANSPORTEURS"} value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Nbr Membres"}</span>
          <input data-testid={"nNbre_Membre"} value={values["nNbre_Membre"] ?? ''} onChange={(event) => change("nNbre_Membre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nbr Apports"}</span>
          <input data-testid={"nNbre_Apport"} value={values["nNbre_Apport"] ?? ''} onChange={(event) => change("nNbre_Apport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CleUnique"}</span>
          <input data-testid={"CleUnique"} value={values["CleUnique"] ?? ''} onChange={(event) => change("CleUnique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Transporteur :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Transporteur"} value={values["Cmb_Transporteur"] ?? ''} onChange={(event) => change("Cmb_Transporteur", event.target.value)}>
            <option value="">—</option>
          </select>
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
        <button type="button" data-testid={"Btn_Aucun"} onClick={() => void aucun()}>
          {"Aucun"}
        </button>
        <button type="button" data-testid={"Btn_Tous"} onClick={() => void tous()}>
          {"Tous"}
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
