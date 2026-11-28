// Instance de l'organisme dialogue-selection du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueSelection } from '../../../shared/ui';
/**
 * Écran d'origine PopupFenMDI (« PopupFenMDI »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Mdi() {
  const [selection, setSelection] = useState<number[]>([]);
  const [message] = useState('');

  return (
    <DialogueSelection
      ecran={"PopupFenMDI"}
      titre={"PopupFenMDI"}
      colonnes={[
        { nom: "Titre", libelle: "Alias" },
        { nom: "Alias", libelle: "Somme" },
      ]}
      lignes={[]}
      selection={selection}
      onSelection={setSelection}
      actions={[

      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
