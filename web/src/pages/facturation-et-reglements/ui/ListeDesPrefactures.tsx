// Écran construit sur sa maquette (docs/maquettes/table_prefactures_entetes.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { contratGateway, type Contrat } from '../../../entities/contrat';
import { facturesEntetesGateway, type FacturesEntetes } from '../../../entities/factures-entetes';
import { modeReglementGateway, type ModeReglement } from '../../../entities/mode-reglement';
import { prefacturesEntetesGateway, type PrefacturesEntetes } from '../../../entities/prefactures-entetes';
import { prefacturesTvaDetailGateway, type PrefacturesTvaDetail } from '../../../entities/prefactures-tva-detail';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { societeGateway } from '../../../entities/societe';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  CelluleTitre,
  Espace,
  Etiquette,
  FilAriane,
  Grille,
  Icone,
  Liste,
  MenuDeroulant,
  Montant,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { Dialogue, Message, MessagesEcran, Pagination, formatDate, formatMontant, formatNombre, type MessageDocumente } from '../../../shared/ui';
import { ENREGISTRE, LIGNES_PAR_PAGE, MESSAGES_LISTE, messageErreur, useListe } from '../model/liste';
import { libelleTypePrefacture } from '../model/virement';
import QuestionsListe from './QuestionsListe';

/**
 * Liste des préfactures (page `#/liste-des-prefactures`, lot L8), fenêtre d'origine Liste des préfactures sur le
 * modèle Modele_Table_Mere (docs/origine/table_prefactures_entetes.md). Données : `GET /prefactures_entetes`, avec la
 * facture (`GET /factures_entetes`), le site, le mode de règlement, le contrat et l'éclaté TVA de chaque préfacture.
 * Sel_Type (l. 205-208) : 1 préfactures non facturées, 2 factures ; Sel_Campagne (l. 226-228) : 1 campagne en cours.
 *
 * « Édition des factures » (Lance_Edition("CO-FA-02"), l. 1293) : passage en factures des préfactures choisies (toutes
 * celles de la campagne en cours sans choix), `POST /factures_entetes/generer-lot` (CONTRAT-LOT.md) : question
 * d'origine [COM-R202] sur 409, anomalies [COM-R203] à [COM-R205] et sélection vide [COM-R206] affichées telles quelles.
 *
 * À reprendre :
 * - Imprimer (Ctrl+P), « Édition des préfactures » (CO-FA-01) et « Réédition des factures » (CO-FA-03) : édition du
 *   document (Lance_Edition, dialogue Sélection, envoi par courriel), hors du lot (DECISIONS.md l. 2323, DEC-16) ;
 *   l'édition qui suit le passage en factures non plus.
 * - Suppression d'une préfacture : demande de mot de passe [COM-R6] (Controle_Avant_Modifications), sans opération au
 *   contrat ; le refus éventuel de l'API est affiché tel quel.
 * - Colonnes « Exportée en compta » : déduites de la facture (identifiant d'export renseigné), à confirmer.
 */

const PAGE = 'liste-des-prefactures';
const FICHE = 'liste-des-prefactures-fiche';
const NOMBRE_TAUX = 10;

