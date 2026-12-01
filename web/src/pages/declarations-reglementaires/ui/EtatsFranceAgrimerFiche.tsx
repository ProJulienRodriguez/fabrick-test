import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';
import { Dialogue } from '../../../shared/ui';

/**
 * Écran d'origine États FranceAgriMer (« États FranceAgriMer »), lot L3 — Déclarations réglementaires.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function EtatsFranceAgrimerFiche() {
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

  async function selectionSurApports() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel DonneChaineIdApportsDispo
    // À reprendre : appel Menu_APPORTS_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Surcharge_WL.Comparer_ChaineEnumeration
    navigate("liste-des-apports");
  }

  async function selectionSurProduits() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_PRODUITS_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Surcharge_WL.Comparer_ChaineEnumeration
    navigate("liste-des-produits");
  }

  async function selectionSurApporteurs() {
    // À reprendre : appel sql.Convertir_FiltreIn_EN_Enumeration
    // À reprendre : appel Menu_APPORTeurs_Modal
    // À reprendre : appel sql.Convertir_Enumeration_EN_FiltreIn
    // À reprendre : appel Surcharge_WL.Comparer_ChaineEnumeration
    navigate("liste-des-apporteurs");
  }

  async function recalcul() {
    // À reprendre : appel gclFiche:Validation
    setMessage("« Recalcul » : à réaliser.");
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
    <Dialogue titre={"etats-france-agrimer-fiche"} onFermer={fermer} actions={null}>
    <section className="screen" data-page={"etats-france-agrimer-fiche"}>
      <h1>{"etats-france-agrimer-fiche"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"*.Libellé"}</span>
          <input value={values["SAI_Libelle"] ?? ''} onChange={(event) => change("SAI_Libelle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type d'état"}</span>
          <input value={values["TypeEtat"] ?? ''} onChange={(event) => change("TypeEtat", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type M L V"}</span>
          <input value={values["TypeMLV"] ?? ''} onChange={(event) => change("TypeMLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input value={values["Campagne"] ?? ''} onChange={(event) => change("Campagne", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Combo_MC"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_MC"] ?? ''} onChange={(event) => change("Combo_MC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Site apporteur"}</span>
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
          <span>{"* Type d'apport"}</span>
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
          <span>{"Site entête"}</span>
          <input value={values["Saisie_MC"] ?? ''} onChange={(event) => change("Saisie_MC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type d'alcool"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Combo_TYPE_ALCOOL"] ?? ''} onChange={(event) => change("Combo_TYPE_ALCOOL", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Collecte par le distillateur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_Collecte"] ?? ''} onChange={(event) => change("SEL_Collecte", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Type de Vin"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_TypeVin"] ?? ''} onChange={(event) => change("SEL_TypeVin", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Alcool expédié à la carburation"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_Carbu"] ?? ''} onChange={(event) => change("SEL_Carbu", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Redistillation"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_Redisitillation"] ?? ''} onChange={(event) => change("SEL_Redisitillation", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"*Date de l'annexe"}</span>
          <input value={values["SAI_DateEtat"] ?? ''} onChange={(event) => change("SAI_DateEtat", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Période de distillation du"}</span>
          <input value={values["SAI_DebutPeriode"] ?? ''} onChange={(event) => change("SAI_DebutPeriode", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Au"}</span>
          <input value={values["SAI_FinPeriode"] ?? ''} onChange={(event) => change("SAI_FinPeriode", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sollicitation aide"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_AideDistillation"] ?? ''} onChange={(event) => change("SEL_AideDistillation", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Expérimentation"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_Experimentation"] ?? ''} onChange={(event) => change("SEL_Experimentation", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["Sel"] ?? ''} onChange={(event) => change("Sel", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Commentaire"}</span>
          <input value={values["Commentaire"] ?? ''} onChange={(event) => change("Commentaire", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observations"}</span>
          <input value={values["OBSERVATIONS"] ?? ''} onChange={(event) => change("OBSERVATIONS", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["INT_SoldeAnnexe"] === 'true'} onChange={(event) => change("INT_SoldeAnnexe", String(event.target.checked))} />
          {"Solde de l'annexe"}
        </label>
        <label className="field">
          <span>{"* Mode de calcul"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["CMB_ModeCalcul"] ?? ''} onChange={(event) => change("CMB_ModeCalcul", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Volume à affecter"}</span>
          <input value={values["SAI_VOLUMEAAffecter"] ?? ''} onChange={(event) => change("SAI_VOLUMEAAffecter", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids à affecter"}</span>
          <input value={values["SAI_PDSAAffecter"] ?? ''} onChange={(event) => change("SAI_PDSAAffecter", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool puissance à affecter"}</span>
          <input value={values["SAI_ALCPAAffecter"] ?? ''} onChange={(event) => change("SAI_ALCPAAffecter", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Coefficient d'obtention de l'alcool en puissance"}</span>
          <input value={values["SAI_CoefObtentionAlcool"] ?? ''} onChange={(event) => change("SAI_CoefObtentionAlcool", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool obtenu à affecter"}</span>
          <input value={values["SAI_AlcoolAObtenir"] ?? ''} onChange={(event) => change("SAI_AlcoolAObtenir", event.target.value)} />
        </label>
        <label className="field">
          <span>{"*Date livraison"}</span>
          <input value={values["SAI_DateLivraison"] ?? ''} onChange={(event) => change("SAI_DateLivraison", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Alcool Livré"}</span>
          <input value={values["SAI_AlcoolLivre"] ?? ''} onChange={(event) => change("SAI_AlcoolLivre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de ETAT_FRAGRIMER_DETAIL"}</span>
          <input value={values["IDETAT_FRAGRIMER_DETAIL"] ?? ''} onChange={(event) => change("IDETAT_FRAGRIMER_DETAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDETAT_FRAGRIMER_ENTETE"}</span>
          <input value={values["IDETAT_FRAGRIMER_ENTETE"] ?? ''} onChange={(event) => change("IDETAT_FRAGRIMER_ENTETE", event.target.value)} />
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
          <span>{"Code"}</span>
          <input value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids"}</span>
          <input value={values["POIDSNET"] ?? ''} onChange={(event) => change("POIDSNET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. puissance"}</span>
          <input value={values["ALCP"] ?? ''} onChange={(event) => change("ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. obtenu"}</span>
          <input value={values["ALCOOLOBTENU"] ?? ''} onChange={(event) => change("ALCOOLOBTENU", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume"}</span>
          <input value={values["VOLAffecte"] ?? ''} onChange={(event) => change("VOLAffecte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids"}</span>
          <input value={values["PDSAffecte"] ?? ''} onChange={(event) => change("PDSAffecte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. puissance"}</span>
          <input value={values["ALCPAffecte"] ?? ''} onChange={(event) => change("ALCPAffecte", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. obtenu"}</span>
          <input value={values["AlcObtenuAffecte"] ?? ''} onChange={(event) => change("AlcObtenuAffecte", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["VSI"] === 'true'} onChange={(event) => change("VSI", String(event.target.checked))} />
          {"VSI"}
        </label>
        <label className="field">
          <span>{"AlcLivre"}</span>
          <input value={values["AlcLivre"] ?? ''} onChange={(event) => change("AlcLivre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NUMC"}</span>
          <input value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["FLAGCONTRATTERMINE"] === 'true'} onChange={(event) => change("FLAGCONTRATTERMINE", String(event.target.checked))} />
          {"Contrat terminé"}
        </label>
        <label className="field">
          <span>{"IDAPPORTS"}</span>
          <input value={values["IDAPPORTS"] ?? ''} onChange={(event) => change("IDAPPORTS", event.target.value)} />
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
        <button type="button" onClick={() => void selectionSurApports()}>
          {"Sélection sur apports"}
        </button>
        <button type="button" onClick={() => void selectionSurProduits()}>
          {"Sélection sur produits"}
        </button>
        <button type="button" onClick={() => void selectionSurApporteurs()}>
          {"Sélection sur apporteurs"}
        </button>
        <button type="button" onClick={() => void recalcul()}>
          {"Recalcul"}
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
