import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import { tvaTauxGateway, type TvaTaux } from '../../../entities/tva-taux';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  Espace,
  FilAriane,
  Icone,
  MenuDeroulant,
  Montant,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { Message, MessagesEcran, Pagination, formatNombre } from '../../../shared/ui';
import { LIGNES_PAR_PAGE, MESSAGES_LISTE, useListe } from '../model/liste';
import QuestionsListe from './QuestionsListe';

/**
 * Liste des taux de TVA (page `#/liste-des-taux-de-tva`, lot L8), fenêtre d'origine Liste des taux de TVA sur le modèle
 * Modele_Table_Mere. Données : lecture de TVA_TAUX par le port de l'entité (table servie par le module referentiel) ;
 * la « Somme » est le nombre de lignes affichées. La fiche s'ouvre en dialogue au-dessus de la liste.
 *
 * Règles portées par `useListe` :
 * - Règle d'origine : [FR-R36] création : Controle_Avant_Modifications(sNomFic, "", 1) sans règle pour TVA_TAUX.
 * - Règle d'origine : [FR-R37] Modifier / Consulter sans ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ».
 * - Règle d'origine : [FR-R38] 1 000 lignes choisies ou plus → « Vous avez demandé à passer en modification sur [n]
 *   fiche(s). Cette opération peut être relativement longue. »
 * - Règle d'origine : [FR-R39] Supprimer sans ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ».
 * - Règle d'origine : [FR-R40] confirmation puis suppression ; un refus de la base est affiché.
 * Règle d'origine : [COM-R1] [COM-R2] : transferts d'apports seulement. [COM-R3] à [COM-R7] : paramètres du socle (DEC-13).
 * [COM-R8] : MDI (DEC-30). [COM-R9] [COM-R10] : contrôle de version du serveur (DEC-26).
 *
 * À reprendre :
 * - Ordre de la requête de la table non documenté : tri par identifiant croissant (déduction).
 * - Raccourcis Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 * - Imprimer : impression de la page par le navigateur.
 */

const PAGE = 'liste-des-taux-de-tva';
const FICHE = 'liste-des-taux-de-tva-fiche';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombreTaux(nombre: number): string {
  return `${formatNombre(nombre)} taux`;
}

interface PropsLigne {
  taux: TvaTaux;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter, Ctrl+A pour tout choisir, double-clic pour la consulter. */
function LigneTaux({ taux: t, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = t.IDTVA_TAUX ?? 0;

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onChoisir(id, event.ctrlKey || event.metaKey);
    }
  }

  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={(event) => onChoisir(id, event.ctrlKey || event.metaKey)}
      onDoubleClick={() => onConsulter(id)}
      onKeyDown={auClavier}
    >
      <td className="table__num muted">{id}</td>
      <td>{texte(t.CODE)}</td>
      <td>{texte(t.LIBELLE)}</td>
      <td className="table__num">{texte(t.TAUX)}</td>
      <td>{texte(t.NUM_CPT)}</td>
    </tr>
  );
}

export default function ListeDesTauxDeTva() {
  const port = useGateway(tvaTauxGateway);
  const liste = useListe<TvaTaux>({
    fiche: FICHE,
    charger: async () => [...(await port.list())].sort((a, b) => (a.IDTVA_TAUX ?? 0) - (b.IDTVA_TAUX ?? 0)),
    idDe: (t) => t.IDTVA_TAUX,
    supprimerLigne: (id) => port.remove(String(id)),
    nombre: formatNombre,
  });
  const [page, setPage] = useState(0);
  const affichees = liste.visibles;
  const ids = affichees.map((t) => t.IDTVA_TAUX ?? 0);
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const debut = affichees.length === 0 ? 0 : pageCourante * LIGNES_PAR_PAGE + 1;
  const fin = pageCourante * LIGNES_PAR_PAGE + lignesPage.length;

  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  return (
    // La page n'est annoncée (data-page) qu'une fois la table remplie, comme la fenêtre d'origine.
    <div data-page={liste.chargee ? PAGE : undefined} aria-busy={!liste.chargee}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des taux de TVA</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des taux de TVA</h1>
          <p className="page-subtitle">Taux de TVA : code, libellé, taux et numéro de compte de TVA.</p>
        </div>
      </div>
      {liste.avis && <Message texte={liste.avis.texte} ton={liste.avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Taux de TVA</CarteTitre>
          <Badge>{nombreTaux(affichees.length)}</Badge>
        </CarteEnTete>
        <BarreOutils>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Insert" onClick={lien(liste.nouveau)}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Control+M" onClick={lien(liste.modifier)}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href={`#/${PAGE}`} onClick={lien(liste.consulter)}>
            <Icone nom="file" />
            Consulter
          </a>
          <Bouton variante="fantome" taille="petit" onClick={liste.toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          <MenuDeroulant libelle="Plus d'actions" open>
            <Bouton aria-keyshortcuts="Control+P" onClick={() => window.print()}>
              <Icone nom="print" />
              Imprimer (Ctrl+P)
            </Bouton>
            <Bouton aria-keyshortcuts="Control+G" onClick={liste.garder}>
              <Icone nom="filter" />
              Garder (Ctrl+G)
            </Bouton>
          </MenuDeroulant>
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={liste.supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>Taux de TVA</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de TVA_TAUX
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col" className="table__num">
                  Taux
                </th>
                <th scope="col">Numéro de compte TVA</th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((taux) => (
                <LigneTaux
                  key={taux.IDTVA_TAUX}
                  taux={taux}
                  choisie={liste.choisies.has(taux.IDTVA_TAUX ?? 0)}
                  onChoisir={liste.choisir}
                  onToutChoisir={() => liste.toutChoisir(ids)}
                  onConsulter={liste.consulterLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun taux de TVA à afficher.</Vide>}
        {affichees.length > LIGNES_PAR_PAGE && (
          <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
        )}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_LISTE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreTaux(affichees.length)}</strong>
        </Montant>
        <Espace />
        {/* Sélectionner (BtnOK) n'est visible qu'en ouverture modale : jamais pour une page (DEC-30). */}
        <Bouton variante="principal" hidden onClick={liste.selectionner}>
          <Icone nom="check" />
          Sélectionner
        </Bouton>
        <Bouton onClick={liste.fermerListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      <QuestionsListe
        longue={liste.longue}
        onFermerLongue={liste.fermerLongue}
        aSupprimer={liste.aSupprimer}
        onSupprimer={() => void liste.confirmerSuppression()}
        onNePasSupprimer={liste.annulerSuppression}
      />
    </div>
  );
}
