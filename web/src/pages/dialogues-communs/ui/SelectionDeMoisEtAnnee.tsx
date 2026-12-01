// Instance de l'organisme dialogue-saisie du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueFormulaire } from '../../../shared/ui';
/**
 * Écran d'origine Sélection de Mois et Année (« Sélection de Mois et Année »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function SelectionDeMoisEtAnnee() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  async function sortirEchap() {
    // À reprendre : appel ferme
    fermer();
  }

  async function validerEntree() {
    // Règle d'origine : [DIA-R2] si ListeSelect(Mois) < 1 → le traitement est interrompu
    // Règle d'origine : [DIA-R3] si Année = 0 → le traitement est interrompu
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <DialogueFormulaire
      ecran={"selection-de-mois-et-annee"}
      titre={"Sélection de Mois et Année"}
      champs={[
        { nom: "Cmb_Mois", libelle: "Mois", type: 'liste' },
        { nom: "SAI_ANNEE", libelle: "Année", type: 'texte' },
      ]}
      valeurs={values}
      onChange={change}
      actions={[
        { nom: "QUITT", libelle: "Sortir (Echap)", onClick: () => void sortirEchap() },
        { nom: "Btn_Validation", libelle: "Valider (Entrée)", principal: true, onClick: () => void validerEntree() },
      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
