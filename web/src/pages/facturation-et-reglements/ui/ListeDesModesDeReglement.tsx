import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import { modeReglementGateway, type ModeReglement } from '../../../entities/mode-reglement';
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
 * Liste des modes de règlement (page `#/liste-des-modes-de-reglement`, lot L8), fenêtre d'origine Liste des modes de règlement
 * sur le modèle Modele_Table_Mere. Données : lecture de MODE_REGLEMENT par le port de l'entité ; la « Somme » est le
 * nombre de lignes affichées. La fiche s'ouvre en dialogue au-dessus de la liste.
 *
 * Règles portées par `useListe` : [FR-R1] (création : contrôle sans règle pour cette table), [FR-R2] et [FR-R3]
 * (Modifier / Consulter), [FR-R4] et [FR-R5] (Supprimer).
 * Règle d'origine : [COM-R1] [COM-R2] : transferts d'apports seulement. [COM-R3] à [COM-R7] : paramètres du socle (DEC-13).
 * [COM-R8] : MDI (DEC-30). [COM-R9] [COM-R10] [COM-R19] à [COM-R22] : contrôle de version du serveur (DEC-26).
 *
 * À reprendre :
 * - Ordre de la requête Req_Table_MODE_REGLEMENT non documenté : tri par identifiant croissant (déduction).
 * - Raccourcis Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 * - Imprimer : impression de la page par le navigateur.
 */

const PAGE = 'liste-des-modes-de-reglement';
const FICHE = 'liste-des-modes-de-reglement-fiche';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombreModes(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'modes' : 'mode'}`;
}

interface PropsLigne {
  mode: ModeReglement;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter, Ctrl+A pour tout choisir, double-clic pour la consulter. */
function LigneMode({ mode: m, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = m.IDMODE_REGLEMENT ?? 0;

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
      <td>{texte(m.CODE)}</td>
      <td>{texte(m.LIBELLE)}</td>
      <td>{texte(m.CODE_GC)}</td>
    </tr>
  );
}

export default function ListeDesModesDeReglement() {
  const port = useGateway(modeReglementGateway);
  const liste = useListe<ModeReglement>({
    fiche: FICHE,
    charger: async () => [...(await port.list())].sort((a, b) => (a.IDMODE_REGLEMENT ?? 0) - (b.IDMODE_REGLEMENT ?? 0)),
    idDe: (m) => m.IDMODE_REGLEMENT,
    supprimerLigne: (id) => port.remove(String(id)),
    nombre: formatNombre,
  });
  const [page, setPage] = useState(0);
  const affichees = liste.visibles;
  const ids = affichees.map((m) => m.IDMODE_REGLEMENT ?? 0);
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
        <span aria-current="page">Liste des modes de règlement</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des modes de règlement</h1>
          <p className="page-subtitle">Modes de règlement : code, libellé et mode de règlement de la gestion commerciale.</p>
        </div>
      </div>
      {liste.avis && <Message texte={liste.avis.texte} ton={liste.avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Modes de règlement</CarteTitre>
          <Badge>{nombreModes(affichees.length)}</Badge>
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
            <caption>Modes de règlement</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant de MODE_REGLEMENT
                </th>
                <th scope="col">Code</th>
                <th scope="col">Libellé</th>
                <th scope="col">Mode de règlement GC</th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((mode) => (
                <LigneMode
                  key={mode.IDMODE_REGLEMENT}
                  mode={mode}
                  choisie={liste.choisies.has(mode.IDMODE_REGLEMENT ?? 0)}
                  onChoisir={liste.choisir}
                  onToutChoisir={() => liste.toutChoisir(ids)}
                  onConsulter={liste.consulterLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun mode de règlement à afficher.</Vide>}
        {affichees.length > LIGNES_PAR_PAGE && (
          <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
        )}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_LISTE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreModes(affichees.length)}</strong>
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
