import { BusinessError } from '../../../../core/errors/business-error';
import type { Contacts } from '../contacts';

/*
 * Importation des contacts (Importation des contacts) : règles pures, sans accès aux données ; les référentiels lus
 * (apporteurs, fonctions de contact) et la date du jour sont reçus en paramètre.
 * Source : docs/origine/fen_import_contacts.md (MAJ_fichier_Import, controles_champs, Enregistre_CONTACT) ;
 * critères d'acceptation : docs/specs/fen_import_contacts.md. Ces contrôles n'ont pas d'identifiant à l'origine.
 */

/** Une ligne de Table_Contact : colonnes de l'origine, dans l'ordre du fichier, en texte. */
export interface LigneContactImport {
  code: string;
  nom: string;
  prenom: string;
  tel1: string;
  tel2: string;
  telPortable: string;
  email: string;
  fonction: string;
  adresse1: string;
  adresse2: string;
  codePostal: string;
  ville: string;
  observation: string;
  matricule: string;
  invitationAG: string;
}

/** Ordre des colonnes de Table_Contact (= colonnes 1 à 15 du fichier). */
export const COLONNES_TABLE_CONTACT: ReadonlyArray<keyof LigneContactImport> = [
  'code',
  'nom',
  'prenom',
  'tel1',
  'tel2',
  'telPortable',
  'email',
  'fonction',
  'adresse1',
  'adresse2',
  'codePostal',
  'ville',
  'observation',
  'matricule',
  'invitationAG',
];

/** Feu tricolore (FeuxTricolores.Ajouter_Element) : niveau 1 orange, 2 rouge ; `deblocable` comme à l'origine. */
export interface FeuImport {
  cle: string;
  niveau: 1 | 2;
  message: string;
  deblocable: boolean;
}

/** Référentiels lus pour les contrôles : codes connus (CODE_APPORTEUR d'APPORTEURS, CODE de CONTACT_FONCTION). */
export interface ReferentielsContacts {
  apporteurExiste(code: string): boolean;
  fonctionExiste(code: string): boolean;
}

export const MESSAGE_FICHIER_A_SELECTIONNER = "Veuillez sélectionner un fichier d'importation";
export const MESSAGE_CODE_APPORTEUR_VIDE = 'Code apporteur vide';
export const MESSAGE_FIN_IMPORT_CONTACTS = "Traitement d'importation des contacts terminé.";

/**
 * SAI_Fichier = "" _OU_ fFichierExiste(SAI_Fichier) = Faux → « Veuillez sélectionner un fichier d'importation » :
 * sans fichier téléversé (ou vide), la lecture est refusée avec ce message.
 */
export function exigerFichierSelectionne(contenu: Buffer | undefined): Buffer {
  if (!contenu || contenu.length === 0) throw new BusinessError('invalid', MESSAGE_FICHIER_A_SELECTIONNER);
  return contenu;
}

/**
 * MAJ_fichier_Import : chargement de la feuille sans la ligne d'en-tête (lignes 2 et suivantes), colonnes 1 à 15 ;
 * code et fonction mis en majuscules, Invitation AG vide → 0.
 */
export function lignesDepuisFeuille(feuille: ReadonlyArray<ReadonlyArray<string>>): LigneContactImport[] {
  return feuille.slice(1).map((cellules) => {
    const ligne = Object.fromEntries(COLONNES_TABLE_CONTACT.map((colonne, index) => [colonne, cellules[index] ?? ''])) as unknown as LigneContactImport;
    ligne.code = ligne.code.toUpperCase();
    ligne.fonction = ligne.fonction.toUpperCase();
    if (ligne.invitationAG === '') ligne.invitationAG = '0';
    return ligne;
  });
}

