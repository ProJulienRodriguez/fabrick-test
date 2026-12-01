import type { GpuHistoMdp } from '../gpu-histomdp';

/*
 * Tenue de GPU_HistoMdp (Connexion) :
 *   Cree_Histo_MotPasse (après une connexion réussie) : pas de ligne pour le login → HRAZ, Login,
 *     Date_Maj = DateSys(), HAjoute (MotPasse1 à 3 vides après HRAZ).
 *   Maj_Histo_MotPasse (après un changement de mot de passe) : ligne créée de même si absente, puis
 *     Date_Maj = DateSys(), MotPasse3 ← MotPasse2, MotPasse2 ← MotPasse1, MotPasse1 ← empreinte de
 *     l'ANCIEN mot de passe (Ancien mot de passe), HModifie.
 * L'empreinte MD5 d'origine (GPU_Renvoi_HASH_ICS) est remplacée par celle du port commun (DEC-18, DEC-27).
 */

/** Ligne créée par HRAZ + Login + Date_Maj (chaînes vides : colonnes NOT NULL de schema.sql). */
export function historiqueInitial(login: string, aujourdhui: string): Partial<GpuHistoMdp> {
  return { Login: login, Date_Maj: aujourdhui, MotPasse1: '', MotPasse2: '', MotPasse3: '' };
}

/** Valeurs écrites par Maj_Histo_MotPasse sur la ligne existante. */
export function historiqueApresChangement(ligne: GpuHistoMdp, empreinteAncien: string, aujourdhui: string): Partial<GpuHistoMdp> {
  return {
    Date_Maj: aujourdhui,
    MotPasse3: ligne.MotPasse2 ?? '',
    MotPasse2: ligne.MotPasse1 ?? '',
    MotPasse1: empreinteAncien,
  };
}

/** Empreintes conservées (MotPasse1, MotPasse2, MotPasse3), dans l'ordre de comparaison d'origine. */
export function empreintesConservees(ligne: GpuHistoMdp | undefined): string[] {
  if (!ligne) return [];
  return [ligne.MotPasse1, ligne.MotPasse2, ligne.MotPasse3].map((valeur) => valeur ?? '');
}
