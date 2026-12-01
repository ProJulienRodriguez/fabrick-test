import { useId, type MouseEvent } from 'react';
import { Aide, Bouton, type BoutonProps } from '../ds';

interface Props extends BoutonProps {
  /** Motif qui rend l'action impossible (texte d'origine) : le bouton reste focalisable et le dit. */
  motif?: string | null;
}

/**
 * Bouton d'action qui peut être impossible (design system, « Action impossible ») : avec un motif, il
 * passe en `aria-disabled`, n'agit plus, et son motif s'affiche dessous, relié par `aria-describedby`.
 */
export default function BoutonAction({ motif, onClick, ...reste }: Readonly<Props>) {
  const idMotif = useId();
  const agir = (event: MouseEvent<HTMLButtonElement>) => {
    if (motif) return;
    onClick?.(event);
  };
  return (
    <>
      <Bouton {...reste} aria-disabled={motif ? true : undefined} aria-describedby={motif ? idMotif : reste['aria-describedby']} onClick={agir} />
      {motif && <Aide id={idMotif}>{motif}</Aide>}
    </>
  );
}
