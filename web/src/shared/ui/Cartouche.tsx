import { Carte, CarteEnTete, CarteSousTitre } from '../ds';

interface Props {
  /** Nom de l'objet de la fiche. */
  titre: string;
  /** Mentions sous le nom (numéro, campagne, degré, volume), une par ligne. */
  mentions?: string[];
}

/** Cartouche d'étiquette qui ouvre une fiche (`.card--accent`) : nom de l'objet et ses mentions. */
export default function Cartouche({ titre, mentions = [] }: Readonly<Props>) {
  return (
    <Carte accent>
      <CarteEnTete>
        <h2 className="card__title">{titre}</h2>
      </CarteEnTete>
      {mentions.map((mention) => (
        <CarteSousTitre key={mention}>{mention}</CarteSousTitre>
      ))}
    </Carte>
  );
}
