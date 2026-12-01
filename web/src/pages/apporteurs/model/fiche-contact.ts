/*
 * Fonctions pures de la fiche contact (docs/specs/fiche_contacts.md, docs/origine/fiche_contacts.md).
 * Elles rendent de nouveaux objets, sans modifier ceux reçus.
 */
import type { ContactFonction } from '../../../entities/contact-fonction';
import type { Contacts } from '../../../entities/contacts';
import type { Pays } from '../../../entities/pays';
import type { OptionListe } from '../../../shared/ui';

/** Mode d'ouverture de la fiche (`sModeOuverture`, « Modif » par défaut comme à l'origine). */
export type ModeFicheContact = 'Création' | 'Modif' | 'Visu';

export function modeOuvertureContact(valeur: unknown): ModeFicheContact {
  return valeur === 'Création' || valeur === 'Visu' ? valeur : 'Modif';
}

function identifiant(valeur: unknown): number | undefined {
  const n = Number(valeur);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

/**
 * Fiches parcourues (filtre `sFiltre` de la classe de fiche) : identifiants reçus dans `ids` (séparés par « | »,
 * liste des contacts), sinon le seul `IDCONTACTS` (fiche apporteur) ; aucun en création.
 */
export function idsOuvertureContact(valeurs: Readonly<Record<string, unknown>>): number[] {
  const ids = String(valeurs.ids ?? '')
    .split('|')
    .map(identifiant)
    .filter((id): id is number => id !== undefined);
  if (ids.length > 0) return ids;
  const seul = identifiant(valeurs.IDCONTACTS);
  return seul === undefined ? [] : [seul];
}

/** RADAffiche_Local : en création, le pays vaut « FRA ». */
export function ficheContactVierge(): Contacts {
  return { PAYS: 'FRA' };
}

/** Champs envoyés à l'API : ceux de la fiche, sans identifiant ni date de mise à jour. */
export function corpsFicheContact(fiche: Contacts): Record<string, unknown> {
  const corps: Record<string, unknown> = { ...fiche };
  delete corps.IDCONTACTS;
  delete corps.DATEHEURE_MODIFICATION;
  return corps;
}

/**
 * Controle_Fiche_Local (l. 16) : le nom est obligatoire (`Controle_Champ_Obligatoire_Unitaire(NOM)`) ; un texte
 * est vide sans ses espaces. Rend la liste des champs obligatoires non renseignés.
 */
export function champsObligatoiresManquantsContact(fiche: Contacts): Array<keyof Contacts> {
  return (fiche.NOM ?? '').trim() === '' ? ['NOM'] : [];
}

/**
 * Valeurs de « Fonction » (Charge_Combo_Sur_Table sur CONTACT_FONCTION, identifiant IDCONTACT_FONCTION, libellé
 * LIBELLE, triées sur LIBELLE).
 */
export function optionsFonctionsContact(fonctions: readonly ContactFonction[]): OptionListe[] {
  return [...fonctions]
    .sort((a, b) => (a.LIBELLE ?? '').localeCompare(b.LIBELLE ?? '', 'fr'))
    .map((fonction) => ({ valeur: String(fonction.IDCONTACT_FONCTION ?? ''), libelle: fonction.LIBELLE ?? '' }));
}

/**
 * Valeurs de « Pays » (Charge_Combo_Sur_Table_Memoire sur tTab_Pays, valeur « sCode ») : le code du pays est la
 * valeur enregistrée dans CONTACTS.PAYS ; un code enregistré absent de la liste reste proposé.
 */
export function optionsPaysContact(pays: readonly Pays[], codeCourant: string): OptionListe[] {
  const options = pays.filter((ligne) => (ligne.Code ?? '') !== '').map((ligne) => ({ valeur: ligne.Code ?? '', libelle: ligne.Libelle ?? ligne.Code ?? '' }));
  if (codeCourant !== '' && !options.some((option) => option.valeur === codeCourant)) options.unshift({ valeur: codeCourant, libelle: codeCourant });
  return options;
}
