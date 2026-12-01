// Instance de l'organisme dialogue-message du design system : une configuration, sans balisage propre.
import { useEffect, useState } from 'react';
import { piecesJointesGateway, trierFichesDeVersion, type FicheDeVersion } from '../../../entities/pieces-jointes';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';

import { Champ, Libelle, Liste } from '../../../shared/ds';
import { DialogueMessage } from '../../../shared/ui';

/**
 * Écran d'origine Fiches de version logiciel (Fiches de version logiciel), lot L20 — Dialogues communs.
 * Ouvert depuis l'écran principal (FVLFiches de version logiciel « FVL »). Les fiches viennent d'un dossier publié par l'API
 * (consigne du référent, carnet des décisions), équivalent du dossier de l'exécutable du poste d'origine.
 */
export default function FichesDeVersionLogiciel() {
  const documents = useGateway(piecesJointesGateway);
  const [message, setMessage] = useState('');
  const [fiches, setFiches] = useState<FicheDeVersion[]>([]);
  const [choisie, setChoisie] = useState('');

  // Fin d'initialisation de la fenêtre : ChargeFICFVL(LISTE_FVL), relue à chaque ouverture.
  useEffect(() => {
    documents
      .fichesDeVersion()
      .then((trouvees) => setFiches(trierFichesDeVersion(trouvees)))
      .catch((cause: Error) => setMessage(cause.message));
  }, [documents]);

  // LISTE_FVL : si MoiMême<>-1 _et_ MoiMême<>"" → OuvreFVL(MoiMême), c'est-à-dire LanceAppliAssociée :
  // le document s'ouvre dans un nouvel onglet du navigateur.
  function ouvrirFiche(lien: string) {
    if (lien === '') return;
    window.open(lien, '_blank', 'noopener');
  }

  return (
    <DialogueMessage
      ecran={"fiches-de-version-logiciel"}
      titre={"Fiches de version logiciel"}
      actions={[
        // Fermeture de la fenêtre (RAD_FERME → MDIFerme) : pas de fenêtre MDI fille dans l'application web.
        { nom: "Fermer", libelle: "Fermer", onClick: fermer },
      ]}
      onFermer={fermer}
      message={message}
    >
      <Champ pleineLargeur>
        <Libelle htmlFor="champ-LISTE_FVL">Liste</Libelle>
        <Liste
          id="champ-LISTE_FVL"
          size={10}
          value={choisie}
          onChange={(event) => setChoisie(event.target.value)}
          onDoubleClick={() => ouvrirFiche(choisie)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') ouvrirFiche(choisie);
          }}
        >
          {fiches.map((fiche) => (
            <option key={fiche.lien} value={fiche.lien}>
              {fiche.nom}
            </option>
          ))}
        </Liste>
      </Champ>
    </DialogueMessage>
  );
}
