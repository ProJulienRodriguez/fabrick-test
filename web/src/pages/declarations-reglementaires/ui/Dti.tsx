import { useState } from 'react';
import { fermer, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine ComposantDTI.Fen_Principale (« DTI + »), lot L3 — Déclarations réglementaires.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Dti() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function miseAJourDesDonneesGamma() {
    // À reprendre : appel MAJ_Table
    setMessage("« menu contextuel « Données » › Mise à jour des données Gamma » : à réaliser.");
  }

  async function importerDaeDsa() {
    setMessage("« menu contextuel « Données » › Importer DAE / DSA » : à réaliser.");
  }

  async function exporterDaeDsa() {
    setMessage("« menu contextuel « Données » › Exporter DAE / DSA » : à réaliser.");
  }

  async function validationEtCreationDuFichierPourLesDouanes() {
    setMessage("« menu contextuel « Données » › Validation et Création du fichier pour les Douanes » : à réaliser.");
  }

  async function enregistrerLaSaisie() {
    // Règle d'origine : [DAA/EnregistrerDonnees/R1] si PAS (fOuvre(sFichier, foLectureEcriture + foCréation) <> -1) → le traitement est interrompu
    // À reprendre : dialogue Erreur
    // À reprendre : appel mondaa:EnregistrerDonnees
    setMessage("« menu contextuel « Données » › Enregistrer la saisie » : à réaliser.");
  }

  async function ouvrirUnFichier() {
    // Règle d'origine : [DAA/InitialiserDAA/R1] si fOuvre(sNomFichier) <> -1 ET PAS (fLitLigne(nIdFichier) ~~ "DTI+") → le message « Le fichier à ouvrir n'est pas un fichier DTI+ » est affiché
    // Règle d'origine : [DAA/InitialiserDAA/R2] si fOuvre(sNomFichier) <> -1 ET fLitLigne(nIdFichier) = EOT → `MonDAA:InitialiserDAA` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [DAA/InitialiserDAA/R3] si fOuvre(sNomFichier) <> -1 ET PAS (ExtraitChaîne(sResLecture, 2, "|") = "DAA" OU ExtraitChaîne(sResLecture, 2, "|") = "DSA" OU ExtraitChaîne(sResLecture, 2, "|") = "DAC") → le message « Type de document inconnu » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : appel MonDAA.InitialisationDonnees
    // À reprendre : appel Init_Fenetre
    setMessage("« menu contextuel « Données » › Ouvrir un fichier » : à réaliser.");
  }

  async function prodouNe() {
    // À reprendre : dialogue Info
    setMessage("« Prodou@ne » : à réaliser.");
  }

  async function image4() {
    // À reprendre : appel Cherche_Valeur
    ouvrir("popup");
  }

  async function image3() {
    // À reprendre : appel Cherche_Valeur
    ouvrir("popup");
  }

  async function image2() {
    // À reprendre : appel Cherche_Valeur
    ouvrir("popup");
  }

  async function image1() {
    // À reprendre : appel Cherche_Valeur
    ouvrir("popup");
  }

  async function image5() {
    // À reprendre : appel Cherche_Valeur
    ouvrir("popup");
  }

  async function bouton() {
    // À reprendre : appel SelectionneValeurs
    // À reprendre : appel Gestion_Tables_References.codesManipVersLib
    ouvrir("multi-sel");
  }

  async function sortirEchap() {
    // À reprendre : appel ferme
    fermer();
  }

  async function valider() {
    // Règle d'origine : [Procedures-globales-de-DTI/ControleAvantValidation/R1] si contient(Fen_Principale.NumeroReference, "/") → le message « Le numéro de référence ne peux pas contenir le caractère '/'. » est affiché
    // Règle d'origine : [Procedures-globales-de-DTI/ControleAvantValidation/R2] si bErreur → le message « La saisie des champs en rouge est obligatoire » est affiché
    // Règle d'origine : [Procedures-globales-de-DTI/ControleAvantValidation/R3] si PAS bOkAdresse → le traitement est interrompu
    // Règle d'origine : [Procedures-globales-de-DTI/ControleChamp/R1] si bCondition ET PAS bSansretour → le message « La saisie des champs en rouge est obligatoire. » est affiché
    // Règle d'origine : [Procedures-globales-de-DTI/ControleChamp/R2] si PAS (bCondition) ET bErreur _ET_ PAS bSansretour → le message « La saisie des champs en rouge est obligatoire. » est affiché
    // Règle d'origine : [Fonctions_Internes/Controle_Duree/R1] si Gauche(sDuree, 1) <> "H" ET Gauche(sDuree, 1) <> "D" → le message « La durée de Transport n'est pas au bon format .(Hnn ou Dnn) » est affiché
    // Règle d'origine : [Fonctions_Internes/Controle_Duree/R2] si PAS (sDuree[[nCompteur A nCompteur]] >= "0" ET sDuree[[nCompteur A nCompteur]] <= "9") → le message « La durée de Transport n'est pas au bon format .(Hnn ou Dnn) » est affiché
    // Règle d'origine : [Fonctions_Internes/Controler_Adresse/R1] si sAdresseAControler <> "" ET sNomRue = "" → le message « L'adresse de [{sChampLibelle, indChamp}..libelle] est incorrecte Un nom de rue doit être saisi » est affiché
    // Règle d'origine : [Fonctions_Internes/Controle_Lignes_Produit/R1] si Fen_Principale.Onglet1.TableProduits.Categorie_Produit_Vinicole[nCompteur] = "4" ET Fen_Principale.Onglet1.TableProduits.PaysOrigine[nCompteur] = "" → le message « Le pays d'origine est obligatoire pour les vins importés » est affiché
    // Règle d'origine : [Fonctions_Internes/Controle_Lignes_Produit/R2] si Fen_Principale.Onglet1.TableProduits.Qté[nCompteur] < 0 → le message « La quantité doit être positive pour chaque produit » est affiché
    // Règle d'origine : [Fonctions_Internes/Creer_JSON_DAE/R1] si PAS (JSONValide(SourceJSON)) → `Fonctions_Internes.Creer_json_DAe` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fonctions_Internes/fSauveTexte/R1] si PAS (fOuvre(sCheminFichier, foCréation) <> -1) → `fSauveTexte` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fonctions_Internes/Creer_JSON_MVV/R1] si PAS (JSONValide(SourceJSON)) → `Fonctions_Internes.Creer_JSON_MVV` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fonctions_Internes/Creer_XML_DAA_DAC/R1] si XMLDocument("DocXML", SourceXML) = Faux → le message « Le document n'a pas pu être créé. » est affiché
    // Règle d'origine : [Procedures-globales-de-DTI/ValiderXML/R1] si PAS (smachaine = "Le XML est correct") → le message « [smachaine] » est affiché
    // Règle d'origine : [Fonctions_Internes/Creer_JSON_DAES/R1] si PAS (JSONValide(SourceJSON)) → `Fonctions_Internes.Creer_JSON_DAES` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fonctions_Internes/Creer_JSON_DSA/R1] si PAS (JSONValide(SourceJSON)) → `Fonctions_Internes.Creer_JSON_DSA` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // À reprendre : dialogue erreur
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue Dialogue
    // À reprendre : appel ControleAvantValidation
    // À reprendre : appel MonDAA.MAJ_Onglet
    // À reprendre : appel CréeXML
    setMessage("« Valider » : à réaliser.");
  }

  async function rechercher() {
    setMessage("« Rechercher... » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"ComposantDTI.Fen_Principale"}>
      <h1>{"DTI +"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"16 Date d'Expédition"}</span>
          <input data-testid={"DateExp"} value={values["DateExp"] ?? ''} onChange={(event) => change("DateExp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"6 Date de la Facture/BL"}</span>
          <input data-testid={"DateFacture"} value={values["DateFacture"] ?? ''} onChange={(event) => change("DateFacture", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de Garant"}</span>
          <input data-testid={"Type_de_Garant"} value={values["Type_de_Garant"] ?? ''} onChange={(event) => change("Type_de_Garant", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Informations Complémentaires sur le Transport"}</span>
          <input data-testid={"Informations_Complémentaires_sur_le_Transport"} value={values["Informations_Complémentaires_sur_le_Transport"] ?? ''} onChange={(event) => change("Informations_Complémentaires_sur_le_Transport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Informations sur les Scellés du moyen de Transport"}</span>
          <input data-testid={"Informations_Scelles"} value={values["Informations_Scelles"] ?? ''} onChange={(event) => change("Informations_Scelles", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de TVA"}</span>
          <input data-testid={"NumeroTVA_transp"} value={values["NumeroTVA_transp"] ?? ''} onChange={(event) => change("NumeroTVA_transp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Organisateur du Transport"}</span>
          <input data-testid={"OrganisateurTransp"} value={values["OrganisateurTransp"] ?? ''} onChange={(event) => change("OrganisateurTransp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de Destination"}</span>
          <input data-testid={"Type_de_Destination"} value={values["Type_de_Destination"] ?? ''} onChange={(event) => change("Type_de_Destination", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sceaux"}</span>
          <input data-testid={"TypeSceaux"} value={values["TypeSceaux"] ?? ''} onChange={(event) => change("TypeSceaux", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Immatriculation"}</span>
          <input data-testid={"Immatriculation"} value={values["Immatriculation"] ?? ''} onChange={(event) => change("Immatriculation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Moyen de Transport"}</span>
          <input data-testid={"MoyenTransp"} value={values["MoyenTransp"] ?? ''} onChange={(event) => change("MoyenTransp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"17 Durée du Transport"}</span>
          <input data-testid={"DureeTransp"} value={values["DureeTransp"] ?? ''} onChange={(event) => change("DureeTransp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° d'Accise"}</span>
          <input data-testid={"NumeroAccise_RepFisc"} value={values["NumeroAccise_RepFisc"] ?? ''} onChange={(event) => change("NumeroAccise_RepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"15 Lieu d'Expédition"}</span>
          <input data-testid={"LieuExpedition"} value={values["LieuExpedition"] ?? ''} onChange={(event) => change("LieuExpedition", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de TVA"}</span>
          <input data-testid={"NumeroTVA_RepFisc"} value={values["NumeroTVA_RepFisc"] ?? ''} onChange={(event) => change("NumeroTVA_RepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"NomRepFisc"} value={values["NomRepFisc"] ?? ''} onChange={(event) => change("NomRepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"CPRepFisc"} value={values["CPRepFisc"] ?? ''} onChange={(event) => change("CPRepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr1RepFisc"} value={values["adr1RepFisc"] ?? ''} onChange={(event) => change("adr1RepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr2RepFisc"} value={values["adr2RepFisc"] ?? ''} onChange={(event) => change("adr2RepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"VilleRepFisc"} value={values["VilleRepFisc"] ?? ''} onChange={(event) => change("VilleRepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"PaysRepFisc"} value={values["PaysRepFisc"] ?? ''} onChange={(event) => change("PaysRepFisc", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"NomTransp"} value={values["NomTransp"] ?? ''} onChange={(event) => change("NomTransp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr1Transp"} value={values["adr1Transp"] ?? ''} onChange={(event) => change("adr1Transp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"CPTransp"} value={values["CPTransp"] ?? ''} onChange={(event) => change("CPTransp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr2Transp"} value={values["adr2Transp"] ?? ''} onChange={(event) => change("adr2Transp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"VilleTransp"} value={values["VilleTransp"] ?? ''} onChange={(event) => change("VilleTransp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"PaysTransp"} value={values["PaysTransp"] ?? ''} onChange={(event) => change("PaysTransp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"13 Pays de Destination"}</span>
          <input data-testid={"PaysDestination"} value={values["PaysDestination"] ?? ''} onChange={(event) => change("PaysDestination", event.target.value)} />
        </label>
        <label className="field">
          <span>{"12 Pays d'Expédition"}</span>
          <input data-testid={"PaysExpedition"} value={values["PaysExpedition"] ?? ''} onChange={(event) => change("PaysExpedition", event.target.value)} />
        </label>
        <label className="field">
          <span>{"10 Garantie"}</span>
          <input data-testid={"Garantie"} value={values["Garantie"] ?? ''} onChange={(event) => change("Garantie", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"CPDest2"} value={values["CPDest2"] ?? ''} onChange={(event) => change("CPDest2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"NomDest2"} value={values["NomDest2"] ?? ''} onChange={(event) => change("NomDest2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr1Dest2"} value={values["adr1Dest2"] ?? ''} onChange={(event) => change("adr1Dest2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"VilleDest2"} value={values["VilleDest2"] ?? ''} onChange={(event) => change("VilleDest2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr2Dest2"} value={values["adr2Dest2"] ?? ''} onChange={(event) => change("adr2Dest2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"PaysDest2"} value={values["PaysDest2"] ?? ''} onChange={(event) => change("PaysDest2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"5 N° de Facture / N° de BL"}</span>
          <input data-testid={"NumeroFacture"} value={values["NumeroFacture"] ?? ''} onChange={(event) => change("NumeroFacture", event.target.value)} />
        </label>
        <label className="field">
          <span>{"4 N° d'Accise du Destinataire"}</span>
          <input data-testid={"NumeroAcciseDest"} value={values["NumeroAcciseDest"] ?? ''} onChange={(event) => change("NumeroAcciseDest", event.target.value)} />
        </label>
        <label className="field">
          <span>{"3 N° de référence"}</span>
          <input data-testid={"NumeroReference"} value={values["NumeroReference"] ?? ''} onChange={(event) => change("NumeroReference", event.target.value)} />
        </label>
        <label className="field">
          <span>{"2 N° d'Accise de l'Expéditeur"}</span>
          <input data-testid={"NumeroAcciseExp"} value={values["NumeroAcciseExp"] ?? ''} onChange={(event) => change("NumeroAcciseExp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de TVA"}</span>
          <input data-testid={"NumeroTVA1"} value={values["NumeroTVA1"] ?? ''} onChange={(event) => change("NumeroTVA1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"NomDest"} value={values["NomDest"] ?? ''} onChange={(event) => change("NomDest", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr1Dest"} value={values["adr1Dest"] ?? ''} onChange={(event) => change("adr1Dest", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr2Dest"} value={values["adr2Dest"] ?? ''} onChange={(event) => change("adr2Dest", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"CPDest"} value={values["CPDest"] ?? ''} onChange={(event) => change("CPDest", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"VilleDest"} value={values["VilleDest"] ?? ''} onChange={(event) => change("VilleDest", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"PaysDest"} value={values["PaysDest"] ?? ''} onChange={(event) => change("PaysDest", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"PaysExp"} value={values["PaysExp"] ?? ''} onChange={(event) => change("PaysExp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"VilleExp"} value={values["VilleExp"] ?? ''} onChange={(event) => change("VilleExp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"CPExp"} value={values["CPExp"] ?? ''} onChange={(event) => change("CPExp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr2Exp"} value={values["adr2Exp"] ?? ''} onChange={(event) => change("adr2Exp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr1Exp"} value={values["adr1Exp"] ?? ''} onChange={(event) => change("adr1Exp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° de TVA"}</span>
          <input data-testid={"NumeroTVA"} value={values["NumeroTVA"] ?? ''} onChange={(event) => change("NumeroTVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"NomExp"} value={values["NomExp"] ?? ''} onChange={(event) => change("NomExp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"N° Accise"}</span>
          <input data-testid={"NumeroAccise_Livraison"} value={values["NumeroAccise_Livraison"] ?? ''} onChange={(event) => change("NumeroAccise_Livraison", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Date d'Enlèvement"}</span>
          <input data-testid={"DateEnlevement"} value={values["DateEnlevement"] ?? ''} onChange={(event) => change("DateEnlevement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Heure d'Enlèvement"}</span>
          <input data-testid={"HeureEnlevement"} value={values["HeureEnlevement"] ?? ''} onChange={(event) => change("HeureEnlevement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Numéro de Référence du Bureau d'Exportation"}</span>
          <input data-testid={"Num_Ref_Bureau_Export"} value={values["Num_Ref_Bureau_Export"] ?? ''} onChange={(event) => change("Num_Ref_Bureau_Export", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"NomAutorComp"} value={values["NomAutorComp"] ?? ''} onChange={(event) => change("NomAutorComp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr1AutorComp"} value={values["adr1AutorComp"] ?? ''} onChange={(event) => change("adr1AutorComp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"adr2AutorComp"} value={values["adr2AutorComp"] ?? ''} onChange={(event) => change("adr2AutorComp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"VilleAutorComp"} value={values["VilleAutorComp"] ?? ''} onChange={(event) => change("VilleAutorComp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"PaysAutorComp"} value={values["PaysAutorComp"] ?? ''} onChange={(event) => change("PaysAutorComp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Champ de saisie"}</span>
          <input data-testid={"CPAutorComp"} value={values["CPAutorComp"] ?? ''} onChange={(event) => change("CPAutorComp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de circulation"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"type_circ"} value={values["type_circ"] ?? ''} onChange={(event) => change("type_circ", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Numéro de Référence du Bureau d'Expédition"}</span>
          <input data-testid={"nrefburlieuexp"} value={values["nrefburlieuexp"] ?? ''} onChange={(event) => change("nrefburlieuexp", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nombre"}</span>
          <input data-testid={"Nombre"} value={values["Nombre"] ?? ''} onChange={(event) => change("Nombre", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Interr_Soumission"} checked={values["Interr_Soumission"] === 'true'} onChange={(event) => change("Interr_Soumission", String(event.target.checked))} />
          {"Procédure de secours"}
        </label>
        <label className="field">
          <span>{"Marque commerciale"}</span>
          <input data-testid={"CodeProduit"} value={values["CodeProduit"] ?? ''} onChange={(event) => change("CodeProduit", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Administratif"}</span>
          <input data-testid={"CodeAdministratif"} value={values["CodeAdministratif"] ?? ''} onChange={(event) => change("CodeAdministratif", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Qté"}</span>
          <input data-testid={"Qté"} value={values["Qté"] ?? ''} onChange={(event) => change("Qté", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb Cartons"}</span>
          <input data-testid={"NbCartons"} value={values["NbCartons"] ?? ''} onChange={(event) => change("NbCartons", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb Palettes"}</span>
          <input data-testid={"NbPalette"} value={values["NbPalette"] ?? ''} onChange={(event) => change("NbPalette", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb Cols"}</span>
          <input data-testid={"NbCols"} value={values["NbCols"] ?? ''} onChange={(event) => change("NbCols", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré"}</span>
          <input data-testid={"Dégré"} value={values["Dégré"] ?? ''} onChange={(event) => change("Dégré", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Conditionnement"}</span>
          <input data-testid={"Centilisation"} value={values["Centilisation"] ?? ''} onChange={(event) => change("Centilisation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code_Produit_Accise"}</span>
          <input data-testid={"Conditionnement"} value={values["Conditionnement"] ?? ''} onChange={(event) => change("Conditionnement", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Produit Accise"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Code_Produit_Accise"} value={values["Code_Produit_Accise"] ?? ''} onChange={(event) => change("Code_Produit_Accise", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Catégorie Produit Vinicole"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Categorie_Produit_Vinicole"} value={values["Categorie_Produit_Vinicole"] ?? ''} onChange={(event) => change("Categorie_Produit_Vinicole", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Code Géo"}</span>
          <input data-testid={"CodeGeo"} value={values["CodeGeo"] ?? ''} onChange={(event) => change("CodeGeo", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Appellation"}</span>
          <input data-testid={"CodeAppellation"} value={values["CodeAppellation"] ?? ''} onChange={(event) => change("CodeAppellation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Brut"}</span>
          <input data-testid={"PoidsBrut"} value={values["PoidsBrut"] ?? ''} onChange={(event) => change("PoidsBrut", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code Compl."}</span>
          <input data-testid={"CodeCompl"} value={values["CodeCompl"] ?? ''} onChange={(event) => change("CodeCompl", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Poids Net"}</span>
          <input data-testid={"PoidsNet"} value={values["PoidsNet"] ?? ''} onChange={(event) => change("PoidsNet", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Marquefiscale"}</span>
          <input data-testid={"Description"} value={values["Description"] ?? ''} onChange={(event) => change("Description", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Marque fiscale"}</span>
          <input data-testid={"Marquefiscale"} value={values["Marquefiscale"] ?? ''} onChange={(event) => change("Marquefiscale", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Zone Viticole"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"ZoneViti"} value={values["ZoneViti"] ?? ''} onChange={(event) => change("ZoneViti", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Prix"}</span>
          <input data-testid={"Prix"} value={values["Prix"] ?? ''} onChange={(event) => change("Prix", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Pays d'Origine"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"PaysOrigine"} value={values["PaysOrigine"] ?? ''} onChange={(event) => change("PaysOrigine", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Code Manipulation"}</span>
          <input data-testid={"COL_libCodeManip"} value={values["COL_libCodeManip"] ?? ''} onChange={(event) => change("COL_libCodeManip", event.target.value)} />
        </label>
        <label className="field">
          <span>{"OtherInformation"}</span>
          <input data-testid={"CodesManip"} value={values["CodesManip"] ?? ''} onChange={(event) => change("CodesManip", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Autre Info"}</span>
          <input data-testid={"OtherInformation"} value={values["OtherInformation"] ?? ''} onChange={(event) => change("OtherInformation", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code E-Bacchus"}</span>
          <input data-testid={"CodeEBacchus"} value={values["CodeEBacchus"] ?? ''} onChange={(event) => change("CodeEBacchus", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Millésime"}</span>
          <input data-testid={"Millesime"} value={values["Millesime"] ?? ''} onChange={(event) => change("Millesime", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Indiquez le chemin et le nom du fichier"}</span>
          <input data-testid={"CHEMINXML"} value={values["CHEMINXML"] ?? ''} onChange={(event) => change("CHEMINXML", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Type de document"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"SEL_TYPEDOC"} value={values["SEL_TYPEDOC"] ?? ''} onChange={(event) => change("SEL_TYPEDOC", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"Mise_à_jour_des_données_Gamma"} onClick={() => void miseAJourDesDonneesGamma()}>
          {"menu contextuel « Données » › Mise à jour des données Gamma"}
        </button>
        <button type="button" data-testid={"Importer_DAE_DSA"} onClick={() => void importerDaeDsa()}>
          {"menu contextuel « Données » › Importer DAE / DSA"}
        </button>
        <button type="button" data-testid={"Exporter_DAA_DSA"} onClick={() => void exporterDaeDsa()}>
          {"menu contextuel « Données » › Exporter DAE / DSA"}
        </button>
        <button type="button" data-testid={"Validation_pour_Envoi_à_la_Douane"} onClick={() => void validationEtCreationDuFichierPourLesDouanes()}>
          {"menu contextuel « Données » › Validation et Création du fichier pour les Douanes"}
        </button>
        <button type="button" data-testid={"Enregistrer_la_saisie"} onClick={() => void enregistrerLaSaisie()}>
          {"menu contextuel « Données » › Enregistrer la saisie"}
        </button>
        <button type="button" data-testid={"Ouvrir_un_fichier"} onClick={() => void ouvrirUnFichier()}>
          {"menu contextuel « Données » › Ouvrir un fichier"}
        </button>
        <button type="button" data-testid={"Menu_Prodouane"} onClick={() => void prodouNe()}>
          {"Prodou@ne"}
        </button>
        <button type="button" data-testid={"Image4"} onClick={() => void image4()}>
          {"Image4"}
        </button>
        <button type="button" data-testid={"Image3"} onClick={() => void image3()}>
          {"Image3"}
        </button>
        <button type="button" data-testid={"Image2"} onClick={() => void image2()}>
          {"Image2"}
        </button>
        <button type="button" data-testid={"Image1"} onClick={() => void image1()}>
          {"Image1"}
        </button>
        <button type="button" data-testid={"Image5"} onClick={() => void image5()}>
          {"Image5"}
        </button>
        <button type="button" data-testid={"BTN_modif"} onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"QUITT"} onClick={() => void sortirEchap()}>
          {"Sortir (Echap)"}
        </button>
        <button type="button" data-testid={"Valider"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Bouton3"} onClick={() => void rechercher()}>
          {"Rechercher..."}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
