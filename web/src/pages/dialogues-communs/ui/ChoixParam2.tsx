// Instance de l'organisme dialogue-message du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueMessage } from '../../../shared/ui';
/**
 * Écran d'origine Composant_Parametres.Fen_Choix_Param (« Composant_Parametres.Fen_Choix_Param »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ChoixParam2() {
  const [message] = useState('');

  return (
    <DialogueMessage
      ecran={"Composant_Parametres.Fen_Choix_Param"}
      titre={"Composant_Parametres.Fen_Choix_Param"}
      actions={[

      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
