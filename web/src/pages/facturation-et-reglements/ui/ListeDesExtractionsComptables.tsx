// Écran construit sur sa maquette (docs/maquettes/table_exports_comptables.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { exportsComptablesGateway, type ExportsComptables } from '../../../entities/exports-comptables';
import { societeGateway } from '../../../entities/societe';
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
  Point,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { Message, MessagesEcran, formatDate, formatNombre } from '../../../shared/ui';
import { MESSAGES_LISTE, messageErreur, useListe } from '../model/liste';
import FiltreCampagne from './FiltreCampagne';
import QuestionsListe from './QuestionsListe';

/**
 * Liste des extractions comptables (page `#/liste-des-extractions-comptables`, lot L8), fenêtre d'origine
 * Liste des extractions comptables sur le modèle Modele_Table_Mere (docs/origine/table_exports_comptables.md). Données :
 * `GET /exports_comptables` ; Sel_Campagne (l. 169-173) : campagne en cours (SOCIETE.CampagneEnCours) ou toutes. La
 * fiche s'ouvre en dialogue au-dessus de la liste.
 *
 * À reprendre :
 * - Contrôles des paramètres d'affichage ([COM-R3], [COM-R4], [COM-R5], [COM-R7]) : procédures du socle, sans opération.
 * - Raccourcis clavier : annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-extractions-comptables';
const FICHE = 'liste-des-extractions-comptables-fiche';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombreExtractions(nombre: number, suffixe = ''): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'extractions' : 'extraction'}${suffixe}`;
}

/** Interrupteur d'origine écrit en badge : le texte dit l'état, pas la couleur seule. */
function Drapeau({ actif, oui, non }: Readonly<{ actif: boolean | undefined; oui: string; non: string }>) {
  return actif ? (
    <Badge ton="info">
      <Point />
      {oui}
    </Badge>
  ) : (
    <Badge>{non}</Badge>
  );
}

interface PropsLigne {
  extraction: ExportsComptables;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

function LigneExtraction({ extraction: e, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = e.IDEXPORTS_COMPTABLES ?? 0;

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
          <Icone nom="download" />
          <span>
            <strong>
              <span>{id}</span> · <span>{texte(e.LIBELLE)}</span>
            </strong>
            <small>{formatDate(e.DATE_EXPORT)}</small>
          </span>
        </CelluleTitre>
      </td>
      <td>{texte(e.CAMPAGNE)}</td>
      <td>{texte(e.LIBELLE_COMPTABLE)}</td>
      <td>
        <Drapeau actif={e.GENERATION_FACTURATION} oui="Facturation" non="Pas de facturation" />
        <Drapeau actif={e.GENERATION_REGLEMENT} oui="Règlement" non="Pas de règlement" />
      </td>
      <td>
        <Drapeau actif={e.FACTURE_DISTILLERIE} oui="Distillerie" non="Pas la distillerie" />
        <Drapeau actif={e.FACTURE_GROUPEMENT} oui="Groupement" non="Pas le groupement" />
      </td>
    </tr>
  );
}

export default function ListeDesExtractionsComptables() {
  const exportsPort = useGateway(exportsComptablesGateway);
  const societePort = useGateway(societeGateway);
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [selCampagne, setSelCampagne] = useState<1 | 2>(1);
  const [recherche, setRecherche] = useState('');
  const liste = useListe<ExportsComptables>({
    fiche: FICHE,
    charger: async () => [...(await exportsPort.list())].sort((a, b) => (b.IDEXPORTS_COMPTABLES ?? 0) - (a.IDEXPORTS_COMPTABLES ?? 0)),
    idDe: (e) => e.IDEXPORTS_COMPTABLES,
    supprimerLigne: (id) => exportsPort.remove(String(id)),
    nombre: formatNombre,
  });

  useEffect(() => {
    societePort
      .list()
      .then((lignes) => setCampagneEnCours(lignes[0]?.CampagneEnCours))
      .catch((cause: unknown) => liste.afficher(messageErreur(cause), 'erreur'));
  }, []);

  const cherche = recherche.trim().toLowerCase();
  const affichees = liste.visibles.filter((e) => (selCampagne !== 1 || e.CAMPAGNE === campagneEnCours) && texte(e.LIBELLE).toLowerCase().includes(cherche));
  const ids = affichees.map((e) => e.IDEXPORTS_COMPTABLES ?? 0);

  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des extractions comptables</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des extractions comptables</h1>
          <p className="page-subtitle">
            Extractions des factures et des règlements vers la comptabilité, par campagne : période facturée, destinataire des factures, fichier XML et écritures générées.
          </p>
        </div>
      </div>
      {liste.avis && <Message texte={liste.avis.texte} ton={liste.avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Extractions comptables</CarteTitre>
          <Badge>{nombreExtractions(affichees.length, affichees.length > 1 ? ' affichées' : ' affichée')}</Badge>
        </CarteEnTete>
        <FiltreCampagne
          nom="ec"
          libelle="Rechercher et filtrer les extractions"
          libelleRecherche="Rechercher une extraction par libellé"
          indication="Libellé de l'extraction"
          campagne={selCampagne}
          onCampagne={setSelCampagne}
          onRechercher={setRecherche}
        />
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
            <caption>{selCampagne === 1 ? `Extractions comptables de la campagne ${texte(campagneEnCours)}` : 'Extractions comptables de toutes les campagnes'}</caption>
            <thead>
              <tr>
                <th scope="col" aria-sort="descending">
                  <span>Numéro</span> · <span>Libellé</span>
                  <br />
                  <small>Date de l'export</small>
                </th>
                <th scope="col">Campagne</th>
                <th scope="col">Libellé comptable</th>
                <th scope="col">
                  Génération
                  <br />
                  <small>
                    <span>Facturation</span> · <span>Règlement</span>
                  </small>
                </th>
                <th scope="col">
                  Facture au nom
                  <br />
                  <small>
                    <span>de la distillerie</span> · <span>du groupement</span>
                  </small>
                </th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((extraction) => (
                <LigneExtraction
                  key={extraction.IDEXPORTS_COMPTABLES}
                  extraction={extraction}
                  choisie={liste.choisies.has(extraction.IDEXPORTS_COMPTABLES ?? 0)}
                  onChoisir={liste.choisir}
                  onToutChoisir={() => liste.toutChoisir(ids)}
                  onConsulter={liste.consulterLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucune extraction comptable à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_LISTE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreExtractions(affichees.length)}</strong>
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
