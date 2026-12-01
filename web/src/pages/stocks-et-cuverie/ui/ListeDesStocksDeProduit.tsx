import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { produitsGateway } from '../../../entities/produits';
import { produitsDouanesGateway } from '../../../entities/produits-douanes';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway, type SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import { stocksProduitsGateway } from '../../../entities/stocks-produits';
import { unitesStockagesGateway } from '../../../entities/unites-stockages';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Badge, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, CelluleTitre, Espace, FilAriane, Icone, Libelle, Liste, MenuDeroulant, Montant, Saisie, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Message, MessagesEcran, Pagination, QuestionOuiNon, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_STOCK,
  QUESTION_SUPPRESSION_STOCK,
  SUPPRESSION_REFUSEE_STOCK,
  aucunStockChoisi,
  basculerStock,
  filtrerStocks,
  idStock,
  joindreStocks,
  optionsSites,
  optionsSousEntrepositaires,
  pageDe,
  rechercherStocks,
  stocksChoisisDansLOrdre,
  trierStocks,
  type LigneStock,
  type ModeStock,
} from '../model/stocks-produits';

/**
 * Liste des stocks de produit (page `#/liste-des-stocks-de-produit`, modèle de liste Modele_Table_Mere), lot L16 —
 * Stocks et cuverie. Sources : docs/specs/table_stocks_produits.md, docs/origine/table_stocks_produits.md, maquette
 * docs/maquettes/table_stocks_produits.html. Stocks lus par le port de STOCKS_PRODUITS ; libellés par ceux de PRODUITS,
 * SITES_DISTILLERIES, SOUS_ENTREPOSITAIRES, UNITES_STOCKAGES et PRODUITS_DOUANES (jointure : déduction, le SQL de la
 * requête d'origine n'est pas fourni). La « Somme » est le nombre de lignes affichées (déduction, comme les cuves).
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [STO-R18], [STO-R19], [STO-R20] (Ouvre_Fiche « Création », « Modif », « Visu ») : sans effet,
 *   aucune fiche pour cette liste : `sFiche = ""` (origine l. 20) et Ouvre_Fiche commence par `si sFiche="" alors
 *   retour` (l. 427), avant tout contrôle et tout message.
 * - [COM-R1], [COM-R2], [COM-R6] : hors périmètre (DECISIONS.md, périmètre du lot L16), sans objet pour STOCKS_PRODUITS.
 * - [COM-R3] à [COM-R5], [COM-R7] : paramètres d'affichage lus par le socle (DEC-13), pas par cet écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué (BtnOK..Visible = bOuvertureModale).
 * À reprendre : site par défaut (`Site apporteur = nIDSITES_DISTILLERIES_Defaut`) : valeur absente des documents ; la page
 * démarre sur « Tous les sites ».
 * À reprendre : code de catégorie (`tTab_CategorieProduit.sCode`) : contenu de la table mémoire absent ; l'identifiant
 * de catégorie est affiché.
 * À reprendre : ligne de rupture (« Site : '…' sous entrepositaire : '…' ») : la maquette affiche la clé de rupture en
 * colonne, sans ligne de regroupement.
 * À reprendre : raccourcis clavier Ctrl+H, Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-stocks-de-produit';
const HISTORIQUE = 'historique-des-operations';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: AUCUNE_LIGNE_STOCK, contexte: 'Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_STOCK, contexte: 'Supprimer (Suppr) · confirmation avant la suppression' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE_STOCK} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Paramètres d\'affichage · contrôlés par le socle' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Paramètres d\'affichage · contrôlés par le socle' },
  { nature: 'Contrôle', texte: 'Le paramètre [famille] [clé] n\'est pas défini comme un paramètre valide', contexte: 'Paramètres d\'affichage · contrôlés par le socle' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreLignes(nombre: number): string {
  return `${formatNombre(nombre)} ligne${nombre > 1 ? 's' : ''} de stock`;
}

interface PropsLigne {
  ligne: LigneStock;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir. */
