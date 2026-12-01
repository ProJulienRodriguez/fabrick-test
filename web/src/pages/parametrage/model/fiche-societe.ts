/*
 * Fiche « Société » : passage entre la ligne de SOCIETE et les valeurs saisies, contrôle des champs
 * obligatoires et filtrage des villes par code postal (docs/origine/fiche_societe.md).
 */
import type { CampagnesGateway } from '../../../entities/campagnes';
import type { Societe } from '../../../entities/societe';
import type { Zcodespostaux } from '../../../entities/zcodespostaux';

/** Valeurs saisies de la fiche, par propriété de SOCIETE (texte de la saisie). */
export type ValeursSociete = Record<string, string>;

/** Propriétés texte de SOCIETE reliées à un champ de la fiche (docs/specs/fiche_societe.md, « Saisies »). */
const PROPRIETES_TEXTE = [
  'Nom',
  'Raison_sociale',
  'Telephone1',
  'Telephone2',
  'Telephone3',
  'Telecopie',
  'AdresseEMail',
  'Ville',
  'CodePostal',
  'Adresse1',
  'Adresse2',
  'RC_SIRET',
  'NoSIREN',
  'CodeAPE',
  'NoCVI_EVV',
  'NoONIVINS',
  'NoAgrement',
  'NoMSA',
  'NoEmbouteilleur',
  'NoCCPMA',
  'NoTVAcommunautaire',
  'NoACCISE',
  'FACTURE_ENTETE',
  'FACTURE_PIEDS',
  'LIEU_SERVICE_IMPOTS',
  'DACAUTRAISON',
  'DACAUTAD1',
  'DACAUTAD2',
  'DACAUTVILLE',
  'DACAUTCP',
  'DACREFBURDEPART',
  'President_Nom',
  'Commentaires',
  'Logo',
] as const;

/** Propriétés numériques de SOCIETE reliées à un champ de la fiche. */
const PROPRIETES_NOMBRE = ['CampagneEnCours', 'DACORGANISATEURTRANSPORT'] as const;

/** Champs obligatoires, dans l'ordre du contrôle d'origine (Controle_Fiche_Local, l. 17 à 38). */
export const CHAMPS_OBLIGATOIRES = ['Nom', 'Raison_sociale', 'CodePostal', 'NoTVAcommunautaire', 'RC_SIRET', 'CampagneEnCours'] as const;

/** Message d'origine du contrôle des champs obligatoires (Controle_Champ_Obligatoire, l. 20). */
export const MESSAGE_CHAMPS_OBLIGATOIRES = 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.';

/** Message d'origine à la fermeture d'une création sans société (Société, fermeture, l. 2). */
export const MESSAGE_CREATION_OBLIGATOIRE = "La création d'une société est obligatoire au démarrage.";

/** Valeurs de la fiche pour une ligne de SOCIETE (fiche vide sans ligne). */
export function versValeurs(ligne: Societe | undefined): ValeursSociete {
  const source = (ligne ?? {}) as Record<string, unknown>;
  const valeurs: ValeursSociete = {};
  for (const propriete of [...PROPRIETES_TEXTE, ...PROPRIETES_NOMBRE]) {
    const valeur = source[propriete];
    valeurs[propriete] = valeur === undefined || valeur === null ? '' : String(valeur);
  }
  return valeurs;
}

/** Corps d'écriture de SOCIETE pour les valeurs saisies : les nombres vides ne sont pas envoyés. */
export function versEnregistrement(valeurs: ValeursSociete): Record<string, unknown> {
  const corps: Record<string, unknown> = {};
  for (const propriete of PROPRIETES_TEXTE) corps[propriete] = valeurs[propriete] ?? '';
  for (const propriete of PROPRIETES_NOMBRE) {
    const texte = (valeurs[propriete] ?? '').trim();
    if (texte !== '') corps[propriete] = Number(texte);
  }
  return corps;
}

/**
 * Champs obligatoires non renseignés, dans l'ordre du contrôle (le premier reçoit la saisie).
 * Origine (Controle_Champ_Obligatoire_Unitaire) : un texte est vide sans ses espaces (`SansEspace`),
 * un nombre est vide quand sa valeur vaut 0 (`Val`).
 */
export function champsObligatoiresManquants(valeurs: ValeursSociete): string[] {
  return CHAMPS_OBLIGATOIRES.filter((champ) => {
    const texte = (valeurs[champ] ?? '').trim();
    if (champ === 'CampagneEnCours') return texte === '' || Number(texte) === 0 || Number.isNaN(Number(texte));
    return texte === '';
  });
}

/** Villes dont le code postal commence par la saisie (origine : `CodePostal like '<saisie>*'`). */
export function villesDuCodePostal(codes: Zcodespostaux[], codePostal: string): Zcodespostaux[] {
  const saisie = codePostal.trim();
  if (saisie === '') return [];
  return codes.filter((code) => (code.CodePostal ?? '').startsWith(saisie));
}

/**
 * Après l'enregistrement (RADApres_Enregistrement) : la campagne en cours est ajoutée à CAMPAGNES si
 * elle n'y est pas encore. Renvoie vrai quand elle a été ajoutée.
 */
export async function assurerCampagne(campagnes: Pick<CampagnesGateway, 'list' | 'create'>, campagne: number): Promise<boolean> {
  const existantes = await campagnes.list();
  if (existantes.some((ligne) => ligne.CAMPAGNE === campagne)) return false;
  await campagnes.create({ CAMPAGNE: campagne });
  return true;
}
