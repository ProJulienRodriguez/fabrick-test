import { Case, Champ, Libelle, Liste, Saisie } from '../ds';
import Dialogue from './Dialogue';
import { piedDialogue } from './DialogueMessage';
import type { BaseDialogue, ChampDialogue } from './dialogues';

interface Props extends BaseDialogue {
  champs: ChampDialogue[];
  valeurs: Record<string, string>;
  onChange: (nom: string, valeur: string) => void;
}

const TYPES: Record<string, string> = { texte: 'text', nombre: 'number', date: 'date' };

function saisie(champ: ChampDialogue, valeur: string, onChange: Props['onChange']) {
  const id = `champ-${champ.nom}`;
  switch (champ.type) {
    case 'case':
      return <Case id={id} data-testid={champ.nom} checked={valeur === 'true'} onChange={(event) => onChange(champ.nom, String(event.target.checked))} />;
    case 'liste':
      return (
        <Liste id={id} data-testid={champ.nom} value={valeur} onChange={(event) => onChange(champ.nom, event.target.value)}>
          <option value="">—</option>
          {(champ.options ?? []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Liste>
      );
    default:
      return (
        <Saisie
          id={id}
          data-testid={champ.nom}
          type={TYPES[champ.type ?? 'texte'] ?? 'text'}
          value={valeur}
          onChange={(event) => onChange(champ.nom, event.target.value)}
        />
      );
  }
}

/**
 * Organisme « Dialogue de saisie » (jusqu'à 4 champs) et « Dialogue formulaire » (champs en grille) :
 * mêmes champs du design system, la grille au-delà de 4 champs.
 */
export default function DialogueFormulaire({ ecran, titre, champs, valeurs, onChange, actions, onFermer, message, children }: Readonly<Props>) {
  return (
    <Dialogue titre={titre} onFermer={onFermer} actions={piedDialogue(actions)}>
      <section className="screen" data-ecran={ecran}>
        <form className={champs.length > 4 ? 'form-grid' : 'form'} onSubmit={(event) => event.preventDefault()}>
          {champs.map((champ) => (
            <Champ key={champ.nom}>
              <Libelle htmlFor={`champ-${champ.nom}`}>{champ.libelle}</Libelle>
              {saisie(champ, valeurs[champ.nom] ?? '', onChange)}
            </Champ>
          ))}
        </form>
        {children}
        {message && <p className="message">{message}</p>}
      </section>
    </Dialogue>
  );
}