function LigneDeStock({ ligne, choisie, onChoisir, onToutChoisir }: Readonly<PropsLigne>) {
  const id = idStock(ligne);

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (id !== undefined && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onChoisir(id, event.ctrlKey || event.metaKey);
    }
  }

  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={(event) => id !== undefined && onChoisir(id, event.ctrlKey || event.metaKey)}
      onKeyDown={auClavier}
    >
      <td>
        <CelluleTitre>
          <Icone nom="tag" />
          <span>
            <strong>
              <span>{ligne.CODE_PRODUIT}</span> · <span>{ligne.LIBELLE_PRODUITS}</span>
            </strong>
            <small>
              <span>{ligne.Libelle_PRODUIT_DOUANE}</span> · <span>{texte(ligne.ID_CATEGORIE_PRODUIT)}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{ligne.LIBELLE_SITE}</span>
        <br />
        <small className="muted">{ligne.CODE_SITE}</small>
      </td>
      <td>
        <span>{ligne.LIBELLE_SOUS_ENTREPOSITAIRES}</span>
        <br />
        <small className="muted">{ligne.CODE_SOUS_ENTREPOSITAIRE}</small>
      </td>
      <td className="table__num">
        <strong>{formatNombre(ligne.QTE)}</strong>
        <br />
        <small className="muted">{ligne.Libelle_UNITES_STOCKAGES_1}</small>
      </td>
      <td className="table__num">
        <span>{formatNombre(ligne.QTE_PIQUETTE)}</span>
        <br />
        <small className="muted">{ligne.Libelle_UNITES_STOCKAGES_2}</small>
      </td>
      <td className="table__num">
        <strong>{`${formatNombre(ligne.QTE_ALCOOL)} hl AP`}</strong>
      </td>
      <td className="table__num muted">
        <span>{texte(ligne.IDSTOCKS_PRODUITS)}</span>
        <br />
        <small>
          <span>{ligne.RUPTURE}</span> · <span>{texte(ligne.IDSITES_DISTILLERIES)}</span> · <span>{texte(ligne.IDSOUS_ENTREPOSITAIRES)}</span> ·{' '}
          <span>{texte(ligne.IDPRODUITS)}</span>
        </small>
      </td>
    </tr>
  );
}

/** En-tête du tableau, sur deux niveaux comme la maquette. */
function EnTeteStocks() {
  return (
    <thead>
      <tr>
        <th scope="col" aria-sort="ascending">
          <span>Code produit</span> · <span>Libellé</span>
          <br />
          <small>
            <span>Produit douane</span> · <span>Catégorie</span>
          </small>
        </th>
        <th scope="col">
          <span>Site apporteur</span>
          <br />
          <small>Code site</small>
        </th>
        <th scope="col">
          <span>Sous-entrepositaire</span>
          <br />
          <small>Code</small>
        </th>
        <th scope="col" className="table__num">
          <span>Qté</span>
          <br />
          <small>Unité</small>
        </th>
        <th scope="col" className="table__num">
          <span>Qté piquette</span>
          <br />
          <small>Unité piquette</small>
        </th>
        <th scope="col" className="table__num">
          Alcool
        </th>
        <th scope="col" className="table__num">
          <span>Identifiant</span>
          <br />
          <small>
            <span>Rupture</span> · <span>site</span> · <span>s.-e.</span> · <span>produit</span>
          </small>
        </th>
      </tr>
    </thead>
  );
}

