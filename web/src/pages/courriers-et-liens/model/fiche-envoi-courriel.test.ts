/*
 * Vérification du modèle de la fiche envoi de courriel (docs/origine/fiche_emailing_entete.md : Bouton_tous…,
 * Bouton_aucun…, Okad2, Okad3, Maj_Onglet_P1_3, Maj_Onglet_P1_4, ENVOYER).
 *
 * Même convention que redaction-email.test.ts : tant que vitest n'est pas ajouté à web/ (DECISIONS.md, question L0,
 * option (a)), ce fichier n'est vérifié que par les types ; chaque `verifier…()` lève une erreur au premier cas faux.
 */
import {
  ADRESSE_INVALIDE,
  cocherAdresse,
  cocherCourriers,
  contenuBase64,
  corpsEnvoi,
  echecsEnvoi,
  enteteSaisi,
  lignesCourriel,
  lignesCourrier,
  modeLu,
  rangVise,
  relireLignes,
  rienCocher,
  SAISIE_VIERGE,
  toutCocher,
  valeursDepuis,
  type LigneCourriel,
} from './fiche-envoi-courriel';

function egal(titre: string, obtenu: unknown, attendu: unknown): void {
  if (JSON.stringify(obtenu) !== JSON.stringify(attendu)) {
    throw new Error(`${titre} : obtenu ${JSON.stringify(obtenu)}, attendu ${JSON.stringify(attendu)}`);
  }
}

const LIGNES: LigneCourriel[] = [
  { id: 1, adresse1: 'a1@exemple', adresse2: '', adresse3: '  ', statut: '', ok1: false, ok2: false, ok3: false },
  { id: 2, adresse1: '', adresse2: 'b2@exemple', adresse3: 'b3@exemple', statut: '', ok1: false, ok2: false, ok3: false },
];

/** Tous / Aucun : Okad1 coche tout, Okad2 et Okad3 seulement les adresses renseignées */
export function verifierTousAucun(): void {
  egal('Tous adresse 1', toutCocher(LIGNES, 1).map((l) => l.ok1), [true, true]);
  egal('Tous adresse 2 : adresse vide non cochée', toutCocher(LIGNES, 2).map((l) => l.ok2), [false, true]);
  egal('Tous adresse 3 : adresse faite d’espaces non cochée', toutCocher(LIGNES, 3).map((l) => l.ok3), [false, true]);
  egal('Aucun adresse 2', rienCocher(toutCocher(LIGNES, 2), 2).map((l) => l.ok2), [false, false]);
  egal('Tous / Aucun courrier', cocherCourriers(cocherCourriers([{ id: 5, ok: false }], true), false), [{ id: 5, ok: false }]);
}

/** Okad2 / Okad3 : cocher une adresse vide affiche l'erreur d'origine et décoche */
export function verifierAdresseInvalide(): void {
  const vide = cocherAdresse(LIGNES[0], 2, true);
  egal('adresse 2 vide', [vide.ligne.ok2, vide.erreur], [false, ADRESSE_INVALIDE[2]]);
  const vide3 = cocherAdresse(LIGNES[0], 3, true);
  egal('adresse 3 vide', [vide3.ligne.ok3, vide3.erreur], [false, 'Adresse email 3 invalide.']);
  egal('adresse 1 vide cochable', cocherAdresse(LIGNES[1], 1, true).ligne.ok1, true);
  egal('adresse 2 renseignée', cocherAdresse(LIGNES[1], 2, true).erreur, undefined);
}

/** Maj_Onglet_P1_3 et P1_4 : « Tous » appliqué à l'affichage */
export function verifierChargement(): void {
  const lues = lignesCourriel([{ IDEMAILING_DETAIL: 9, ADRESSEEMAIL: 'x@exemple', ADRESSEEMAIL2: '', ADRESSEEMAIL3: 'z@exemple' }]);
  egal('cases à l’ouverture', [lues[0].ok1, lues[0].ok2, lues[0].ok3], [true, false, true]);
  egal('courriers cochés', lignesCourrier([{ IDEMAILING_DETAIL: 4 }]), [{ id: 4, idApporteur: undefined, ok: true }]);
  const relues = relireLignes([{ ...lues[0], ok1: false }], [{ IDEMAILING_DETAIL: 9, ADRESSEEMAIL: 'x@exemple', STATUTENVOI: 'Envoi réussi' }]);
  egal('relecture : cases gardées, statut relu', [relues[0].ok1, relues[0].statut], [false, 'Envoi réussi']);
}

/** [COU-R26] [COU-R27] corps de l'envoi et statuts en échec */
export function verifierEnvoi(): void {
  egal('corps', corpsEnvoi(3, 1, [LIGNES[0]]), {
    IDEMAILING_ENTETE: 3,
    modeEnvoi: 1,
    lignes: [{ IDEMAILING_DETAIL: 1, adresse1: false, adresse2: false, adresse3: false }],
  });
  const echec = "Impossible d'envoyer l'email : \nrefusé";
  egal('[COU-R26] statuts en échec', echecsEnvoi({ lignes: [{ IDEMAILING_DETAIL: 1, STATUTENVOI: 'Envoi réussi' }, { IDEMAILING_DETAIL: 2, STATUTENVOI: echec }] }), [echec]);
  egal('mode lu', [modeLu(1), modeLu(2), modeLu('3'), modeLu(0)], [1, 2, 3, 3]);
}

/** Saisies, parcours et pièce jointe */
export function verifierSaisies(): void {
  egal('lecture', valeursDepuis({ DATE: '2026-11-20T00:00:00', HEURE: '14:05:00', DEMANDEACCUSEDELECTURE: true }).DATE, '2026-11-20');
  egal('date vide envoyée à null', enteteSaisi(SAISIE_VIERGE).DATE, null);
  egal('heure complétée', enteteSaisi({ ...SAISIE_VIERGE, HEURE: '12:00' }).HEURE, '12:00:00');
  egal('parcours', [rangVise('premier', 2, 5), rangVise('dernier', 0, 5), rangVise('precedent', 0, 5), rangVise('suivant', 4, 5), rangVise('suivant', -1, 5)], [0, 4, 0, 4, -1]);
  egal('aucune fiche', rangVise('premier', -1, 0), -1);
  egal('base64', contenuBase64('data:application/pdf;base64,QUJD'), 'QUJD');
}
