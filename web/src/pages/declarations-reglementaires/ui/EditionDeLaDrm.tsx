import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FEN_DRM_Edition (« Edition de la DRM »), lot L3 — Déclarations réglementaires.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function EditionDeLaDrm() {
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

  async function actualiserF5() {
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R1] si taille(:m_AAAAMM) <> 6 → le message « Année mois de DRM non saisi » est affiché
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R2] si :m_IDSITES_DISTILLERIES = 0 → le message « Site de distillerie non saisi » est affiché
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R3] si PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0 → le message « Site de distillerie sans recette douane » est affiché
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R4] si :m_DRM_DEPOSEE → le message « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » est affiché
    // À reprendre : modification OPERATIONS_ENTETES (ligne ou valeurs à déterminer)
    // À reprendre : modification OPERATIONS_LIGNES (ligne ou valeurs à déterminer)
    // À reprendre : suppression DRM_COMPTEURS_ALCOOL_MENSUEL (ligne ou valeurs à déterminer)
    // À reprendre : création DRM_COMPTEURS_ALCOOL_MENSUEL (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : appel RAD_VALIDE
    setMessage("« Actualiser (F5) » : à réaliser.");
  }

  async function editer() {
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R1] si taille(:m_AAAAMM) <> 6 → le message « Année mois de DRM non saisi » est affiché
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R2] si :m_IDSITES_DISTILLERIES = 0 → le message « Site de distillerie non saisi » est affiché
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R3] si PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0 → le message « Site de distillerie sans recette douane » est affiché
    // Règle d'origine : [Cl_DRM_ENTETE/Controle_DRM/R4] si :m_DRM_DEPOSEE → le message « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » est affiché
    // À reprendre : modification OPERATIONS_ENTETES (ligne ou valeurs à déterminer)
    // À reprendre : modification OPERATIONS_LIGNES (ligne ou valeurs à déterminer)
    // À reprendre : suppression DRM_COMPTEURS_ALCOOL_MENSUEL (ligne ou valeurs à déterminer)
    // À reprendre : création DRM_COMPTEURS_ALCOOL_MENSUEL (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue erreur
    // À reprendre : appel RAD_VALIDE
    setMessage("« Editer » : à réaliser.");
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
    <section className="screen" data-ecran={"FEN_DRM_Edition"}>
      <h1>{"Edition de la DRM"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Mois :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Cmb_Mois"} value={values["Cmb_Mois"] ?? ''} onChange={(event) => change("Cmb_Mois", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"IDPRODUITS_DOUANES"}</span>
          <input data-testid={"IDPRODUITS_DOUANES"} value={values["IDPRODUITS_DOUANES"] ?? ''} onChange={(event) => change("IDPRODUITS_DOUANES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE_PRODUITS_DOUANES"} value={values["LIBELLE_PRODUITS_DOUANES"] ?? ''} onChange={(event) => change("LIBELLE_PRODUITS_DOUANES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Stock début de mois"}</span>
          <input data-testid={"STOCK_DEBUT"} value={values["STOCK_DEBUT"] ?? ''} onChange={(event) => change("STOCK_DEBUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Total Entrées"}</span>
          <input data-testid={"ENTREES"} value={values["ENTREES"] ?? ''} onChange={(event) => change("ENTREES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Total Sorties"}</span>
          <input data-testid={"SORTIES"} value={values["SORTIES"] ?? ''} onChange={(event) => change("SORTIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Stock fin de mois"}</span>
          <input data-testid={"STOCK_FIN"} value={values["STOCK_FIN"] ?? ''} onChange={(event) => change("STOCK_FIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Stock piquette début de mois"}</span>
          <input data-testid={"STOCK_PIQUETTE_DEBUT"} value={values["STOCK_PIQUETTE_DEBUT"] ?? ''} onChange={(event) => change("STOCK_PIQUETTE_DEBUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Total Entrées piquette"}</span>
          <input data-testid={"ENTREES_PIQUETTE"} value={values["ENTREES_PIQUETTE"] ?? ''} onChange={(event) => change("ENTREES_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Total Sorties piquette"}</span>
          <input data-testid={"SORTIES_PIQUETTE"} value={values["SORTIES_PIQUETTE"] ?? ''} onChange={(event) => change("SORTIES_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Stock piquette fin de mois"}</span>
          <input data-testid={"STOCK_PIQUETTE_FIN"} value={values["STOCK_PIQUETTE_FIN"] ?? ''} onChange={(event) => change("STOCK_PIQUETTE_FIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Manquant"}</span>
          <input data-testid={"MANQUANT"} value={values["MANQUANT"] ?? ''} onChange={(event) => change("MANQUANT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Manquant piquette"}</span>
          <input data-testid={"MANQUANT_PIQUETTE"} value={values["MANQUANT_PIQUETTE"] ?? ''} onChange={(event) => change("MANQUANT_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Achat"}</span>
          <input data-testid={"ACHAT"} value={values["ACHAT"] ?? ''} onChange={(event) => change("ACHAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apport"}</span>
          <input data-testid={"APPORT"} value={values["APPORT"] ?? ''} onChange={(event) => change("APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apport piquette"}</span>
          <input data-testid={"APPORT_PIQUETTE"} value={values["APPORT_PIQUETTE"] ?? ''} onChange={(event) => change("APPORT_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mise en œuvre"}</span>
          <input data-testid={"MISE_EN_OEUVRE_ENTREE"} value={values["MISE_EN_OEUVRE_ENTREE"] ?? ''} onChange={(event) => change("MISE_EN_OEUVRE_ENTREE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mise en œuvre piquette"}</span>
          <input data-testid={"MISE_EN_OEUVRE_PIQUETTE_ENTREE"} value={values["MISE_EN_OEUVRE_PIQUETTE_ENTREE"] ?? ''} onChange={(event) => change("MISE_EN_OEUVRE_PIQUETTE_ENTREE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Achat piquette"}</span>
          <input data-testid={"ACHAT_PIQUETTE"} value={values["ACHAT_PIQUETTE"] ?? ''} onChange={(event) => change("ACHAT_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Entrée diverses (relogement, régul ...)"}</span>
          <input data-testid={"ENTREE_DIVERSE"} value={values["ENTREE_DIVERSE"] ?? ''} onChange={(event) => change("ENTREE_DIVERSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Entrée diverses piquette(relogement, régul ...)"}</span>
          <input data-testid={"ENTREE_DIVERSE_PIQUETTE"} value={values["ENTREE_DIVERSE_PIQUETTE"] ?? ''} onChange={(event) => change("ENTREE_DIVERSE_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mise en œuvre"}</span>
          <input data-testid={"MISE_EN_OEUVRE_SORTIE"} value={values["MISE_EN_OEUVRE_SORTIE"] ?? ''} onChange={(event) => change("MISE_EN_OEUVRE_SORTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mise en œuvre piquette"}</span>
          <input data-testid={"MISE_EN_OEUVRE_PIQUETTE_SORTIE"} value={values["MISE_EN_OEUVRE_PIQUETTE_SORTIE"] ?? ''} onChange={(event) => change("MISE_EN_OEUVRE_PIQUETTE_SORTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DAA/DAE/DAC"}</span>
          <input data-testid={"DAA_DAE_DAC"} value={values["DAA_DAE_DAC"] ?? ''} onChange={(event) => change("DAA_DAE_DAC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DAA/DAE/DAC piquette"}</span>
          <input data-testid={"DAA_DAE_DAC_PIQUETTE"} value={values["DAA_DAE_DAC_PIQUETTE"] ?? ''} onChange={(event) => change("DAA_DAE_DAC_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DSA"}</span>
          <input data-testid={"DSA"} value={values["DSA"] ?? ''} onChange={(event) => change("DSA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DSA piquette"}</span>
          <input data-testid={"DSA_PIQUETTE"} value={values["DSA_PIQUETTE"] ?? ''} onChange={(event) => change("DSA_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Conso. fam."}</span>
          <input data-testid={"CF"} value={values["CF"] ?? ''} onChange={(event) => change("CF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Conso. fam. piquette"}</span>
          <input data-testid={"CF_PIQUETTE"} value={values["CF_PIQUETTE"] ?? ''} onChange={(event) => change("CF_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Demi-droit"}</span>
          <input data-testid={"DEMI_DROIT"} value={values["DEMI_DROIT"] ?? ''} onChange={(event) => change("DEMI_DROIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Demi-droit piquette"}</span>
          <input data-testid={"DEMI_DROIT_PIQUETTE"} value={values["DEMI_DROIT_PIQUETTE"] ?? ''} onChange={(event) => change("DEMI_DROIT_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sorties diverses (relogement, régul ...)"}</span>
          <input data-testid={"SORTIE_DIVERSE"} value={values["SORTIE_DIVERSE"] ?? ''} onChange={(event) => change("SORTIE_DIVERSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sorties diverses piquette(relogement, régul ...)"}</span>
          <input data-testid={"SORTIE_DIVERSE_PIQUETTE"} value={values["SORTIE_DIVERSE_PIQUETTE"] ?? ''} onChange={(event) => change("SORTIE_DIVERSE_PIQUETTE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"UNITE"}</span>
          <input data-testid={"UNITE"} value={values["UNITE"] ?? ''} onChange={(event) => change("UNITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Catégorie"}</span>
          <input data-testid={"CATEGORIE"} value={values["CATEGORIE"] ?? ''} onChange={(event) => change("CATEGORIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Detaillee"} value={values["Sel_Detaillee"] ?? ''} onChange={(event) => change("Sel_Detaillee", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Numéro de timbre :"}</span>
          <input data-testid={"NUM_TIMBRE"} value={values["NUM_TIMBRE"] ?? ''} onChange={(event) => change("NUM_TIMBRE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Int_Masquer_Unite"} checked={values["Int_Masquer_Unite"] === 'true'} onChange={(event) => change("Int_Masquer_Unite", String(event.target.checked))} />
          {"Interrupteur"}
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
        <label className="check">
          <input type="checkbox" data-testid={"Int_Masquer"} checked={values["Int_Masquer"] === 'true'} onChange={(event) => change("Int_Masquer", String(event.target.checked))} />
          {"Masquer"}
        </label>
        <label className="field">
          <span>{"Format d'impression :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_format"} value={values["Combo_format"] ?? ''} onChange={(event) => change("Combo_format", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Numéro de timbre (DAA/DSA/DCA) du :"}</span>
          <input data-testid={"DU_DAA"} value={values["DU_DAA"] ?? ''} onChange={(event) => change("DU_DAA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"au :"}</span>
          <input data-testid={"au_DAA"} value={values["au_DAA"] ?? ''} onChange={(event) => change("au_DAA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Année :"}</span>
          <input data-testid={"SaiAnnee"} value={values["SaiAnnee"] ?? ''} onChange={(event) => change("SaiAnnee", event.target.value)} />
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
        <button type="button" data-testid={"Btn_Actualise"} onClick={() => void actualiserF5()}>
          {"Actualiser (F5)"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void editer()}>
          {"Editer"}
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