/** Messages des éditions (CONTRAT-LOT.md « generer-lot », docs/specs/table_prefactures_entetes.md). */
const MESSAGES_EDITIONS: MessageDocumente[] = [
  {
    nature: 'Question',
    texte: 'Confirmez-vous le passage de [nombre] préfactures en factures ? Total H.T= [montant] € Total T.V.A= [montant] € Total T.T.C= [montant] €',
    contexte: 'Édition des factures · passage en factures des préfactures choisies',
  },
  { nature: 'Contrôle', texte: 'Préfacture N ° [numéro] [message du feu rouge]', contexte: 'Édition des factures · une préfacture a une erreur bloquante' },
  { nature: 'Contrôle', texte: 'Préfacture N ° [numéro] déjà facturée', contexte: 'Édition des factures · préfacture déjà passée en facture' },
  { nature: 'Erreur', texte: "Présence d'anomalie(s) dans les préfacture(s) sélectionnée(s). Traitement annulé.", contexte: 'Édition des factures · au moins une préfacture rejetée' },
  { nature: 'Contrôle', texte: 'Aucune Préfacture ne correspond à la sélection', contexte: 'Édition des factures · sélection vide' },
];

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombrePrefactures(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'préfactures' : 'préfacture'}`;
}

/** Une préfacture avec ses valeurs lues ailleurs (Req_Table_PREFACTURES_ENTETES). */
interface LignePrefacture {
  id: number;
  p: PrefacturesEntetes;
  facture: FacturesEntetes | undefined;
  site: string;
  mode: string;
  numc: string;
}

interface Referentiels {
  factures: FacturesEntetes[];
  sites: SitesDistilleries[];
  modes: ModeReglement[];
  contrats: Contrat[];
}

function construire(p: PrefacturesEntetes, r: Referentiels): LignePrefacture {
  return {
    id: p.IDPREFACTURES_ENTETES ?? 0,
    p,
    facture: r.factures.find((f) => f.IDPREFACTURES_ENTETES === p.IDPREFACTURES_ENTETES),
    site: texte(r.sites.find((s) => s.IDSITES_DISTILLERIES === p.IDSITES_DISTILLERIES)?.LIBELLE),
    mode: texte(r.modes.find((m) => m.IDMODE_REGLEMENT === p.IDMODE_REGLEMENT)?.LIBELLE),
    numc: texte(r.contrats.find((c) => c.IDCONTRAT === p.IDCONTRAT)?.NUMC),
  };
}

function correspond(ligne: LignePrefacture, cherche: string): boolean {
  if (cherche === '') return true;
  return [ligne.p.NUM_PREFACTURE, ligne.facture?.NUM_FACTURE, ligne.p.CODE_APPORTEUR, ligne.p.RAISON_SOCIALE].some((valeur) => texte(valeur).toLowerCase().includes(cherche));
}

interface PropsLigne {
  ligne: LignePrefacture;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
  onDetail: (id: number) => void;
}

function LignePrefactureListe({ ligne, choisie, onChoisir, onToutChoisir, onConsulter, onDetail }: Readonly<PropsLigne>) {
  const { p, facture, id } = ligne;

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
          <Icone nom="file" />
          <span>
            <strong id={`pf-l${id}`}>{texte(p.NUM_PREFACTURE)}</strong>
            <small>
              <span>{formatDate(p.DATE_PREFACTURE)}</span> · <span>{texte(p.CAMPAGNE)}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{libelleTypePrefacture(p.TYPE)}</span>
        <br />
        <small className="muted">
          <span>{texte(p.TYPE)}</span> · <span>{texte(p.TITRE)}</span>
        </small>
      </td>
      <td>
        <span>{texte(p.CODE_APPORTEUR)}</span> · <span>{texte(p.RAISON_SOCIALE)}</span>
        <br />
        <small className="muted">
          <span>{texte(p.NOM)}</span> <span>{texte(p.PRENOM)}</span>
        </small>
      </td>
      <td>
        <span>{ligne.site}</span>
        <br />
        <small className="muted">{ligne.numc}</small>
      </td>
      <td className="table__num">
        <strong>{formatMontant(p.MONTANT_TTC)}</strong>
        <br />
        <small className="muted">
          <span>{formatNombre(p.MONTANT_HT, 2)}</span> · <span>{formatNombre(p.MONTANT_TVA, 2)}</span>
        </small>
      </td>
      <td>
        <span className={facture ? undefined : 'muted'}>{facture ? texte(facture.NUM_FACTURE) : 'pas encore facturée'}</span>
        <br />
        <small className="muted">{facture?.DATE_FACTURE ? formatDate(facture.DATE_FACTURE) : 'sans date'}</small>
      </td>
      <td>
        {facture?.PAYEE ? (
          <Badge ton="succes">
            <Point />
            Payée
          </Badge>
        ) : (
          <Badge>Non payée</Badge>
        )}
        <br />
        <small className="muted">
          <span>{p.DATE_REGLEMENT ? formatDate(p.DATE_REGLEMENT) : 'sans date'}</span> · <span>{ligne.mode || 'aucun'}</span>
        </small>
      </td>
      <td className="table__actions">
        <a
          className="btn btn--ghost btn--small"
          href={`#/${PAGE}`}
          aria-describedby={`pf-l${id}`}
          onClick={(event) => {
            event.preventDefault();
            onDetail(id);
          }}
        >
          <Icone nom="info" />
          Voir le détail
        </a>
      </td>
    </tr>
  );
}

