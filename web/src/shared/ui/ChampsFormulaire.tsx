import { useId, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Aide, Champ, Erreur, Libelle, Liste, Saisie, ZoneTexte } from '../ds';

/** Ce que partagent les champs du socle : libellé, obligation, aide et erreur reliées à la saisie. */
interface Habillage {
  libelle: string;
  obligatoire?: boolean;
  /** Format attendu ou précision, sous le champ (`.hint`), relié par `aria-describedby`. */
  aide?: string;
  /** Erreur de saisie (`.error-text`), reliée au champ, qui passe en `aria-invalid`. */
  erreur?: string | null;
  /** Le champ occupe toute la ligne de la grille (`field--full`). */
  pleineLargeur?: boolean;
}

/** Identifiants de la saisie, de son aide et de son erreur, et attributs ARIA qui les relient. */
function useRelations(id: string | undefined, { aide, erreur, obligatoire }: Habillage) {
  const genere = useId();
  const idSaisie = id ?? genere;
  const idAide = aide ? `${idSaisie}-aide` : undefined;
  const idErreur = erreur ? `${idSaisie}-erreur` : undefined;
  const decrit = [idAide, idErreur].filter(Boolean).join(' ') || undefined;
  return {
    idSaisie,
    idAide,
    idErreur,
    aria: { 'aria-describedby': decrit, 'aria-invalid': erreur ? true : undefined, 'aria-required': obligatoire || undefined },
  };
}

function Cadre({ habillage, ids, children }: Readonly<{ habillage: Habillage; ids: ReturnType<typeof useRelations>; children: ReactNode }>) {
  return (
    <Champ pleineLargeur={habillage.pleineLargeur}>
      <Libelle htmlFor={ids.idSaisie} obligatoire={habillage.obligatoire}>
        {habillage.libelle}
      </Libelle>
      {children}
      {habillage.aide && <Aide id={ids.idAide}>{habillage.aide}</Aide>}
      {habillage.erreur && <Erreur id={ids.idErreur}>{habillage.erreur}</Erreur>}
    </Champ>
  );
}

type ChampSaisieProps = Habillage & ComponentPropsWithoutRef<'input'>;

/** Champ de saisie complet (`.field`) : libellé, saisie, aide, erreur ; un nombre se saisit avec `inputMode="decimal"`. */
export function ChampSaisie({ libelle, obligatoire, aide, erreur, pleineLargeur, id, ...saisie }: Readonly<ChampSaisieProps>) {
  const habillage = { libelle, obligatoire, aide, erreur, pleineLargeur };
  const ids = useRelations(id, habillage);
  return (
    <Cadre habillage={habillage} ids={ids}>
      <Saisie id={ids.idSaisie} {...ids.aria} {...saisie} />
    </Cadre>
  );
}

/** Valeur proposée d'une liste : sa valeur et son libellé. */
export interface OptionListe {
  valeur: string;
  libelle: string;
}

type ChampListeProps = Habillage &
  ComponentPropsWithoutRef<'select'> & {
    options: OptionListe[];
    /** Libellé de la ligne vide en tête de liste (aucune ligne vide sans lui). */
    optionVide?: string;
  };

/** Liste déroulante complète (`.field`) : libellé, valeurs proposées, aide, erreur. */
export function ChampListe({ libelle, obligatoire, aide, erreur, pleineLargeur, id, options, optionVide, ...liste }: Readonly<ChampListeProps>) {
  const habillage = { libelle, obligatoire, aide, erreur, pleineLargeur };
  const ids = useRelations(id, habillage);
  return (
    <Cadre habillage={habillage} ids={ids}>
      <Liste id={ids.idSaisie} {...ids.aria} {...liste}>
        {optionVide !== undefined && <option value="">{optionVide}</option>}
        {options.map((option) => (
          <option key={option.valeur} value={option.valeur}>
            {option.libelle}
          </option>
        ))}
      </Liste>
    </Cadre>
  );
}

type ChampZoneTexteProps = Habillage & ComponentPropsWithoutRef<'textarea'>;

/** Saisie sur plusieurs lignes complète (`.field`) : libellé, zone de texte, aide, erreur. */
export function ChampZoneTexte({ libelle, obligatoire, aide, erreur, pleineLargeur, id, ...zone }: Readonly<ChampZoneTexteProps>) {
  const habillage = { libelle, obligatoire, aide, erreur, pleineLargeur };
  const ids = useRelations(id, habillage);
  return (
    <Cadre habillage={habillage} ids={ids}>
      <ZoneTexte id={ids.idSaisie} {...ids.aria} {...zone} />
    </Cadre>
  );
}

/** Phrase qui précède un formulaire à champs obligatoires (design system, « Champs obligatoires »). */
export function MentionObligatoire() {
  return <Aide>Les champs marqués * sont obligatoires.</Aide>;
}
