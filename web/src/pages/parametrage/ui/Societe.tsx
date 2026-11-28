import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { navigate } from '../../../shared/router';

/**
 * Écran d'origine Fiche_SOCIETE (« Société »), lot L4 — Paramétrage.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Societe() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_compteurjdb", () => sysCompteurJDB.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function imgLogo() {
    // À reprendre : appel AjouterImage
    setMessage("« IMG_Logo » : à réaliser.");
  }

  async function ajouter() {
    // À reprendre : appel AjouterImage
    setMessage("« Ajouter » : à réaliser.");
  }

  async function enlever() {
    // À reprendre : appel EnleverImage
    setMessage("« Enlever » : à réaliser.");
  }

  async function eMail() {
    // À reprendre : appel Variables.Envoyer_Mail
    setMessage("« E-mail : » : à réaliser.");
  }

  async function cpEtVille() {
    setMessage("« * CP et Ville » : à réaliser.");
  }

  async function parametrageFacturationElectronique() {
    // À reprendre : appel Composant_DematFacture.Gestion_Menu.Menu_OuvreListeCompteSociete
    navigate("liste-de-comptes");
  }

  async function cpEtVille2() {
    setMessage("« CP et Ville » : à réaliser.");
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
    <section className="screen" data-ecran={"Fiche_SOCIETE"}>
      <h1>{"Société"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Nom :"}</span>
          <input data-testid={"SAI_Nom"} value={values["SAI_Nom"] ?? ''} onChange={(event) => change("SAI_Nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Raison sociale :"}</span>
          <input data-testid={"SAI_Raison_sociale"} value={values["SAI_Raison_sociale"] ?? ''} onChange={(event) => change("SAI_Raison_sociale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 1 :"}</span>
          <input data-testid={"SAI_Telephone1"} value={values["SAI_Telephone1"] ?? ''} onChange={(event) => change("SAI_Telephone1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 2 :"}</span>
          <input data-testid={"SAI_Telephone2"} value={values["SAI_Telephone2"] ?? ''} onChange={(event) => change("SAI_Telephone2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 3 :"}</span>
          <input data-testid={"SAI_Telephone3"} value={values["SAI_Telephone3"] ?? ''} onChange={(event) => change("SAI_Telephone3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Télécopie :"}</span>
          <input data-testid={"SAI_Telecopie"} value={values["SAI_Telecopie"] ?? ''} onChange={(event) => change("SAI_Telecopie", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SAI_AdresseEMail"}</span>
          <input data-testid={"SAI_AdresseEMail"} value={values["SAI_AdresseEMail"] ?? ''} onChange={(event) => change("SAI_AdresseEMail", event.target.value)} />
        </label>
        <label className="field">
          <span>{"COMBO_ZCODESPOSTAUX"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COMBO_ZCODESPOSTAUX"} value={values["COMBO_ZCODESPOSTAUX"] ?? ''} onChange={(event) => change("COMBO_ZCODESPOSTAUX", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_CODEPOSTAL"}</span>
          <input data-testid={"SAI_CODEPOSTAL"} value={values["SAI_CODEPOSTAL"] ?? ''} onChange={(event) => change("SAI_CODEPOSTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1 :"}</span>
          <input data-testid={"Sai_Adresse1"} value={values["Sai_Adresse1"] ?? ''} onChange={(event) => change("Sai_Adresse1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2 :"}</span>
          <input data-testid={"Sai_Adresse2"} value={values["Sai_Adresse2"] ?? ''} onChange={(event) => change("Sai_Adresse2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* RC ou SIRET :"}</span>
          <input data-testid={"SAI_RC_SIRET"} value={values["SAI_RC_SIRET"] ?? ''} onChange={(event) => change("SAI_RC_SIRET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° SIREN :"}</span>
          <input data-testid={"SAI_NoSIREN"} value={values["SAI_NoSIREN"] ?? ''} onChange={(event) => change("SAI_NoSIREN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code APE :"}</span>
          <input data-testid={"SAI_CodeAPE"} value={values["SAI_CodeAPE"] ?? ''} onChange={(event) => change("SAI_CodeAPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N°CVI (EVV) :"}</span>
          <input data-testid={"SAI_NoCVI_EVV"} value={values["SAI_NoCVI_EVV"] ?? ''} onChange={(event) => change("SAI_NoCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° FranceAgrimer :"}</span>
          <input data-testid={"SAI_NoONIVINS"} value={values["SAI_NoONIVINS"] ?? ''} onChange={(event) => change("SAI_NoONIVINS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° d'agrément :"}</span>
          <input data-testid={"SAI_NoAgrement"} value={values["SAI_NoAgrement"] ?? ''} onChange={(event) => change("SAI_NoAgrement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° MSA :"}</span>
          <input data-testid={"SAI_NoMSA"} value={values["SAI_NoMSA"] ?? ''} onChange={(event) => change("SAI_NoMSA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° d'embouteilleur :"}</span>
          <input data-testid={"SAI_NoEmbouteilleur"} value={values["SAI_NoEmbouteilleur"] ?? ''} onChange={(event) => change("SAI_NoEmbouteilleur", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° CCPMA :"}</span>
          <input data-testid={"SAI_NoCCPMA"} value={values["SAI_NoCCPMA"] ?? ''} onChange={(event) => change("SAI_NoCCPMA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* N° TVA Intra-comm :"}</span>
          <input data-testid={"SAI_NoTVAcommunautaire"} value={values["SAI_NoTVAcommunautaire"] ?? ''} onChange={(event) => change("SAI_NoTVAcommunautaire", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° ACCISE :"}</span>
          <input data-testid={"SAI_NoACCISE"} value={values["SAI_NoACCISE"] ?? ''} onChange={(event) => change("SAI_NoACCISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Campagne en cours :"}</span>
          <input data-testid={"CampagneEnCours"} value={values["CampagneEnCours"] ?? ''} onChange={(event) => change("CampagneEnCours", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Entête de facture"}</span>
          <input data-testid={"FACTURE_ENTETE"} value={values["FACTURE_ENTETE"] ?? ''} onChange={(event) => change("FACTURE_ENTETE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Pieds de facture"}</span>
          <input data-testid={"FACTURE_PIEDS"} value={values["FACTURE_PIEDS"] ?? ''} onChange={(event) => change("FACTURE_PIEDS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Lieu du service des impôts"}</span>
          <input data-testid={"LIEU_SERVICE_IMPOTS"} value={values["LIEU_SERVICE_IMPOTS"] ?? ''} onChange={(event) => change("LIEU_SERVICE_IMPOTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"DACAUTRAISON"} value={values["DACAUTRAISON"] ?? ''} onChange={(event) => change("DACAUTRAISON", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 1"}</span>
          <input data-testid={"DACAUTAD1"} value={values["DACAUTAD1"] ?? ''} onChange={(event) => change("DACAUTAD1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2"}</span>
          <input data-testid={"DACAUTAD2"} value={values["DACAUTAD2"] ?? ''} onChange={(event) => change("DACAUTAD2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"COMBO_ZCODESPOSTAUX"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COMBO_ZCODESPOSTAUX"} value={values["COMBO_ZCODESPOSTAUX"] ?? ''} onChange={(event) => change("COMBO_ZCODESPOSTAUX", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"SAI_CODEPOSTAL"}</span>
          <input data-testid={"SAI_CODEPOSTAL"} value={values["SAI_CODEPOSTAL"] ?? ''} onChange={(event) => change("SAI_CODEPOSTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Organisateur du transport :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"DACORGANISATEURTRANSPORT"} value={values["DACORGANISATEURTRANSPORT"] ?? ''} onChange={(event) => change("DACORGANISATEURTRANSPORT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Référence du bureau douane du lieu d'expédition :"}</span>
          <input data-testid={"DACREFBURDEPART"} value={values["DACREFBURDEPART"] ?? ''} onChange={(event) => change("DACREFBURDEPART", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom du président :"}</span>
          <input data-testid={"SAI_President_Nom"} value={values["SAI_President_Nom"] ?? ''} onChange={(event) => change("SAI_President_Nom", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Commentaires :"}</span>
          <input data-testid={"SAI_Commentaires"} value={values["SAI_Commentaires"] ?? ''} onChange={(event) => change("SAI_Commentaires", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HH:MM"}</span>
          <input data-testid={"SAI_HeureDerniereMAJ"} value={values["SAI_HeureDerniereMAJ"] ?? ''} onChange={(event) => change("SAI_HeureDerniereMAJ", event.target.value)} />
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
        <button type="button" data-testid={"IMG_Logo"} onClick={() => void imgLogo()}>
          {"IMG_Logo"}
        </button>
        <button type="button" data-testid={"BtnAjouterImage"} onClick={() => void ajouter()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"BtnEnleverImage"} onClick={() => void enlever()}>
          {"Enlever"}
        </button>
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void eMail()}>
          {"E-mail :"}
        </button>
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille()}>
          {"* CP et Ville"}
        </button>
        <button type="button" data-testid={"Btn_config_DematFacture"} onClick={() => void parametrageFacturationElectronique()}>
          {"Paramétrage facturation électronique"}
        </button>
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille2()}>
          {"CP et Ville"}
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
