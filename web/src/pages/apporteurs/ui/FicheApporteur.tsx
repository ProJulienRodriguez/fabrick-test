import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysCompteurJDBGateway } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { navigate, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine Fiche_APPORTEURS (« Fiche Apporteur »), lot L5 — Apporteurs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function FicheApporteur() {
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

  async function cpEtVille() {
    setMessage("« * CP et Ville : » : à réaliser.");
  }

  async function cpEtVille2() {
    setMessage("« CP et Ville : » : à réaliser.");
  }

  async function copierLesInformationsDeLApporteurDansLExploitation() {
    // Règle d'origine : [Fiche_APPORTEURS/Btn_MajExploitation.Clic/R1] si Dialogue("Confirmez-vous la copie des champs de l'apporteur dans les champs de l'exploitation ?") = 2 → le message « Confirmez-vous la copie des champs de l'apporteur dans les champs de l'exploitation ? » est affiché
    // À reprendre : dialogue Dialogue
    // À reprendre : appel Copie_Apporteur_Dans_Exploitation
    setMessage("« Copier les informations de l'apporteur dans l'exploitation » : à réaliser.");
  }

  async function atgp() {
    // À reprendre : appel Composant_DematFacture.menu_OuvrePPF
    ouvrir("liste-adresse-electronique-de-facturation");
  }

  async function ajouter() {
    // À reprendre : création APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ajouter_Selection
    navigate("liste-des-contacts");
  }

  async function enlever() {
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_3/R1] si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → le message « Dissocier ce contact de l'apporteur ? » est affiché
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_6/R1] si OuiNon("Supprimer ce mouvement de part sociale ?") <> Oui → le message « Supprimer ce mouvement de part sociale ? » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R1] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R2] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_7/R1] si OuiNon("Supprimer cet IBAN ?") <> Oui → le message « Supprimer cet IBAN ? » est affiché
    // À reprendre : suppression APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : suppression PARTS_HISTORIQUE_MVT (ligne ou valeurs à déterminer)
    // À reprendre : suppression CCCAVET4 (ligne ou valeurs à déterminer)
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel Supprimer_Selection
    setMessage("« Enlever » : à réaliser.");
  }

  async function creationDUnContact() {
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Ecrans/MDIFenetre_En_Cours/R1] si sAlias = "" → `MDIFenetre_En_Cours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Menu_CONTACTS_MDI
    ouvrir("liste-des-contacts-fiche");
  }

  async function modifier() {
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Modifier_Selection
    ouvrir("liste-des-contacts-fiche");
  }

  async function pJ() {
    // Règle d'origine : [Fiche_APPORTEURS/P_J.Clic/R1] si HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, IDEMAILING_DETAIL) ET fFichierExiste(sFichierTemp) ET PAS fSupprime(sFichierTemp) → le message « [ErreurInfo(errMessage)] » est affiché
    // Règle d'origine : [Fiche_APPORTEURS/P_J.Clic/R2] si HLitRecherchePremier(EMAILING_DETAIL, IDEMAILING_DETAIL, IDEMAILING_DETAIL) ET HInfoMémo(EMAILING_DETAIL, PIECEJOINTE) <> "" ET PAS (HExtraitMémo(EMAILING_DETAIL, PIECEJOINTE, sFichierTemp)) → le message « [HErreurInfo(hErrComplet)] » est affiché
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Erreur
    // À reprendre : appel erreur
    // À reprendre : appel Erreur
    setMessage("« P.J. » : à réaliser.");
  }

  async function supprimer() {
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_3/R1] si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → le message « Dissocier ce contact de l'apporteur ? » est affiché
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_6/R1] si OuiNon("Supprimer ce mouvement de part sociale ?") <> Oui → le message « Supprimer ce mouvement de part sociale ? » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R1] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R2] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_7/R1] si OuiNon("Supprimer cet IBAN ?") <> Oui → le message « Supprimer cet IBAN ? » est affiché
    // À reprendre : suppression APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : suppression PARTS_HISTORIQUE_MVT (ligne ou valeurs à déterminer)
    // À reprendre : suppression CCCAVET4 (ligne ou valeurs à déterminer)
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel Supprimer_Selection
    setMessage("« Supprimer » : à réaliser.");
  }

  async function modifier2() {
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Modifier_Selection
    ouvrir("liste-des-contacts-fiche");
  }

  async function consulter() {
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Visualiser_Selection
    ouvrir("liste-de-l-historique-des-parts-fiche");
  }

  async function ajouter2() {
    // À reprendre : création APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ajouter_Selection
    navigate("liste-des-contacts");
  }

  async function ajouter3() {
    // À reprendre : création APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Ajouter_Selection
    navigate("liste-des-contacts");
  }

  async function consulter2() {
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Visualiser_Selection
    ouvrir("liste-de-l-historique-des-parts-fiche");
  }

  async function modifier3() {
    // À reprendre : dialogue Dialogue
    // À reprendre : dialogue info
    // À reprendre : appel Modifier_Selection
    ouvrir("liste-des-contacts-fiche");
  }

  async function supprimer2() {
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_3/R1] si OuiNon("Dissocier ce contact de l'apporteur ?") <> Oui → le message « Dissocier ce contact de l'apporteur ? » est affiché
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_6/R1] si OuiNon("Supprimer ce mouvement de part sociale ?") <> Oui → le message « Supprimer ce mouvement de part sociale ? » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R1] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0 → le message « La sélection possède des mouvements de contrepartie Suppression impossible » est affiché
    // Règle d'origine : [BDD/Controle_Avant_Modifications/R2] si sTable = PARTS_HISTORIQUE_MVT..nom ET nAction = 3 ET PAS (FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("RIGHT(NUM_ORDRE,1)='2'", Vrai) > 0) ET FicDonnees_Controle_Avant_Suppression:CHERCHE_DANS_SELECTION("MOUVEMENT_VALIDE=1", Vrai) > 0 → le message « La sélection possède des mouvements validés Suppression impossible » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Fiche_APPORTEURS/Supprimer_Selection_P1_7/R1] si OuiNon("Supprimer cet IBAN ?") <> Oui → le message « Supprimer cet IBAN ? » est affiché
    // À reprendre : suppression APPORTEURS_CONTACTS (ligne ou valeurs à déterminer)
    // À reprendre : suppression PARTS_HISTORIQUE_MVT (ligne ou valeurs à déterminer)
    // À reprendre : suppression CCCAVET4 (ligne ou valeurs à déterminer)
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Info
    // À reprendre : appel Supprimer_Selection
    setMessage("« Supprimer » : à réaliser.");
  }

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fiche_APPORTEURS/Actualiser_Feux/R1] si NUM_MANDAT <> "" ET PAS HEnDehors(sdApporteur_Fiche_Actualiser_Feux) → le message « Matricule : [NUM_MANDAT] déjà utilisé par l'apporteur [sdApporteur_Fiche_Actualiser_Feux.CODE_APPORTEUR] [sdApporteur_Fiche_Actualiser_Feux.RAISON_SOCIALE] » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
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
    <section className="screen" data-ecran={"Fiche_APPORTEURS"}>
      <h1>{"Fiche Apporteur"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"* Type :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDTYPE_APPORTEUR"} value={values["IDTYPE_APPORTEUR"] ?? ''} onChange={(event) => change("IDTYPE_APPORTEUR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EST_INACTIF"} checked={values["EST_INACTIF"] === 'true'} onChange={(event) => change("EST_INACTIF", String(event.target.checked))} />
          {"EST_INACTIF"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ADHERENT"} checked={values["ADHERENT"] === 'true'} onChange={(event) => change("ADHERENT", String(event.target.checked))} />
          {"ADHERENT"}
        </label>
        <label className="field">
          <span>{"Site apporteur :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Distillerie apporteuse :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDDISTILLERIE_APPORTEUSE"} value={values["IDDISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("IDDISTILLERIE_APPORTEUSE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Groupement :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDAPPORTEURS_GROUPEMENT"} value={values["IDAPPORTEURS_GROUPEMENT"] ?? ''} onChange={(event) => change("IDAPPORTEURS_GROUPEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Nom :"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom :"}</span>
          <input data-testid={"PRENOM"} value={values["PRENOM"] ?? ''} onChange={(event) => change("PRENOM", event.target.value)} />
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
          <span>{"Télécopie :"}</span>
          <input data-testid={"TELECOPIE"} value={values["TELECOPIE"] ?? ''} onChange={(event) => change("TELECOPIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"EMail :"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENVOI_EMAILING"} checked={values["ENVOI_EMAILING"] === 'true'} onChange={(event) => change("ENVOI_EMAILING", String(event.target.checked))} />
          {"ENVOI_EMAILING"}
        </label>
        <label className="field">
          <span>{"Site internet :"}</span>
          <input data-testid={"ADRESSESITE"} value={values["ADRESSESITE"] ?? ''} onChange={(event) => change("ADRESSESITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date naissance :"}</span>
          <input data-testid={"DATENAISSANCE"} value={values["DATENAISSANCE"] ?? ''} onChange={(event) => change("DATENAISSANCE", event.target.value)} />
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
          <span>{"Téléphone Portable :"}</span>
          <input data-testid={"TELEPHONEPORTABLE"} value={values["TELEPHONEPORTABLE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom de l'exploitation :"}</span>
          <input data-testid={"NOME"} value={values["NOME"] ?? ''} onChange={(event) => change("NOME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1 :"}</span>
          <input data-testid={"ADRESSE1E"} value={values["ADRESSE1E"] ?? ''} onChange={(event) => change("ADRESSE1E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2 :"}</span>
          <input data-testid={"ADRESSE2E"} value={values["ADRESSE2E"] ?? ''} onChange={(event) => change("ADRESSE2E", event.target.value)} />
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
          <span>{"EMail :"}</span>
          <input data-testid={"ADRESSEEMAILE"} value={values["ADRESSEEMAILE"] ?? ''} onChange={(event) => change("ADRESSEEMAILE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site internet :"}</span>
          <input data-testid={"ADRESSESITEE"} value={values["ADRESSESITEE"] ?? ''} onChange={(event) => change("ADRESSESITEE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENVOI_EMAILINGE"} checked={values["ENVOI_EMAILINGE"] === 'true'} onChange={(event) => change("ENVOI_EMAILINGE", String(event.target.checked))} />
          {"ENVOI_EMAILINGE"}
        </label>
        <label className="field">
          <span>{"Téléphone 1 :"}</span>
          <input data-testid={"TELEPHONE1E"} value={values["TELEPHONE1E"] ?? ''} onChange={(event) => change("TELEPHONE1E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 2 :"}</span>
          <input data-testid={"TELEPHONE2E"} value={values["TELEPHONE2E"] ?? ''} onChange={(event) => change("TELEPHONE2E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone Portable :"}</span>
          <input data-testid={"TELEPHONEPORTABLEE"} value={values["TELEPHONEPORTABLEE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Télécopie :"}</span>
          <input data-testid={"TELECOPIEE"} value={values["TELECOPIEE"] ?? ''} onChange={(event) => change("TELECOPIEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse com. :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"ADRESSE_COMMUNICATION"} value={values["ADRESSE_COMMUNICATION"] ?? ''} onChange={(event) => change("ADRESSE_COMMUNICATION", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"* Pays :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"CBO_Pays"} value={values["CBO_Pays"] ?? ''} onChange={(event) => change("CBO_Pays", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"N°CVI (EVV) :"}</span>
          <input data-testid={"NOCVI_EVV"} value={values["NOCVI_EVV"] ?? ''} onChange={(event) => change("NOCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Commune déclaration :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDVITI_COMMUNES"} value={values["IDVITI_COMMUNES"] ?? ''} onChange={(event) => change("IDVITI_COMMUNES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ASSUJETTITVA"} checked={values["ASSUJETTITVA"] === 'true'} onChange={(event) => change("ASSUJETTITVA", String(event.target.checked))} />
          {"ASSUJETTITVA"}
        </label>
        <label className="field">
          <span>{"Numéro TVA :"}</span>
          <input data-testid={"NUM_TVA"} value={values["NUM_TVA"] ?? ''} onChange={(event) => change("NUM_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'accise :"}</span>
          <input data-testid={"NUM_ACCISE"} value={values["NUM_ACCISE"] ?? ''} onChange={(event) => change("NUM_ACCISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro bouilleur de cru :"}</span>
          <input data-testid={"NUM_BOUILLEUR"} value={values["NUM_BOUILLEUR"] ?? ''} onChange={(event) => change("NUM_BOUILLEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de SIRET :"}</span>
          <input data-testid={"NUM_SIRET"} value={values["NUM_SIRET"] ?? ''} onChange={(event) => change("NUM_SIRET", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"RENTE"} checked={values["RENTE"] === 'true'} onChange={(event) => change("RENTE", String(event.target.checked))} />
          {"RENTE"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"DEMITARIF"} checked={values["DEMITARIF"] === 'true'} onChange={(event) => change("DEMITARIF", String(event.target.checked))} />
          {"DEMITARIF"}
        </label>
        <label className="field">
          <span>{"Secteur :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDSECTEUR"} value={values["IDSECTEUR"] ?? ''} onChange={(event) => change("IDSECTEUR", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Racine comptable :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDRACINE_COMPTABLE"} value={values["IDRACINE_COMPTABLE"] ?? ''} onChange={(event) => change("IDRACINE_COMPTABLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Numéro de compte comptable :"}</span>
          <input data-testid={"NUM_CPT"} value={values["NUM_CPT"] ?? ''} onChange={(event) => change("NUM_CPT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APPORTEUR_MARC"} checked={values["APPORTEUR_MARC"] === 'true'} onChange={(event) => change("APPORTEUR_MARC", String(event.target.checked))} />
          {"APPORTEUR_MARC"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"TRANSPORT_ADHERENT"} checked={values["TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"TRANSPORT_ADHERENT"}
        </label>
        <label className="field">
          <span>{"Transporteur :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDTRANSPORTEURS"} value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Mode règlement :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDMODE_REGLEMENT"} value={values["IDMODE_REGLEMENT"] ?? ''} onChange={(event) => change("IDMODE_REGLEMENT", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENRICHISSEMENT"} checked={values["ENRICHISSEMENT"] === 'true'} onChange={(event) => change("ENRICHISSEMENT", String(event.target.checked))} />
          {"ENRICHISSEMENT"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"MANDAT"} checked={values["MANDAT"] === 'true'} onChange={(event) => change("MANDAT", String(event.target.checked))} />
          {"MANDAT"}
        </label>
        <label className="field">
          <span>{"Date mandat :"}</span>
          <input data-testid={"DATE_MANDAT"} value={values["DATE_MANDAT"] ?? ''} onChange={(event) => change("DATE_MANDAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Matricule :"}</span>
          <input data-testid={"NUM_MANDAT"} value={values["NUM_MANDAT"] ?? ''} onChange={(event) => change("NUM_MANDAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observations :"}</span>
          <input data-testid={"OBSERVATIONS"} value={values["OBSERVATIONS"] ?? ''} onChange={(event) => change("OBSERVATIONS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Dépôt :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDDEPOTS"} value={values["IDDEPOTS"] ?? ''} onChange={(event) => change("IDDEPOTS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Courtier :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDCOURTIERS"} value={values["IDCOURTIERS"] ?? ''} onChange={(event) => change("IDCOURTIERS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Registre du commerce :"}</span>
          <input data-testid={"REGISTRE_COMMERCE"} value={values["REGISTRE_COMMERCE"] ?? ''} onChange={(event) => change("REGISTRE_COMMERCE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APPORTEUR_PARTIEL"} checked={values["APPORTEUR_PARTIEL"] === 'true'} onChange={(event) => change("APPORTEUR_PARTIEL", String(event.target.checked))} />
          {"APPORTEUR_PARTIEL"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APPORTEUR_LIES"} checked={values["APPORTEUR_LIES"] === 'true'} onChange={(event) => change("APPORTEUR_LIES", String(event.target.checked))} />
          {"APPORTEUR_LIES"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_APPORTEUR_HORSGROUPEMENT"} checked={values["INT_APPORTEUR_HORSGROUPEMENT"] === 'true'} onChange={(event) => change("INT_APPORTEUR_HORSGROUPEMENT", String(event.target.checked))} />
          {"Apporteur faisant partie d'un groupement mais apportant en direct et en totalité"}
        </label>
        <label className="field">
          <span>{"Lieu service des impôts"}</span>
          <input data-testid={"LIEU_SERVICE_IMPOTS"} value={values["LIEU_SERVICE_IMPOTS"] ?? ''} onChange={(event) => change("LIEU_SERVICE_IMPOTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDElectroniqueDeFacturation"}</span>
          <input data-testid={"IDElectroniqueDeFacturation"} value={values["IDElectroniqueDeFacturation"] ?? ''} onChange={(event) => change("IDElectroniqueDeFacturation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS_CONTACTS"}</span>
          <input data-testid={"IDAPPORTEURS_CONTACTS"} value={values["IDAPPORTEURS_CONTACTS"] ?? ''} onChange={(event) => change("IDAPPORTEURS_CONTACTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCONTACTS"}</span>
          <input data-testid={"IDCONTACTS"} value={values["IDCONTACTS"] ?? ''} onChange={(event) => change("IDCONTACTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"PRENOM"} value={values["PRENOM"] ?? ''} onChange={(event) => change("PRENOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Fonction"}</span>
          <input data-testid={"LIBELLE_FONCTION"} value={values["LIBELLE_FONCTION"] ?? ''} onChange={(event) => change("LIBELLE_FONCTION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 1"}</span>
          <input data-testid={"TELEPHONE1"} value={values["TELEPHONE1"] ?? ''} onChange={(event) => change("TELEPHONE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Téléphone 2"}</span>
          <input data-testid={"TELEPHONE2"} value={values["TELEPHONE2"] ?? ''} onChange={(event) => change("TELEPHONE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Portable"}</span>
          <input data-testid={"TELEPHONEPORTABLE"} value={values["TELEPHONEPORTABLE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Email"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 1"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse 2"}</span>
          <input data-testid={"ADRESSE2"} value={values["ADRESSE2"] ?? ''} onChange={(event) => change("ADRESSE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code postal"}</span>
          <input data-testid={"CODEPOSTAL"} value={values["CODEPOSTAL"] ?? ''} onChange={(event) => change("CODEPOSTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"VILLE"} value={values["VILLE"] ?? ''} onChange={(event) => change("VILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Pays"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"PAYS"} value={values["PAYS"] ?? ''} onChange={(event) => change("PAYS", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Matricule"}</span>
          <input data-testid={"NUM_MANDAT_CONTACT"} value={values["NUM_MANDAT_CONTACT"] ?? ''} onChange={(event) => change("NUM_MANDAT_CONTACT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observations"}</span>
          <input data-testid={"OBSERVATIONS"} value={values["OBSERVATIONS"] ?? ''} onChange={(event) => change("OBSERVATIONS", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INVITATIONAG"} checked={values["INVITATIONAG"] === 'true'} onChange={(event) => change("INVITATIONAG", String(event.target.checked))} />
          {"Invitation AG"}
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE"} value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Heure"}</span>
          <input data-testid={"HEURE"} value={values["HEURE"] ?? ''} onChange={(event) => change("HEURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Objet du mail"}</span>
          <input data-testid={"OBJETDUMAIL"} value={values["OBJETDUMAIL"] ?? ''} onChange={(event) => change("OBJETDUMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse email"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de EMAILING_DETAIL"}</span>
          <input data-testid={"IDEMAILING_DETAIL"} value={values["IDEMAILING_DETAIL"] ?? ''} onChange={(event) => change("IDEMAILING_DETAIL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENVOIPARCOURRIER"} checked={values["ENVOIPARCOURRIER"] === 'true'} onChange={(event) => change("ENVOIPARCOURRIER", String(event.target.checked))} />
          {"Envoi par courrier"}
        </label>
        <label className="field">
          <span>{"Adresse email 2"}</span>
          <input data-testid={"ADRESSEEMAIL2"} value={values["ADRESSEEMAIL2"] ?? ''} onChange={(event) => change("ADRESSEEMAIL2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse email 3"}</span>
          <input data-testid={"ADRESSEEMAIL3"} value={values["ADRESSEEMAIL3"] ?? ''} onChange={(event) => change("ADRESSEEMAIL3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone Viticole :"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"IDZONE_VITICOLE"} value={values["IDZONE_VITICOLE"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Date d'adhésion :"}</span>
          <input data-testid={"DATE_ADHESION"} value={values["DATE_ADHESION"] ?? ''} onChange={(event) => change("DATE_ADHESION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date de fin d'engagement :"}</span>
          <input data-testid={"DATE_FIN_ENGAGEMENT"} value={values["DATE_FIN_ENGAGEMENT"] ?? ''} onChange={(event) => change("DATE_FIN_ENGAGEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de PARTS_HISTORIQUE"}</span>
          <input data-testid={"IDPARTS_HISTORIQUE"} value={values["IDPARTS_HISTORIQUE"] ?? ''} onChange={(event) => change("IDPARTS_HISTORIQUE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° d'ordre"}</span>
          <input data-testid={"NUM_ORDRE"} value={values["NUM_ORDRE"] ?? ''} onChange={(event) => change("NUM_ORDRE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de folio"}</span>
          <input data-testid={"NUM_FOLIO"} value={values["NUM_FOLIO"] ?? ''} onChange={(event) => change("NUM_FOLIO", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date Mvt"}</span>
          <input data-testid={"DATE_MVT"} value={values["DATE_MVT"] ?? ''} onChange={(event) => change("DATE_MVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de PARTS_CODEMVT"}</span>
          <input data-testid={"IDPARTS_CODEMVT"} value={values["IDPARTS_CODEMVT"] ?? ''} onChange={(event) => change("IDPARTS_CODEMVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Parts"}</span>
          <input data-testid={"LIBELLE_CODEMVT"} value={values["LIBELLE_CODEMVT"] ?? ''} onChange={(event) => change("LIBELLE_CODEMVT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de PARTS_TYPE"}</span>
          <input data-testid={"IDPARTS_TYPE"} value={values["IDPARTS_TYPE"] ?? ''} onChange={(event) => change("IDPARTS_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type Mvt"}</span>
          <input data-testid={"LIBELLE_TYPES"} value={values["LIBELLE_TYPES"] ?? ''} onChange={(event) => change("LIBELLE_TYPES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Identifiant de APPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS_PS"} value={values["IDAPPORTEURS_PS"] ?? ''} onChange={(event) => change("IDAPPORTEURS_PS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"CODE_APPORTEUR_PS"} value={values["CODE_APPORTEUR_PS"] ?? ''} onChange={(event) => change("CODE_APPORTEUR_PS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison_sociale_PS"}</span>
          <input data-testid={"Raison_sociale_PS"} value={values["Raison_sociale_PS"] ?? ''} onChange={(event) => change("Raison_sociale_PS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Apporteurs en contrepartie"}</span>
          <input data-testid={"IDAPPORTEURS_CONTREPARTIE"} value={values["IDAPPORTEURS_CONTREPARTIE"] ?? ''} onChange={(event) => change("IDAPPORTEURS_CONTREPARTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code apporteur"}</span>
          <input data-testid={"CODE_APPORTEUR_CONTREPARTIE"} value={values["CODE_APPORTEUR_CONTREPARTIE"] ?? ''} onChange={(event) => change("CODE_APPORTEUR_CONTREPARTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Contre partie"}</span>
          <input data-testid={"Raison_sociale_CONTREPARTIE"} value={values["Raison_sociale_CONTREPARTIE"] ?? ''} onChange={(event) => change("Raison_sociale_CONTREPARTIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Débit"}</span>
          <input data-testid={"DEBIT"} value={values["DEBIT"] ?? ''} onChange={(event) => change("DEBIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Crédit"}</span>
          <input data-testid={"CREDIT"} value={values["CREDIT"] ?? ''} onChange={(event) => change("CREDIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Libellé"}</span>
          <input data-testid={"LIBELLE"} value={values["LIBELLE"] ?? ''} onChange={(event) => change("LIBELLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Observation"}</span>
          <input data-testid={"OBSERVATION"} value={values["OBSERVATION"] ?? ''} onChange={(event) => change("OBSERVATION", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"MOUVEMENT_VALIDE"} checked={values["MOUVEMENT_VALIDE"] === 'true'} onChange={(event) => change("MOUVEMENT_VALIDE", String(event.target.checked))} />
          {"Validé"}
        </label>
        <label className="field">
          <span>{"Nombre :"}</span>
          <input data-testid={"Sai_SoldePS"} value={values["Sai_SoldePS"] ?? ''} onChange={(event) => change("Sai_SoldePS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Valorisation :"}</span>
          <input data-testid={"Sai_Solde_Valorise_PS"} value={values["Sai_Solde_Valorise_PS"] ?? ''} onChange={(event) => change("Sai_Solde_Valorise_PS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC: code banque"}</span>
          <input data-testid={"T4BICCodeBANQ"} value={values["T4BICCodeBANQ"] ?? ''} onChange={(event) => change("T4BICCodeBANQ", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC: Code Pays"}</span>
          <input data-testid={"T4BICCodeIsoPays"} value={values["T4BICCodeIsoPays"] ?? ''} onChange={(event) => change("T4BICCodeIsoPays", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC : Localisation"}</span>
          <input data-testid={"T4BICLocalisation"} value={values["T4BICLocalisation"] ?? ''} onChange={(event) => change("T4BICLocalisation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"BIC: Branch Code"}</span>
          <input data-testid={"T4BICBranchCode"} value={values["T4BICBranchCode"] ?? ''} onChange={(event) => change("T4BICBranchCode", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IBAN : Code Pays"}</span>
          <input data-testid={"T4IBANCodePays"} value={values["T4IBANCodePays"] ?? ''} onChange={(event) => change("T4IBANCodePays", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IBAN: Clé"}</span>
          <input data-testid={"T4IBANCle"} value={values["T4IBANCle"] ?? ''} onChange={(event) => change("T4IBANCle", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IBAN: BBAN"}</span>
          <input data-testid={"T4IBANBBAN"} value={values["T4IBANBBAN"] ?? ''} onChange={(event) => change("T4IBANBBAN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Id Auto"}</span>
          <input data-testid={"IDCCCAVET4"} value={values["IDCCCAVET4"] ?? ''} onChange={(event) => change("IDCCCAVET4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Titulaire du compte"}</span>
          <input data-testid={"T4RIBTITU"} value={values["T4RIBTITU"] ?? ''} onChange={(event) => change("T4RIBTITU", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom Banque"}</span>
          <input data-testid={"T4RIBNOMBANQ"} value={values["T4RIBNOMBANQ"] ?? ''} onChange={(event) => change("T4RIBNOMBANQ", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse Banque"}</span>
          <input data-testid={"T4RIBADRBANQ"} value={values["T4RIBADRBANQ"] ?? ''} onChange={(event) => change("T4RIBADRBANQ", event.target.value)} />
        </label>
        <label className="field">
          <span>{"RUM"}</span>
          <input data-testid={"T4RUM"} value={values["T4RUM"] ?? ''} onChange={(event) => change("T4RUM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date RUM"}</span>
          <input data-testid={"T4RUMDATE"} value={values["T4RUMDATE"] ?? ''} onChange={(event) => change("T4RUMDATE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"T4FRST"} checked={values["T4FRST"] === 'true'} onChange={(event) => change("T4FRST", String(event.target.checked))} />
          {"FIRST"}
        </label>
        <label className="field">
          <span>{"N°"}</span>
          <input data-testid={"T4RIBNO"} value={values["T4RIBNO"] ?? ''} onChange={(event) => change("T4RIBNO", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORT_TYPE"}</span>
          <input data-testid={"IDAPPORT_TYPE"} value={values["IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("IDAPPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDZONE_VITICOLE_recap_apport"}</span>
          <input data-testid={"IDZONE_VITICOLE_recap_apport"} value={values["IDZONE_VITICOLE_recap_apport"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE_recap_apport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apport"}</span>
          <input data-testid={"LibTypeApport"} value={values["LibTypeApport"] ?? ''} onChange={(event) => change("LibTypeApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone"}</span>
          <input data-testid={"LibZoneViti"} value={values["LibZoneViti"] ?? ''} onChange={(event) => change("LibZoneViti", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CampagneApport"} value={values["CampagneApport"] ?? ''} onChange={(event) => change("CampagneApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids net Marcs"}</span>
          <input data-testid={"POIDSNET_M"} value={values["POIDSNET_M"] ?? ''} onChange={(event) => change("POIDSNET_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Marcs"}</span>
          <input data-testid={"DEGMoyenM"} value={values["DEGMoyenM"] ?? ''} onChange={(event) => change("DEGMoyenM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool Marc"}</span>
          <input data-testid={"ALCP_M"} value={values["ALCP_M"] ?? ''} onChange={(event) => change("ALCP_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume lies"}</span>
          <input data-testid={"VOLUME_L"} value={values["VOLUME_L"] ?? ''} onChange={(event) => change("VOLUME_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Lies"}</span>
          <input data-testid={"DEGMoyenL"} value={values["DEGMoyenL"] ?? ''} onChange={(event) => change("DEGMoyenL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool lies"}</span>
          <input data-testid={"ALCP_L"} value={values["ALCP_L"] ?? ''} onChange={(event) => change("ALCP_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Vin"}</span>
          <input data-testid={"VOLUME_V"} value={values["VOLUME_V"] ?? ''} onChange={(event) => change("VOLUME_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Vins"}</span>
          <input data-testid={"DEGMoyenV"} value={values["DEGMoyenV"] ?? ''} onChange={(event) => change("DEGMoyenV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool Vin"}</span>
          <input data-testid={"ALCP_V"} value={values["ALCP_V"] ?? ''} onChange={(event) => change("ALCP_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume autres (fluides)"}</span>
          <input data-testid={"VOLUME_F"} value={values["VOLUME_F"] ?? ''} onChange={(event) => change("VOLUME_F", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° autres fluides"}</span>
          <input data-testid={"DEGMoyenF"} value={values["DEGMoyenF"] ?? ''} onChange={(event) => change("DEGMoyenF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool autres (fluides)"}</span>
          <input data-testid={"ALCP_F"} value={values["ALCP_F"] ?? ''} onChange={(event) => change("ALCP_F", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids autres (solides)"}</span>
          <input data-testid={"POIDSNET_S"} value={values["POIDSNET_S"] ?? ''} onChange={(event) => change("POIDSNET_S", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° autres solides"}</span>
          <input data-testid={"DEGMoyenS"} value={values["DEGMoyenS"] ?? ''} onChange={(event) => change("DEGMoyenS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool autres (solides)"}</span>
          <input data-testid={"ALCP_S"} value={values["ALCP_S"] ?? ''} onChange={(event) => change("ALCP_S", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nombre"}</span>
          <input data-testid={"NB_APPORTS"} value={values["NB_APPORTS"] ?? ''} onChange={(event) => change("NB_APPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool total"}</span>
          <input data-testid={"ALC_P"} value={values["ALC_P"] ?? ''} onChange={(event) => change("ALC_P", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume total"}</span>
          <input data-testid={"VolumeTotal"} value={values["VolumeTotal"] ?? ''} onChange={(event) => change("VolumeTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Moyen total"}</span>
          <input data-testid={"DEGMoyenTotal"} value={values["DEGMoyenTotal"] ?? ''} onChange={(event) => change("DEGMoyenTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids total"}</span>
          <input data-testid={"POIDSNETTotal"} value={values["POIDSNETTotal"] ?? ''} onChange={(event) => change("POIDSNETTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          <input data-testid={"Raison_socialeCourtier"} value={values["Raison_socialeCourtier"] ?? ''} onChange={(event) => change("Raison_socialeCourtier", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume DR"}</span>
          <input data-testid={"VOLUME_DR"} value={values["VOLUME_DR"] ?? ''} onChange={(event) => change("VOLUME_DR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool SV8"}</span>
          <input data-testid={"VOLSV8"} value={values["VOLSV8"] ?? ''} onChange={(event) => change("VOLSV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Rdt kg/hl"}</span>
          <input data-testid={"RENDEMENT_KG_HL"} value={values["RENDEMENT_KG_HL"] ?? ''} onChange={(event) => change("RENDEMENT_KG_HL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"% lies"}</span>
          <input data-testid={"PRCT_LIES"} value={values["PRCT_LIES"] ?? ''} onChange={(event) => change("PRCT_LIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. Alcool - SV8"}</span>
          <input data-testid={"ALCP_SV8"} value={values["ALCP_SV8"] ?? ''} onChange={(event) => change("ALCP_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alc. Obtenu"}</span>
          <input data-testid={"ALCObtenu"} value={values["ALCObtenu"] ?? ''} onChange={(event) => change("ALCObtenu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. obtenu - SV8"}</span>
          <input data-testid={"AlcObtenu_SV8"} value={values["AlcObtenu_SV8"] ?? ''} onChange={(event) => change("AlcObtenu_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids bon de livraison"}</span>
          <input data-testid={"POIDSBONLIVRAISON"} value={values["POIDSBONLIVRAISON"] ?? ''} onChange={(event) => change("POIDSBONLIVRAISON", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Annule"} value={values["Sel_Annule"] ?? ''} onChange={(event) => change("Sel_Annule", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Identifiant de APPORTS"}</span>
          <input data-testid={"IDAPPORTS"} value={values["IDAPPORTS"] ?? ''} onChange={(event) => change("IDAPPORTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site"}</span>
          <input data-testid={"LIBELLE_SITEDISTI"} value={values["LIBELLE_SITEDISTI"] ?? ''} onChange={(event) => change("LIBELLE_SITEDISTI", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE"} value={values["DATE"] ?? ''} onChange={(event) => change("DATE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° apport"}</span>
          <input data-testid={"NUM_APPORT"} value={values["NUM_APPORT"] ?? ''} onChange={(event) => change("NUM_APPORT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type apport"}</span>
          <input data-testid={"LIBELLE_APPORTTYPE"} value={values["LIBELLE_APPORTTYPE"] ?? ''} onChange={(event) => change("LIBELLE_APPORTTYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone viti"}</span>
          <input data-testid={"LIBELLE_ZONE"} value={values["LIBELLE_ZONE"] ?? ''} onChange={(event) => change("LIBELLE_ZONE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Produit"}</span>
          <input data-testid={"LIBELLE_PRODUIT"} value={values["LIBELLE_PRODUIT"] ?? ''} onChange={(event) => change("LIBELLE_PRODUIT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type vin"}</span>
          <input data-testid={"LIBELLE_TYPEVIN"} value={values["LIBELLE_TYPEVIN"] ?? ''} onChange={(event) => change("LIBELLE_TYPEVIN", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type M L V A"}</span>
          <input data-testid={"TYPEMLV"} value={values["TYPEMLV"] ?? ''} onChange={(event) => change("TYPEMLV", event.target.value)} />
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
          <span>{"Poids brut"}</span>
          <input data-testid={"POIDSBRUT"} value={values["POIDSBRUT"] ?? ''} onChange={(event) => change("POIDSBRUT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Tare"}</span>
          <input data-testid={"TARE"} value={values["TARE"] ?? ''} onChange={(event) => change("TARE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré Analyse"}</span>
          <input data-testid={"DEGREA"} value={values["DEGREA"] ?? ''} onChange={(event) => change("DEGREA", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"TRANSPORT_ADHERENT"} checked={values["TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"Transport adhérent"}
        </label>
        <label className="field">
          <span>{"Numéro d'accompagnement"}</span>
          <input data-testid={"NUM_DOC_ACCOMPAGNEMENT"} value={values["NUM_DOC_ACCOMPAGNEMENT"] ?? ''} onChange={(event) => change("NUM_DOC_ACCOMPAGNEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Départ"}</span>
          <input data-testid={"NUEMPD"} value={values["NUEMPD"] ?? ''} onChange={(event) => change("NUEMPD", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro d'empreinte Arrivé"}</span>
          <input data-testid={"NUEMPA"} value={values["NUEMPA"] ?? ''} onChange={(event) => change("NUEMPA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Courtier"}</span>
          <input data-testid={"Raisons_sociale_courtier"} value={values["Raisons_sociale_courtier"] ?? ''} onChange={(event) => change("Raisons_sociale_courtier", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Net réservé AF"}</span>
          <input data-testid={"NETRAF"} value={values["NETRAF"] ?? ''} onChange={(event) => change("NETRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur réservé AF"}</span>
          <input data-testid={"ALCRAF"} value={values["ALCRAF"] ?? ''} onChange={(event) => change("ALCRAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Net livré AF"}</span>
          <input data-testid={"NETLAF"} value={values["NETLAF"] ?? ''} onChange={(event) => change("NETLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur livré AF"}</span>
          <input data-testid={"ALCLAF"} value={values["ALCLAF"] ?? ''} onChange={(event) => change("ALCLAF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Facturé ou soldé (Numéro Facture)"}</span>
          <input data-testid={"FLFACTURE"} value={values["FLFACTURE"] ?? ''} onChange={(event) => change("FLFACTURE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGANALYSE"} checked={values["FLAGANALYSE"] === 'true'} onChange={(event) => change("FLAGANALYSE", String(event.target.checked))} />
          {"Analyse O/N"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAGAPPORTANNULE"} checked={values["FLAGAPPORTANNULE"] === 'true'} onChange={(event) => change("FLAGAPPORTANNULE", String(event.target.checked))} />
          {"Apport annulé"}
        </label>
        <label className="field">
          <span>{"N° apport annulé"}</span>
          <input data-testid={"NUM_APPORTANNULE"} value={values["NUM_APPORTANNULE"] ?? ''} onChange={(event) => change("NUM_APPORTANNULE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date annulation apport"}</span>
          <input data-testid={"DATEANNULATION"} value={values["DATEANNULATION"] ?? ''} onChange={(event) => change("DATEANNULATION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Marcs"}</span>
          <input data-testid={"POIDSNETM"} value={values["POIDSNETM"] ?? ''} onChange={(event) => change("POIDSNETM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net Autres Solides"}</span>
          <input data-testid={"POIDSNETS"} value={values["POIDSNETS"] ?? ''} onChange={(event) => change("POIDSNETS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Lies"}</span>
          <input data-testid={"VOLUMEL"} value={values["VOLUMEL"] ?? ''} onChange={(event) => change("VOLUMEL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Vins"}</span>
          <input data-testid={"VOLUMEV"} value={values["VOLUMEV"] ?? ''} onChange={(event) => change("VOLUMEV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Volume Autres Fluides"}</span>
          <input data-testid={"VOLUMEF"} value={values["VOLUMEF"] ?? ''} onChange={(event) => change("VOLUMEF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Marcs"}</span>
          <input data-testid={"ALCPM"} value={values["ALCPM"] ?? ''} onChange={(event) => change("ALCPM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Lies"}</span>
          <input data-testid={"ALCPL"} value={values["ALCPL"] ?? ''} onChange={(event) => change("ALCPL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Vins"}</span>
          <input data-testid={"ALCPV"} value={values["ALCPV"] ?? ''} onChange={(event) => change("ALCPV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Fluides"}</span>
          <input data-testid={"ALCPF"} value={values["ALCPF"] ?? ''} onChange={(event) => change("ALCPF", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool pur Autres Solides"}</span>
          <input data-testid={"ALCPS"} value={values["ALCPS"] ?? ''} onChange={(event) => change("ALCPS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDZONE_VITICOLE_apport"}</span>
          <input data-testid={"IDZONE_VITICOLE_apport"} value={values["IDZONE_VITICOLE_apport"] ?? ''} onChange={(event) => change("IDZONE_VITICOLE_apport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTYPEVIN"}</span>
          <input data-testid={"IDTYPEVIN"} value={values["IDTYPEVIN"] ?? ''} onChange={(event) => change("IDTYPEVIN", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"FLAG_FICTIF"} checked={values["FLAG_FICTIF"] === 'true'} onChange={(event) => change("FLAG_FICTIF", String(event.target.checked))} />
          {"Apport fictif"}
        </label>
        <label className="field">
          <span>{"IDAPPORT_TYPE"}</span>
          <input data-testid={"IDAPPORT_TYPE"} value={values["IDAPPORT_TYPE"] ?? ''} onChange={(event) => change("IDAPPORT_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDPRODUITS"}</span>
          <input data-testid={"IDPRODUITS"} value={values["IDPRODUITS"] ?? ''} onChange={(event) => change("IDPRODUITS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSITES_DISTILLERIES_Apport"}</span>
          <input data-testid={"IDSITES_DISTILLERIES_Apport"} value={values["IDSITES_DISTILLERIES_Apport"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES_Apport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSOUS_ENTREPOSITAIRES"}</span>
          <input data-testid={"IDSOUS_ENTREPOSITAIRES"} value={values["IDSOUS_ENTREPOSITAIRES"] ?? ''} onChange={(event) => change("IDSOUS_ENTREPOSITAIRES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDOPERATIONS_LIGNES"}</span>
          <input data-testid={"IDOPERATIONS_LIGNES"} value={values["IDOPERATIONS_LIGNES"] ?? ''} onChange={(event) => change("IDOPERATIONS_LIGNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTRANSPORTEURS_apport"}</span>
          <input data-testid={"IDTRANSPORTEURS_apport"} value={values["IDTRANSPORTEURS_apport"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS_apport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Campagne"} value={values["Sel_Campagne"] ?? ''} onChange={(event) => change("Sel_Campagne", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sel_Type_Prefacture"} value={values["Sel_Type_Prefacture"] ?? ''} onChange={(event) => change("Sel_Type_Prefacture", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Identifiant de PREFACTURES_ENTETES"}</span>
          <input data-testid={"IDPREFACTURES_ENTETES"} value={values["IDPREFACTURES_ENTETES"] ?? ''} onChange={(event) => change("IDPREFACTURES_ENTETES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° préfacture"}</span>
          <input data-testid={"NUM_PREFACTURE"} value={values["NUM_PREFACTURE"] ?? ''} onChange={(event) => change("NUM_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date"}</span>
          <input data-testid={"DATE_PREFACTURE"} value={values["DATE_PREFACTURE"] ?? ''} onChange={(event) => change("DATE_PREFACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° facture"}</span>
          <input data-testid={"NUM_FACTURE"} value={values["NUM_FACTURE"] ?? ''} onChange={(event) => change("NUM_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date facture"}</span>
          <input data-testid={"DATE_FACTURE"} value={values["DATE_FACTURE"] ?? ''} onChange={(event) => change("DATE_FACTURE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de préfacture"}</span>
          <input data-testid={"TYPE"} value={values["TYPE"] ?? ''} onChange={(event) => change("TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Campagne"}</span>
          <input data-testid={"CAMPAGNE"} value={values["CAMPAGNE"] ?? ''} onChange={(event) => change("CAMPAGNE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type"}</span>
          <input data-testid={"LIBELLE_TYPE"} value={values["LIBELLE_TYPE"] ?? ''} onChange={(event) => change("LIBELLE_TYPE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDCONTRAT"}</span>
          <input data-testid={"IDCONTRAT"} value={values["IDCONTRAT"] ?? ''} onChange={(event) => change("IDCONTRAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Contrat"}</span>
          <input data-testid={"NUMC"} value={values["NUMC"] ?? ''} onChange={(event) => change("NUMC", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"PAYEE"} checked={values["PAYEE"] === 'true'} onChange={(event) => change("PAYEE", String(event.target.checked))} />
          {"Payée"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EXPORTE_EN_COMPTA"} checked={values["EXPORTE_EN_COMPTA"] === 'true'} onChange={(event) => change("EXPORTE_EN_COMPTA", String(event.target.checked))} />
          {"Exportée en compta"}
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Prénom"}</span>
          <input data-testid={"PRENOM"} value={values["PRENOM"] ?? ''} onChange={(event) => change("PRENOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse1"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Adresse2"}</span>
          <input data-testid={"ADRESSE2"} value={values["ADRESSE2"] ?? ''} onChange={(event) => change("ADRESSE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Postal"}</span>
          <input data-testid={"CODEPOSTAL"} value={values["CODEPOSTAL"] ?? ''} onChange={(event) => change("CODEPOSTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Ville"}</span>
          <input data-testid={"VILLE"} value={values["VILLE"] ?? ''} onChange={(event) => change("VILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T"}</span>
          <input data-testid={"MONTANT_HT"} value={values["MONTANT_HT"] ?? ''} onChange={(event) => change("MONTANT_HT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A"}</span>
          <input data-testid={"MONTANT_TVA"} value={values["MONTANT_TVA"] ?? ''} onChange={(event) => change("MONTANT_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C"}</span>
          <input data-testid={"MONTANT_TTC"} value={values["MONTANT_TTC"] ?? ''} onChange={(event) => change("MONTANT_TTC", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 1"}</span>
          <input data-testid={"TVA_TAUX_1"} value={values["TVA_TAUX_1"] ?? ''} onChange={(event) => change("TVA_TAUX_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 1"}</span>
          <input data-testid={"MONTANT_HT_1"} value={values["MONTANT_HT_1"] ?? ''} onChange={(event) => change("MONTANT_HT_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 1"}</span>
          <input data-testid={"MONTANT_TVA_1"} value={values["MONTANT_TVA_1"] ?? ''} onChange={(event) => change("MONTANT_TVA_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 1"}</span>
          <input data-testid={"MONTANT_TTC_1"} value={values["MONTANT_TTC_1"] ?? ''} onChange={(event) => change("MONTANT_TTC_1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 2"}</span>
          <input data-testid={"TVA_TAUX_2"} value={values["TVA_TAUX_2"] ?? ''} onChange={(event) => change("TVA_TAUX_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 2"}</span>
          <input data-testid={"MONTANT_HT_2"} value={values["MONTANT_HT_2"] ?? ''} onChange={(event) => change("MONTANT_HT_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 2"}</span>
          <input data-testid={"MONTANT_TVA_2"} value={values["MONTANT_TVA_2"] ?? ''} onChange={(event) => change("MONTANT_TVA_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 2"}</span>
          <input data-testid={"MONTANT_TTC_2"} value={values["MONTANT_TTC_2"] ?? ''} onChange={(event) => change("MONTANT_TTC_2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 3"}</span>
          <input data-testid={"TVA_TAUX_3"} value={values["TVA_TAUX_3"] ?? ''} onChange={(event) => change("TVA_TAUX_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 3"}</span>
          <input data-testid={"MONTANT_HT_3"} value={values["MONTANT_HT_3"] ?? ''} onChange={(event) => change("MONTANT_HT_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 3"}</span>
          <input data-testid={"MONTANT_TVA_3"} value={values["MONTANT_TVA_3"] ?? ''} onChange={(event) => change("MONTANT_TVA_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 3"}</span>
          <input data-testid={"MONTANT_TTC_3"} value={values["MONTANT_TTC_3"] ?? ''} onChange={(event) => change("MONTANT_TTC_3", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 4"}</span>
          <input data-testid={"TVA_TAUX_4"} value={values["TVA_TAUX_4"] ?? ''} onChange={(event) => change("TVA_TAUX_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 4"}</span>
          <input data-testid={"MONTANT_HT_4"} value={values["MONTANT_HT_4"] ?? ''} onChange={(event) => change("MONTANT_HT_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 4"}</span>
          <input data-testid={"MONTANT_TVA_4"} value={values["MONTANT_TVA_4"] ?? ''} onChange={(event) => change("MONTANT_TVA_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 4"}</span>
          <input data-testid={"MONTANT_TTC_4"} value={values["MONTANT_TTC_4"] ?? ''} onChange={(event) => change("MONTANT_TTC_4", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 5"}</span>
          <input data-testid={"TVA_TAUX_5"} value={values["TVA_TAUX_5"] ?? ''} onChange={(event) => change("TVA_TAUX_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 5"}</span>
          <input data-testid={"MONTANT_HT_5"} value={values["MONTANT_HT_5"] ?? ''} onChange={(event) => change("MONTANT_HT_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 5"}</span>
          <input data-testid={"MONTANT_TVA_5"} value={values["MONTANT_TVA_5"] ?? ''} onChange={(event) => change("MONTANT_TVA_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 5"}</span>
          <input data-testid={"MONTANT_TTC_5"} value={values["MONTANT_TTC_5"] ?? ''} onChange={(event) => change("MONTANT_TTC_5", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 6"}</span>
          <input data-testid={"TVA_TAUX_6"} value={values["TVA_TAUX_6"] ?? ''} onChange={(event) => change("TVA_TAUX_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 6"}</span>
          <input data-testid={"MONTANT_HT_6"} value={values["MONTANT_HT_6"] ?? ''} onChange={(event) => change("MONTANT_HT_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 6"}</span>
          <input data-testid={"MONTANT_TVA_6"} value={values["MONTANT_TVA_6"] ?? ''} onChange={(event) => change("MONTANT_TVA_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 6"}</span>
          <input data-testid={"MONTANT_TTC_6"} value={values["MONTANT_TTC_6"] ?? ''} onChange={(event) => change("MONTANT_TTC_6", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 7"}</span>
          <input data-testid={"TVA_TAUX_7"} value={values["TVA_TAUX_7"] ?? ''} onChange={(event) => change("TVA_TAUX_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 7"}</span>
          <input data-testid={"MONTANT_HT_7"} value={values["MONTANT_HT_7"] ?? ''} onChange={(event) => change("MONTANT_HT_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 7"}</span>
          <input data-testid={"MONTANT_TVA_7"} value={values["MONTANT_TVA_7"] ?? ''} onChange={(event) => change("MONTANT_TVA_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 7"}</span>
          <input data-testid={"MONTANT_TTC_7"} value={values["MONTANT_TTC_7"] ?? ''} onChange={(event) => change("MONTANT_TTC_7", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 8"}</span>
          <input data-testid={"TVA_TAUX_8"} value={values["TVA_TAUX_8"] ?? ''} onChange={(event) => change("TVA_TAUX_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 8"}</span>
          <input data-testid={"MONTANT_HT_8"} value={values["MONTANT_HT_8"] ?? ''} onChange={(event) => change("MONTANT_HT_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 8"}</span>
          <input data-testid={"MONTANT_TVA_8"} value={values["MONTANT_TVA_8"] ?? ''} onChange={(event) => change("MONTANT_TVA_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 8"}</span>
          <input data-testid={"MONTANT_TTC_8"} value={values["MONTANT_TTC_8"] ?? ''} onChange={(event) => change("MONTANT_TTC_8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 9"}</span>
          <input data-testid={"TVA_TAUX_9"} value={values["TVA_TAUX_9"] ?? ''} onChange={(event) => change("TVA_TAUX_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 9"}</span>
          <input data-testid={"MONTANT_HT_9"} value={values["MONTANT_HT_9"] ?? ''} onChange={(event) => change("MONTANT_HT_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 9"}</span>
          <input data-testid={"MONTANT_TVA_9"} value={values["MONTANT_TVA_9"] ?? ''} onChange={(event) => change("MONTANT_TVA_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 9"}</span>
          <input data-testid={"MONTANT_TTC_9"} value={values["MONTANT_TTC_9"] ?? ''} onChange={(event) => change("MONTANT_TTC_9", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Taux T.V.A 10"}</span>
          <input data-testid={"TVA_TAUX_10"} value={values["TVA_TAUX_10"] ?? ''} onChange={(event) => change("TVA_TAUX_10", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant H.T 10"}</span>
          <input data-testid={"MONTANT_HT_10"} value={values["MONTANT_HT_10"] ?? ''} onChange={(event) => change("MONTANT_HT_10", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.V.A 10"}</span>
          <input data-testid={"MONTANT_TVA_10"} value={values["MONTANT_TVA_10"] ?? ''} onChange={(event) => change("MONTANT_TVA_10", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Montant T.T.C 10"}</span>
          <input data-testid={"MONTANT_TTC_10"} value={values["MONTANT_TTC_10"] ?? ''} onChange={(event) => change("MONTANT_TTC_10", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Texte entête"}</span>
          <input data-testid={"TEXTE_ENTETE"} value={values["TEXTE_ENTETE"] ?? ''} onChange={(event) => change("TEXTE_ENTETE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Texte de pied"}</span>
          <input data-testid={"TEXTE_PIED"} value={values["TEXTE_PIED"] ?? ''} onChange={(event) => change("TEXTE_PIED", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Code :"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"* Raison sociale :"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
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
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille()}>
          {"* CP et Ville :"}
        </button>
        <button type="button" data-testid={"BTN_Lien"} onClick={() => void cpEtVille2()}>
          {"CP et Ville :"}
        </button>
        <button type="button" data-testid={"Btn_MajExploitation"} onClick={() => void copierLesInformationsDeLApporteurDansLExploitation()}>
          {"Copier les informations de l'apporteur dans l'exploitation"}
        </button>
        <button type="button" data-testid={"btn_AEF"} onClick={() => void atgp()}>
          {"@ATGP"}
        </button>
        <button type="button" data-testid={"Btn_Ajouter_SOUS_ENTREPOSITAIRES"} onClick={() => void ajouter()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"Btn_EnleverSOUS_ENTREPOSITAIRES"} onClick={() => void enlever()}>
          {"Enlever"}
        </button>
        <button type="button" data-testid={"Btn_Creation_Contact"} onClick={() => void creationDUnContact()}>
          {"Création d'un contact"}
        </button>
        <button type="button" data-testid={"BTN_Modifier_PS1"} onClick={() => void modifier()}>
          {"Modifier"}
        </button>
        <button type="button" data-testid={"P_J"} onClick={() => void pJ()}>
          {"P.J."}
        </button>
        <button type="button" data-testid={"Btn_Enlever_PS"} onClick={() => void supprimer()}>
          {"Supprimer"}
        </button>
        <button type="button" data-testid={"BTN_Modifier_PS"} onClick={() => void modifier2()}>
          {"Modifier"}
        </button>
        <button type="button" data-testid={"Consulte_PS"} onClick={() => void consulter()}>
          {"Consulter"}
        </button>
        <button type="button" data-testid={"Btn_Ajouter_PS"} onClick={() => void ajouter2()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"Btn_Ajouter_IBAN"} onClick={() => void ajouter3()}>
          {"Ajouter"}
        </button>
        <button type="button" data-testid={"Consulte_IBAN"} onClick={() => void consulter2()}>
          {"Consulter"}
        </button>
        <button type="button" data-testid={"BTN_Modifier_IBAN"} onClick={() => void modifier3()}>
          {"Modifier"}
        </button>
        <button type="button" data-testid={"Btn_Enlever_IBAN"} onClick={() => void supprimer2()}>
          {"Supprimer"}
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
