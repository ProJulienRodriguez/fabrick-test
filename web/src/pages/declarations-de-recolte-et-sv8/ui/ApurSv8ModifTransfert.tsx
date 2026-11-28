import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FEN_ApurSV8_ModifTransfert (« FEN_ApurSV8_ModifTransfert »), lot L10 — Déclarations de récolte et SV8.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ApurSv8ModifTransfert() {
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

  async function ajouterDesApports() {
    // Règle d'origine : [FEN_ApurSV8_ModifTransfert/AjouterSelection/R1] si TableSelect(Table_tabApportsAffectables) <= 0 → le message « Aucune ligne sélectionnée! » est affiché
    // Règle d'origine : [clAPPORT_TRANSFERT_ApurementSV8/AjouterApport/R1] si rQteReste <= 0 → `monTransfertEnCours:AjouterApport` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clAPPORT_TRANSFERT_ApurementSV8/AjouterApport/R2] si TableauCherche(:monApurementSV8:tabApportsGlobal, tcLinéairePremier, "m_IDAPPORTs", nIdApportAAjouter) <= 0 → `monTransfertEnCours:AjouterApport` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clAPPORT_TRANSFERT_ApurementSV8/AjouterApport/R3] si PAS (monApportAAffecter:DonneQteReste(bLiquide) > 0) → `monTransfertEnCours:AjouterApport` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clAPPORT_TRANSFERT_ApurementSV8/RechercheApportsAffectables/R1] si TableauCherche(:monApurementSV8:tabApportsGlobal, tcLinéairePremier, "m_IDSITES_DISTILLERIES;m_IDPRODUITS", :m_IDSITES_DISTILLERIES_ORIGINE, m_IDPRODUITS) = -1 → le message « Il n'y a pas d'apports affectable pour les transferts de ce site. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [FEN_ApurSV8_ModifTransfert/controles_champs/R1] si TableauCherche(tabTransferts, tcLinéairePremier, "m_IDAPPORT_TRANSFERT", Table_tabTransferts[nLigne].m_IDAPPORT_TRANSFERT) > 0 ET PAS (tabTransferts[nIndice]:CtrlApportsAffectes()) → le message « Transfert "[tabTransferts[nIndice]:m_LIBELLE]" du [DateVersChaîne(tabTransferts[nIndice]:m_DATE_MVT..PartieDate)] pas totalement affecté » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel AjouterSelection
    setMessage("« Ajouter des apports » : à réaliser.");
  }

  async function retirerLesApports() {
    // Règle d'origine : [FEN_ApurSV8_ModifTransfert/RetirerSelection/R1] si TableSelect(Table_tabApportsLies) <= 0 → le message « Aucune ligne sélectionnée! » est affiché
    // Règle d'origine : [clAPPORT_TRANSFERT_ApurementSV8/RechercheApportsAffectables/R1] si TableauCherche(:monApurementSV8:tabApportsGlobal, tcLinéairePremier, "m_IDSITES_DISTILLERIES;m_IDPRODUITS", :m_IDSITES_DISTILLERIES_ORIGINE, m_IDPRODUITS) = -1 → le message « Il n'y a pas d'apports affectable pour les transferts de ce site. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [FEN_ApurSV8_ModifTransfert/controles_champs/R1] si TableauCherche(tabTransferts, tcLinéairePremier, "m_IDAPPORT_TRANSFERT", Table_tabTransferts[nLigne].m_IDAPPORT_TRANSFERT) > 0 ET PAS (tabTransferts[nIndice]:CtrlApportsAffectes()) → le message « Transfert "[tabTransferts[nIndice]:m_LIBELLE]" du [DateVersChaîne(tabTransferts[nIndice]:m_DATE_MVT..PartieDate)] pas totalement affecté » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue Erreur
    // À reprendre : appel RetirerSelection
    setMessage("« Retirer les apports » : à réaliser.");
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
    // Règle d'origine : [FEN_ApurSV8_ModifTransfert/controles_champs/R1] si TableauCherche(tabTransferts, tcLinéairePremier, "m_IDAPPORT_TRANSFERT", Table_tabTransferts[nLigne].m_IDAPPORT_TRANSFERT) > 0 ET PAS (tabTransferts[nIndice]:CtrlApportsAffectes()) → le message « Transfert "[tabTransferts[nIndice]:m_LIBELLE]" du [DateVersChaîne(tabTransferts[nIndice]:m_DATE_MVT..PartieDate)] pas totalement affecté » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"FEN_ApurSV8_ModifTransfert"}>
      <h1>{"FEN_ApurSV8_ModifTransfert"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"m_IDAPPORT_TRANSFERT"}</span>
          <input data-testid={"m_IDAPPORT_TRANSFERT"} value={values["m_IDAPPORT_TRANSFERT"] ?? ''} onChange={(event) => change("m_IDAPPORT_TRANSFERT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Origine"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"m_IDSITES_DISTILLERIES_ORIGINE"} value={values["m_IDSITES_DISTILLERIES_ORIGINE"] ?? ''} onChange={(event) => change("m_IDSITES_DISTILLERIES_ORIGINE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Dest."}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"m_IDSITES_DISTILLERIES_DESTINATION"} value={values["m_IDSITES_DISTILLERIES_DESTINATION"] ?? ''} onChange={(event) => change("m_IDSITES_DISTILLERIES_DESTINATION", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"m_DATE_MVT"} value={values["m_DATE_MVT"] ?? ''} onChange={(event) => change("m_DATE_MVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"m_LIBELLE"} value={values["m_LIBELLE"] ?? ''} onChange={(event) => change("m_LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"m_IDPRODUITS"} value={values["m_IDPRODUITS"] ?? ''} onChange={(event) => change("m_IDPRODUITS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Poids"}</span>
          <input data-testid={"m_POIDSNET"} value={values["m_POIDSNET"] ?? ''} onChange={(event) => change("m_POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input data-testid={"m_VOLUME"} value={values["m_VOLUME"] ?? ''} onChange={(event) => change("m_VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"m_IDAPPORT_TRANSFERT_REPARTITION"}</span>
          <input data-testid={"m_IDAPPORT_TRANSFERT_REPARTITION"} value={values["m_IDAPPORT_TRANSFERT_REPARTITION"] ?? ''} onChange={(event) => change("m_IDAPPORT_TRANSFERT_REPARTITION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"monApport_m_DATE"} value={values["monApport_m_DATE"] ?? ''} onChange={(event) => change("monApport_m_DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Pds affecté"}</span>
          <input data-testid={"m_POIDSNET"} value={values["m_POIDSNET"] ?? ''} onChange={(event) => change("m_POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Vol. Affecté"}</span>
          <input data-testid={"m_VOLUME"} value={values["m_VOLUME"] ?? ''} onChange={(event) => change("m_VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"MonApport m_POIDSBRUT"}</span>
          <input data-testid={"COL_PdsApport"} value={values["COL_PdsApport"] ?? ''} onChange={(event) => change("COL_PdsApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"MonApport m_VOLUME"}</span>
          <input data-testid={"COL_VOLUMEApport"} value={values["COL_VOLUMEApport"] ?? ''} onChange={(event) => change("COL_VOLUMEApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D°"}</span>
          <input data-testid={"monApport_m_DEGRE"} value={values["monApport_m_DEGRE"] ?? ''} onChange={(event) => change("monApport_m_DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Apport"}</span>
          <input data-testid={"monApport_m_NUM_APPORT"} value={values["monApport_m_NUM_APPORT"] ?? ''} onChange={(event) => change("monApport_m_NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"COL_CodeApporteur"} value={values["COL_CodeApporteur"] ?? ''} onChange={(event) => change("COL_CodeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"COL_NomApporteur"} value={values["COL_NomApporteur"] ?? ''} onChange={(event) => change("COL_NomApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"m_IDAPPORTS"}</span>
          <input data-testid={"m_IDAPPORTS"} value={values["m_IDAPPORTS"] ?? ''} onChange={(event) => change("m_IDAPPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Apport"}</span>
          <input data-testid={"m_NUM_APPORT"} value={values["m_NUM_APPORT"] ?? ''} onChange={(event) => change("m_NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"m_DATE"} value={values["m_DATE"] ?? ''} onChange={(event) => change("m_DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Pds apport"}</span>
          <input data-testid={"m_POIDSNET"} value={values["m_POIDSNET"] ?? ''} onChange={(event) => change("m_POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Vol. apport"}</span>
          <input data-testid={"m_VOLUME"} value={values["m_VOLUME"] ?? ''} onChange={(event) => change("m_VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D°"}</span>
          <input data-testid={"m_DEGRE"} value={values["m_DEGRE"] ?? ''} onChange={(event) => change("m_DEGRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Reste"}</span>
          <input data-testid={"nPdsReste"} value={values["nPdsReste"] ?? ''} onChange={(event) => change("nPdsReste", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Reste"}</span>
          <input data-testid={"rVolReste"} value={values["rVolReste"] ?? ''} onChange={(event) => change("rVolReste", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"COL_CodeApporteur"} value={values["COL_CodeApporteur"] ?? ''} onChange={(event) => change("COL_CodeApporteur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"COL_NomApporteur"} value={values["COL_NomApporteur"] ?? ''} onChange={(event) => change("COL_NomApporteur", event.target.value)} />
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
        <button type="button" data-testid={"BTN_ajouterApports"} onClick={() => void ajouterDesApports()}>
          {"Ajouter des apports"}
        </button>
        <button type="button" data-testid={"BTN_RetirerApports"} onClick={() => void retirerLesApports()}>
          {"Retirer les apports"}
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
