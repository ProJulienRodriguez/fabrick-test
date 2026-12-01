// Instance de l'organisme dialogue-message du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueMessage } from '../../../shared/ui';
import Selection2 from './Selection2';
/**
 * Écran d'origine Sélection (« Sélection »), lot L20 — Dialogues communs.
 *
 * D'après Ecrans/Sélection.wdw (déclarations globales) : la fenêtre n'a pas de contrôle propre ;
 * elle héberge la fenêtre interne `FenInt_Selection` → `selection-2` (page « Selection 2 » du lot),
 * qui porte les champs et les boutons Annuler / Valider de la sélection.
 * À reprendre : `MaFenêtre..Titre = Mon_clSelection:sTitreSelection` — le titre vient de l'objet
 * clSelection transmis par l'appelant (paramètre non transmis par `ouvrir` aujourd'hui) : le titre
 * d'origine de la fenêtre (« Sélection ») est gardé par défaut.
 * À reprendre : `FenInt_Selection.Initialiser(Mon_clSelection, …)` — la construction des zones de
 * sélection dépend de clSelection fourni par l'appelant.
 */
export default function Selection() {
  const [message] = useState('');

  return (
    <DialogueMessage
      ecran={"selection"}
      titre={"Sélection"}
      actions={[]}
      onFermer={fermer}
      message={message}
    >
      <Selection2 />
    </DialogueMessage>
  );
}
