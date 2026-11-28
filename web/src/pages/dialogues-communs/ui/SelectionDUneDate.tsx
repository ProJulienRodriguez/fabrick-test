// Instance de l'organisme dialogue-calendrier du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueCalendrier } from '../../../shared/ui';
/**
 * Écran d'origine Composant_Champs_Complementaires.Fen_Calendrier (« Sélection d'une date »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function SelectionDUneDate() {
  const [values, setValues] = useState<Record<string, string>>({});
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const [message] = useState('');

  async function imgJour() {
    // À reprendre : appel CreerCalendrier
    // À reprendre : appel Ferme
    fermer();
  }

  async function annuler() {
    // À reprendre : appel ferme
    fermer();
  }

  async function ok() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <DialogueCalendrier
      ecran={"Composant_Champs_Complementaires.Fen_Calendrier"}
      titre={"Sélection d'une date"}
      champ={"DATE"}
      valeur={values["DATE"] ?? ''}
      onChange={(valeur) => change("DATE", valeur)}
      actions={[
        { nom: "ImgJour", libelle: "ImgJour", onClick: () => void imgJour() },
        { nom: "Quitter", libelle: "Annuler", onClick: () => void annuler() },
        { nom: "BTN_OK", libelle: "OK", principal: true, onClick: () => void ok() },
      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
