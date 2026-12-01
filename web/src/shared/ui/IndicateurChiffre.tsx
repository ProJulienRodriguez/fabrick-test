import type { ReactNode } from 'react';
import { Bulle, Indicateur } from '../ds';

interface Props {
  libelle: string;
  /** Valeur déjà formatée (formatNombre, formatMontant), avec son unité. */
  valeur: ReactNode;
  /** Icône du kit dans la bulle (`chart` → `i-chart`). */
  icone?: string;
  ton?: 'succes' | 'alerte' | 'danger' | 'info';
  /** Sous la valeur : `Tendance` ou `Badge`. */
  detail?: ReactNode;
  /** Repère de la recette porté par la valeur. */
  testid?: string;
}

/** Indicateur chiffré en carte (`.card.kpi`) : intitulé, bulle d'icône, valeur, évolution. */
export default function IndicateurChiffre({ libelle, valeur, icone, ton, detail, testid }: Readonly<Props>) {
  return (
    <Indicateur className="card">
      <div className="kpi__head">
        <span className="kpi__label">{libelle}</span>
        {icone && <Bulle icone={icone} ton={ton} />}
      </div>
      <span className="kpi__value">
        {valeur}
      </span>
      {detail}
    </Indicateur>
  );
}
