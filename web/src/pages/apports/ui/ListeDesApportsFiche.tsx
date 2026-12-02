import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche apport (« Fiche apport »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesApportsFiche() {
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
    // Règle d'origine : [APP-R10] si gclFiche:sRenvoyerModeFenetre() ~~ "creation" ET Gauche(SAI_Date, 6) <> Gauche(gDate, 6) → le message « Le mois et l'année de l'apport ne correspond au mois et année en cours » est affiché
    // Règle d'origine : [APP-R11] si renvoi_periode_apport_valide(SCMB_Type.Combo_MC, sai_date) = Faux → le message « Date d'apport en dehors des périodes paramétrées dans le type d'apport » est affiché
    // Règle d'origine : [APP-R12] si bapportsolide ET PAS (Poids brut - Tare = Poids net) → le message « Incohérence dans les poids saisis » est affiché
    // Règle d'origine : [APP-R13] si SCMB_Produit > 0 ET (Autres fluides <> "V" OU CMB_TypeVin > 0) ET CMB_ZoneViti > 0 ET fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:TRIER(sTri) ET fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.degobl..nom) ET Degré = 0 → le message « Degré obligatoire ! » est affiché
    // Règle d'origine : [APP-R14] si SCMB_Produit > 0 ET (Autres fluides <> "V" OU CMB_TypeVin > 0) ET CMB_ZoneViti > 0 ET fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:TRIER(sTri) ET PAS (fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.degobl..nom) ET Degré = 0) ET Degré > 0 ET (Degré < fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.degmini..nom) OU 0 < fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:Get_Valeur_Rubrique(APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN.DEGmaxI..nom) < Degré) → le message « Le degré doit être [sMessage] » est affiché
    // Règle d'origine : [APP-R15] si SCMB_Produit > 0 ET (Autres fluides <> "V" OU CMB_TypeVin > 0) ET CMB_ZoneViti > 0 ET PAS (fic_APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN_feuxTri:TRIER(sTri)) → le message « Produit non autorisé » est affiché
    // Règle d'origine : [APP-R16] si Combo_ApporteursCode <= 0 → le message « Apporteur obligatoire » est affiché
    // Règle d'origine : [APP-R17] si monEnrApportType.SANSCONTRAT = 0 ET SCMB_Contrat = 0 → le message « Contrat obligatoire » est affiché
    // Règle d'origine : [APP-R18] si monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET PAS Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux) → le message « Contrat bloqué par un autre poste. le libérer pour valider l'enregistrement. » est affiché
    // Règle d'origine : [APP-R19] si monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux) ET nOkVol = 2 → le message « Volume maximum du contrat dépassé. Volume apporté : [rVolApporte] Volume contrat [rVolMaxcontrat] » est affiché
    // Règle d'origine : [APP-R20] si monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux) ET nOkAlc = 2 → le message « Alcool maximum du contrat dépassé! » est affiché
    // Règle d'origine : [APP-R21] si monEnrApportType.SANSCONTRAT = 0 ET PAS (SCMB_Contrat = 0) ET Bloque_Enregistrement(CONTRAT.Nom, monEnrContrat.IDCONTRAT, Faux, Faux) ET (bDegOlb OU Degré > 0) ET (Degré < rDegMinContrat OU 0 < rDegMaxContrat < Degré) → le message « D'après le contrat, le degré doit être [sMessage] » est affiché
    // Règle d'origine : [APP-R22] si CMB_ZoneViti = 0 → le message « Zone obligatoire » est affiché
    // Règle d'origine : [APP-R23] si SCMB_Transporteur = 0 → le message « Transporteur obligatoire » est affiché
    // Règle d'origine : [APP-R24] si SCMB_Produit = 0 → le message « Produit obligatoire » est affiché
    // Règle d'origine : [APP-R25] si N° d'accompagnement = 0 → le message « N° document d'accompagnement obligatoire » est affiché
    // Règle d'origine : [APP-R26] si bApportSolide ET Poids net <= 0 → le message « Poids net obligatoire » est affiché
    // Règle d'origine : [APP-R27] si PAS (bApportSolide) ET Volume <= 0 → le message « Volume obligatoire » est affiché
    // Règle d'origine : [APP-R28] si gclFiche:sRenvoyerModeFenetre() ~~ "creation" ET N° d'apport > 0 ET Renvoie_NumTicket_Existe(N° d'apport, SCMB_Site, Variables.nCampagneEnCours) → le message « N° de ticket : [N° d'apport] déjà existant pour le site : [SCMB_Site.Combo_MC..ValeurAffichée] sur la campagne : [Variables.nCampagneEnCours] » est affiché
    // Règle d'origine : [COM-R33] si PAS htrouve(sdreq) OU HEnDehors(sdreq) → `renvoi_periode_apport_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R34] si PAS (PAS htrouve(sdreq) OU HEnDehors(sdreq)) ET DateValide(ddatedebut) ET ddate < ddatedebut → `renvoi_periode_apport_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R35] si PAS (PAS htrouve(sdreq) OU HEnDehors(sdreq)) ET DateValide(ddatefin) ET ddate > ddatefin → `renvoi_periode_apport_valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R9] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R10] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue info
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
    // Règle d'origine : [COM-R9] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R10] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R19] si :m_nNumEnr = 0 ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R20] si :m_nNumEnr = hNumEnrInvalide → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R21] si {:m_sNomFichier, indfichier}..Type = hFichierNormal ET :m_nNumEnr = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R22] si PAS ({:m_sNomFichier, indfichier}..Type = hFichierNormal) ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue info
    // À reprendre : appel Modifier
    setMessage("« Modifier (Ctrl+M) » : à réaliser.");
  }

  return (
    <Dialogue titre={"Fiche apport"} onFermer={fermer} actions={null}>
    <section className="screen" data-page={"liste-des-apports-fiche"}>
      <h1>{"Fiche apport"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Site d'apport"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type d'apport"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Contrat"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Produit"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* N° d'apport"}</span>
          <input value={values["SAI_NUM_ApportNumerique"] ?? ''} onChange={(event) => change("SAI_NUM_ApportNumerique", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input value={values["SAI_DATE"] ?? ''} onChange={(event) => change("SAI_DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* N° d'accompagnement"}</span>
          <input value={values["SAI_NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("SAI_NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° empreinte arrivée"}</span>
          <input value={values["NUEMPA"] ?? ''} onChange={(event) => change("NUEMPA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids brut"}</span>
          <input value={values["SAI_POIDSBRUT"] ?? ''} onChange={(event) => change("SAI_POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tare"}</span>
          <input value={values["SAI_TARE"] ?? ''} onChange={(event) => change("SAI_TARE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Poids Net"}</span>
          <input value={values["SAI_POIDSNET"] ?? ''} onChange={(event) => change("SAI_POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Volume"}</span>
          <input value={values["SAI_VOLUME"] ?? ''} onChange={(event) => change("SAI_VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input value={values["SAI_DEGRE"] ?? ''} onChange={(event) => change("SAI_DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur"}</span>
          <input value={values["SAI_ALCP"] ?? ''} onChange={(event) => change("SAI_ALCP", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_FLAGANALYSE"] === 'true'} onChange={(event) => change("INT_FLAGANALYSE", String(event.target.checked))} />
          {"Analyse faite"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_ADHERENT"] === 'true'} onChange={(event) => change("INT_ADHERENT", String(event.target.checked))} />
          {"Adhérent"}
        </label>
        <label className="field">
          <span>{"*Type de produit :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_TypeMLV"] ?? ''} onChange={(event) => change("SEL_TypeMLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Distillerie Apporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["CMB_SiteApporteur"] ?? ''} onChange={(event) => change("CMB_SiteApporteur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"départ"}</span>
          <input value={values["NUEMPD"] ?? ''} onChange={(event) => change("NUEMPD", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de vin"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["CMB_TypeVin"] ?? ''} onChange={(event) => change("CMB_TypeVin", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"*Zone"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["CMB_ZoneViti"] ?? ''} onChange={(event) => change("CMB_ZoneViti", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          <input value={values["COL_LIBELLE_ZONEVITI"] ?? ''} onChange={(event) => change("COL_LIBELLE_ZONEVITI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type vin"}</span>
          <input value={values["COL_LIBELLE_TYPEVIN"] ?? ''} onChange={(event) => change("COL_LIBELLE_TYPEVIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input value={values["COL_LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("COL_LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° max"}</span>
          <input value={values["COL_DEGMAXI"] ?? ''} onChange={(event) => change("COL_DEGMAXI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° min"}</span>
          <input value={values["COL_DEGMINI"] ?? ''} onChange={(event) => change("COL_DEGMINI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type M L V"}</span>
          <input value={values["TypeMLV"] ?? ''} onChange={(event) => change("TypeMLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"COL_IDZONE_VITICOLE"}</span>
          <input value={values["COL_IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("COL_IDZONE_VITICOLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTYPEVIN"}</span>
          <input value={values["COL_IDTYPEVIN"] ?? ''} onChange={(event) => change("COL_IDTYPEVIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de PRODUITS"}</span>
          <input value={values["COL_IDPRODUITS"] ?? ''} onChange={(event) => change("COL_IDPRODUITS", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["COL_DEGOBL"] === 'true'} onChange={(event) => change("COL_DEGOBL", String(event.target.checked))} />
          {"D° obl."}
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Transporteur"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("INT_TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"Transport adhérent"}
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Produit de paiement"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lieu de l'acquit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_BureauAccompagnement"] ?? ''} onChange={(event) => change("Combo_BureauAccompagnement", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={values["FLAGFACTURETRANSPORTEUR"] === 'true'} onChange={(event) => change("FLAGFACTURETRANSPORTEUR", String(event.target.checked))} />
          {"FLAGFACTURETRANSPORTEUR"}
        </label>
        <label className="field">
          <span>{"N° facture"}</span>
          <input value={values["NUMFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("NUMFACTURETRANSPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date facture"}</span>
          <input value={values["DATEFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("DATEFACTURETRANSPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Apporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_ApporteursCode"] ?? ''} onChange={(event) => change("Combo_ApporteursCode", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Apporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_ApporteursRaisonSociale"] ?? ''} onChange={(event) => change("Combo_ApporteursRaisonSociale", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N°théo."}</span>
          <input value={values["SAI_NUM_ApportNumerique_THEO"] ?? ''} onChange={(event) => change("SAI_NUM_ApportNumerique_THEO", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observation"}</span>
          <input value={values["OBSERVATION"] ?? ''} onChange={(event) => change("OBSERVATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré Analysé"}</span>
          <input value={values["SAI_DEGREA"] ?? ''} onChange={(event) => change("SAI_DEGREA", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_FLAGCONTRATTERMINE"] === 'true'} onChange={(event) => change("INT_FLAGCONTRATTERMINE", String(event.target.checked))} />
          {"A ne renseigner que sur le dernier apport du contrat"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["FLAG_FICTIF"] === 'true'} onChange={(event) => change("FLAG_FICTIF", String(event.target.checked))} />
          {"FLAG_FICTIF"}
        </label>
        <label className="field">
          <span>{"Numéro de répartition"}</span>
          <input value={values["ID_REPARTION"] ?? ''} onChange={(event) => change("ID_REPARTION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"FicheMere_DateMaj"}</span>
          <input value={values["FicheMere_DateMaj"] ?? ''} onChange={(event) => change("FicheMere_DateMaj", event.target.value)} />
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
        <button type="button" onClick={() => void btnDetail()}>
          {"Détail des messages"}
        </button>
        <button type="button" onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" onClick={() => void premier()}>
          {"Premier"}
        </button>
        <button type="button" onClick={() => void precedent()}>
          {"Precedent"}
        </button>
        <button type="button" onClick={() => void imprimer()}>
          {"Imprimer"}
        </button>
        <button type="button" onClick={() => void suivant()}>
          {"Suivant"}
        </button>
        <button type="button" onClick={() => void dernier()}>
          {"Dernier"}
        </button>
        <button type="button" onClick={() => void nouveauIns()}>
          {"Nouveau (Ins.)"}
        </button>
        <button type="button" onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" onClick={() => void okF5()}>
          {"OK (F5)"}
        </button>
        <button type="button" onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
    </Dialogue>
  );
}
