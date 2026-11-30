// Écran construit sur sa maquette (docs/maquettes/table_banques.html) : mêmes blocs et classes, branché.
import { useState, type KeyboardEvent, type MouseEvent } from 'react';
import { banquesGateway, type Banques } from '../../../entities/banques';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  CelluleTitre,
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
import { Message, MessagesEcran, Pagination, formatDate, formatNombre } from '../../../shared/ui';
import { LIGNES_PAR_PAGE, MESSAGES_LISTE, useListe } from '../model/liste';
import QuestionsListe from './QuestionsListe';

/**
 * Liste des banques (page `#/liste-des-banques`, lot L8), fenêtre d'origine Liste des banques sur le modèle
 * Modele_Table_Mere (docs/origine/table_banques.md). Données : `GET /banques` ; la « Somme » (Colonne1) est le nombre
 * de comptes affichés. La fiche banque s'ouvre en dialogue au-dessus de la liste.
 *
 * À reprendre :
 * - Contrôles des paramètres d'affichage à l'ouverture et à l'ouverture de la fiche ([COM-R3], [COM-R4], [COM-R5],
 *   [COM-R7]) : procédures du socle (paramètres d'affichage), aucune opération au contrat du lot.
 * - Raccourcis Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G : annoncés (`aria-keyshortcuts`), non branchés.
 * - Imprimer (FAAExécute(faaImprimeEtatSurTable)) : impression de la page par le navigateur.
 *
 * Table à défilement d'origine : affichée par pages de LIGNES_PAR_PAGE lignes (pagination des listes longues de
 * l'application), au-delà de ce nombre seulement ; Ctrl+A choisit toutes les lignes, toutes pages comprises.
 */

const PAGE = 'liste-des-banques';
const FICHE = 'liste-des-banques-fiche';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombreComptes(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'comptes' : 'compte'}`;
}

interface PropsLigne {
  banque: Banques;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une banque : clic pour la choisir seule, Ctrl+clic pour l'ajouter, Ctrl+A pour tout choisir, double-clic pour la consulter. */
function LigneBanque({ banque: b, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = b.IDBANQUES ?? 0;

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
      <td>
        <CelluleTitre>
          <Icone nom="bank" />
          <span>
            <strong>{texte(b.T4RIBNOMBANQ)}</strong>
            <small>{texte(b.T4RIBADRBANQ)}</small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{texte(b.T4RIBTITU)}</span>
        <br />
        <small className="muted">{texte(b.T4RIBNO)}</small>
      </td>
      <td>
        <span>{texte(b.T4IBANCodePays)}</span> · <span>{texte(b.T4IBANCle)}</span>
        <br />
        <small className="muted">{texte(b.T4IBANBBAN)}</small>
      </td>
      <td>
        <span>{texte(b.T4BICCodeBANQ)}</span> · <span>{texte(b.T4BICCodeIsoPays)}</span>
        <br />
        <small className="muted">
          <span>{texte(b.T4BICLocalisation)}</span> · <span>{texte(b.T4BICBranchCode)}</span>
        </small>
      </td>
      <td>
        <span>{texte(b.T4RUM)}</span>
        <br />
        <small className="muted">
          <span>{formatDate(b.T4RUMDATE)}</span> · <span>{b.T4FRST ? 'premier prélèvement' : 'pas de premier prélèvement'}</span>
        </small>
      </td>
      <td>
        <span>{texte(b.NUM_CPT)}</span>
        <br />
        <small className="muted">
          <span>{texte(b.CODE_JOURNAL_CPT)}</span> · <span>{texte(b.PREFIXE_CPT)}</span> · <span>{texte(b.COMPTEUR_CPT)}</span>
        </small>
      </td>
      <td className="table__num muted">{id}</td>
    </tr>
  );
}

export default function ListeDesBanques() {
  const banques = useGateway(banquesGateway);
  const liste = useListe<Banques>({
    fiche: FICHE,
    charger: async () => [...(await banques.list())].sort((a, b) => texte(a.T4RIBNOMBANQ).localeCompare(texte(b.T4RIBNOMBANQ), 'fr')),
    idDe: (b) => b.IDBANQUES,
    supprimerLigne: (id) => banques.remove(String(id)),
    nombre: formatNombre,
  });
  const [page, setPage] = useState(0);
  const affichees = liste.visibles;
  // Ctrl+A choisit toutes les lignes affichées, toutes pages comprises (table d'origine).
  const ids = affichees.map((b) => b.IDBANQUES ?? 0);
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
    // La page n'est annoncée (data-page) qu'une fois la table remplie, comme la fenêtre d'origine (RAD_AFFICHE à l'ouverture).
    <div data-page={liste.chargee ? PAGE : undefined} aria-busy={!liste.chargee}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des banques</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des banques</h1>
          <p className="page-subtitle">Comptes bancaires de la société : coordonnées RIB, IBAN et BIC, mandat de prélèvement et paramètres comptables.</p>
        </div>
      </div>
      {liste.avis && <Message texte={liste.avis.texte} ton={liste.avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Banques</CarteTitre>
          <Badge>{nombreComptes(affichees.length)}</Badge>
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
            <caption>Comptes bancaires de la société</caption>
            <thead>
              <tr>
                <th scope="col" aria-sort="ascending">
                  <span>Nom banque</span>
                  <br />
                  <small>Adresse banque</small>
                </th>
                <th scope="col">
                  <span>Titulaire du compte</span>
                  <br />
                  <small>N° ordre</small>
                </th>
                <th scope="col">
                  <span>IBAN : code pays</span> · <span>clé</span>
                  <br />
                  <small>BBAN</small>
                </th>
                <th scope="col">
                  <span>BIC : code banque</span> · <span>code pays</span>
                  <br />
                  <small>
                    <span>Localisation</span> · <span>Branch code</span>
                  </small>
                </th>
                <th scope="col">
                  <span>RUM</span>
                  <br />
                  <small>
                    <span>Date RUM</span> · <span>Premier prélèvement</span>
                  </small>
                </th>
                <th scope="col">
                  <span>Compte comptable</span>
                  <br />
                  <small>
                    <span>Journal</span> · <span>Préfixe</span> · <span>Compteur de pièce</span>
                  </small>
                </th>
                <th scope="col" className="table__num">
                  Id auto
                </th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((banque) => (
                <LigneBanque
                  key={banque.IDBANQUES}
                  banque={banque}
                  choisie={liste.choisies.has(banque.IDBANQUES ?? 0)}
                  onChoisir={liste.choisir}
                  onToutChoisir={() => liste.toutChoisir(ids)}
                  onConsulter={liste.consulterLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucune banque à afficher.</Vide>}
        {affichees.length > LIGNES_PAR_PAGE && (
          <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
        )}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_LISTE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreComptes(affichees.length)}</strong>
        </Montant>
        <Espace />
        {/* Sélectionner (BtnOK) n'est visible qu'en ouverture modale (bOuvertureModale) : jamais pour une page (DEC-30). */}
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
