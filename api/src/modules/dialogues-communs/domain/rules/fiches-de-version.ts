import { comparer } from '../../../../core/persistence/lecture';

/*
 * Fiches de version logiciel (Fiches de version logiciel, docs/origine/fen_histoversion.md).
 * Règles d'origine (procédure ChargeFICFVL) :
 *   sChemin est une chaine=ComplèteRep(fRepExe())+"FVL*.pdf"
 *   ResListeFichier = fListeFichier(sChemin, frInformationComplète+frNonRécursif)
 *   snomCourtFic=fExtraitChemin(snomFichier,fFichier)   // nom court affiché
 *   ListeTrie(listefvl,faux)                            // tri décroissant
 * Équivalent web (consigne du référent, carnet des décisions) : le dossier de l'exécutable devient un
 * dossier publié par l'API ; seuls les noms courts « FVL*.pdf » de ce dossier, sans sous-dossiers, sont admis.
 */

/** Séparateurs de chemin et remontée : jamais admis dans un nom de fiche (revue sécurité à mener). */
const INTERDITS = ['/', '\\', '..', '\0'];

/**
 * Masque « FVL*.pdf » de fListeFichier. Déduction : comparaison sans casse, comme le système de
 * fichiers du poste Windows d'origine.
 */
const MASQUE_FVL = /^FVL.*\.pdf$/i;

/** Vrai si `nom` est un nom court de fiche de version : masque FVL*.pdf, aucun séparateur ni « .. ». */
export function estNomDeFicheDeVersion(nom: string): boolean {
  if (INTERDITS.some((interdit) => nom.includes(interdit))) return false;
  return MASQUE_FVL.test(nom);
}

/** ListeTrie(listefvl, faux) : noms des fiches admises, en ordre décroissant. */
export function fichesDeVersionTriees(noms: readonly string[]): string[] {
  return [...noms.filter(estNomDeFicheDeVersion)].sort((a, b) => comparer(b, a));
}
