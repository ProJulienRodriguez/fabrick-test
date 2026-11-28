import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Table_APPORT_TRANSFERT (« Liste des transferts d'apports »), lot L1 — Transferts et livraisons.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeDesTransfertsDApports() {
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

  async function miseAJourRapide() {
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Composant_MAJ_Rapide/Ouvre_Ecran_MAJ/R1] si TableauCherche(Fonctions_Internes.tTabMaj_Table, tcLinéairePremier, "sTable_Source", sTable) > 0 ET PAS (Ouvre(Fen_MAJ, sTable, tTabLocal, sSQLSelectionAUtiliser, sPrefiltreAUtiliser, sAlias_Source)) → `Composant_MAJ_Rapide.Ouvre_Ecran_MAJ` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_MAJ_Rapide/Ouvre_Ecran_MAJ/R2] si PAS (TableauCherche(Fonctions_Internes.tTabMaj_Table, tcLinéairePremier, "sTable_Source", sTable) > 0) → `Composant_MAJ_Rapide.Ouvre_Ecran_MAJ` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : appel Gestion_Niveau_Securite.Demande_Autorisation
    // À reprendre : appel Composant_MAJ_Rapide.Ouvre_Ecran_MAJ
    // À reprendre : appel WCP2_Ecran::Raffraichir_TableComposant
    navigate("mise-a-jour-rapide");
  }

  async function nouveauInser() {
    // Règle d'origine : [Table_APPORT_TRANSFERT/Ouvre_Fiche/R1] si sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → le traitement est interrompu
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
    navigate("fiche-transfert-d-apports");
  }

  async function modifierCtrlM() {
    // Règle d'origine : [Table_APPORT_TRANSFERT/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORT_TRANSFERT/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    navigate("fiche-transfert-d-apports");
  }

  async function supprimerSuppr() {
    // Règle d'origine : [Table_APPORT_TRANSFERT/Supprimer/R1] si TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORT_TRANSFERT/Supprimer/R2] si PAS (TableSelectOccurrence(sTable) = 0) ET Dialogue("%1", sMessage, sVerbeConfirmation) = 1 ET OngletTable = 1 ET PAS ExécuteTraitement("BDD.Controle_Avant_Modifications", trtProcédureProjet, sNomFic, sFiltre, 3) → le traitement est interrompu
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
    // Règle d'origine : [Table_APPORT_TRANSFERT/Ouvre_Fiche/R2] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET TableSelectOccurrence(sTable) = 0 → le message « Aucune ligne sélectionnée dans la liste en cours » est affiché
    // Règle d'origine : [Table_APPORT_TRANSFERT/Ouvre_Fiche/R3] si (sModeOuverture = "Modif" OU sModeOuverture = "Visu") ET PAS (TableSelectOccurrence(sTable) = 0) ET TableSelectOccurrence(sTable) >= 1000 ET Dialogue("Vous avez demandé à passer en modification sur %1 fiche(s). Cette opération peut être relativement longue.", nNombreLigne) = 2 → le message « Vous avez demandé à passer en modification sur [nNombreLigne] fiche(s). Cette opération peut être relativement longue. » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ouvre_Fiche
    navigate("fiche-transfert-d-apports");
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
    <section className="screen" data-ecran={"Table_APPORT_TRANSFERT"}>
      <h1>{"Liste des transferts d'apports"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Identifiant de APPORT_TRANSFERT"}</span>
          <input data-testid={"IDAPPORT_TRANSFERT"} value={values["IDAPPORT_TRANSFERT"] ?? ''} onChange={(event) => change("IDAPPORT_TRANSFERT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type d'apport"}</span>
          <input data-testid={"LIBELLE_APPORTTYPE"} value={values["LIBELLE_APPORTTYPE"] ?? ''} onChange={(event) => change("LIBELLE_APPORTTYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site d'origine"}</span>
          <input data-testid={"LIBELLE_SITEORIGINE"} value={values["LIBELLE_SITEORIGINE"] ?? ''} onChange={(event) => change("LIBELLE_SITEORIGINE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site de destination"}</span>
          <input data-testid={"LIBELLE_SITEDESTINATION"} value={values["LIBELLE_SITEDESTINATION"] ?? ''} onChange={(event) => change("LIBELLE_SITEDESTINATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE_MVT"} value={values["DATE_MVT"] ?? ''} onChange={(event) => change("DATE_MVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"LIBELLE_TRANSFERT"} value={values["LIBELLE_TRANSFERT"] ?? ''} onChange={(event) => change("LIBELLE_TRANSFERT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE_PRODUIT"} value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type Produit"}</span>
          <input data-testid={"TypeMLV"} value={values["TypeMLV"] ?? ''} onChange={(event) => change("TypeMLV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Transporteur"}</span>
          <input data-testid={"RAISON_SOCIALETRANSPORTEUR"} value={values["RAISON_SOCIALETRANSPORTEUR"] ?? ''} onChange={(event) => change("RAISON_SOCIALETRANSPORTEUR", event.target.value)} />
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
          <span>{"Numéro de timbre"}</span>
          <input data-testid={"NUM_TIMBRE"} value={values["NUM_TIMBRE"] ?? ''} onChange={(event) => change("NUM_TIMBRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'accompagnement"}</span>
          <input data-testid={"NUM_DOC_ACCOMPAGNEMENT"} value={values["NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Recette des douanes"}</span>
          <input data-testid={"LIBELLE_RECETTEDOUANES"} value={values["LIBELLE_RECETTEDOUANES"] ?? ''} onChange={(event) => change("LIBELLE_RECETTEDOUANES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Ticket"}</span>
          <input data-testid={"NUM_TICKET"} value={values["NUM_TICKET"] ?? ''} onChange={(event) => change("NUM_TICKET", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date d'arrivée"}</span>
          <input data-testid={"DATE_ARRIVEE"} value={values["DATE_ARRIVEE"] ?? ''} onChange={(event) => change("DATE_ARRIVEE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGFACTURETRANSPORTEUR"} checked={values["FLAGFACTURETRANSPORTEUR"] === 'true'} onChange={(event) => change("FLAGFACTURETRANSPORTEUR", String(event.target.checked))} />
          {"Facture transporteur reçue"}
        </label>
        <label className="field">
          <span>{"N° facture transporteur"}</span>
          <input data-testid={"NUMFACTURETRANSPORTEUR"} value={values["NUMFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("NUMFACTURETRANSPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date facture transporteur"}</span>
          <input data-testid={"DATEFACTURETRANSPORTEUR"} value={values["DATEFACTURETRANSPORTEUR"] ?? ''} onChange={(event) => change("DATEFACTURETRANSPORTEUR", event.target.value)} />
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
        <button type="button" data-testid={"Btn_MAJ_Rapide"} onClick={() => void miseAJourRapide()}>
          {"Mise à jour rapide"}
        </button>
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
