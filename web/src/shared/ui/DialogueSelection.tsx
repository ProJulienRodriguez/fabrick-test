import { Tableau, ZoneTableau } from '../ds';
import Dialogue from './Dialogue';
import { piedDialogue } from './DialogueMessage';
import type { BaseDialogue } from './dialogues';

interface Props extends BaseDialogue {
  /** Colonnes d'origine : `data-colonne` sur l'en-tête, `data-testid` sur les cellules. */
  colonnes: Array<{ nom: string; libelle: string }>;
  lignes: Array<Record<string, unknown>>;
  /** Variante multiple : plusieurs lignes choisies. */
  multiple?: boolean;
  selection: number[];
  onSelection: (selection: number[]) => void;
}

/** Organisme « Dialogue de sélection » : choisir une ou plusieurs lignes d'une liste. */
export default function DialogueSelection({ ecran, titre, colonnes, lignes, multiple = false, selection, onSelection, actions, onFermer, message, children }: Readonly<Props>) {
  const choisir = (rang: number) => {
    if (!multiple) onSelection([rang]);
    else onSelection(selection.includes(rang) ? selection.filter((r) => r !== rang) : [...selection, rang]);
  };
  return (
    <Dialogue titre={titre} onFermer={onFermer} actions={piedDialogue(actions)}>
      <section className="screen" data-ecran={ecran}>
        <ZoneTableau>
          <Tableau>
            <thead>
              <tr>
                {colonnes.map((colonne) => (
                  <th key={colonne.nom} data-colonne={colonne.nom}>
                    {colonne.libelle}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lignes.map((ligne, rang) => (
                <tr key={rang} aria-selected={selection.includes(rang)} onClick={() => choisir(rang)}>
                  {colonnes.map((colonne) => (
                    <td key={colonne.nom} data-testid={colonne.nom}>
                      {String(ligne[colonne.nom] ?? '')}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {children}
        {message && <p className="message">{message}</p>}
      </section>
    </Dialogue>
  );
}
