/*
 * Vérification du contrôle de viabilité du modèle d'importation des apports. Même convention que
 * shared/ui/garder-selection.test.ts : vérifié par les types tant que vitest n'est pas ajouté à web/ ;
 * chaque fonction lève une erreur au premier cas faux.
 */
import { CHAMP_MODELE, chargerModele, controleViable, doitExister, type DetailModele } from './controle-modele';
import type { ModeleImportapportDetail } from './modele-importapport-detail';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

const MODELE = 7;

function ligne(NomChamp: string, PositionDebut = 1, ValeurDefaut = ''): ModeleImportapportDetail {
  return { IDMODELE_IMPORTAPPORT_ENTETE: MODELE, NomChamp, PositionDebut, ValeurDefaut, ASaisir: false };
}

/** Modèle complet et viable : champs obligatoires, code apporteur, poids net. */
function lignesViables(): ModeleImportapportDetail[] {
  return [
    ligne(CHAMP_MODELE.site),
    ligne(CHAMP_MODELE.typeApport),
    ligne(CHAMP_MODELE.apporteurCode),
    ligne(CHAMP_MODELE.zone),
    ligne(CHAMP_MODELE.produit),
    ligne(CHAMP_MODELE.numero),
    ligne(CHAMP_MODELE.date),
    ligne('NUM_DOC_ACCOMPAGNEMENT'),
    ligne(CHAMP_MODELE.transporteur),
    ligne(CHAMP_MODELE.poidsNet),
  ];
}

function messages(details: DetailModele[]): string[] {
  return controleViable(details).elements.map((e) => e.message);
}

/** DoitExister : à saisir, valeur par défaut ou position de début */
export function verifierDoitExister(): void {
  attendre(!doitExister({ aSaisir: false, valeurDefaut: '', positionDebut: 0 }), 'DoitExister : rien de paramétré');
  attendre(doitExister({ aSaisir: true, valeurDefaut: '', positionDebut: 0 }), 'DoitExister : à saisir');
  attendre(doitExister({ aSaisir: false, valeurDefaut: '1', positionDebut: 0 }), 'DoitExister : valeur par défaut');
  attendre(doitExister({ aSaisir: false, valeurDefaut: '', positionDebut: 3 }), 'DoitExister : position de début');
}

/** Modèle viable : aucun message */
export function verifierModeleViable(): void {
  const resultat = controleViable(chargerModele(lignesViables(), MODELE));
  attendre(resultat.viable && resultat.elements.length === 0, 'modèle complet : viable, sans message');
}

/** [COM-R115] champ obligatoire non paramétré */
export function verifierChampObligatoire(): void {
  const lignes = lignesViables().filter((l) => l.NomChamp !== CHAMP_MODELE.zone);
  const resultat = controleViable(chargerModele(lignes, MODELE));
  attendre(!resultat.viable && messages(chargerModele(lignes, MODELE)).includes('Paramétrage du champ Zone obligatoire'), '[COM-R115] Zone non paramétrée');
}

/** [COM-R116] ni code ni CVI de l'apporteur */
export function verifierApporteurAbsent(): void {
  const lignes = lignesViables().filter((l) => l.NomChamp !== CHAMP_MODELE.apporteurCode);
  const resultat = controleViable(chargerModele(lignes, MODELE));
  attendre(!resultat.viable && resultat.elements.some((e) => e.message === "Identification de l'apporteur (code ou CVI) obligatoire "), '[COM-R116] apporteur non identifié');
}

/** [COM-R117] code et CVI de l'apporteur ensemble */
export function verifierApporteurDouble(): void {
  const lignes = [...lignesViables(), ligne(CHAMP_MODELE.apporteurCvi)];
  attendre(
    messages(chargerModele(lignes, MODELE)).includes("Le code de l'apporteur ET son numéro CVI ne doivent pas être paramétrés en même temps"),
    '[COM-R117] code et CVI',
  );
}

/** [COM-R118] brut, tare et net : orange, le modèle reste viable */
export function verifierBrutTareNet(): void {
  const lignes = [...lignesViables(), ligne(CHAMP_MODELE.poidsBrut), ligne(CHAMP_MODELE.tare)];
  const resultat = controleViable(chargerModele(lignes, MODELE));
  attendre(resultat.viable && resultat.elements.length === 1 && resultat.elements[0].niveau === 1, '[COM-R118] avertissement seul');
}

/** [COM-R119] brut sans tare : rouge, sans [COM-R121] */
export function verifierBrutSansTare(): void {
  const lignes = [...lignesViables().filter((l) => l.NomChamp !== CHAMP_MODELE.poidsNet), ligne(CHAMP_MODELE.poidsBrut)];
  const liste = messages(chargerModele(lignes, MODELE));
  attendre(liste.includes('Le poids brut est paramétré mais pas la tare ') && !liste.includes('Aucun poids, ni le volume ne sont paramétrés'), '[COM-R119] brut sans tare');
}

/** [COM-R120] tare sans brut : rouge, puis [COM-R121] */
export function verifierTareSansBrut(): void {
  const lignes = [...lignesViables().filter((l) => l.NomChamp !== CHAMP_MODELE.poidsNet), ligne(CHAMP_MODELE.tare)];
  const liste = messages(chargerModele(lignes, MODELE));
  attendre(liste.includes('La tare est paramétrée mais pas le poids brut') && liste.includes('Aucun poids, ni le volume ne sont paramétrés'), '[COM-R120] tare sans brut');
}

/** [COM-R121] aucun poids : le volume seul ne suffit pas (comme à l'origine) */
export function verifierAucunPoids(): void {
  const lignes = [...lignesViables().filter((l) => l.NomChamp !== CHAMP_MODELE.poidsNet), ligne(CHAMP_MODELE.volume)];
  const resultat = controleViable(chargerModele(lignes, MODELE));
  attendre(!resultat.viable && resultat.elements.some((e) => e.message === 'Aucun poids, ni le volume ne sont paramétrés'), '[COM-R121] volume seul');
}

/** [COM-R122] numéro par défaut nul ou négatif ; vide : pas de message */
export function verifierNumeroDefaut(): void {
  const avecZero = lignesViables().map((l) => (l.NomChamp === CHAMP_MODELE.numero ? ligne(CHAMP_MODELE.numero, 0, '0') : l));
  attendre(messages(chargerModele(avecZero, MODELE)).includes('Le numéro par défaut doit être supérieur à 0 !'), '[COM-R122] défaut 0');
  const avecUn = lignesViables().map((l) => (l.NomChamp === CHAMP_MODELE.numero ? ligne(CHAMP_MODELE.numero, 0, '1') : l));
  attendre(!messages(chargerModele(avecUn, MODELE)).includes('Le numéro par défaut doit être supérieur à 0 !'), '[COM-R122] défaut 1');
}
