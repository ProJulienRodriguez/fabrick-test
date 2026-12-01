import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Carte, CarteEnTete, CarteSousTitre, Icone } from '../ds';

interface Props extends Omit<ComponentPropsWithoutRef<'section'>, 'title'> {
  titre: string;
  /** Niveau du titre : `h2` sous le titre de la page, `h3` dans une section. */
  niveau?: 2 | 3;
  /** Icône du kit devant le titre (`list` → `i-list`). */
  icone?: string;
  sousTitre?: string;
  /** À droite du titre : compteur (`Badge`), boutons. */
  extra?: ReactNode;
  /** Pied de la carte (`.card__footer`) : totaux et actions de la carte. */
  pied?: ReactNode;
}

/** Bloc titré d'un écran (`section.card` nommée par son titre) : en-tête, contenu, pied facultatif. */
export default function CarteSection({ titre, niveau = 2, icone, sousTitre, extra, pied, children, ...reste }: Readonly<Props>) {
  const idTitre = useId();
  const Titre = niveau === 2 ? 'h2' : 'h3';
  return (
    <Carte aria-labelledby={idTitre} {...reste}>
      <CarteEnTete>
        {icone && <Icone nom={icone} grande />}
        <Titre className="card__title" id={idTitre}>
          {titre}
        </Titre>
        {sousTitre && <CarteSousTitre>{sousTitre}</CarteSousTitre>}
        {extra}
      </CarteEnTete>
      {children}
      {pied && <div className="card__footer">{pied}</div>}
    </Carte>
  );
}
