import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sousEntrepositairesGateway } from '../../../entities/sous-entrepositaires';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_SITES_DISTILLERIES (« Fiche site apporteur »), lot L5 — Apporteurs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesSitesApporteursFiche() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const sousEntrepositaires = useGateway(sousEntrepositairesGateway);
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

  async function ajouter() {
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ajouter_Selection
    ouvrir("liste-des-sous-entrepositaires-fiche");
  }

  async function modifier() {
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Modifier_Selection
    ouvrir("liste-des-sous-entrepositaires-fiche");
  }

  async function enlever() {
    // Règle d'origine : [Fiche_SITES_DISTILLERIES/Supprimer_Selection/R1] si OuiNon("Supprimer ce sous entrepositaire ?") <> Oui → le message « Supprimer ce sous entrepositaire ? » est affiché
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : appel Supprimer_Selection
    try {
      await sousEntrepositaires.remove(values["IDSOUS_ENTREPOSITAIRES"] ?? '');
    } catch (cause) {
      setMessage((cause as Error).message);
      return;
    }
    setMessage('Enregistré.');
  }

  async function cpEtVille() {
    setMessage("« CP et Ville : » : à réaliser.");
  }

  async function imgLogo() {
    // À reprendre : appel AjouterImage
    setMessage("« IMG_Logo » : à réaliser.");
  }

  async function ajouter2() {
    // À reprendre : appel AjouterImage
    setMessage("« Ajouter » : à réaliser.");
  }

  async function enlever2() {
    // À reprendre : appel EnleverImage
    setMessage("« Enlever » : à réaliser.");
  }

  async function consulter() {
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Visualiser_Selection
    ouvrir("liste-des-sous-entrepositaires-fiche");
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
    <Dialogue titre={"Fiche site apporteur"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_SITES_DISTILLERIES"}>
      <h1>{"Fiche site apporteur"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de SOUS_ENTREPOSITAIRES"}</span>
          <input data-testid={"IDSOUS_ENTREPOSITAIRES"} value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSITES_DISTILLERIES"}</span>
          <input data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"CODE_SOUS_ENTREPOSITAIRE"} value={values["CODE_SOUS_ENTREPOSITAIRE"] ?? ''} onChange={(event) => change("CODE_SOUS_ENTREPOSITAIRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'accise"}</span>
          <input data-testid={"NUM_ACCISE"} value={values["NUM_ACCISE"] ?? ''} onChange={(event) => change("NUM_ACCISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"dernière modification"}</span>
          <input data-testid={"DATEHEURE_MODIFICATION"} value={values["DATEHEURE_MODIFICATION"] ?? ''} onChange={(event) => change("DATEHEURE_MODIFICATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Code :"}</span>
          <input data-testid={"CODE_SITE"} value={values["CODE_SITE"] ?? ''} onChange={(event) => change("CODE_SITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apport :"}</span>
          <input data-testid={"CODE_APPORT"} value={values["CODE_APPORT"] ?? ''} onChange={(event) => change("CODE_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom du site"}</span>
          <input data-testid={"NOM_SITE"} value={values["NOM_SITE"] ?? ''} onChange={(event) => change("NOM_SITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1 :"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2 :"}</span>
          <input data-testid={"ADRESSE2"} value={values["ADRESSE2"] ?? ''} onChange={(event) => change("ADRESSE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 1 :"}</span>
          <input data-testid={"TELEPHONE1"} value={values["TELEPHONE1"] ?? ''} onChange={(event) => change("TELEPHONE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 2 :"}</span>
          <input data-testid={"TELEPHONE2"} value={values["TELEPHONE2"] ?? ''} onChange={(event) => change("TELEPHONE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone Portable :"}</span>
          <input data-testid={"TELEPHONEPORTABLE"} value={values["TELEPHONEPORTABLE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Télécopie :"}</span>
          <input data-testid={"TELECOPIE"} value={values["TELECOPIE"] ?? ''} onChange={(event) => change("TELECOPIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"EMail"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site internet"}</span>
          <input data-testid={"ADRESSESITE"} value={values["ADRESSESITE"] ?? ''} onChange={(event) => change("ADRESSESITE", event.target.value)} />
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
        <label className="check">
          <input type="checkbox" data-testid={"GENERATION_RELOGEMENT_ENTREE"} checked={values["GENERATION_RELOGEMENT_ENTREE"] === 'true'} onChange={(event) => change("GENERATION_RELOGEMENT_ENTREE", String(event.target.checked))} />
          {"GENERATION_RELOGEMENT_ENTREE"}
        </label>
        <label className="field">
          <span>{"Code Fr. Agrimer :"}</span>
          <input data-testid={"SAV"} value={values["SAV"] ?? ''} onChange={(event) => change("SAV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° groupe Fr. Agrimer :"}</span>
          <input data-testid={"GRPSAV"} value={values["GRPSAV"] ?? ''} onChange={(event) => change("GRPSAV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code INSE :"}</span>
          <input data-testid={"INSE"} value={values["INSE"] ?? ''} onChange={(event) => change("INSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code APE :"}</span>
          <input data-testid={"APE"} value={values["APE"] ?? ''} onChange={(event) => change("APE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code PPMCVI :"}</span>
          <input data-testid={"PPMCVI"} value={values["PPMCVI"] ?? ''} onChange={(event) => change("PPMCVI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro TVA :"}</span>
          <input data-testid={"NUM_TVA"} value={values["NUM_TVA"] ?? ''} onChange={(event) => change("NUM_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de SIRET :"}</span>
          <input data-testid={"NUM_SIRET"} value={values["NUM_SIRET"] ?? ''} onChange={(event) => change("NUM_SIRET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Recette douane :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDVITI_RECETTES_DOUANES"} value={values["IDVITI_RECETTES_DOUANES"] ?? ''} onChange={(event) => change("IDVITI_RECETTES_DOUANES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Distillerie Apport. :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDDISTILLERIE_APPORTEUSE"} value={values["IDDISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("IDDISTILLERIE_APPORTEUSE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Banque :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDBANQUES"} value={values["IDBANQUES"] ?? ''} onChange={(event) => change("IDBANQUES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Numéro d'accise :"}</span>
          <input data-testid={"NUM_ACCISE"} value={values["NUM_ACCISE"] ?? ''} onChange={(event) => change("NUM_ACCISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Libellé :"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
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
        <button type="button" data-testid={"Btn_Ajouter_SOUS_ENTREPOSITAIRES"} onClick={() => void ajouter()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"BTN_Modifier_SOUS_ENTREPOSITAIRES"} onClick={() => void modifier()}>
          {"Modifier"}
        </button>
        <button type="button" data-testid={"Btn_EnleverSOUS_ENTREPOSITAIRES"} onClick={() => void enlever()}>
          {"Enlever"}
        </button>
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille()}>
          {"CP et Ville :"}
        </button>
        <button type="button" data-testid={"IMG_Logo"} onClick={() => void imgLogo()}>
          {"IMG_Logo"}
        </button>
        <button type="button" data-testid={"BtnAjouterImage"} onClick={() => void ajouter2()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"BtnEnleverImage"} onClick={() => void enlever2()}>
          {"Enlever"}
        </button>
        <button type="button" data-testid={"Consulte"} onClick={() => void consulter()}>
          {"Consulter"}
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
    </Dialogue>
  );
}