/** Contrôles d'une ligne (controles_champs, dans la boucle POUR TOUTE LIGNE DE Table_Contact). */
function controlerLigne(ligne: LigneContactImport, referentiels: ReferentielsContacts): FeuImport[] {
  const feux: FeuImport[] = [];
  if (ligne.code === '') {
    feux.push({ cle: 'Code apporteur vide', niveau: 2, message: MESSAGE_CODE_APPORTEUR_VIDE, deblocable: false });
  } else if (!referentiels.apporteurExiste(ligne.code)) {
    feux.push({ cle: `Code_${ligne.code}`, niveau: 1, message: `Code apporteur inexistant ${ligne.code}`, deblocable: true });
  }
  if (ligne.fonction !== '' && !referentiels.fonctionExiste(ligne.fonction)) {
    feux.push({ cle: `Contact_fonction_${ligne.code}`, niveau: 2, message: `Code fonction du contact inconnu ${ligne.fonction}`, deblocable: false });
  }
  if (ligne.invitationAG !== '0' && ligne.invitationAG !== '1') {
    feux.push({ cle: `Invitation_AG_${ligne.code}`, niveau: 2, message: `Invitation AG doit être égal à 0 ou 1 ${ligne.invitationAG}`, deblocable: false });
  }
  return feux;
}

/**
 * controles_champs : SI SAI_Fichier = "" → « Veuillez sélectionner un fichier d'importation » (rouge) ; SINON, pour
 * chaque ligne : code vide (rouge) ; code apporteur inexistant (orange, déblocable) ; fonction renseignée inconnue
 * (rouge) ; Invitation AG pas dans (0, 1) (rouge). fFichierExiste (fichier du poste) n'a pas d'équivalent : le fichier
 * est téléversé (DEC-37), seul son nom vide compte.
 */
export function controlerImportContacts(nomFichier: string, lignes: readonly LigneContactImport[], referentiels: ReferentielsContacts): FeuImport[] {
  if (nomFichier === '') return [{ cle: 'Fichier_import', niveau: 2, message: MESSAGE_FICHIER_A_SELECTIONNER, deblocable: false }];
  return lignes.flatMap((ligne) => controlerLigne(ligne, referentiels));
}

/**
 * BtnOK..Grisé = PAS Controle_Feux(Vrai) : « Valider » n'est possible que sans feu rouge ; un feu orange
 * (silencieux sur orange) laisse valider. Déduction de MC_FeuxTricolores, dont le code n'est pas fourni.
 * Refus : premier message rouge, mot pour mot.
 */
export function exigerAucunFeuRouge(feux: readonly FeuImport[]): void {
  const rouge = feux.find((feu) => feu.niveau === 2);
  if (rouge) throw new BusinessError('invalid', rouge.message);
}

/** Vrai si « Valider » est possible (aucun feu rouge). */
export function importPossible(feux: readonly FeuImport[]): boolean {
  return !feux.some((feu) => feu.niveau === 2);
}

/** Date du jour (DateSys) au format AAAA-MM-JJ, heure locale du serveur. */
export function dateDuJour(maintenant: Date): string {
  const mois = String(maintenant.getMonth() + 1).padStart(2, '0');
  const jour = String(maintenant.getDate()).padStart(2, '0');
  return `${maintenant.getFullYear()}-${mois}-${jour}`;
}

/**
 * Enregistre_CONTACT : contact créé pour une ligne dont l'apporteur existe. IDCONTACT_FONCTION seulement si la
 * fonction est trouvée ; VILLE = Renvoi_VilleClientX(CP, ville), reçue en paramètre ; DATEHEURE_MODIFICATION = DateSys().
 */
export function contactDepuisLigne(ligne: LigneContactImport, idFonction: number | undefined, ville: string, aujourdhui: string): Partial<Contacts> {
  return {
    NOM: ligne.nom,
    PRENOM: ligne.prenom,
    TELEPHONE1: ligne.tel1,
    TELEPHONE2: ligne.tel2,
    TELEPHONEPORTABLE: ligne.telPortable,
    ADRESSEEMAIL: ligne.email,
    ...(idFonction === undefined ? {} : { IDCONTACT_FONCTION: idFonction }),
    ADRESSE1: ligne.adresse1,
    ADRESSE2: ligne.adresse2,
    CODEPOSTAL: ligne.codePostal,
    VILLE: ville,
    INVITATIONAG: ligne.invitationAG === '1',
    NUM_MANDAT: ligne.matricule,
    OBSERVATIONS: ligne.observation,
    DATEHEURE_MODIFICATION: aujourdhui,
  };
}
