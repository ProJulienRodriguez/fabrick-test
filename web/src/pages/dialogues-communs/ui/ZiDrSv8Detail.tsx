import type { DetailSv8 } from '../../../entities/sv8-volume';
import type { Sv8Produit } from '../../../entities/sv8-produit';
import type { ZoneViticole } from '../../../entities/zone-viticole';
import { Liste, Saisie } from '../../../shared/ds';
import { TableauDonnees, type ColonneTableau } from '../../../shared/ui';
import { entierRecu, estNul, type LigneSv8Saisie } from './zi-dr-sv8.lignes';

export type ChampSv8 = 'HLPRO' | 'TAUX' | 'ALCLIV' | 'HLTOTAUX';
export type ChoixSv8 = 'IDSV8_PRODUIT' | 'IDZONE_VITICOLE';

interface Props {
  detail: DetailSv8;
  lignes: LigneSv8Saisie[];
  produits: Sv8Produit[];
  zones: ZoneViticole[];
  /** nIDAPPORTEURS reçu (0 = tous) : colonnes CODE_APPORTEUR_SV8, RAISON_SOCIALE_SV8, CVI visibles. */
  idApporteur: number;
  selection: number | null;
  onSelection: (rang: number) => void;
  onModifier: (rang: number, champ: ChampSv8, valeur: string) => void;
  onChoisir: (rang: number, champ: ChoixSv8, valeur: number) => void;
  onValider: (rang: number) => void;
}

/** Table_Req_Table_SV8_VOLUME (plan 2 de ZI_DR_SV8). */
export default function ZiDrSv8Detail({ detail, lignes, produits, zones, idApporteur, selection, onSelection, onModifier, onChoisir, onValider }: Readonly<Props>) {
  const libelleProduit = (id: number): string => produits.find((p) => entierRecu(p.IDSV8_PRODUIT, 0) === id)?.LIBELLE ?? '';

  const saisie = (champ: ChampSv8, libelle: string, lectureSeule?: (l: LigneSv8Saisie) => boolean) => (ligne: LigneSv8Saisie, rang: number) => (
    <Saisie
      aria-label={`${libelle} — ${libelleProduit(ligne.IDSV8_PRODUIT) || `ligne ${rang + 1}`}`}
      inputMode="decimal"
      value={ligne[champ]}
      readOnly={lectureSeule?.(ligne) ?? false}
      onFocus={() => onSelection(rang)}
      onChange={(event) => onModifier(rang, champ, event.target.value)}
      onBlur={() => onValider(rang)}
    />
  );

  const choix = (champ: ChoixSv8, libelle: string, options: Array<{ id: number; libelle: string }>) => (ligne: LigneSv8Saisie, rang: number) => (
    <Liste
      aria-label={`${libelle} — ligne ${rang + 1}`}
      value={String(ligne[champ])}
      onFocus={() => onSelection(rang)}
      onChange={(event) => onChoisir(rang, champ, entierRecu(event.target.value, 0))}
    >
      <option value="0">—</option>
      {options.map((o) => (
        <option key={o.id} value={String(o.id)}>
          {o.libelle}
        </option>
      ))}
    </Liste>
  );

  // Combos.Charge_Combo_Sur_Table(…, LIBELLE, …) : libellés triés.
  const parLibelle = (a: { libelle: string }, b: { libelle: string }) => a.libelle.localeCompare(b.libelle, 'fr');
  const optionsProduits = [...produits.map((p) => ({ id: entierRecu(p.IDSV8_PRODUIT, 0), libelle: p.LIBELLE ?? '' }))].sort(parLibelle);
  const optionsZones = [...zones.map((z) => ({ id: entierRecu(z.IDZONE_VITICOLE, 0), libelle: z.LIBELLE ?? '' }))].sort(parLibelle);

  const colonnes: Array<ColonneTableau<LigneSv8Saisie>> = [
    ...(idApporteur === 0
      ? [
          { cle: 'CODE_APPORTEUR_SV8', libelle: 'Code', rendu: () => detail.CODE_APPORTEUR },
          { cle: 'RAISON_SOCIALE_SV8', libelle: 'Raison sociale', rendu: () => detail.RAISON_SOCIALE },
          { cle: 'CVI', libelle: 'CVI', rendu: () => detail.NOCVI_EVV },
        ]
      : []),
    { cle: 'IDSV8_PRODUIT', libelle: 'Produit', rendu: choix('IDSV8_PRODUIT', 'Produit', optionsProduits) },
    { cle: 'IDZONE_VITICOLE', libelle: 'Zone', rendu: choix('IDZONE_VITICOLE', 'Zone', optionsZones) },
    { cle: 'HLPRO', libelle: 'hectos', numerique: true, rendu: saisie('HLPRO', 'hectos') },
    { cle: 'TAUX', libelle: 'Taux', numerique: true, rendu: saisie('TAUX', 'Taux') },
    // ALCLIV › Entrée : SI taux <> 0 → RepriseSaisie(TAUX) : l'alcool à livrer se calcule, il ne se saisit pas.
    { cle: 'ALCLIV', libelle: 'Alcool à livrer', numerique: true, rendu: saisie('ALCLIV', 'Alcool à livrer', (l) => !estNul(l.TAUX)) },
    // AFFICHE_DETAIL_SV8 : VOLUME_TOTAL..Visible = APPORTEURS.APPORTEUR_PARTIEL.
    ...(detail.VOLUME_TOTAL_VISIBLE ? [{ cle: 'HLTOTAUX', libelle: 'hectos totaux', numerique: true, rendu: saisie('HLTOTAUX', 'hectos totaux') }] : []),
  ];

  return (
    <TableauDonnees
      legende="Volumes SV8"
      colonnes={colonnes}
      lignes={lignes}
      cleLigne={(ligne, rang) => `${ligne.IDSV8_VOLUME}-${rang}`}
      selection={selection === null ? [] : [selection]}
      onSelection={onSelection}
    />
  );
}
