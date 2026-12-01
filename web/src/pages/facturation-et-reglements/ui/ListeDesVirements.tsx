// Écran construit sur sa maquette (docs/maquettes/table_virements.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { banquesGateway, type Banques } from '../../../entities/banques';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { societeGateway } from '../../../entities/societe';
import { virementsGateway, type Virements } from '../../../entities/virements';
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
import { Message, MessagesEcran, formatDate, formatNombre } from '../../../shared/ui';
import { MESSAGES_LISTE, messageErreur, useListe } from '../model/liste';
import FiltreCampagne from './FiltreCampagne';
import QuestionsListe from './QuestionsListe';

/**
 * Liste des virements (page `#/liste-des-virements`, lot L8), fenêtre d'origine Liste des virements sur le modèle
 * Modele_Table_Mere (docs/origine/table_virements.md). Données : `GET /virements` ; banque (nom, BBAN) lue par
 * `GET /banques`, site d'apport par `GET /sites_distilleries`. Sel_Campagne (l. 171-173) : campagne en cours
 * (SOCIETE.CampagneEnCours) ou toutes. La fiche virement s'ouvre en dialogue au-dessus de la liste.
 *
 * À reprendre :
 * - Imprimer (Ctrl+P) : le dialogue de sélection d'état partagé (Sélection) et l'état de la liste n'ont pas
 *   d'opération au contrat du lot ; équivalent web : impression de la page par le navigateur.
 * - Contrôles des paramètres d'affichage ([COM-R3], [COM-R4], [COM-R5], [COM-R7]) : procédures du socle, sans opération.
 * - Raccourcis clavier : annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-virements';
const FICHE = 'liste-des-virements-fiche';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombreVirements(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'virements' : 'virement'}`;
}

interface PropsLigne {
  virement: Virements;
  banque: Banques | undefined;
  site: string;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

function LigneVirement({ virement: v, banque, site, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = v.IDVIREMENTS ?? 0;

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
          <Icone nom="transfer" />
          <span>
            <strong>{id}</strong>
          </span>
        </CelluleTitre>
      </td>
      <td>{formatDate(v.DATE_VIREMENT)}</td>
      <td>{texte(v.LIBELLE)}</td>
      <td>
        <span>{texte(banque?.T4RIBNOMBANQ)}</span>
        <br />
        <small className="muted">
          <span>{texte(banque?.T4IBANBBAN)}</span> · n° <span>{texte(v.IDBANQUES)}</span>
        </small>
      </td>
      <td>{texte(v.CAMPAGNE)}</td>
      <td>{site}</td>
    </tr>
  );
}

export default function ListeDesVirements() {
  const virements = useGateway(virementsGateway);
  const banquesPort = useGateway(banquesGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const societePort = useGateway(societeGateway);
  const [banques, setBanques] = useState<Banques[]>([]);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [selCampagne, setSelCampagne] = useState<1 | 2>(1);
  const [recherche, setRecherche] = useState('');
  const banqueDe = (v: Virements) => banques.find((b) => b.IDBANQUES === v.IDBANQUES);
  const siteDe = (v: Virements) => sites.find((s) => s.IDSITES_DISTILLERIES === v.IDSITES_DISTILLERIES)?.LIBELLE ?? '';
  const cherche = recherche.trim().toLowerCase();
  /** Sel_Campagne et la recherche : seules les lignes qu'ils laissent affichées comptent dans la sélection. */
  const estAffiche = (v: Virements) => {
    if (selCampagne === 1 && v.CAMPAGNE !== campagneEnCours) return false;
    if (cherche === '') return true;
    return [texte(v.IDVIREMENTS), texte(v.LIBELLE), texte(banqueDe(v)?.T4RIBNOMBANQ)].some((valeur) => valeur.toLowerCase().includes(cherche));
  };
  const liste = useListe<Virements>({
    fiche: FICHE,
    charger: async () => [...(await virements.list())].sort((a, b) => (b.IDVIREMENTS ?? 0) - (a.IDVIREMENTS ?? 0)),
    idDe: (v) => v.IDVIREMENTS,
    supprimerLigne: (id) => virements.remove(String(id)),
    nombre: formatNombre,
    estAffichee: estAffiche,
  });

  useEffect(() => {
    const signaler = (cause: unknown) => liste.afficher(messageErreur(cause), 'erreur');
    banquesPort.list().then(setBanques).catch(signaler);
    sitesPort.list().then(setSites).catch(signaler);
    societePort
      .list()
      .then((lignes) => setCampagneEnCours(lignes[0]?.CampagneEnCours))
      .catch(signaler);
  }, []);

  const affichees = liste.visibles.filter(estAffiche);
  const ids = affichees.map((v) => v.IDVIREMENTS ?? 0);

  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des virements</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des virements</h1>
          <p className="page-subtitle">Virements de règlement des factures et préfactures d'apport : banque émettrice, factures retenues, fichier XML et éditions.</p>
        </div>
      </div>
      {liste.avis && <Message texte={liste.avis.texte} ton={liste.avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Virements</CarteTitre>
          <Badge>{nombreVirements(affichees.length)}</Badge>
        </CarteEnTete>
        <FiltreCampagne
          nom="vi"
          libelle="Rechercher et filtrer les virements"
          libelleRecherche="Rechercher un virement par numéro, libellé ou banque"
          indication="Numéro, libellé ou banque"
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
            <a className="btn" href={`#/${PAGE}`} aria-keyshortcuts="Control+P" onClick={lien(() => window.print())}>
              <Icone nom="print" />
              Imprimer (Ctrl+P)
            </a>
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
            <caption>{selCampagne === 1 ? `Virements de la campagne ${texte(campagneEnCours)}` : 'Virements de toutes les campagnes'}</caption>
            <thead>
              <tr>
                <th scope="col" aria-sort="descending">
                  Numéro
                </th>
                <th scope="col">Date</th>
                <th scope="col">Libellé</th>
                <th scope="col">
                  <span>Nom banque</span>
                  <br />
                  <small>
                    <span>IBAN : BBAN</span> · <span>banque n°</span>
                  </small>
                </th>
                <th scope="col">Campagne</th>
                <th scope="col">Site d'apport</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((virement) => (
                <LigneVirement
                  key={virement.IDVIREMENTS}
                  virement={virement}
                  banque={banqueDe(virement)}
                  site={siteDe(virement)}
                  choisie={liste.choisies.has(virement.IDVIREMENTS ?? 0)}
                  onChoisir={liste.choisir}
                  onToutChoisir={() => liste.toutChoisir(ids)}
                  onConsulter={liste.consulterLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun virement à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_LISTE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreVirements(affichees.length)}</strong>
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
