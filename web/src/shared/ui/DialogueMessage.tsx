import { Bouton } from '../ds';
import Dialogue from './Dialogue';
import type { ActionDialogue, BaseDialogue } from './dialogues';

function variante(action: ActionDialogue): 'danger' | 'principal' | undefined {
  if (action.danger) return 'danger';
  return action.principal ? 'principal' : undefined;
}

export function piedDialogue(actions: ActionDialogue[]) {
  return actions.map((action) => (
    <Bouton
      key={action.nom}
      data-testid={action.nom}
      variante={variante(action)}
      onClick={action.onClick}
    >
      {action.libelle}
    </Bouton>
  ));
}

/** Organisme « Dialogue de message » : un texte et ses boutons, sans champ. */
export default function DialogueMessage({ ecran, titre, texte, actions, onFermer, message, children }: Readonly<BaseDialogue & { texte?: string }>) {
  return (
    <Dialogue titre={titre} onFermer={onFermer} actions={piedDialogue(actions)}>
      <section className="screen" data-ecran={ecran}>
        {texte && <p>{texte}</p>}
        {children}
        {message && <p className="message">{message}</p>}
      </section>
    </Dialogue>
  );
}
