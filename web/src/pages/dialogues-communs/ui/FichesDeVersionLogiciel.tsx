// Instance de l'organisme dialogue-message du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueMessage } from '../../../shared/ui';
/**
 * Écran d'origine FEN_HISTOVERSION (« Fiches de version logiciel »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function FichesDeVersionLogiciel() {
  const [message] = useState('');

  return (
    <DialogueMessage
      ecran={"FEN_HISTOVERSION"}
      titre={"Fiches de version logiciel"}
      actions={[

      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
