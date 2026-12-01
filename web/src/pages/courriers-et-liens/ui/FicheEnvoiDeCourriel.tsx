import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { emailingEnteteGateway } from '../../../entities/emailing-entete';
import { useGateway } from '../../../shared/di';

/**
 * Écran d'origine Fiche envoi de courriel (« Fiche envoi de courriel »), lot L9 — Courriers et liens.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function FicheEnvoiDeCourriel() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  const emailingEntete = useGateway(emailingEnteteGateway);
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

  async function bouton() {
    // Règle d'origine : [COU-R17] si PAS (HAttacheMémo(EMAILING_ENTETE, PIECEJOINTE_COMPLEMENTAIRE, sFichier)) → le message « [HErreurInfo(hErrMessage)] » est affiché
    // À reprendre : dialogue erreur
    // À reprendre : appel gclFiche.Validation
    // À reprendre : appel erreur
    setMessage("« Bouton » : à réaliser.");
  }

  async function aucun() {
    setMessage("« Aucun » : à réaliser.");
  }

  async function tous() {
    setMessage("« Tous » : à réaliser.");
  }

  async function tous2() {
    setMessage("« Tous » : à réaliser.");
  }

  async function aucun2() {
    setMessage("« Aucun » : à réaliser.");
  }

  async function tous3() {
    setMessage("« Tous » : à réaliser.");
  }

  async function aucun3() {
    setMessage("« Aucun » : à réaliser.");
  }

  async function tous4() {
    setMessage("« Tous » : à réaliser.");
  }

  async function aucun4() {
    setMessage("« Aucun » : à réaliser.");
  }

  async function envoyer() {
    // Règle d'origine : [COU-R18] si Table_emailing..vide → le traitement est interrompu
    // Règle d'origine : [COU-R19] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET OuiNon(Oui, "Voulez-vous lancer l'envoi des emails ?") = Non → le message « Voulez-vous lancer l'envoi des emails ? » est affiché
    // Règle d'origine : [COU-R20] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET SansEspace(srep) = "" → le message « Impossible de déterminer le répertoire par défaut. » est affiché
    // Règle d'origine : [COU-R21] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET PAS fRepCrée(srep) → le message « [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [COU-R22] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET Mode d'envoi = 1 ET OutlookOuvreSession("") = 0 → le message « Impossible d'ouvrir la session outlook. [ErreurInfo()] » est affiché
    // Règle d'origine : [COU-R23] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET PAS (Mode d'envoi = 1) ET PAS EmailOuvreSessionSMTP(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "EmailingSMTPuser"), decrypte(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "EmailingSMTPMDP"), "***", compresseChaîneCourte), Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "EmailingSMTPAdresseServeur"), Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "EmailingSMTPNumPort"), Faux, noption) → le message « Impossible d'établir la connexion [ErreurInfo()] » est affiché
    // Règle d'origine : [COU-R24] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET SansEspace(PIECEJOINTE_COMPLEMENTAIRE_NOM) <> "" ET PAS HExtraitMémo(EMAILING_ENTETE, PIECEJOINTE_COMPLEMENTAIRE, sCheminPJ_Comp) → le message « Extraction de la pièce complémentaire échouée. [herreurinfo(hErrMessage)] » est affiché
    // Règle d'origine : [COU-R25] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET HErreurBlocage() → le message « Fichier EMAILING_DETAIL bloqué par un autre poste. Veuillez le libérer. » est affiché
    // Règle d'origine : [COU-R26] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, Table_emailing.IDEMAILING_DETAIL, hBlocageEcriture) ET HExtraitMémo(EMAILING_DETAIL, PIECEJOINTE, snompdf) = Vrai ET Mode d'envoi = 1 ET PAS EmailEnvoieMessage(nIDSession, MonMessage, emailOptionEncodeEntête) → le message « Impossible d'envoyer l'email : [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [COU-R27] si (Mode d'envoi = 1 OU Mode d'envoi = 3) ET HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, Table_emailing.IDEMAILING_DETAIL, hBlocageEcriture) ET HExtraitMémo(EMAILING_DETAIL, PIECEJOINTE, snompdf) = Vrai ET PAS (Mode d'envoi = 1) ET PAS EmailEnvoieMessage(Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "EmailingSMTPuser"), MonMessage) → le message « Impossible d'envoyer l'email : [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [COU-R28] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET OuiNon(Oui, "Voulez-vous lancer la génération des fichiers pour Jade ?") = Non → le message « Voulez-vous lancer la génération des fichiers pour Jade ? » est affiché
    // Règle d'origine : [COU-R29] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET fRépertoireExiste(srep) ET PAS fRepSupprime(srep, frRécursif) → le message « Le répertoire : [srep] est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [COU-R30] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET fRepCrée(srep) ET SansEspace(PIECEJOINTE_COMPLEMENTAIRE_NOM) <> "" ET PAS HExtraitMémo(EMAILING_ENTETE, PIECEJOINTE_COMPLEMENTAIRE, sCheminPJ_Comp) → le message « Extraction de la pièce complémentaire échouée. [HErreurInfo(hErrMessage)] » est affiché
    // Règle d'origine : [COU-R31] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET fRepCrée(srep) ET PAS (fOuvre(srep + "\Detail_Mailing.txt", foCréation + foLectureEcriture) <> -1) → le message « [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [COU-R32] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET fRepCrée(srep) ET Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") = Vrai ET fRépertoireExiste(srep) ET PAS fRepSupprime(srep, frRécursif) → le message « Le répertoire : [srep] est en cours d'utilisation. génération annulée » est affiché
    // Règle d'origine : [COU-R33] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET fRepCrée(srep) ET Composant_Parametres.Parametre_Lit("Dossier[Préférences]", "GenPDFAussiPourSansMail") = Vrai ET PAS (fOuvre(srep + "\Detail_Mailing.txt", foCréation + foLectureEcriture) <> -1) → le message « [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [COU-R34] si PAS (Mode d'envoi = 1 OU Mode d'envoi = 3) ET PAS (fRepCrée(srep)) → le message « [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [COM-R3] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [COM-R4] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [COM-R5] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [COM-R7] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : modification EMAILING_DETAIL (ligne ou valeurs à déterminer)
    // À reprendre : création EMAILING_DETAIL (ligne ou valeurs à déterminer)
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Avertissement
    // À reprendre : dialogue Info
    // À reprendre : appel MAJ_Onglet_Local
    // À reprendre : appel sablier
    // À reprendre : appel erreur
    // À reprendre : appel Erreur
    // À reprendre : appel Composant_Jauge.Jauge_Ouvre
    // À reprendre : appel Composant_Parametres.Parametre_Lit
    // À reprendre : appel Composant_Jauge.Jauge_avance
    // À reprendre : appel Fichiers_Windows.Supprime_Caractere_Interdit
    // À reprendre : appel HModifie
    // À reprendre : appel Composant_Jauge.Jauge_Ferme
    // À reprendre : appel Genere_Ligne_Detail_Mailing_PDF
    // À reprendre : appel TableAjuste
    try {
      await emailingEntete.create({ "DATE": values["DATE"], "HEURE": values["HEURE"], "LIBELLE": values["LIBELLE"], "OBJETDUMAIL": values["OBJETDUMAIL"], "CORPSDUMAIL": values["CORPSDUMAIL"], "DEMANDEACCUSEDELECTURE": values["DEMANDEACCUSEDELECTURE"], "PIECEJOINTE_COMPLEMENTAIRE_NOM": values["PIECEJOINTE_COMPLEMENTAIRE_NOM"], "STATUTENVOI": values["STATUTENVOI_ENTETE"], "DATEHEURE_MODIFICATION": values["FicheMere_DateMaj"] });
    } catch (cause) {
      setMessage((cause as Error).message);
      return;
    }
    setMessage('Enregistré.');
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
    <section className="screen" data-page={"fiche-envoi-de-courriel"}>
      <h1>{"Fiche envoi de courriel"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Date :"}</span>
          <input value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Heure :"}</span>
          <input value={values["HEURE"] ?? ''} onChange={(event) => change("HEURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé :"}</span>
          <input value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Objet du mail :"}</span>
          <input value={values["OBJETDUMAIL"] ?? ''} onChange={(event) => change("OBJETDUMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Corps du mail :"}</span>
          <input value={values["CORPSDUMAIL"] ?? ''} onChange={(event) => change("CORPSDUMAIL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["DEMANDEACCUSEDELECTURE"] === 'true'} onChange={(event) => change("DEMANDEACCUSEDELECTURE", String(event.target.checked))} />
          {"DEMANDEACCUSEDELECTURE"}
        </label>
        <label className="field">
          <span>{"Pièce jointe comp."}</span>
          <input value={values["PIECEJOINTE_COMPLEMENTAIRE_NOM"] ?? ''} onChange={(event) => change("PIECEJOINTE_COMPLEMENTAIRE_NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Statut :"}</span>
          <input value={values["STATUTENVOI_ENTETE"] ?? ''} onChange={(event) => change("STATUTENVOI_ENTETE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Okad1"] === 'true'} onChange={(event) => change("Okad1", String(event.target.checked))} />
          {"Ok"}
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse email"}</span>
          <input value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Okad2"] === 'true'} onChange={(event) => change("Okad2", String(event.target.checked))} />
          {"Ok"}
        </label>
        <label className="field">
          <span>{"Adresse email 2"}</span>
          <input value={values["ADRESSEEMAIL2"] ?? ''} onChange={(event) => change("ADRESSEEMAIL2", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["Okad3"] === 'true'} onChange={(event) => change("Okad3", String(event.target.checked))} />
          {"Ok"}
        </label>
        <label className="field">
          <span>{"Adresse email 3"}</span>
          <input value={values["ADRESSEEMAIL3"] ?? ''} onChange={(event) => change("ADRESSEEMAIL3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDEMAILING_DETAIL"}</span>
          <input value={values["IDEMAILING_DETAIL"] ?? ''} onChange={(event) => change("IDEMAILING_DETAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Statut"}</span>
          <input value={values["STATUTENVOI"] ?? ''} onChange={(event) => change("STATUTENVOI", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" checked={values["OK2"] === 'true'} onChange={(event) => change("OK2", String(event.target.checked))} />
          {"OK"}
        </label>
        <label className="field">
          <span>{"Apporteur"}</span>
          <input value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCOURRIEL_DETAIL"}</span>
          <input value={values["IDCOURRIEL_DETAIL"] ?? ''} onChange={(event) => change("IDCOURRIEL_DETAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Mode d'envoi"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select value={values["SEL_MODEENVOI"] ?? ''} onChange={(event) => change("SEL_MODEENVOI", event.target.value)}>
            <option value="">—</option>
          </select>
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
        <button type="button" onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" onClick={() => void aucun()}>
          {"Aucun"}
        </button>
        <button type="button" onClick={() => void tous()}>
          {"Tous"}
        </button>
        <button type="button" onClick={() => void tous2()}>
          {"Tous"}
        </button>
        <button type="button" onClick={() => void aucun2()}>
          {"Aucun"}
        </button>
        <button type="button" onClick={() => void tous3()}>
          {"Tous"}
        </button>
        <button type="button" onClick={() => void aucun3()}>
          {"Aucun"}
        </button>
        <button type="button" onClick={() => void tous4()}>
          {"Tous"}
        </button>
        <button type="button" onClick={() => void aucun4()}>
          {"Aucun"}
        </button>
        <button type="button" onClick={() => void envoyer()}>
          {"Envoyer"}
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
  );
}
