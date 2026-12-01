import { Fragment, type ReactNode } from 'react';
import { Espace } from '../ds';

/** Total affiché à gauche du socle : son intitulé et sa valeur déjà formatée. */
export interface TotalSocle {
  libelle: string;
  valeur: ReactNode;
  /** Repère de la recette porté par la valeur. */
  testid?: string;
}

interface Props {
  totaux?: TotalSocle[];
  /** Actions de l'écran, l'action principale (`variante="principal"`) en tête. */
  children?: ReactNode;
}

/**
 * Socle d'un écran (`.card__footer`, collé au bas de la fenêtre) : totaux à gauche, actions à droite.
 * Il se place en dernier dans la page, comme dans les maquettes.
 */
export default function SoclePage({ totaux = [], children }: Readonly<Props>) {
  return (
    <div className="card__footer">
      {totaux.map((total) => (
        <Fragment key={total.libelle}>
          <span className="muted">{total.libelle}</span>
          <strong className="amount">
            {total.valeur}
          </strong>
        </Fragment>
      ))}
      <Espace />
      {children}
    </div>
  );
}
