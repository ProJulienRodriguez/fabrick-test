import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';

/**
 * Écran d'origine Fiche_PRODUITS (« Fiche produit »), lot L14 — Produits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function FicheProduit() {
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
    <section className="screen" data-ecran={"Fiche_PRODUITS"}>
      <h1>{"Fiche produit"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Code :"}</span>
          <input data-testid={"CODE_PRODUIT"} value={values["CODE_PRODUIT"] ?? ''} onChange={(event) => change("CODE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Libellé :"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Produit douane :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS_DOUANES"} value={values["IDPRODUITS_DOUANES"] ?? ''} onChange={(event) => change("IDPRODUITS_DOUANES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Unité de stockage :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDUNITES_STOCKAGES_1"} value={values["IDUNITES_STOCKAGES_1"] ?? ''} onChange={(event) => change("IDUNITES_STOCKAGES_1", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Unité stock. piquette :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDUNITES_STOCKAGES_2"} value={values["IDUNITES_STOCKAGES_2"] ?? ''} onChange={(event) => change("IDUNITES_STOCKAGES_2", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Famille :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDFAMILLES_PRODUITS"} value={values["IDFAMILLES_PRODUITS"] ?? ''} onChange={(event) => change("IDFAMILLES_PRODUITS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Code apport :"}</span>
          <input data-testid={"CODE_APPORT"} value={values["CODE_APPORT"] ?? ''} onChange={(event) => change("CODE_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Capacité bouteille (l) :"}</span>
          <input data-testid={"CAPACITE_BOUTEILLE"} value={values["CAPACITE_BOUTEILLE"] ?? ''} onChange={(event) => change("CAPACITE_BOUTEILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool min. :"}</span>
          <input data-testid={"DEGRE_MIN"} value={values["DEGRE_MIN"] ?? ''} onChange={(event) => change("DEGRE_MIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool max. :"}</span>
          <input data-testid={"DEGRE_MAX"} value={values["DEGRE_MAX"] ?? ''} onChange={(event) => change("DEGRE_MAX", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré d'alcool bouteille :"}</span>
          <input data-testid={"DEGRE_BOUTEILLE"} value={values["DEGRE_BOUTEILLE"] ?? ''} onChange={(event) => change("DEGRE_BOUTEILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de produit :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CMB_MLV"} value={values["CMB_MLV"] ?? ''} onChange={(event) => change("CMB_MLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Produit de paiement :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS_PAIEMENT"} value={values["IDPRODUITS_PAIEMENT"] ?? ''} onChange={(event) => change("IDPRODUITS_PAIEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Conditionnement :"}</span>
          <input data-testid={"CONDITIONNEMENT"} value={values["CONDITIONNEMENT"] ?? ''} onChange={(event) => change("CONDITIONNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids brut :"}</span>
          <input data-testid={"POIDSBRUT"} value={values["POIDSBRUT"] ?? ''} onChange={(event) => change("POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net :"}</span>
          <input data-testid={"POIDSNET"} value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FISCALISE"} checked={values["FISCALISE"] === 'true'} onChange={(event) => change("FISCALISE", String(event.target.checked))} />
          {"FISCALISE"}
        </label>
        <label className="field">
          <span>{"Type :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDTYPEPRODUITPRODOUANE"} value={values["IDTYPEPRODUITPRODOUANE"] ?? ''} onChange={(event) => change("IDTYPEPRODUITPRODOUANE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Catégorie :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDCATEGORIEPRODUITPRODOUANE"} value={values["IDCATEGORIEPRODUITPRODOUANE"] ?? ''} onChange={(event) => change("IDCATEGORIEPRODUITPRODOUANE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Nomenclature CEE :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDNOMENCLATURE_CEE"} value={values["IDNOMENCLATURE_CEE"] ?? ''} onChange={(event) => change("IDNOMENCLATURE_CEE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Zone viticole :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDZONE_VITICOLE"} value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Description commerciale :"}</span>
          <input data-testid={"DESCRIPTION_COMMERCIALE"} value={values["DESCRIPTION_COMMERCIALE"] ?? ''} onChange={(event) => change("DESCRIPTION_COMMERCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Marque commerciale :"}</span>
          <input data-testid={"MARQUE_COMMERCIALE"} value={values["MARQUE_COMMERCIALE"] ?? ''} onChange={(event) => change("MARQUE_COMMERCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit de stock :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDPRODUITS_STOCK"} value={values["IDPRODUITS_STOCK"] ?? ''} onChange={(event) => change("IDPRODUITS_STOCK", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Degré produit douane:"}</span>
          <input data-testid={"DEGRE_PRODUIT_DOUANE"} value={values["DEGRE_PRODUIT_DOUANE"] ?? ''} onChange={(event) => change("DEGRE_PRODUIT_DOUANE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EXPORT_SORTIE"} checked={values["EXPORT_SORTIE"] === 'true'} onChange={(event) => change("EXPORT_SORTIE", String(event.target.checked))} />
          {"EXPORT_SORTIE"}
        </label>
        <label className="field">
          <span>{"Libellé produit exportation des sorties fichier FranceAgrimer :"}</span>
          <input data-testid={"EXPORT_LIBELLE"} value={values["EXPORT_LIBELLE"] ?? ''} onChange={(event) => change("EXPORT_LIBELLE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ESTINACTIF"} checked={values["ESTINACTIF"] === 'true'} onChange={(event) => change("ESTINACTIF", String(event.target.checked))} />
          {"ESTINACTIF"}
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
