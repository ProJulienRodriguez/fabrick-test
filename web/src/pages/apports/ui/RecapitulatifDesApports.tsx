import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { contratGateway } from '../../../entities/contrat';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Récapitulatif des apports (« Récapitulatif des apports »), lot L15 — Apports.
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
    <section className="screen" data-page={"recapitulatif-des-apports"}>
      <h1>{"Récapitulatif des apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORT_TYPE"}</span>
          <input value={values["IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("IDAPPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDZONE_VITICOLE"}</span>
          <input value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apport"}</span>
          <input value={values["LibTypeApport"] ?? ''} onChange={(event) => change("LibTypeApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          <input value={values["LibZoneViti"] ?? ''} onChange={(event) => change("LibZoneViti", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input value={values["CodeApporteur"] ?? ''} onChange={(event) => change("CodeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input value={values["RaisonSocialeApporteur"] ?? ''} onChange={(event) => change("RaisonSocialeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de contrat"}</span>
          <input value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input value={values["CampagneApport"] ?? ''} onChange={(event) => change("CampagneApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids net Marcs"}</span>
          <input value={values["POIDSNET_M"] ?? ''} onChange={(event) => change("POIDSNET_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool Marc"}</span>
          <input value={values["ALCP_M"] ?? ''} onChange={(event) => change("ALCP_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume lies"}</span>
          <input value={values["VOLUME_L"] ?? ''} onChange={(event) => change("VOLUME_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool lies"}</span>
          <input value={values["ALCP_L"] ?? ''} onChange={(event) => change("ALCP_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Vin"}</span>
          <input value={values["VOLUME_V"] ?? ''} onChange={(event) => change("VOLUME_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool Vin"}</span>
          <input value={values["ALCP_V"] ?? ''} onChange={(event) => change("ALCP_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume autres (fluides)"}</span>
          <input value={values["VOLUME_F"] ?? ''} onChange={(event) => change("VOLUME_F", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool autres (fluides)"}</span>
          <input value={values["ALCP_F"] ?? ''} onChange={(event) => change("ALCP_F", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids autres (solides)"}</span>
          <input value={values["POIDSNET_S"] ?? ''} onChange={(event) => change("POIDSNET_S", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool autres (solides)"}</span>
          <input value={values["ALCP_S"] ?? ''} onChange={(event) => change("ALCP_S", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nombre"}</span>
          <input value={values["NB_APPORTS"] ?? ''} onChange={(event) => change("NB_APPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool total"}</span>
          <input value={values["ALC_P"] ?? ''} onChange={(event) => change("ALC_P", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume total"}</span>
          <input value={values["VolumeTotal"] ?? ''} onChange={(event) => change("VolumeTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids total"}</span>
          <input value={values["POIDSNETTotal"] ?? ''} onChange={(event) => change("POIDSNETTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Marcs"}</span>
          <input value={values["DEGMoyenM"] ?? ''} onChange={(event) => change("DEGMoyenM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Lies"}</span>
          <input value={values["DEGMoyenL"] ?? ''} onChange={(event) => change("DEGMoyenL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Vins"}</span>
          <input value={values["DEGMoyenV"] ?? ''} onChange={(event) => change("DEGMoyenV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° autres fluides"}</span>
          <input value={values["DEGMoyenF"] ?? ''} onChange={(event) => change("DEGMoyenF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° autres solides"}</span>
          <input value={values["DEGMoyenS"] ?? ''} onChange={(event) => change("DEGMoyenS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Moyen total"}</span>
          <input value={values["DEGMoyenTotal"] ?? ''} onChange={(event) => change("DEGMoyenTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          <input value={values["Raison_socialeCourtier"] ?? ''} onChange={(event) => change("Raison_socialeCourtier", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume DR"}</span>
          <input value={values["Volume_DR"] ?? ''} onChange={(event) => change("Volume_DR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Rdt kg/hl"}</span>
          <input value={values["RENDEMENT_KG_HL"] ?? ''} onChange={(event) => change("RENDEMENT_KG_HL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"% lies"}</span>
          <input value={values["PRCT_LIES"] ?? ''} onChange={(event) => change("PRCT_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool SV8"}</span>
          <input value={values["VolSV8"] ?? ''} onChange={(event) => change("VolSV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. Alcool - SV8"}</span>
          <input value={values["ALCP_SV8"] ?? ''} onChange={(event) => change("ALCP_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Parts"}</span>
          <input value={values["COL_Parts"] ?? ''} onChange={(event) => change("COL_Parts", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. Obtenu"}</span>
          <input value={values["AlcObtenu"] ?? ''} onChange={(event) => change("AlcObtenu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. obtenu - SV8"}</span>
          <input value={values["AlcObtenu_SV8"] ?? ''} onChange={(event) => change("AlcObtenu_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Disti. Apporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["COL_SiteApporteur"] ?? ''} onChange={(event) => change("COL_SiteApporteur", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Volume lies ligne 16"}</span>
          <input value={values["VOLUME_LIES"] ?? ''} onChange={(event) => change("VOLUME_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. Lies - ligne 16"}</span>
          <input value={values["DIFF_LIES"] ?? ''} onChange={(event) => change("DIFF_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Groupement"}</span>
          <input value={values["COL_Groupement"] ?? ''} onChange={(event) => change("COL_Groupement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse Email"}</span>
          <input value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse Email exploitation"}</span>
          <input value={values["ADRESSEEMAILE"] ?? ''} onChange={(event) => change("ADRESSEEMAILE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N°CVI (EVV)"}</span>
          <input value={values["NOCVI_EVV"] ?? ''} onChange={(event) => change("NOCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume DR N-1"}</span>
          <input value={values["Volume_DRN_1"] ?? ''} onChange={(event) => change("Volume_DRN_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool SV8 N-1"}</span>
          <input value={values["VolSV8N_1"] ?? ''} onChange={(event) => change("VolSV8N_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids net Marcs N-1"}</span>
          <input value={values["POIDSNET_MN_1"] ?? ''} onChange={(event) => change("POIDSNET_MN_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume lies N-1"}</span>
          <input value={values["VOLUME_LN_1"] ?? ''} onChange={(event) => change("VOLUME_LN_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Volume DR"}</span>
          <input value={values["VAR_VOLDR"] ?? ''} onChange={(event) => change("VAR_VOLDR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Alcool SV8"}</span>
          <input value={values["VAR_SV8"] ?? ''} onChange={(event) => change("VAR_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Poids net Marcs"}</span>
          <input value={values["VAR_MARC"] ?? ''} onChange={(event) => change("VAR_MARC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Variation Volume lies"}</span>
          <input value={values["VAR_LIES"] ?? ''} onChange={(event) => change("VAR_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool apporté ailleurs"}</span>
          <input value={values["VolAilleur"] ?? ''} onChange={(event) => change("VolAilleur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids bon de livraison"}</span>
          <input value={values["POIDSBONLIVRAISON"] ?? ''} onChange={(event) => change("POIDSBONLIVRAISON", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Sel_Annule"] ?? ''} onChange={(event) => change("Sel_Annule", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Identifiant de APPORTS"}</span>
          <input value={values["IDAPPORTS"] ?? ''} onChange={(event) => change("IDAPPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° apport"}</span>
          <input value={values["NUM_APPORT"] ?? ''} onChange={(event) => change("NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apport"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["APPORTTYPE"] ?? ''} onChange={(event) => change("APPORTTYPE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N° contrat"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDCONTRAT_DETAIL"] ?? ''} onChange={(event) => change("IDCONTRAT_DETAIL", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Zone viti"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDZONE_VITICOLE_DETAIL"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE_DETAIL", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type vin"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDTYPEVIN"] ?? ''} onChange={(event) => change("IDTYPEVIN", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type M L V A"}</span>
          <input value={values["TYPEMLV"] ?? ''} onChange={(event) => change("TYPEMLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net"}</span>
          <input value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input value={values["DEGRE"] ?? ''} onChange={(event) => change("DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur"}</span>
          <input value={values["ALCP"] ?? ''} onChange={(event) => change("ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids brut"}</span>
          <input value={values["POIDSBRUT"] ?? ''} onChange={(event) => change("POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tare"}</span>
          <input value={values["TARE"] ?? ''} onChange={(event) => change("TARE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré Analyse"}</span>
          <input value={values["DEGREA"] ?? ''} onChange={(event) => change("DEGREA", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"Transport adhérent"}
        </label>
        <label className="field">
          <span>{"Numéro d'accompagnement"}</span>
          <input value={values["NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Départ"}</span>
          <input value={values["NUEMPD"] ?? ''} onChange={(event) => change("NUEMPD", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Arrivé"}</span>
          <input value={values["NUEMPA"] ?? ''} onChange={(event) => change("NUEMPA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDCOURTIERS"] ?? ''} onChange={(event) => change("IDCOURTIERS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Net réservé AF"}</span>
          <input value={values["NETRAF"] ?? ''} onChange={(event) => change("NETRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur réservé AF"}</span>
          <input value={values["ALCRAF"] ?? ''} onChange={(event) => change("ALCRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Net livré AF"}</span>
          <input value={values["NETLAF"] ?? ''} onChange={(event) => change("NETLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur livré AF"}</span>
          <input value={values["ALCLAF"] ?? ''} onChange={(event) => change("ALCLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Facturé ou soldé (Numéro Facture)"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDPREFACTURES_ENTETES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={values["FLAGANALYSE"] === 'true'} onChange={(event) => change("FLAGANALYSE", String(event.target.checked))} />
          {"Analyse O/N"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["FLAGAPPORTANNULE"] === 'true'} onChange={(event) => change("FLAGAPPORTANNULE", String(event.target.checked))} />
          {"Apport annulé"}
        </label>
        <label className="field">
          <span>{"N° apport annulé"}</span>
          <input value={values["NUM_APPORTANNULE"] ?? ''} onChange={(event) => change("NUM_APPORTANNULE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date annulation apport"}</span>
          <input value={values["DATEANNULATION"] ?? ''} onChange={(event) => change("DATEANNULATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Marcs"}</span>
          <input value={values["POIDSNETM"] ?? ''} onChange={(event) => change("POIDSNETM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Autres Solides"}</span>
          <input value={values["POIDSNETS"] ?? ''} onChange={(event) => change("POIDSNETS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Lies"}</span>
          <input value={values["VOLUMEL"] ?? ''} onChange={(event) => change("VOLUMEL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Vins"}</span>
          <input value={values["VOLUMEV"] ?? ''} onChange={(event) => change("VOLUMEV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Autres Fluides"}</span>
          <input value={values["VOLUMEF"] ?? ''} onChange={(event) => change("VOLUMEF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Marcs"}</span>
          <input value={values["ALCPM"] ?? ''} onChange={(event) => change("ALCPM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Lies"}</span>
          <input value={values["ALCPL"] ?? ''} onChange={(event) => change("ALCPL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Vins"}</span>
          <input value={values["ALCPV"] ?? ''} onChange={(event) => change("ALCPV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Fluides"}</span>
          <input value={values["ALCPF"] ?? ''} onChange={(event) => change("ALCPF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Solides"}</span>
          <input value={values["ALCPS"] ?? ''} onChange={(event) => change("ALCPS", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["FLAG_FICTIF"] === 'true'} onChange={(event) => change("FLAG_FICTIF", String(event.target.checked))} />
          {"Apport fictif"}
        </label>
        <label className="field">
          <span>{"IDAPPORT_TYPE"}</span>
          <input value={values["IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("IDAPPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSOUS_ENTREPOSITAIRES"}</span>
          <input value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDOPERATIONS_LIGNES"}</span>
          <input value={values["IDOPERATIONS_LIGNES"] ?? ''} onChange={(event) => change("IDOPERATIONS_LIGNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTRANSPORTEURS"}</span>
          <input value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["TRANSPORTEUR"] ?? ''} onChange={(event) => change("TRANSPORTEUR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N° répartition"}</span>
          <input value={values["ID_REPARTION"] ?? ''} onChange={(event) => change("ID_REPARTION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit de paiement"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["IDPRODUITS_PAIEMENT"] ?? ''} onChange={(event) => change("IDPRODUITS_PAIEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Interr_n_1"] === 'true'} onChange={(event) => change("Interr_n_1", String(event.target.checked))} />
          {"Afficher un comparatif apports n-1"}
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Interr_apporteurs_sans_apports"] === 'true'} onChange={(event) => change("Interr_apporteurs_sans_apports", String(event.target.checked))} />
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
        <button type="button" onClick={() => void filtrer()}>
          {"Filtrer"}
        </button>
        <button type="button" onClick={() => void imprimerCtrlP()}>
          {"Imprimer (Ctrl+P)"}
        </button>
        <button type="button" onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" onClick={() => void btnDetail()}>
          {"Détail des messages"}
        </button>
        <button type="button" onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
