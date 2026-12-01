import { Champ, Libelle, Saisie } from '../ds';
import Dialogue from './Dialogue';
import { piedDialogue } from './DialogueMessage';
import type { BaseDialogue } from './dialogues';

interface Props extends BaseDialogue {
  /** Champ d'origine de la date (identifiant de la saisie). */
  champ: string;
  valeur: string;
  onChange: (valeur: string) => void;
}

/** Organisme « Dialogue calendrier » : choisir une date. Une seule mise en œuvre pour toute l'application. */
export default function DialogueCalendrier({ ecran, titre, champ, valeur, onChange, actions, onFermer, message, children }: Readonly<Props>) {
  const id = `champ-${champ}`;
  return (
    <Dialogue titre={titre} onFermer={onFermer} actions={piedDialogue(actions)}>
      <section className="screen" data-page={ecran}>
        <Champ>
          <Libelle htmlFor={id}>Date</Libelle>
          <Saisie id={id} type="date" value={valeur} onChange={(event) => onChange(event.target.value)} />
        </Champ>
        {children}
        {message && <p className="message">{message}</p>}
      </section>
    </Dialogue>
  );
}
