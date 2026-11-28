import { useState } from 'react';

/**
 * Écran d'origine Fen_test (« test »), lot L1 — Transferts et livraisons.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Test() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function dialogue() {
    // À reprendre : dialogue Dialogue
    setMessage("« Dialogue » : à réaliser.");
  }

  async function ouinon() {
    // À reprendre : dialogue ouinon
    setMessage("« Ouinon » : à réaliser.");
  }

  async function info() {
    setMessage("« info » : à réaliser.");
  }

  async function erreur() {
    // À reprendre : dialogue erreur
    // À reprendre : appel erreur
    setMessage("« erreur » : à réaliser.");
  }

  async function avertissement() {
    // À reprendre : dialogue avertissement
    setMessage("« avertissement » : à réaliser.");
  }

  async function e0() {
    setMessage("« _0 » : à réaliser.");
  }

  async function reel() {
    // À reprendre : appel trace
    setMessage("« réel » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function reel2() {
    // À reprendre : création BON_LIVRAISON (ligne ou valeurs à déterminer)
    // À reprendre : dialogue erreur
    // À reprendre : appel hajoute
    setMessage("« réel » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_test"}>
      <h1>{"test"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Sélecteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Sélecteur1"} value={values["Sélecteur1"] ?? ''} onChange={(event) => change("Sélecteur1", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"Interrupteur1"} checked={values["Interrupteur1"] === 'true'} onChange={(event) => change("Interrupteur1", String(event.target.checked))} />
          {"Interrupteur"}
        </label>
        <label className="field">
          <span>{"Combo TYPEVIN"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"Combo_TYPEVIN"} value={values["Combo_TYPEVIN"] ?? ''} onChange={(event) => change("Combo_TYPEVIN", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS"}</span>
          <input data-testid={"IDAPPORTEURS"} value={values["IDAPPORTEURS"] ?? ''} onChange={(event) => change("IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_APPORTEUR"}</span>
          <input data-testid={"CODE_APPORTEUR"} value={values["CODE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"EST_INACTIF"} checked={values["EST_INACTIF"] === 'true'} onChange={(event) => change("EST_INACTIF", String(event.target.checked))} />
          {"EST_INACTIF"}
        </label>
        <label className="field">
          <span>{"RAISON_SOCIALE"}</span>
          <input data-testid={"RAISON_SOCIALE"} value={values["RAISON_SOCIALE"] ?? ''} onChange={(event) => change("RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSITES_DISTILLERIES"}</span>
          <input data-testid={"IDSITES_DISTILLERIES"} value={values["IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("IDSITES_DISTILLERIES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_SITE"}</span>
          <input data-testid={"CODE_SITE"} value={values["CODE_SITE"] ?? ''} onChange={(event) => change("CODE_SITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LIBELLE_SITE"}</span>
          <input data-testid={"LIBELLE_SITE"} value={values["LIBELLE_SITE"] ?? ''} onChange={(event) => change("LIBELLE_SITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDDISTILLERIE_APPORTEUSE"}</span>
          <input data-testid={"IDDISTILLERIE_APPORTEUSE"} value={values["IDDISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("IDDISTILLERIE_APPORTEUSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_DISTILLERIE_APPORTEUSE"}</span>
          <input data-testid={"CODE_DISTILLERIE_APPORTEUSE"} value={values["CODE_DISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("CODE_DISTILLERIE_APPORTEUSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LIBELLE_DISTILLERIE_APPORTEUSE"}</span>
          <input data-testid={"LIBELLE_DISTILLERIE_APPORTEUSE"} value={values["LIBELLE_DISTILLERIE_APPORTEUSE"] ?? ''} onChange={(event) => change("LIBELLE_DISTILLERIE_APPORTEUSE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDAPPORTEURS_GROUPEMENT"}</span>
          <input data-testid={"IDAPPORTEURS_GROUPEMENT"} value={values["IDAPPORTEURS_GROUPEMENT"] ?? ''} onChange={(event) => change("IDAPPORTEURS_GROUPEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_APPORTEUR_GP"}</span>
          <input data-testid={"CODE_APPORTEUR_GP"} value={values["CODE_APPORTEUR_GP"] ?? ''} onChange={(event) => change("CODE_APPORTEUR_GP", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDTYPE_APPORTEUR"}</span>
          <input data-testid={"IDTYPE_APPORTEUR"} value={values["IDTYPE_APPORTEUR"] ?? ''} onChange={(event) => change("IDTYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_TYPE_APPORTEUR"}</span>
          <input data-testid={"CODE_TYPE_APPORTEUR"} value={values["CODE_TYPE_APPORTEUR"] ?? ''} onChange={(event) => change("CODE_TYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LIBELLE_TYPE_APPORTEUR"}</span>
          <input data-testid={"LIBELLE_TYPE_APPORTEUR"} value={values["LIBELLE_TYPE_APPORTEUR"] ?? ''} onChange={(event) => change("LIBELLE_TYPE_APPORTEUR", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ADHERENT"} checked={values["ADHERENT"] === 'true'} onChange={(event) => change("ADHERENT", String(event.target.checked))} />
          {"ADHERENT"}
        </label>
        <label className="field">
          <span>{"NOCVI_EVV"}</span>
          <input data-testid={"NOCVI_EVV"} value={values["NOCVI_EVV"] ?? ''} onChange={(event) => change("NOCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDVITI_COMMUNES"}</span>
          <input data-testid={"IDVITI_COMMUNES"} value={values["IDVITI_COMMUNES"] ?? ''} onChange={(event) => change("IDVITI_COMMUNES", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_VITI_COMMUNES"}</span>
          <input data-testid={"CODE_VITI_COMMUNES"} value={values["CODE_VITI_COMMUNES"] ?? ''} onChange={(event) => change("CODE_VITI_COMMUNES", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ASSUJETTITVA"} checked={values["ASSUJETTITVA"] === 'true'} onChange={(event) => change("ASSUJETTITVA", String(event.target.checked))} />
          {"ASSUJETTITVA"}
        </label>
        <label className="field">
          <span>{"NUM_TVA"}</span>
          <input data-testid={"NUM_TVA"} value={values["NUM_TVA"] ?? ''} onChange={(event) => change("NUM_TVA", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NUM_ACCISE"}</span>
          <input data-testid={"NUM_ACCISE"} value={values["NUM_ACCISE"] ?? ''} onChange={(event) => change("NUM_ACCISE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NUM_BOUILLEUR"}</span>
          <input data-testid={"NUM_BOUILLEUR"} value={values["NUM_BOUILLEUR"] ?? ''} onChange={(event) => change("NUM_BOUILLEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NUM_SIRET"}</span>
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
          <span>{"NOM"}</span>
          <input data-testid={"NOM"} value={values["NOM"] ?? ''} onChange={(event) => change("NOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"PRENOM"}</span>
          <input data-testid={"PRENOM"} value={values["PRENOM"] ?? ''} onChange={(event) => change("PRENOM", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ADRESSE1"}</span>
          <input data-testid={"ADRESSE1"} value={values["ADRESSE1"] ?? ''} onChange={(event) => change("ADRESSE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ADRESSE2"}</span>
          <input data-testid={"ADRESSE2"} value={values["ADRESSE2"] ?? ''} onChange={(event) => change("ADRESSE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODEPOSTAL"}</span>
          <input data-testid={"CODEPOSTAL"} value={values["CODEPOSTAL"] ?? ''} onChange={(event) => change("CODEPOSTAL", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VILLE"}</span>
          <input data-testid={"VILLE"} value={values["VILLE"] ?? ''} onChange={(event) => change("VILLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELEPHONE1"}</span>
          <input data-testid={"TELEPHONE1"} value={values["TELEPHONE1"] ?? ''} onChange={(event) => change("TELEPHONE1", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELEPHONE2"}</span>
          <input data-testid={"TELEPHONE2"} value={values["TELEPHONE2"] ?? ''} onChange={(event) => change("TELEPHONE2", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELEPHONEPORTABLE"}</span>
          <input data-testid={"TELEPHONEPORTABLE"} value={values["TELEPHONEPORTABLE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELECOPIE"}</span>
          <input data-testid={"TELECOPIE"} value={values["TELECOPIE"] ?? ''} onChange={(event) => change("TELECOPIE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ADRESSEEMAIL"}</span>
          <input data-testid={"ADRESSEEMAIL"} value={values["ADRESSEEMAIL"] ?? ''} onChange={(event) => change("ADRESSEEMAIL", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENVOI_EMAILING"} checked={values["ENVOI_EMAILING"] === 'true'} onChange={(event) => change("ENVOI_EMAILING", String(event.target.checked))} />
          {"ENVOI_EMAILING"}
        </label>
        <label className="field">
          <span>{"ADRESSESITE"}</span>
          <input data-testid={"ADRESSESITE"} value={values["ADRESSESITE"] ?? ''} onChange={(event) => change("ADRESSESITE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DATENAISSANCE"}</span>
          <input data-testid={"DATENAISSANCE"} value={values["DATENAISSANCE"] ?? ''} onChange={(event) => change("DATENAISSANCE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDSECTEUR"}</span>
          <input data-testid={"IDSECTEUR"} value={values["IDSECTEUR"] ?? ''} onChange={(event) => change("IDSECTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_SECTEUR"}</span>
          <input data-testid={"CODE_SECTEUR"} value={values["CODE_SECTEUR"] ?? ''} onChange={(event) => change("CODE_SECTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LIBELLE_SECTEUR"}</span>
          <input data-testid={"LIBELLE_SECTEUR"} value={values["LIBELLE_SECTEUR"] ?? ''} onChange={(event) => change("LIBELLE_SECTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"IDRACINE_COMPTABLE"}</span>
          <input data-testid={"IDRACINE_COMPTABLE"} value={values["IDRACINE_COMPTABLE"] ?? ''} onChange={(event) => change("IDRACINE_COMPTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_RACINE_COMPTABLE"}</span>
          <input data-testid={"CODE_RACINE_COMPTABLE"} value={values["CODE_RACINE_COMPTABLE"] ?? ''} onChange={(event) => change("CODE_RACINE_COMPTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LIBELLE_RACINE_COMPTABLE"}</span>
          <input data-testid={"LIBELLE_RACINE_COMPTABLE"} value={values["LIBELLE_RACINE_COMPTABLE"] ?? ''} onChange={(event) => change("LIBELLE_RACINE_COMPTABLE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NUM_CPT"}</span>
          <input data-testid={"NUM_CPT"} value={values["NUM_CPT"] ?? ''} onChange={(event) => change("NUM_CPT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"APPORTEUR_MARC"} checked={values["APPORTEUR_MARC"] === 'true'} onChange={(event) => change("APPORTEUR_MARC", String(event.target.checked))} />
          {"APPORTEUR_MARC"}
        </label>
        <label className="field">
          <span>{"IDTRANSPORTEURS"}</span>
          <input data-testid={"IDTRANSPORTEURS"} value={values["IDTRANSPORTEURS"] ?? ''} onChange={(event) => change("IDTRANSPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison_sociale_TRANSPORTEURS"}</span>
          <input data-testid={"Raison_sociale_TRANSPORTEURS"} value={values["Raison_sociale_TRANSPORTEURS"] ?? ''} onChange={(event) => change("Raison_sociale_TRANSPORTEURS", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"TRANSPORT_ADHERENT"} checked={values["TRANSPORT_ADHERENT"] === 'true'} onChange={(event) => change("TRANSPORT_ADHERENT", String(event.target.checked))} />
          {"TRANSPORT_ADHERENT"}
        </label>
        <label className="field">
          <span>{"IDMODE_REGLEMENT"}</span>
          <input data-testid={"IDMODE_REGLEMENT"} value={values["IDMODE_REGLEMENT"] ?? ''} onChange={(event) => change("IDMODE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODE_MODE_REGLEMENT"}</span>
          <input data-testid={"CODE_MODE_REGLEMENT"} value={values["CODE_MODE_REGLEMENT"] ?? ''} onChange={(event) => change("CODE_MODE_REGLEMENT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LIBELLE_MODE_REGLEMENT"}</span>
          <input data-testid={"LIBELLE_MODE_REGLEMENT"} value={values["LIBELLE_MODE_REGLEMENT"] ?? ''} onChange={(event) => change("LIBELLE_MODE_REGLEMENT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENRICHISSEMENT"} checked={values["ENRICHISSEMENT"] === 'true'} onChange={(event) => change("ENRICHISSEMENT", String(event.target.checked))} />
          {"ENRICHISSEMENT"}
        </label>
        <label className="field">
          <span>{"DATE_ADHESION"}</span>
          <input data-testid={"DATE_ADHESION"} value={values["DATE_ADHESION"] ?? ''} onChange={(event) => change("DATE_ADHESION", event.target.value)} />
        </label>
        <label className="field">
          <span>{"DATE_FIN_ENGAGEMENT"}</span>
          <input data-testid={"DATE_FIN_ENGAGEMENT"} value={values["DATE_FIN_ENGAGEMENT"] ?? ''} onChange={(event) => change("DATE_FIN_ENGAGEMENT", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"MANDAT"} checked={values["MANDAT"] === 'true'} onChange={(event) => change("MANDAT", String(event.target.checked))} />
          {"MANDAT"}
        </label>
        <label className="field">
          <span>{"DATE_MANDAT"}</span>
          <input data-testid={"DATE_MANDAT"} value={values["DATE_MANDAT"] ?? ''} onChange={(event) => change("DATE_MANDAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NUM_MANDAT"}</span>
          <input data-testid={"NUM_MANDAT"} value={values["NUM_MANDAT"] ?? ''} onChange={(event) => change("NUM_MANDAT", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NOME"}</span>
          <input data-testid={"NOME"} value={values["NOME"] ?? ''} onChange={(event) => change("NOME", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ADRESSE1E"}</span>
          <input data-testid={"ADRESSE1E"} value={values["ADRESSE1E"] ?? ''} onChange={(event) => change("ADRESSE1E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ADRESSE2E"}</span>
          <input data-testid={"ADRESSE2E"} value={values["ADRESSE2E"] ?? ''} onChange={(event) => change("ADRESSE2E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"CODEPOSTALE"}</span>
          <input data-testid={"CODEPOSTALE"} value={values["CODEPOSTALE"] ?? ''} onChange={(event) => change("CODEPOSTALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"VILLEE"}</span>
          <input data-testid={"VILLEE"} value={values["VILLEE"] ?? ''} onChange={(event) => change("VILLEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELEPHONE1E"}</span>
          <input data-testid={"TELEPHONE1E"} value={values["TELEPHONE1E"] ?? ''} onChange={(event) => change("TELEPHONE1E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELEPHONE2E"}</span>
          <input data-testid={"TELEPHONE2E"} value={values["TELEPHONE2E"] ?? ''} onChange={(event) => change("TELEPHONE2E", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELEPHONEPORTABLEE"}</span>
          <input data-testid={"TELEPHONEPORTABLEE"} value={values["TELEPHONEPORTABLEE"] ?? ''} onChange={(event) => change("TELEPHONEPORTABLEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"TELECOPIEE"}</span>
          <input data-testid={"TELECOPIEE"} value={values["TELECOPIEE"] ?? ''} onChange={(event) => change("TELECOPIEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"ADRESSEEMAILE"}</span>
          <input data-testid={"ADRESSEEMAILE"} value={values["ADRESSEEMAILE"] ?? ''} onChange={(event) => change("ADRESSEEMAILE", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"ENVOI_EMAILINGE"} checked={values["ENVOI_EMAILINGE"] === 'true'} onChange={(event) => change("ENVOI_EMAILINGE", String(event.target.checked))} />
          {"ENVOI_EMAILINGE"}
        </label>
        <label className="field">
          <span>{"ADRESSESITEE"}</span>
          <input data-testid={"ADRESSESITEE"} value={values["ADRESSESITEE"] ?? ''} onChange={(event) => change("ADRESSESITEE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"OBSERVATIONS"}</span>
          <input data-testid={"OBSERVATIONS"} value={values["OBSERVATIONS"] ?? ''} onChange={(event) => change("OBSERVATIONS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"LIBELLE_DEPOTS"}</span>
          <input data-testid={"LIBELLE_DEPOTS"} value={values["LIBELLE_DEPOTS"] ?? ''} onChange={(event) => change("LIBELLE_DEPOTS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Raison_sociale_COURTIER"}</span>
          <input data-testid={"Raison_sociale_COURTIER"} value={values["Raison_sociale_COURTIER"] ?? ''} onChange={(event) => change("Raison_sociale_COURTIER", event.target.value)} />
        </label>
        <label className="field">
          <span>{"REGISTRE_COMMERCE"}</span>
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
          <input type="checkbox" data-testid={"ADRESSE_COMMUNICATION"} checked={values["ADRESSE_COMMUNICATION"] === 'true'} onChange={(event) => change("ADRESSE_COMMUNICATION", String(event.target.checked))} />
          {"ADRESSE_COMMUNICATION"}
        </label>
      </form>
      <div className="actions">
        <button type="button" data-testid={"Dialogue1"} onClick={() => void dialogue()}>
          {"Dialogue"}
        </button>
        <button type="button" data-testid={"Ouinon1"} onClick={() => void ouinon()}>
          {"Ouinon"}
        </button>
        <button type="button" data-testid={"info1"} onClick={() => void info()}>
          {"info"}
        </button>
        <button type="button" data-testid={"erreur1"} onClick={() => void erreur()}>
          {"erreur"}
        </button>
        <button type="button" data-testid={"avertissement1"} onClick={() => void avertissement()}>
          {"avertissement"}
        </button>
        <button type="button" data-testid={"_0"} onClick={() => void e0()}>
          {"_0"}
        </button>
        <button type="button" data-testid={"Ouinon2"} onClick={() => void reel()}>
          {"réel"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"Ouinon3"} onClick={() => void reel2()}>
          {"réel"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
