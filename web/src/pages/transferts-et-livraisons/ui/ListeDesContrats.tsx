import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine Table_CONTRAT (« Liste des contrats »), lot L1 — Transferts et livraisons.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesContrats() {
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

  async function nouveauInser() {
    // Règle d'origine : [Table_CONTRAT/Ouvre_Fiche/R1] si sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → le traitement est interrompu
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R3] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0 → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements créées automatiquement) » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R4] si sTable = APPORT_TRANSFERT..Nom ET nAction DANS 3 ET Apports_Procedures.Transfert_Avec_Relogement_Prod() ET PAS (FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE = 0) ET HLitRecherchePremier(OPERATIONS_ENTETES, IDOPERATIONS_ENTETES, FicDonnees_Controle_Avant_Suppression.FicDonnees.IDOPERATIONS_ENTETES_SORTIE) ET PAS Gestion_DRM.Controle_DepotDRM(OPERATIONS_ENTETES.AAAAMM, Vrai) → le message « Transfert N° [FicDonnees_Controle_Avant_Suppression.FicDonnees.IDAPPORT_TRANSFERT] La suppression des transferts d'apports n'est pas possible (opérations de relogements crées automatiquement sur un mois dont la DRM est clôturé) » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    ouvrir("liste-des-contrats-fiche");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [Table_CONTRAT/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_CONTRAT/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    ouvrir("liste-des-contrats-fiche");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [Table_CONTRAT/Supprimer/R1] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_CONTRAT/Supprimer/R2] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement("BDD.Controle_Avant_Modifications", trtProcédureProjet, sNomFic, sFiltre, 3) → le traitement est interrompu
    // Règle d'origine : [BDD/Bloque_Enregistrement/R1] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [BDD/Bloque_Enregistrement/R2] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : suppression sNomFic (table absente du modèle)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : appel Supprimer
    setMessage("« Supprimer (Suppr) » : à réaliser.");
  }

  async function imprimerCtrlP() {
    // À reprendre : appel Imprimer
    setMessage("« Imprimer (Ctrl+P) » : à réaliser.");
  }

  async function garderCtrlG() {
    // À reprendre : appel Garder
    setMessage("« Garder (Ctrl+G) » : à réaliser.");
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function consulter() {
    // Règle d'origine : [Table_CONTRAT/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_CONTRAT/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    ouvrir("liste-des-contrats-fiche");
  }

  async function toutVoir() {
    // À reprendre : appel ToutVoir
    setMessage("« Tout Voir » : à réaliser.");
  }

  async function selectionner() {
    // À reprendre : appel Genere_Filtre
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"Table_CONTRAT"}>
      <h1>{"Liste des contrats"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N°contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date d'agrément"}</span>
          <input data-testid={"DATEC"} value={values["DATEC"] ?? ''} onChange={(event) => change("DATEC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume souscrit"}</span>
          <input data-testid={"VOLS"} value={values["VOLS"] ?? ''} onChange={(event) => change("VOLS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit"}</span>
          <input data-testid={"DEGS"} value={values["DEGS"] ?? ''} onChange={(event) => change("DEGS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. souscrit"}</span>
          <input data-testid={"APS"} value={values["APS"] ?? ''} onChange={(event) => change("APS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume enrichi"}</span>
          <input data-testid={"VOLE"} value={values["VOLE"] ?? ''} onChange={(event) => change("VOLE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"AVANCE"} checked={values["AVANCE"] === 'true'} onChange={(event) => change("AVANCE", String(event.target.checked))} />
          {"Avance"}
        </label>
        <label className="field">
          <span>{"Volume minimum"}</span>
          <input data-testid={"VOLMINI"} value={values["VOLMINI"] ?? ''} onChange={(event) => change("VOLMINI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré minimum"}</span>
          <input data-testid={"DEGMINI"} value={values["DEGMINI"] ?? ''} onChange={(event) => change("DEGMINI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur minimum"}</span>
          <input data-testid={"APMINI"} value={values["APMINI"] ?? ''} onChange={(event) => change("APMINI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume maximum"}</span>
          <input data-testid={"VOLMAXI"} value={values["VOLMAXI"] ?? ''} onChange={(event) => change("VOLMAXI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré maximum"}</span>
          <input data-testid={"DEGMAXI"} value={values["DEGMAXI"] ?? ''} onChange={(event) => change("DEGMAXI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur maximum"}</span>
          <input data-testid={"APMAXI"} value={values["APMAXI"] ?? ''} onChange={(event) => change("APMAXI", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APURE"} checked={values["APURE"] === 'true'} onChange={(event) => change("APURE", String(event.target.checked))} />
          {"Apuré"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APURECONF"} checked={values["APURECONF"] === 'true'} onChange={(event) => change("APURECONF", String(event.target.checked))} />
          {"Apuration confirmée"}
        </label>
        <label className="field">
          <span>{"Date limite de paiement"}</span>
          <input data-testid={"DATEECHP"} value={values["DATEECHP"] ?? ''} onChange={(event) => change("DATEECHP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Facturé ou soldé (Numéro Facture)"}</span>
          <input data-testid={"FLFACTURE"} value={values["FLFACTURE"] ?? ''} onChange={(event) => change("FLFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Avance payée (numéro Facture)"}</span>
          <input data-testid={"FLAVANCE"} value={values["FLAVANCE"] ?? ''} onChange={(event) => change("FLAVANCE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison sociale"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type d'apport"}</span>
          <input data-testid={"LIBELLE_APPORT_TYPE"} value={values["LIBELLE_APPORT_TYPE"] ?? ''} onChange={(event) => change("LIBELLE_APPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone Viti"}</span>
          <input data-testid={"LIBELLE_ZONE_VITI"} value={values["LIBELLE_ZONE_VITI"] ?? ''} onChange={(event) => change("LIBELLE_ZONE_VITI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type Vin"}</span>
          <input data-testid={"LIBELLE_TYPEVIN"} value={values["LIBELLE_TYPEVIN"] ?? ''} onChange={(event) => change("LIBELLE_TYPEVIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. Marcs"}</span>
          <input data-testid={"ALCPM"} value={values["ALCPM"] ?? ''} onChange={(event) => change("ALCPM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. Lies"}</span>
          <input data-testid={"ALCPL"} value={values["ALCPL"] ?? ''} onChange={(event) => change("ALCPL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. Vins"}</span>
          <input data-testid={"ALCPV"} value={values["ALCPV"] ?? ''} onChange={(event) => change("ALCPV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. Autres Fluides"}</span>
          <input data-testid={"ALCPF"} value={values["ALCPF"] ?? ''} onChange={(event) => change("ALCPF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb apports"}</span>
          <input data-testid={"NB_APPORTS"} value={values["NB_APPORTS"] ?? ''} onChange={(event) => change("NB_APPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. apports"}</span>
          <input data-testid={"ALCP"} value={values["ALCP"] ?? ''} onChange={(event) => change("ALCP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type Produit"}</span>
          <input data-testid={"TYPE_MLV"} value={values["TYPE_MLV"] ?? ''} onChange={(event) => change("TYPE_MLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. Autres Fluides"}</span>
          <input data-testid={"ALCPS"} value={values["ALCPS"] ?? ''} onChange={(event) => change("ALCPS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          <input data-testid={"RAISON_SOCIALE_COURTIER"} value={values["RAISON_SOCIALE_COURTIER"] ?? ''} onChange={(event) => change("RAISON_SOCIALE_COURTIER", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N°CVI (EVV)"}</span>
          <input data-testid={"NOCVI_EVV"} value={values["NOCVI_EVV"] ?? ''} onChange={(event) => change("NOCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'accise"}</span>
          <input data-testid={"NUM_ACCISE"} value={values["NUM_ACCISE"] ?? ''} onChange={(event) => change("NUM_ACCISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume souscrit initial"}</span>
          <input data-testid={"VOLSI"} value={values["VOLSI"] ?? ''} onChange={(event) => change("VOLSI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré souscrit initial"}</span>
          <input data-testid={"DEGSI"} value={values["DEGSI"] ?? ''} onChange={(event) => change("DEGSI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc.P. souscrit initial"}</span>
          <input data-testid={"APSI"} value={values["APSI"] ?? ''} onChange={(event) => change("APSI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume apports"}</span>
          <input data-testid={"VOLUME"} value={values["VOLUME"] ?? ''} onChange={(event) => change("VOLUME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Solde Volume"}</span>
          <input data-testid={"SOLDEVOL"} value={values["SOLDEVOL"] ?? ''} onChange={(event) => change("SOLDEVOL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"% Volume"}</span>
          <input data-testid={"POURCVOL"} value={values["POURCVOL"] ?? ''} onChange={(event) => change("POURCVOL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tranche"}</span>
          <input data-testid={"TRANCHE"} value={values["TRANCHE"] ?? ''} onChange={(event) => change("TRANCHE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Somme"}</span>
          <input data-testid={"Colonne1"} value={values["Colonne1"] ?? ''} onChange={(event) => change("Colonne1", event.target.value)} />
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
        <button type="button" data-testid={"Nouveau"} onClick={() => void nouveauInser()}>
          {"Nouveau (Inser)"}
        </button>
        <button type="button" data-testid={"Modifier"} onClick={() => void modifierCtrlM()}>
          {"Modifier (Ctrl+M)"}
        </button>
        <button type="button" data-testid={"Supprimer"} onClick={() => void supprimerSuppr()}>
          {"Supprimer (Suppr)"}
        </button>
        <button type="button" data-testid={"Imprimer"} onClick={() => void imprimerCtrlP()}>
          {"Imprimer (Ctrl+P)"}
        </button>
        <button type="button" data-testid={"BtnGarder"} onClick={() => void garderCtrlG()}>
          {"Garder (Ctrl+G)"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Consulte"} onClick={() => void consulter()}>
          {"Consulter"}
        </button>
        <button type="button" data-testid={"BtnToutVoir"} onClick={() => void toutVoir()}>
          {"Tout Voir"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void selectionner()}>
          {"Sélectionner"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
