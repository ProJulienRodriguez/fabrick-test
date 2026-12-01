import { Bouton, Icone } from '../ds';

interface Props {
  /** Ouverture en sélection (`bOuvertureModale` du gabarit de liste) : sinon le bouton n'est pas affiché. */
  visible: boolean;
  onClick: () => void;
}

/** « Sélectionner » du gabarit de liste (BtnOK) : affiché seulement en ouverture en sélection (BtnOK..Visible = bOuvertureModale). */
export default function BoutonSelectionner({ visible, onClick }: Readonly<Props>) {
  if (!visible) return null;
  return (
    <Bouton variante="principal" onClick={onClick}>
      <Icone nom="check" />
      Sélectionner
    </Bouton>
  );
}