/** Détail de la ligne choisie : colonnes que la liste ne peut pas afficher (adresse, TVA par taux, textes, comptabilité). */
function DetailPrefacture({ ligne, tva }: Readonly<{ ligne: LignePrefacture; tva: PrefacturesTvaDetail[] }>) {
  const { p, facture } = ligne;
  const taux = [...tva].sort((a, b) => (b.TVA_TAUX ?? 0) - (a.TVA_TAUX ?? 0));
  const rangs = Array.from({ length: NOMBRE_TAUX }, (_, indice) => taux[indice]);
  return (
    <section className="stack" id="detail-prefacture" aria-labelledby="t-detail">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-detail">Préfacture {texte(p.NUM_PREFACTURE)}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>
          {[texte(p.RAISON_SOCIALE), `campagne ${texte(p.CAMPAGNE)}`, `${formatMontant(p.MONTANT_TTC)} TTC`, 'ligne sélectionnée dans la liste'].join(' · ')}
        </CarteSousTitre>
      </Carte>
      <Repli open titre={<h3 className="card__title">Adresse de facturation</h3>}>
        <Grille colonnes={4}>
          <div>
            <Etiquette>Adresse</Etiquette>
            <p>{texte(p.ADRESSE1)}</p>
          </div>
          <div>
            <Etiquette>Complément d'adresse</Etiquette>
            <p>{texte(p.ADRESSE2)}</p>
          </div>
          <div>
            <Etiquette>Code postal</Etiquette>
            <p>{texte(p.CODEPOSTAL)}</p>
          </div>
          <div>
            <Etiquette>Ville</Etiquette>
            <p>{texte(p.VILLE)}</p>
          </div>
        </Grille>
      </Repli>
      <Repli open titre={<h3 className="card__title">Ventilation par taux de TVA</h3>}>
        <ZoneTableau>
          <Tableau>
            <caption>Montants de la préfacture {texte(p.NUM_PREFACTURE)} par taux de TVA (dix taux possibles)</caption>
            <thead>
              <tr>
                <th scope="col">Taux</th>
                <th scope="col" className="table__num">
                  Taux T.V.A
                </th>
                <th scope="col" className="table__num">
                  Montant H.T
                </th>
                <th scope="col" className="table__num">
                  Montant T.V.A
                </th>
                <th scope="col" className="table__num">
                  Montant T.T.C
                </th>
              </tr>
            </thead>
            <tbody>
              {rangs.map((detail, indice) => (
                <tr key={indice + 1}>
                  <th scope="row">{indice + 1}</th>
                  <td className={detail ? 'table__num' : 'table__num muted'}>{`${formatNombre(detail?.TVA_TAUX ?? 0, 2)} %`}</td>
                  <td className={detail ? 'table__num' : 'table__num muted'}>{formatMontant(detail?.MONTANT_HT ?? 0)}</td>
                  <td className={detail ? 'table__num' : 'table__num muted'}>{formatMontant(detail?.MONTANT_TVA ?? 0)}</td>
                  <td className={detail ? 'table__num' : 'table__num muted'}>{formatMontant(detail?.MONTANT_TTC ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
      </Repli>
      <Repli titre={<h3 className="card__title">Textes de la préfacture</h3>}>
        <Grille colonnes={2}>
          <div>
            <Etiquette>Texte d'en-tête</Etiquette>
            <p>{texte(p.TEXTE_ENTETE)}</p>
          </div>
          <div>
            <Etiquette>Texte de pied</Etiquette>
            <p>{texte(p.TEXTE_PIED)}</p>
          </div>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Comptabilité et groupement</h3>}>
        <Grille colonnes={3}>
          <div>
            <Etiquette>Exportée en compta facturation</Etiquette>
            <p>
              <Badge>{(facture?.IDEXPORTS_COMPTABLES_FACTURE ?? 0) > 0 ? 'Exportée' : 'Non exportée'}</Badge>
            </p>
          </div>
          <div>
            <Etiquette>Exportée en compta règlement</Etiquette>
            <p>
              <Badge>{(facture?.IDEXPORTS_COMPTABLES_REGLEMENT ?? 0) > 0 ? 'Exportée' : 'Non exportée'}</Badge>
            </p>
          </div>
          <div>
            <Etiquette>Destination groupement</Etiquette>
            <p>
              <Badge>{p.DESTINATION_GROUPEMENT ? 'Destination groupement' : 'Pas de destination groupement'}</Badge>
            </p>
          </div>
        </Grille>
      </Repli>
      <Repli titre={<h3 className="card__title">Identifiants techniques</h3>}>
        <Grille colonnes={3}>
          <div>
            <Etiquette>Préfacture</Etiquette>
            <p>{ligne.id}</p>
          </div>
          <div>
            <Etiquette>Contrat</Etiquette>
            <p>{texte(p.IDCONTRAT)}</p>
          </div>
          <div>
            <Etiquette>Apporteur</Etiquette>
            <p>{texte(p.IDAPPORTEURS)}</p>
          </div>
        </Grille>
      </Repli>
    </section>
  );
}

export default function ListeDesPrefactures() {
  const prefacturesPort = useGateway(prefacturesEntetesGateway);
  const facturesPort = useGateway(facturesEntetesGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const modesPort = useGateway(modeReglementGateway);
  const contratsPort = useGateway(contratGateway);
  const tvaPort = useGateway(prefacturesTvaDetailGateway);
  const societePort = useGateway(societeGateway);
  const [referentiels, setReferentiels] = useState<Referentiels>({ factures: [], sites: [], modes: [], contrats: [] });
  const [tva, setTva] = useState<PrefacturesTvaDetail[]>([]);
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [selCampagne, setSelCampagne] = useState('1');
  const [selType, setSelType] = useState('1');
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [page, setPage] = useState(0);
  const [detail, setDetail] = useState<number | null>(null);
  const [question, setQuestion] = useState<{ texte: string; ids: number[] } | null>(null);
  const cherche = recherche.trim().toLowerCase();
  /** Sel_Type, Sel_Campagne et la recherche : seules les lignes qu'ils laissent affichées comptent dans la sélection. */
  const estAffichee = (l: LignePrefacture) =>
    (selType !== '1' || !l.facture) && (selType !== '2' || l.facture !== undefined) && (selCampagne !== '1' || l.p.CAMPAGNE === campagneEnCours) && correspond(l, cherche);
  const liste = useListe<PrefacturesEntetes>({
    fiche: FICHE,
    charger: async () => [...(await prefacturesPort.list())].sort((a, b) => texte(b.NUM_PREFACTURE).localeCompare(texte(a.NUM_PREFACTURE), 'fr')),
    idDe: (p) => p.IDPREFACTURES_ENTETES,
    supprimerLigne: (id) => prefacturesPort.remove(String(id)),
    nombre: formatNombre,
    estAffichee: (p) => estAffichee(construire(p, referentiels)),
  });

  async function chargerReferentiels() {
    try {
      const [factures, sites, modes, contrats, details, societe] = await Promise.all([
        facturesPort.list(),
        sitesPort.list(),
        modesPort.list(),
        contratsPort.list(),
        tvaPort.list(),
        societePort.list(),
      ]);
      setReferentiels({ factures, sites, modes, contrats });
      setTva(details);
      setCampagneEnCours(societe[0]?.CampagneEnCours);
    } catch (cause) {
      liste.afficher(messageErreur(cause), 'erreur');
    }
  }

  useEffect(() => {
    void chargerReferentiels();
  }, []);

  const affichees = liste.visibles.map((p) => construire(p, referentiels)).filter(estAffichee);
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const ids = affichees.map((l) => l.id);
  const idDetail = detail ?? liste.idsChoisis[0];
  const ligneDetail = affichees.find((l) => l.id === idDetail);

  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  function voirDetail(id: number) {
    liste.choisir(id, false);
    setDetail(id);
    setTimeout(() => document.getElementById('detail-prefacture')?.scrollIntoView(), 0);
  }

  /** Lance_Edition("CO-FA-02") : passage en factures, sans puis avec la confirmation d'origine. */
  async function passerEnFactures(idsPrefactures: number[], confirme: boolean) {
    liste.effacerAvis();
    try {
      const resultat = await facturesPort.genererLot({ IDPREFACTURES_ENTETES: idsPrefactures, IDAPPORTEURS: [], confirme: confirme || undefined });
      if (resultat.statut === 'confirmation_requise') {
        setQuestion({ texte: resultat.question, ids: idsPrefactures });
        return;
      }
      liste.afficher(ENREGISTRE, 'succes');
      await Promise.all([liste.relire(), chargerReferentiels()]);
    } catch (cause) {
      liste.afficher(messageErreur(cause), 'erreur');
    }
  }

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des préfactures</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des préfactures</h1>
          <p className="page-subtitle">Préfactures des apporteurs par campagne : montants HT, TVA et TTC, passage en facture, règlement et export comptable.</p>
        </div>
      </div>
      {liste.avis && <Message texte={liste.avis.texte} ton={liste.avis.ton} />}
      <Pile>
        <Carte aria-labelledby="t-liste">
          <CarteEnTete>
            <CarteTitre id="t-liste">Préfactures</CarteTitre>
            <Badge>{`${nombrePrefactures(affichees.length)} ${affichees.length > 1 ? 'affichées' : 'affichée'}`}</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher et filtrer les préfactures">
            <Saisie
              className="search"
              type="search"
              id="pf-recherche"
              aria-label="Rechercher une préfacture par numéro ou apporteur"
              placeholder="N° de préfacture, de facture ou apporteur"
              value={saisieRecherche}
              onChange={(event) => setSaisieRecherche(event.target.value)}
            />
            <label htmlFor="pf-campagne">Campagne</label>
            <Liste id="pf-campagne" value={selCampagne} onChange={(event) => setSelCampagne(event.target.value)}>
              <option value="2">Toutes les campagnes</option>
              <option value="1">{`Campagne en cours (${texte(campagneEnCours)})`}</option>
            </Liste>
            <label htmlFor="pf-type">Type</label>
            <Liste id="pf-type" value={selType} onChange={(event) => setSelType(event.target.value)}>
              <option value="1">Préfactures non facturées</option>
              <option value="2">Factures</option>
            </Liste>
            <Bouton
              variante="fantome"
              taille="petit"
              onClick={() => {
                setRecherche(saisieRecherche);
                setPage(0);
              }}
            >
              <Icone nom="search" />
              Rechercher
            </Bouton>
          </BarreOutils>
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
            <details className="menu">
              <summary className="btn btn--small">
                <Icone nom="print" />
                Éditions
              </summary>
              <div className="menu__list">
                {/* Edition de la liste (Imprimer, l. 802-810) : impression de la table, équivalent web : impression de la page. */}
                <a className="btn" href={`#/${PAGE}`} onClick={lien(() => window.print())}>
                  <Icone nom="print" />
                  Edition de la liste
                </a>
                {/* À reprendre : édition des documents (Lance_Edition CO-FA-01, CO-FA-03) hors du lot (DECISIONS.md l. 2323, DEC-16). */}
                <a className="btn" href={`#/${PAGE}`} aria-keyshortcuts="Control+P" onClick={lien(() => undefined)}>
                  <Icone nom="print" />
                  Imprimer (Ctrl+P)
                </a>
                <a className="btn" href={`#/${PAGE}`} onClick={lien(() => undefined)}>
                  <Icone nom="file" />
                  Édition des préfactures
                </a>
                <a className="btn" href={`#/${PAGE}`} onClick={lien(() => void passerEnFactures(liste.idsChoisis, false))}>
                  <Icone nom="file" />
                  Édition des factures
                </a>
                {/* Réédition des factures : visible seulement pour la liste des factures (nSelection = 2, l. 35-37). */}
                <a className="btn" href={`#/${PAGE}`} hidden onClick={lien(() => undefined)}>
                  <Icone nom="refresh" />
                  Réédition des factures
                </a>
              </div>
            </details>
            <MenuDeroulant libelle="Plus d'actions">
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
              <caption>Préfactures (colonnes principales ; les autres colonnes sont dans le détail de la ligne sélectionnée)</caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort="descending">
                    <span>N° préfacture</span>
                    <br />
                    <small>
                      <span>Date</span> · <span>Campagne</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Type</span>
                    <br />
                    <small>
                      <span>Type de préfacture</span> · <span>Titre</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Code apporteur</span> · <span>Raison sociale</span>
                    <br />
                    <small>
                      <span>Nom</span> <span>Prénom</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Site d'apport</span>
                    <br />
                    <small>N° contrat</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Montant TTC</span>
                    <br />
                    <small>
                      <span>HT</span> · <span>TVA</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>N° facture</span>
                    <br />
                    <small>Date facture</small>
                  </th>
                  <th scope="col">
                    <span>Payée</span>
                    <br />
                    <small>
                      <span>Date règlement</span> · <span>Mode</span>
                    </small>
                  </th>
                  <th scope="col" className="table__actions">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignesPage.map((ligne) => (
                  <LignePrefactureListe
                    key={ligne.id}
                    ligne={ligne}
                    choisie={liste.choisies.has(ligne.id)}
                    onChoisir={liste.choisir}
                    onToutChoisir={() => liste.toutChoisir(ids)}
                    onConsulter={liste.consulterLigne}
                    onDetail={voirDetail}
                  />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {affichees.length === 0 && <Vide>Aucune préfacture à afficher.</Vide>}
          <Pagination
            debut={affichees.length === 0 ? 0 : pageCourante * LIGNES_PAR_PAGE + 1}
            fin={pageCourante * LIGNES_PAR_PAGE + lignesPage.length}
            total={affichees.length}
            onPrecedent={() => setPage(pageCourante - 1)}
            onSuivant={() => setPage(pageCourante + 1)}
          />
        </Carte>
        {ligneDetail && <DetailPrefacture ligne={ligneDetail} tva={tva.filter((d) => d.IDPREFACTURES_ENTETES === ligneDetail.id)} />}
      </Pile>
      <MessagesEcran titre="Messages des éditions" messages={MESSAGES_EDITIONS} />
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_LISTE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombrePrefactures(affichees.length)}</strong>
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
      {question && (
        <Dialogue
          titre="Édition des factures"
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestion(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setQuestion(null)}>
                Annuler
              </Bouton>
              <Bouton
                variante="principal"
                onClick={() => {
                  const ids = question.ids;
                  setQuestion(null);
                  void passerEnFactures(ids, true);
                }}
              >
                Passer les préfactures en facture
              </Bouton>
            </>
          }
        >
          <Message texte={question.texte} ton="avertissement" />
        </Dialogue>
      )}
    </div>
  );
}
