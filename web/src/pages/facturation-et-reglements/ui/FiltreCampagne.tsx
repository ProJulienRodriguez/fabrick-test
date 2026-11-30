import { useState } from 'react';
import { BarreOutils, Bouton, Choix, Icone, Saisie } from '../../../shared/ds';

interface Props {
  /** Nom du groupe de boutons radio et préfixe des identifiants. */
  nom: string;
  /** Libellé de la barre (rôle « search »). */
  libelle: string;
  /** Libellé et indication de la recherche. */
  libelleRecherche: string;
  indication: string;
  /** Sel_Campagne : 1 campagne en cours, 2 toutes les campagnes. */
  campagne: 1 | 2;
  onCampagne: (valeur: 1 | 2) => void;
  onRechercher: (texte: string) => void;
}

/**
 * Barre de recherche des listes à sélecteur de campagne (Sel_Campagne d'origine, docs/origine/table_virements.md
 * l. 171-173, table_exports_comptables.md l. 169-173) : 1 → la requête ne garde que la campagne en cours
 * (Variables.nCampagneEnCours) ; sinon, toutes les campagnes. Libellés des options déduits de ce code.
 */
export default function FiltreCampagne({ nom, libelle, libelleRecherche, indication, campagne, onCampagne, onRechercher }: Readonly<Props>) {
  const [saisie, setSaisie] = useState('');
  return (
    <BarreOutils role="search" aria-label={libelle}>
      <Saisie className="search" type="search" id={`${nom}-recherche`} aria-label={libelleRecherche} placeholder={indication} value={saisie} onChange={(event) => setSaisie(event.target.value)} />
      <fieldset className="chips">
        <legend className="label">Campagne</legend>
        <label className="check">
          <Choix name={`${nom}-campagne`} checked={campagne === 1} onChange={() => onCampagne(1)} /> Campagne en cours
        </label>
        <label className="check">
          <Choix name={`${nom}-campagne`} checked={campagne === 2} onChange={() => onCampagne(2)} /> Toutes
        </label>
      </fieldset>
      <Bouton variante="fantome" taille="petit" onClick={() => onRechercher(saisie)}>
        <Icone nom="search" />
        Rechercher
      </Bouton>
    </BarreOutils>
  );
}
