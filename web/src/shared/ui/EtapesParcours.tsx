import { Etapes } from '../ds';

interface Props {
  /** Nom du parcours, lu par les lecteurs d'écran (« Étapes de l'importation »). */
  libelle: string;
  etapes: string[];
  /** Rang (à partir de 0) de l'étape en cours ; les précédentes sont faites. */
  courante: number;
}

/** Étapes d'un traitement en plusieurs temps (`ol.steps`) : faites, en cours (`aria-current="step"`), à venir. */
export default function EtapesParcours({ libelle, etapes, courante }: Readonly<Props>) {
  return (
    <Etapes aria-label={libelle}>
      {etapes.map((etape, rang) => {
        let etat: string | undefined;
        if (rang < courante) etat = 'is-done';
        else if (rang === courante) etat = 'is-active';
        return (
          <li key={etape} className={etat} aria-current={rang === courante ? 'step' : undefined}>
            {etape}
          </li>
        );
      })}
    </Etapes>
  );
}
