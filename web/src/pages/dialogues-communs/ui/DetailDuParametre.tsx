// Instance de l'organisme dialogue-formulaire du design system : une configuration, sans balisage propre.
import { useState } from 'react';
import { fermer } from '../../../shared/router';

import { DialogueFormulaire } from '../../../shared/ui';
/**
 * Écran d'origine Détail du paramètre (« Détail du paramètre »), lot L20 — Dialogues communs.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function DetailDuParametre() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));

  return (
    <DialogueFormulaire
      ecran={"detail-du-parametre"}
      titre={"Détail du paramètre"}
      champs={[
        { nom: "Sai_Famille", libelle: "Famille", type: 'texte' },
        { nom: "Sai_Cle", libelle: "Clé", type: 'texte' },
        { nom: "Sai_Type_Valeur", libelle: "Type de valeur", type: 'texte' },
        { nom: "Sai_Type_Param", libelle: "Type de paramètre", type: 'texte' },
        { nom: "Int_Campagne", libelle: "Interrupteur", type: 'case' },
        { nom: "Sai_Nombre_Decimale", libelle: "Nombre de décimale", type: 'texte' },
        { nom: "Sai_Titre", libelle: "Titre du paramètre", type: 'texte' },
        { nom: "Sai_Val_Defaut", libelle: "Valeur par défaut", type: 'texte' },
        { nom: "Sai_BorneMin", libelle: "Borne minimum", type: 'texte' },
        { nom: "Sai_BorneMax", libelle: "Borne maximum", type: 'texte' },
        { nom: "Sai_Commentaire", libelle: "Commentaire", type: 'texte' },
      ]}
      valeurs={values}
      onChange={change}
      actions={[

      ]}
      onFermer={fermer}
      message={message}
    />
  );
}
