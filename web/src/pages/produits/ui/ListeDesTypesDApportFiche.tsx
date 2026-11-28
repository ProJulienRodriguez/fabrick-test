import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine Fiche_APPORT_TYPE (« Fiche type d'apport »), lot L14 — Produits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesTypesDApportFiche() {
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

  async function ajouter() {
    // Règle d'origine : [Fiche_APPORT_TYPE/AjouterModifier_Selection/R1] si maSelection:Valeur_Combo(1) > 0 ET HLitRecherchePremier(PRODUITS, IDPRODUITS, nIdProduit) ET PAS (PRODUITS.TypeMLV ~= "V") ET PAS (ouinon("Le produit sélectionné n'est pas un produit vin, il ne peut être lié à un type de vin", "Ajouter le produit sans type de vin?") = oui) → le message « Le produit sélectionné n'est pas un produit vin, il ne peut être lié à un type de vin Ajouter le produit sans type de vin? » est affiché
    // Règle d'origine : [clSelection/Selectionner/R1] si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue ouinon
    // À reprendre : dialogue info
    // À reprendre : appel AjouterModifier_Selection
    ouvrir("selection");
  }

  async function enlever() {
    // Règle d'origine : [Fiche_APPORT_TYPE/Supprimer_Selection/R1] si ouinon("Supprimer la ligne sélectionnée?") <> oui → le message « Supprimer la ligne sélectionnée? » est affiché
    // À reprendre : dialogue ouinon
    // À reprendre : appel Supprimer_Selection
    setMessage("« Enlever » : à réaliser.");
  }

  async function importer() {
    // Règle d'origine : [clSelection/Selectionner/R1] si PAS (Ouvre(FEN_selection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : appel CopierDepuis_Type
    ouvrir("selection");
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
    <Dialogue titre={"Fiche type d'apport"} onFermer={fermer} actions={null}>
    <section className="screen" data-ecran={"Fiche_APPORT_TYPE"}>
      <h1>{"Fiche type d'apport"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Code type"}</span>
          <input data-testid={"CODE"} value={values["CODE"] ?? ''} onChange={(event) => change("CODE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Libellé"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Famille d'apport :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COMBO_IDAPPORT_FAMILLE"} value={values["COMBO_IDAPPORT_FAMILLE"] ?? ''} onChange={(event) => change("COMBO_IDAPPORT_FAMILLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Règlement"}</span>
          <input data-testid={"REGL"} value={values["REGL"] ?? ''} onChange={(event) => change("REGL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"SANSCONTRAT"} checked={values["SANSCONTRAT"] === 'true'} onChange={(event) => change("SANSCONTRAT", String(event.target.checked))} />
          {"SANSCONTRAT"}
        </label>
        <label className="field">
          <span>{"Tolérance volume +"}</span>
          <input data-testid={"TVP"} value={values["TVP"] ?? ''} onChange={(event) => change("TVP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tolérance volume -"}</span>
          <input data-testid={"TVM"} value={values["TVM"] ?? ''} onChange={(event) => change("TVM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tolérance degré +"}</span>
          <input data-testid={"TDP"} value={values["TDP"] ?? ''} onChange={(event) => change("TDP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tolérance degré -"}</span>
          <input data-testid={"TCLIENTX"} value={values["TCLIENTX"] ?? ''} onChange={(event) => change("TCLIENTX", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tolérance alcool +"}</span>
          <input data-testid={"TAP"} value={values["TAP"] ?? ''} onChange={(event) => change("TAP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tolérance alcool -"}</span>
          <input data-testid={"TAM"} value={values["TAM"] ?? ''} onChange={(event) => change("TAM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Période d'apport début"}</span>
          <input data-testid={"APPORTPERIODEDEBUT"} value={values["APPORTPERIODEDEBUT"] ?? ''} onChange={(event) => change("APPORTPERIODEDEBUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Période d'apport fin"}</span>
          <input data-testid={"APPORTPERIODEFIN"} value={values["APPORTPERIODEFIN"] ?? ''} onChange={(event) => change("APPORTPERIODEFIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"de la"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"APPORTANNEEDEBUT"} value={values["APPORTANNEEDEBUT"] ?? ''} onChange={(event) => change("APPORTANNEEDEBUT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"de la"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"APPORTANNEEFIN"} value={values["APPORTANNEEFIN"] ?? ''} onChange={(event) => change("APPORTANNEEFIN", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type Vin"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"m_IDTYPEVIN"} value={values["m_IDTYPEVIN"] ?? ''} onChange={(event) => change("m_IDTYPEVIN", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"m_IDPRODUITS"} value={values["m_IDPRODUITS"] ?? ''} onChange={(event) => change("m_IDPRODUITS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"m_IDZONE_VITICOLE"} value={values["m_IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("m_IDZONE_VITICOLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"D° Mini."}</span>
          <input data-testid={"m_DEGMINI"} value={values["m_DEGMINI"] ?? ''} onChange={(event) => change("m_DEGMINI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Maxi"}</span>
          <input data-testid={"m_DEGMAXI"} value={values["m_DEGMAXI"] ?? ''} onChange={(event) => change("m_DEGMAXI", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"m_DEGOBL1"} checked={values["m_DEGOBL1"] === 'true'} onChange={(event) => change("m_DEGOBL1", String(event.target.checked))} />
          {"D° Obligatoire"}
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_ModeCalcul"} value={values["SEL_ModeCalcul"] ?? ''} onChange={(event) => change("SEL_ModeCalcul", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Le"}</span>
          <input data-testid={"DTECH"} value={values["DTECH"] ?? ''} onChange={(event) => change("DTECH", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*du"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_BDPAPP"} value={values["SEL_BDPAPP"] ?? ''} onChange={(event) => change("SEL_BDPAPP", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Plus"}</span>
          <input data-testid={"NBRMOIS"} value={values["NBRMOIS"] ?? ''} onChange={(event) => change("NBRMOIS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"et moins"}</span>
          <input data-testid={"NBRJOURS"} value={values["NBRJOURS"] ?? ''} onChange={(event) => change("NBRJOURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux réduit"}</span>
          <input data-testid={"TAUXR"} value={values["TAUXR"] ?? ''} onChange={(event) => change("TAUXR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux plein"}</span>
          <input data-testid={"TAUXP"} value={values["TAUXP"] ?? ''} onChange={(event) => change("TAUXP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observation"}</span>
          <input data-testid={"OBSERVATION"} value={values["OBSERVATION"] ?? ''} onChange={(event) => change("OBSERVATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Code France AgriMer"}</span>
          <input data-testid={"SAI_CodeFrAgriMer"} value={values["SAI_CodeFrAgriMer"] ?? ''} onChange={(event) => change("SAI_CodeFrAgriMer", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code type vin France AgriMer"}</span>
          <input data-testid={"SAI_CodeFrAgriMerTypeVin"} value={values["SAI_CodeFrAgriMerTypeVin"] ?? ''} onChange={(event) => change("SAI_CodeFrAgriMerTypeVin", event.target.value)} />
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
        <button type="button" data-testid={"Btn_Ajouter_Composition"} onClick={() => void ajouter()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"Btn_EnleverComposition"} onClick={() => void enlever()}>
          {"Enlever"}
        </button>
        <button type="button" data-testid={"Btn_CopierDepuisType"} onClick={() => void importer()}>
          {"Importer"}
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
