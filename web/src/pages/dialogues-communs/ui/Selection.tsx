// Instance de l'organisme dialogue-message du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueMessage } from '../../../shared/ui';
/**
 * Écran d'origine FEN_selection (« Sélection »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Selection() {
  const [message] = useState('');

  return (
    <DialogueMessage
      ecran={"FEN_selection"}
      titre={"Sélection"}
      actions={[

      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
