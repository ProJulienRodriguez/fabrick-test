// Instance de l'organisme dialogue-message du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueMessage } from '../../../shared/ui';
/**
 * Écran d'origine Fen_Choix_Imprimante (« Fen_Choix_Imprimante »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ChoixImprimante() {
  const [message] = useState('');

  return (
    <DialogueMessage
      ecran={"Fen_Choix_Imprimante"}
      titre={"Fen_Choix_Imprimante"}
      actions={[

      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
