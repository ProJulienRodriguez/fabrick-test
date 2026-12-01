import { useLayoutEffect } from 'react';

/**
 * Remplacement provisoire (lot L5), en attendant le moyen du socle demandé au lead front : remplace « %1 » du
 * titre affiché dans le bandeau du cadre par `parametre` (ChaîneConstruit(MaFenêtre..Libellé, …) d'origine).
 * Seule la valeur du nœud texte existant change : le cadre garde la main et réécrit son titre au changement
 * de page ; à la sortie de la page, le titre d'origine est remis s'il n'a pas changé entre-temps.
 */
export function useTitreBandeau(parametre: string): void {
  useLayoutEffect(() => {
    const texte = document.querySelector('.app__header-title')?.firstChild;
    if (!texte || texte.nodeType !== Node.TEXT_NODE) return undefined;
    const origine = texte.nodeValue ?? '';
    if (!origine.includes('%1')) return undefined;
    const construit = origine.replace('%1', parametre);
    texte.nodeValue = construit;
    return () => {
      if (texte.nodeValue === construit) texte.nodeValue = origine;
    };
  }, [parametre]);
}
