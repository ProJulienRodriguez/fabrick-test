// Instance de l'organisme dialogue-selection du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueSelection } from '../../../shared/ui';
/**
 * Écran d'origine Liste Adresse electronique de facturation (« Liste Adresse electronique de facturation »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ListeAdresseElectroniqueDeFacturation() {
  const [selection, setSelection] = useState<number[]>([]);
  const [message] = useState('');

  async function sortirEchap() {
    // À reprendre : appel Ferme
    fermer();
  }

  async function ok() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <DialogueSelection
      ecran={"liste-adresse-electronique-de-facturation"}
      titre={"Liste Adresse electronique de facturation"}
      colonnes={[
        { nom: "IDDF_COMPTE", libelle: "Identifiant Adresse" },
        { nom: "COL_Siret", libelle: "Siret" },
        { nom: "COL_Code", libelle: "Code routage" },
        { nom: "COL_Suffixe", libelle: "Suffixe" },
      ]}
      lignes={[]}
      selection={selection}
      onSelection={setSelection}
      actions={[
        { nom: "FERMER", libelle: "Sortir (Echap)", onClick: () => void sortirEchap() },
        { nom: "NOUVEAU", libelle: "OK", principal: true, onClick: () => void ok() },
      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
