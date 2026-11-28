import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { contratGateway } from '../../../entities/contrat';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FEN_RecapApports (« Récapitulatif des apports »), lot L15 — Apports.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function RecapitulatifDesApports() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const contrat = useGateway(contratGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/contrat", () => contrat.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function filtrer() {
    // À reprendre : appel monFiltre:bFiltreActif
    navigate("filtre-apports");
  }

  async function imprimerCtrlP() {
    setMessage("« Imprimer (Ctrl+P) » : à réaliser.");
  }

  async function valider() {
    // À reprendre : appel RAD_VALIDE
    setMessage("« Valider » : à réaliser.");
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
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FEN_RecapApports"}>
      <h1>{"Récapitulatif des apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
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
          <span>{"IDZONE_VITICOLE"}</span>
          <input data-testid={"IDZONE_VITICOLE"} value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apport"}</span>
          <input data-testid={"LibTypeApport"} value={values["LibTypeApport"] ?? ''} onChange={(event) => change("LibTypeApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          <input data-testid={"LibZoneViti"} value={values["LibZoneViti"] ?? ''} onChange={(event) => change("LibZoneViti", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CodeApporteur"} value={values["CodeApporteur"] ?? ''} onChange={(event) => change("CodeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input data-testid={"RaisonSocialeApporteur"} value={values["RaisonSocialeApporteur"] ?? ''} onChange={(event) => change("RaisonSocialeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CampagneApport"} value={values["CampagneApport"] ?? ''} onChange={(event) => change("CampagneApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids net Marcs"}</span>
          <input data-testid={"POIDSNET_M"} value={values["POIDSNET_M"] ?? ''} onChange={(event) => change("POIDSNET_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool Marc"}</span>
          <input data-testid={"ALCP_M"} value={values["ALCP_M"] ?? ''} onChange={(event) => change("ALCP_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume lies"}</span>
          <input data-testid={"VOLUME_L"} value={values["VOLUME_L"] ?? ''} onChange={(event) => change("VOLUME_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool lies"}</span>
          <input data-testid={"ALCP_L"} value={values["ALCP_L"] ?? ''} onChange={(event) => change("ALCP_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Vin"}</span>
          <input data-testid={"VOLUME_V"} value={values["VOLUME_V"] ?? ''} onChange={(event) => change("VOLUME_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool Vin"}</span>
          <input data-testid={"ALCP_V"} value={values["ALCP_V"] ?? ''} onChange={(event) => change("ALCP_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume autres (fluides)"}</span>
          <input data-testid={"VOLUME_F"} value={values["VOLUME_F"] ?? ''} onChange={(event) => change("VOLUME_F", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool autres (fluides)"}</span>
          <input data-testid={"ALCP_F"} value={values["ALCP_F"] ?? ''} onChange={(event) => change("ALCP_F", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids autres (solides)"}</span>
          <input data-testid={"POIDSNET_S"} value={values["POIDSNET_S"] ?? ''} onChange={(event) => change("POIDSNET_S", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool autres (solides)"}</span>
          <input data-testid={"ALCP_S"} value={values["ALCP_S"] ?? ''} onChange={(event) => change("ALCP_S", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nombre"}</span>
          <input data-testid={"NB_APPORTS"} value={values["NB_APPORTS"] ?? ''} onChange={(event) => change("NB_APPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool total"}</span>
          <input data-testid={"ALC_P"} value={values["ALC_P"] ?? ''} onChange={(event) => change("ALC_P", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume total"}</span>
          <input data-testid={"VolumeTotal"} value={values["VolumeTotal"] ?? ''} onChange={(event) => change("VolumeTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids total"}</span>
          <input data-testid={"POIDSNETTotal"} value={values["POIDSNETTotal"] ?? ''} onChange={(event) => change("POIDSNETTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Marcs"}</span>
          <input data-testid={"DEGMoyenM"} value={values["DEGMoyenM"] ?? ''} onChange={(event) => change("DEGMoyenM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Lies"}</span>
          <input data-testid={"DEGMoyenL"} value={values["DEGMoyenL"] ?? ''} onChange={(event) => change("DEGMoyenL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Vins"}</span>
          <input data-testid={"DEGMoyenV"} value={values["DEGMoyenV"] ?? ''} onChange={(event) => change("DEGMoyenV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° autres fluides"}</span>
          <input data-testid={"DEGMoyenF"} value={values["DEGMoyenF"] ?? ''} onChange={(event) => change("DEGMoyenF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° autres solides"}</span>
          <input data-testid={"DEGMoyenS"} value={values["DEGMoyenS"] ?? ''} onChange={(event) => change("DEGMoyenS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Moyen total"}</span>
          <input data-testid={"DEGMoyenTotal"} value={values["DEGMoyenTotal"] ?? ''} onChange={(event) => change("DEGMoyenTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          <input data-testid={"Raison_socialeCourtier"} value={values["Raison_socialeCourtier"] ?? ''} onChange={(event) => change("Raison_socialeCourtier", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume DR"}</span>
          <input data-testid={"Volume_DR"} value={values["Volume_DR"] ?? ''} onChange={(event) => change("Volume_DR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Rdt kg/hl"}</span>
          <input data-testid={"RENDEMENT_KG_HL"} value={values["RENDEMENT_KG_HL"] ?? ''} onChange={(event) => change("RENDEMENT_KG_HL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"% lies"}</span>
          <input data-testid={"PRCT_LIES"} value={values["PRCT_LIES"] ?? ''} onChange={(event) => change("PRCT_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool SV8"}</span>
          <input data-testid={"VolSV8"} value={values["VolSV8"] ?? ''} onChange={(event) => change("VolSV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. Alcool - SV8"}</span>
          <input data-testid={"ALCP_SV8"} value={values["ALCP_SV8"] ?? ''} onChange={(event) => change("ALCP_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Parts"}</span>
          <input data-testid={"COL_Parts"} value={values["COL_Parts"] ?? ''} onChange={(event) => change("COL_Parts", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. Obtenu"}</span>
          <input data-testid={"AlcObtenu"} value={values["AlcObtenu"] ?? ''} onChange={(event) => change("AlcObtenu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. obtenu - SV8"}</span>
          <input data-testid={"AlcObtenu_SV8"} value={values["AlcObtenu_SV8"] ?? ''} onChange={(event) => change("AlcObtenu_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Disti. Apporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COL_SiteApporteur"} value={values["COL_SiteApporteur"] ?? ''} onChange={(event) => change("COL_SiteApporteur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Volume lies ligne 16"}</span>
          <input data-testid={"VOLUME_LIES"} value={values["VOLUME_LIES"] ?? ''} onChange={(event) => change("VOLUME_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. Lies - ligne 16"}</span>
          <input data-testid={"DIFF_LIES"} value={values["DIFF_LIES"] ?? ''} onChange={(event) => change("DIFF_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Groupement"}</span>
          <input data-testid={"COL_Groupement"} value={values["COL_Groupement"] ?? ''} onChange={(event) => change("COL_Groupement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse Email"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse Email exploitation"}</span>
          <input data-testid={"ADRESSEEMAILE"} value={values["ADRESSEEMAILE"] ?? ''} onChange={(event) => change("ADRESSEEMAILE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N°CVI (EVV)"}</span>
          <input data-testid={"NOCVI_EVV"} value={values["NOCVI_EVV"] ?? ''} onChange={(event) => change("NOCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume DR N-1"}</span>
          <input data-testid={"Volume_DRN_1"} value={values["Volume_DRN_1"] ?? ''} onChange={(event) => change("Volume_DRN_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool SV8 N-1"}</span>
          <input data-testid={"VolSV8N_1"} value={values["VolSV8N_1"] ?? ''} onChange={(event) => change("VolSV8N_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids net Marcs N-1"}</span>
          <input data-testid={"POIDSNET_MN_1"} value={values["POIDSNET_MN_1"] ?? ''} onChange={(event) => change("POIDSNET_MN_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume lies N-1"}</span>
          <input data-testid={"VOLUME_LN_1"} value={values["VOLUME_LN_1"] ?? ''} onChange={(event) => change("VOLUME_LN_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Volume DR"}</span>
          <input data-testid={"VAR_VOLDR"} value={values["VAR_VOLDR"] ?? ''} onChange={(event) => change("VAR_VOLDR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Alcool SV8"}</span>
          <input data-testid={"VAR_SV8"} value={values["VAR_SV8"] ?? ''} onChange={(event) => change("VAR_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Poids net Marcs"}</span>
          <input data-testid={"VAR_MARC"} value={values["VAR_MARC"] ?? ''} onChange={(event) => change("VAR_MARC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Volume lies"}</span>
          <input data-testid={"VAR_LIES"} value={values["VAR_LIES"] ?? ''} onChange={(event) => change("VAR_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool apporté ailleurs"}</span>
          <input data-testid={"VolAilleur"} value={values["VolAilleur"] ?? ''} onChange={(event) => change("VolAilleur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids bon de livraison"}</span>
          <input data-testid={"POIDSBONLIVRAISON"} value={values["POIDSBONLIVRAISON"] ?? ''} onChange={(event) => change("POIDSBONLIVRAISON", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Annule"} value={values["Sel_Annule"] ?? ''} onChange={(event) => change("Sel_Annule", event.target.value)}>
            <option value="">—</option>
          </select>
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
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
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
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"APPORTTYPE"} value={values["APPORTTYPE"] ?? ''} onChange={(event) => change("APPORTTYPE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N° contrat"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDCONTRAT_DETAIL"} value={values["IDCONTRAT_DETAIL"] ?? ''} onChange={(event) => change("IDCONTRAT_DETAIL", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Zone viti"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDZONE_VITICOLE_DETAIL"} value={values["IDZONE_VITICOLE_DETAIL"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE_DETAIL", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type vin"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDTYPEVIN"} value={values["IDTYPEVIN"] ?? ''} onChange={(event) => change("IDTYPEVIN", event.target.value)}>
            <option value="">—</option>
          </select>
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
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDCOURTIERS"} value={values["IDCOURTIERS"] ?? ''} onChange={(event) => change("IDCOURTIERS", event.target.value)}>
            <option value="">—</option>
          </select>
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
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPREFACTURES_ENTETES"} value={values["IDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDPREFACTURES_ENTETES", event.target.value)}>
            <option value="">—</option>
          </select>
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
          <span>{"IDSOUS_ENTREPOSITAIRES"}</span>
          <input data-testid={"IDSOUS_ENTREPOSITAIRES"} value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDOPERATIONS_LIGNES"}</span>
          <input data-testid={"IDOPERATIONS_LIGNES"} value={values["IDOPERATIONS_LIGNES"] ?? ''} onChange={(event) => change("IDOPERATIONS_LIGNES", event.target.value)} />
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
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS_PAIEMENT"} value={values["IDPRODUITS_PAIEMENT"] ?? ''} onChange={(event) => change("IDPRODUITS_PAIEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Interr_n_1"} checked={values["Interr_n_1"] === 'true'} onChange={(event) => change("Interr_n_1", String(event.target.checked))} />
          {"Afficher un comparatif apports n-1"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Interr_apporteurs_sans_apports"} checked={values["Interr_apporteurs_sans_apports"] === 'true'} onChange={(event) => change("Interr_apporteurs_sans_apports", String(event.target.checked))} />
          {"Afficher les apporteurs sans apports mais avec DR"}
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
        <button type="button" data-testid={"BTN_Filtrer"} onClick={() => void filtrer()}>
          {"Filtrer"}
        </button>
        <button type="button" data-testid={"Imprimer"} onClick={() => void imprimerCtrlP()}>
          {"Imprimer (Ctrl+P)"}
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
