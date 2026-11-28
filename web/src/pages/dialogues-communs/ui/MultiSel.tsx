// Instance de l'organisme dialogue-selection du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueSelection } from '../../../shared/ui';
/**
 * Écran d'origine Fen_Popup_MultiSel (« Fen_Popup_MultiSel »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function MultiSel() {
  const [selection, setSelection] = useState<number[]>([]);
  const [message] = useState('');

  return (
    <DialogueSelection
      ecran={"Fen_Popup_MultiSel"}
      titre={"Fen_Popup_MultiSel"}
      colonnes={[
        { nom: "COL_Code", libelle: "Code" },
        { nom: "COL_IndicateurPortee", libelle: "IndicateurPortee" },
        { nom: "COL_Traduction", libelle: "Traduction" },
        { nom: "Col_Sel", libelle: "Col_Sel" },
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
