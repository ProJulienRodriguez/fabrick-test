// Champ commun aux fiches bon de livraison et contrat du lot (modèle de champ d'origine MC_SaisieCombo), construit sur
// les composants du design system. À proposer au lead front pour le socle d'interface.
import { Champ, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import type { ElementCode } from '../model/element-code';

export type { ElementCode } from '../model/element-code';

export interface ChampCodeProps {
  id: string;
  /** Libellé du champ (obligatoire, marqué comme tel). */
  titre: string;
  /** Nom accessible de la liste ; par défaut « <titre> : choisir dans la liste ». */
  aideListe?: string;
  /** La liste est annoncée obligatoire (`aria-required`). */
  listeObligatoire?: boolean;
  /** Saisie et liste grisées. */
  desactive?: boolean;
  liste: ElementCode[];
  /** Code saisi. */
  code: string;
  /** Identifiant choisi dans la liste. */
  valeur: string;
  onCode: (code: string) => void;
  onSortieCode: () => void;
  onChoix: (id: string) => void;
}

/** Champ « code saisissable suivi de sa liste » : saisie du code, liste des libellés. */
export function ChampCode({
  id,
  titre,
  aideListe,
  listeObligatoire,
  desactive,
  liste,
  code,
  valeur,
  onCode,
  onSortieCode,
  onChoix,
}: Readonly<ChampCodeProps>) {
  return (
    <Champ>
      <Libelle obligatoire htmlFor={id}>
        {titre}
      </Libelle>
      <Ligne>
        <Saisie id={id} aria-required="true" disabled={desactive} value={code} onChange={(event) => onCode(event.target.value)} onBlur={onSortieCode} />
        <Liste
          aria-label={aideListe ?? `${titre} : choisir dans la liste`}
          aria-required={listeObligatoire ? 'true' : undefined}
          disabled={desactive}
          value={valeur}
          onChange={(event) => onChoix(event.target.value)}
        >
          <option value="">—</option>
          {liste.map((element) => (
            <option key={element.id} value={element.id}>
              {[element.code, element.libelle].filter(Boolean).join(' · ')}
            </option>
          ))}
        </Liste>
      </Ligne>
    </Champ>
  );
}