export default function ListeDesStocksDeProduit() {
  const port = useGateway(stocksProduitsGateway);
  const produits = useGateway(produitsGateway);
  const sites = useGateway(sitesDistilleriesGateway);
  const sousEntrepositaires = useGateway(sousEntrepositairesGateway);
  const unites = useGateway(unitesStockagesGateway);
  const produitsDouanes = useGateway(produitsDouanesGateway);
  const [lignes, setLignes] = useState<LigneStock[]>([]);
  const [lesSites, setLesSites] = useState<SitesDistilleries[]>([]);
  const [lesSousEnt, setLesSousEnt] = useState<SousEntrepositaires[]>([]);
  /** Site apporteur et Sous-entrepositaire : 0 = « <Tous> ». */
  const [idSite, setIdSite] = useState(0);
  const [idSousEnt, setIdSousEnt] = useState(0);
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [numeroPage, setNumeroPage] = useState(0);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);

  const filtrees = rechercherStocks(filtrerStocks(lignes, idSite, idSousEnt), recherche);
  const affichees = gardees === null ? filtrees : filtrees.filter((ligne) => gardees.includes(idStock(ligne) ?? -1));
  const page = pageDe(affichees, numeroPage);
  const choisies = stocksChoisisDansLOrdre(affichees, selection);
  const site = lesSites.find((s) => Number(s.IDSITES_DISTILLERIES) === idSite);

  /** Origine (RAD_AFFICHE) : lecture des stocks et de leurs libellés, tri par rupture puis code produit. */
  async function charger() {
    try {
      const [stocks, lesProduits, sitesLus, sousEntLus, unitesLues, douanes] = await Promise.all([
        port.list(),
        produits.list(),
        sites.list(),
        sousEntrepositaires.list(),
        unites.list(),
        produitsDouanes.list(),
      ]);
      setLesSites(sitesLus);
      setLesSousEnt(sousEntLus);
      setLignes(trierStocks(joindreStocks({ stocks, produits: lesProduits, sites: sitesLus, sousEntrepositaires: sousEntLus, unites: unitesLues, produitsDouanes: douanes })));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  /** La table est réaffichée : la sélection est perdue, retour en première page. */
  function reafficher() {
    setSelection([]);
    setNumeroPage(0);
  }

  /** Origine (Site apporteur, sélection) : Charge_Combo_Sous_Entrepositaire (sous-entrepositaire remis à 0), puis RAD_AFFICHE. */
  function changerSite(valeur: string) {
    setIdSite(Number(valeur));
    setIdSousEnt(0);
    reafficher();
  }

  /** Origine (Sous-entrepositaire, sélection) : RAD_AFFICHE. */
  function changerSousEntrepositaire(valeur: string) {
    setIdSousEnt(Number(valeur));
    reafficher();
  }

  function rechercher() {
    setRecherche(saisieRecherche);
    reafficher();
  }

  function choisir(id: number, ajout: boolean) {
    setSelection((courante) => basculerStock(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idStock).filter((id): id is number => id !== undefined));
  }

  /**
   * Origine (Historique (Ctrl+H)) : sans ligne choisie (`TableSelect(Table)<1`), rien ; sinon l'historique des opérations
   * s'ouvre (le lien est suivi).
   * À reprendre : l'origine transmet le produit, le site et le sous-entrepositaire de la ligne
   * (Menu.Menu_OPERATIONS_LIGNES) ; la navigation ne transmet aucune valeur (question au lead front, DECISIONS-AUTRES-LOTS).
   */
  function historique(event: MouseEvent<HTMLAnchorElement>) {
    if (choisies.length === 0) event.preventDefault();
  }

  /**
   * Origine (Ouvre_Fiche, appelée par Nouveau, Modifier et Consulter).
   * Règle d'origine : [STO-R18] « Création » et PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1) → arrêt.
   * Règle d'origine : [STO-R19] « Modif » / « Visu » sans ligne → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [STO-R20] « Modif » / « Visu » avec 1 000 lignes ou plus → question « Vous avez demandé à passer
   * en modification sur %1 fiche(s)… ».
   * Sans effet : aucune fiche pour cette liste (`sFiche = ""`, `si sFiche="" alors retour` avant ces règles).
   */
  function ouvrirFiche(mode: ModeStock) {
    // Aucune fiche à ouvrir, quel que soit le mode (« Création », « Modif », « Visu ») : rien ne se passe, comme à l'origine.
    return mode;
  }

  /**
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide).
   * Règle d'origine : [STO-R21] aucune ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [STO-R22] sinon la question « Confirmez vous la suppression des lignes sélectionnées ? ».
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucunStockChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_STOCK, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Oui » : [STO-R22] BDD.Controle_Avant_Modifications(…, 3) renvoie Vrai pour STOCKS_PRODUITS (la procédure
   * ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES) ; chaque ligne choisie est supprimée ;
   * au premier refus, message d'origine et arrêt ; la liste est relue (RAD_AFFICHE).
   */
  async function confirmerSuppression() {
    const ids = suppression ?? [];
    setSuppression(null);
    let refus: unknown = null;
    for (const id of ids) {
      try {
        await port.remove(String(id));
      } catch (cause) {
        refus = cause;
        break;
      }
    }
    reafficher();
    await charger();
    if (refus === null) setAvis({ texte: 'Enregistré.', ton: 'succes' });
    else setAvis({ texte: `${SUPPRESSION_REFUSEE_STOCK} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → FAAExécute, impression de la table) : impression par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : les lignes choisies sont gardées ; sans ligne choisie, rien (aucun message d'origine). */
  function garder() {
    setAvis(null);
    if (choisies.length === 0) return;
    setGardees(choisies);
    setNumeroPage(0);
  }

  /** Origine (ToutVoir) : filtre retiré puis RAD_AFFICHE, qui relit les listes de site et de sous-entrepositaire en cours. */
  function toutVoir() {
    setGardees(null);
    setSaisieRecherche('');
    setRecherche('');
    reafficher();
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis, séparés par « | » (Genere_Filtre(Vrai)), puis ferme. */
  function selectionner() {
    if (choisies.length === 0) return;
    fermer(choisies.join('|'));
  }

  if (!prete) return <div aria-busy="true" />;

  const legende = site ? `Stocks de produit du site ${site.LIBELLE ?? ''}` : 'Stocks de produit de tous les sites';

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des stocks de produit</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des stocks de produit</h1>
          <p className="page-subtitle">Stock de chaque produit par site apporteur et sous-entrepositaire : quantité, piquette et alcool pur.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-stocks">
        <CarteEnTete>
          <Icone nom="chart" grande />
          <CarteTitre id="t-liste-stocks">Stocks de produit</CarteTitre>
          <Badge>{`${nombreLignes(affichees.length)} affichée${affichees.length > 1 ? 's' : ''}`}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher et filtrer les stocks">
          <Saisie
            className="search"
            type="search"
            id="st-recherche"
            aria-label="Rechercher un produit par code ou libellé"
            placeholder="Code ou libellé du produit"
            value={saisieRecherche}
            onChange={(event) => setSaisieRecherche(event.target.value)}
          />
          <Libelle htmlFor="st-site">Site apporteur</Libelle>
          <Liste id="st-site" value={String(idSite)} onChange={(event) => changerSite(event.target.value)}>
            <option value="0">Tous les sites</option>
            {optionsSites(lesSites).map((option) => (
              <option key={option.valeur} value={option.valeur}>
                {option.libelle}
              </option>
            ))}
          </Liste>
          <Libelle htmlFor="st-sousent">Sous-entrepositaire</Libelle>
          <Liste id="st-sousent" value={String(idSousEnt)} onChange={(event) => changerSousEntrepositaire(event.target.value)}>
            <option value="0">Tous les sous-entrepositaires</option>
            {optionsSousEntrepositaires(lesSousEnt, idSite).map((option) => (
              <option key={option.valeur} value={option.valeur}>
                {option.libelle}
              </option>
            ))}
          </Liste>
          <Bouton variante="fantome" taille="petit" onClick={rechercher}>
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </BarreOutils>
        <BarreOutils>
          <a className="btn btn--small" href={`#/${HISTORIQUE}`} aria-keyshortcuts="Control+H" onClick={historique}>
            <Icone nom="list" />
            Historique (Ctrl+H)
          </a>
          <Bouton taille="petit" aria-keyshortcuts="Insert" onClick={() => ouvrirFiche('Création')}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </Bouton>
          <Bouton taille="petit" aria-keyshortcuts="Control+M" onClick={() => ouvrirFiche('Modif')}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </Bouton>
          <Bouton variante="fantome" taille="petit" onClick={() => ouvrirFiche('Visu')}>
            <Icone nom="file" />
            Consulter
          </Bouton>
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          <MenuDeroulant libelle="Plus d'actions" open>
            <Bouton aria-keyshortcuts="Control+P" onClick={imprimer}>
              <Icone nom="print" />
              Imprimer (Ctrl+P)
            </Bouton>
            <Bouton aria-keyshortcuts="Control+G" onClick={garder}>
              <Icone nom="filter" />
              Garder (Ctrl+G)
            </Bouton>
          </MenuDeroulant>
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>{`${legende} (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)`}</caption>
            <EnTeteStocks />
            <tbody>
              {page.lignes.map((ligne) => {
                const id = idStock(ligne);
                return (
                  <LigneDeStock
                    key={texte(ligne.IDSTOCKS_PRODUITS)}
                    ligne={ligne}
                    choisie={id !== undefined && selection.includes(id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisir}
                  />
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun stock de produit à afficher.</Vide>}
        <Pagination
          debut={page.debut}
          fin={page.fin}
          total={affichees.length}
          onPrecedent={() => setNumeroPage(page.numero - 1)}
          onSuivant={() => setNumeroPage(page.numero + 1)}
        />
      </Carte>
      <MessagesEcran titre="Messages de la liste" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreLignes(affichees.length)}</strong>
        </Montant>
        <Espace />
        <BoutonSelectionner visible={OUVERTURE_EN_SELECTION} onClick={selectionner} />
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {suppression && <QuestionOuiNon question={QUESTION_SUPPRESSION_STOCK} danger onOui={() => void confirmerSuppression()} onNon={() => setSuppression(null)} />}
    </div>
  );
}
