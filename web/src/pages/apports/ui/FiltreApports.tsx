import { useEffect, useState, type MouseEvent } from 'react';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { typeApporteurGateway, type TypeApporteur } from '../../../entities/type-apporteur';
import { useGateway } from '../../../shared/di';
import {
  Aide,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Choix,
  Espace,
  GroupePuces,
  Icone,
  Libelle,
  Ligne,
  Liste,
  Pile,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { fermer, navigate } from '../../../shared/router';
import { EnTetePage, FilArianePage, Message, Pagination } from '../../../shared/ui';
import {
  brouillonEnCours,
  choixSelection,
  filtreApportsRecu,
  filtreVide,
  garderBrouillon,
  gererMLV,
  oublierBrouillon,
  produitsAffiches,
  saisieDuFiltre,
  siteParDefaut,
  tranche,
  transmettreFiltreApports,
  validerFiltre,
  type ChoixFictif,
  type FiltreApports as Filtre,
  type Interrupteurs,
  type SaisieFiltre,
} from '../model/filtre-apports';

/**
 * Filtre des apports (page `#/filtre-apports`), lot L15 — Apports. Ouverte par le récapitulatif et la liste des
 * apports, elle reprend leur filtre (afficher_Filtre), le rend modifié à « Valider le filtre » (Valider_Filtre),
 * le remet à zéro (RAZ_Filtre) ou se ferme sans rien rendre. Aucune écriture : lectures seules par les ports.
 * Règles : docs/origine/fenpopup_filtreapports.md ; classe de filtre : docs/origine/procedures.md.
 */

const LISTE_TYPES_APPORT = 'liste-des-types-d-apport';

/** Rubriques de la barre : aller à la carte sans changer l'adresse (routeur par l'adresse `#/…`). */
const RUBRIQUES: Array<[string, string]> = [
  ['f-sites', 'Sites'],
  ['f-produits', 'Produits'],
  ['f-types-apport', "Types d'apport"],
  ['f-types-apporteur', "Types d'apporteur"],
  ['f-periode', 'Période et apports fictifs'],
];

/** Familles de produits : clé de l'interrupteur, identifiant du champ, libellé (maquette). */
const FAMILLES: Array<[keyof Omit<Interrupteurs, 'tous' | 'tousGrise'>, string, string]> = [
  ['marcs', 'f-marcs', 'Marcs'],
  ['lies', 'f-lies', 'Lies'],
  ['vins', 'f-vins', 'Vins'],
  ['fluides', 'f-fluides', 'Autres fluides'],
  ['solides', 'f-solides', 'Autres solides'],
];

/**
 * Apports fictifs : 1 « Tous les apports » (valeur de RAZ_Filtre ; bFiltreActif : actif au-delà de 1). Libellés de la
 * maquette ; l'ordre de 2 et 3 est une déduction (libellés absents du code d'origine).
 */
const FICTIFS: Array<[ChoixFictif, string]> = [
  [1, 'Tous les apports'],
  [2, 'Apports réels seulement'],
  [3, 'Apports fictifs seulement'],
];

function allerA(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView();
}

function classeInterrupteur(allume: boolean): string {
  return allume ? 'switch' : 'switch switch--off';
}

function pluriel(nombre: number, singulier: string, plurielTexte: string): string {
  return `${nombre} ${nombre > 1 ? plurielTexte : singulier}`;
}

function basculer(ids: readonly number[], id: number, coche: boolean): number[] {
  const sans = ids.filter((autre) => autre !== id);
  return coche ? [...sans, id] : sans;
}

interface ChoixSiteProps {
  sites: readonly SitesDistilleries[];
  valeur: number;
  griser: boolean;
  id: string;
  libelleRecherche: string;
  libelle: string;
  aide: string;
  premiereLigne: string;
  onChange: (id: number) => void;
}

/**
 * Recherche par code et liste d'un site (modèle « saisie + combo » d'origine) : à la sortie de la recherche, le site de
 * même CODE_SITE est choisi, sinon la liste revient à 0 et la saisie reste ; choisir dans la liste affiche son code.
 */
function FiltreChoixSite({ sites, valeur, griser, id, libelleRecherche, libelle, aide, premiereLigne, onChange }: Readonly<ChoixSiteProps>) {
  const [saisie, setSaisie] = useState<string | null>(null);
  const code = sites.find((site) => site.IDSITES_DISTILLERIES === valeur)?.CODE_SITE ?? '';

  function sortie() {
    if (saisie === null) return;
    const trouve = sites.find((site) => site.CODE_SITE === saisie);
    if (trouve?.IDSITES_DISTILLERIES === undefined) {
      onChange(0);
      return;
    }
    onChange(trouve.IDSITES_DISTILLERIES);
    setSaisie(null);
  }

  return (
    <>
      <Champ>
        <Libelle htmlFor={`${id}-recherche`}>{libelleRecherche}</Libelle>
        <Saisie id={`${id}-recherche`} type="search" aria-describedby={`${id}-aide`} disabled={griser} value={saisie ?? code} onChange={(event) => setSaisie(event.target.value)} onBlur={sortie} />
        <Aide id={`${id}-aide`}>{aide}</Aide>
      </Champ>
      <Champ>
        <Libelle htmlFor={id}>{libelle}</Libelle>
        <Liste
          id={id}
          disabled={griser}
          value={String(valeur)}
          onChange={(event) => {
            onChange(Number(event.target.value));
            setSaisie(null);
          }}
        >
          <option value="0">{premiereLigne}</option>
          {sites.map((site) => (
            <option key={site.IDSITES_DISTILLERIES} value={String(site.IDSITES_DISTILLERIES)}>
              {site.LIBELLE}
            </option>
          ))}
        </Liste>
      </Champ>
    </>
  );
}

interface SitesProps {
  sites: readonly SitesDistilleries[];
  saisie: SaisieFiltre;
  griserSiteApport: boolean;
  onSiteApport: (id: number) => void;
  onSiteApporteur: (id: number) => void;
}

function FiltreSites({ sites, saisie, griserSiteApport, onSiteApport, onSiteApporteur }: Readonly<SitesProps>) {
  return (
    <Carte id="f-sites" aria-labelledby="t-f-sites">
      <CarteEnTete>
        <CarteTitre id="t-f-sites">Sites</CarteTitre>
        <CarteSousTitre>Site où l'apport a été reçu et distillerie de rattachement de l'apporteur</CarteSousTitre>
      </CarteEnTete>
      <div className="form-grid">
        <div className="form-section">Site d'apport</div>
        <FiltreChoixSite
          sites={sites}
          valeur={saisie.idSiteApport}
          griser={griserSiteApport}
          id="f-site"
          libelleRecherche="Rechercher le site d'apport"
          libelle="Site d'apport"
          aide="Libellé ou code du site."
          premiereLigne="Tous les sites"
          onChange={onSiteApport}
        />
        <div className="form-section">Distillerie de l'apporteur</div>
        <FiltreChoixSite
          sites={sites}
          valeur={saisie.idSiteApporteur}
          griser={false}
          id="f-disti"
          libelleRecherche="Rechercher la distillerie de l'apporteur"
          libelle="Distillerie de l'apporteur"
          aide="Libellé ou code de la distillerie."
          premiereLigne="Toutes les distilleries"
          onChange={onSiteApporteur}
        />
      </div>
    </Carte>
  );
}

interface LigneCochee {
  id: number;
  libelle: string;
}

interface TableCocheeProps {
  legende: string;
  colonne: string;
  colonneId: string;
  prefixe: string;
  lignes: readonly LigneCochee[];
  coches: readonly number[];
  page: number;
  onPage: (page: number) => void;
  onCoche: (id: number, coche: boolean) => void;
}

/** Table à cocher (« Sel. », libellé, identifiant), par pages de 50 lignes. */
function FiltreTableCochee({ legende, colonne, colonneId, prefixe, lignes, coches, page, onPage, onCoche }: Readonly<TableCocheeProps>) {
  const vue = tranche(lignes, page);
  return (
    <>
      <ZoneTableau>
        <Tableau>
          <caption>{legende}</caption>
          <thead>
            <tr>
              <th scope="col">Sel.</th>
              <th scope="col">{colonne}</th>
              <th scope="col" className="table__num">
                {colonneId}
              </th>
            </tr>
          </thead>
          <tbody>
            {vue.lignes.map((ligne) => {
              const coche = coches.includes(ligne.id);
              return (
                <tr key={ligne.id} className={coche ? 'is-selected' : undefined}>
                  <td>
                    <Case checked={coche} aria-labelledby={`${prefixe}-${ligne.id}`} onChange={(event) => onCoche(ligne.id, event.target.checked)} />
                  </td>
                  <td id={`${prefixe}-${ligne.id}`}>
                    <strong>{ligne.libelle}</strong>
                  </td>
                  <td className="table__num muted">{ligne.id}</td>
                </tr>
              );
            })}
          </tbody>
        </Tableau>
      </ZoneTableau>
      {lignes.length > 0 && <Pagination debut={vue.debut} fin={vue.fin} total={lignes.length} onPrecedent={() => onPage(vue.page - 1)} onSuivant={() => onPage(vue.page + 1)} />}
    </>
  );
}

interface ProduitsProps {
  lignes: readonly LigneCochee[];
  saisie: SaisieFiltre;
  page: number;
  onPage: (page: number) => void;
  onInterrupteurs: (inter: Interrupteurs, forcerTous: boolean) => void;
  onCoche: (id: number, coche: boolean) => void;
}

function FiltreProduits({ lignes, saisie, page, onPage, onInterrupteurs, onCoche }: Readonly<ProduitsProps>) {
  const { inter } = saisie;
  const nombre = lignes.filter((ligne) => saisie.idProduitsCoches.includes(ligne.id)).length;
  return (
    <Carte id="f-produits" aria-labelledby="t-f-produits">
      <CarteEnTete>
        <CarteTitre id="t-f-produits">Produits</CarteTitre>
        <Badge>{pluriel(nombre, 'produit coché', 'produits cochés')}</Badge>
      </CarteEnTete>
      <div className="toolbar" role="group" aria-label="Filtrer les produits par type marc, lie, vin, autres">
        <label className="check" htmlFor="f-tous">
          <Case id="f-tous" className={classeInterrupteur(inter.tous)} checked={inter.tous} disabled={inter.tousGrise} onChange={() => onInterrupteurs(inter, true)} /> Tous M/L/V
        </label>
        {FAMILLES.map(([cle, id, libelle]) => (
          <label key={cle} className="check" htmlFor={id}>
            <Case id={id} className={classeInterrupteur(inter[cle])} checked={inter[cle]} onChange={(event) => onInterrupteurs({ ...inter, [cle]: event.target.checked }, false)} /> {libelle}
          </label>
        ))}
      </div>
      <FiltreTableCochee legende="Produits d'apport" colonne="Produit" colonneId="Identifiant produit" prefixe="f-p" lignes={lignes} coches={saisie.idProduitsCoches} page={page} onPage={onPage} onCoche={onCoche} />
    </Carte>
  );
}

interface TypesApportProps {
  typesApport: readonly ApportType[];
  selection: readonly number[];
  onTous: () => void;
  onSelection: () => void;
  /** Lien vers la liste : garde la saisie pour le retour. */
  onLien: () => void;
}

/**
 * Sélection sur les types d'apport (modèle « sélection sur liste » d'origine) : « Tous » vide la sélection, « Dans la
 * sélection » et le lien ouvrent la liste des types d'apport.
 * À reprendre : la liste des types d'apport (lot L14) ne rend pas encore les lignes choisies à la page qui l'ouvre ;
 * la sélection reçue du filtre de l'appelant est gardée telle quelle.
 * « Importer depuis la liste » reprend à l'origine la sélection d'une fenêtre de liste ouverte en même temps
 * (Affichage_SelBTN, Recuperer_SelectionFenListe) : aucune liste n'est ouverte à côté d'une page web, le bouton reste
 * grisé, comme à l'origine quand aucune fenêtre de liste n'est ouverte.
 */
function FiltreTypesApport({ typesApport, selection, onTous, onSelection, onLien }: Readonly<TypesApportProps>) {
  const libelles = typesApport
    .filter((type) => type.IDAPPORT_TYPE !== undefined && selection.includes(type.IDAPPORT_TYPE))
    .map((type) => type.LIBELLE ?? '')
    .join(', ');
  const choix = choixSelection(selection);
  return (
    <Carte id="f-types-apport" aria-labelledby="t-f-types-apport">
      <CarteEnTete>
        <CarteTitre id="t-f-types-apport">Types d'apport</CarteTitre>
        {libelles && <Badge>{libelles}</Badge>}
      </CarteEnTete>
      <Aide>Les types d'apport se choisissent dans leur liste, puis se reprennent ici.</Aide>
      <fieldset className="field">
        <legend className="label">Types d'apport retenus</legend>
        <label className="check">
          <Choix name="f-sel-types-apport" checked={choix === '1'} onChange={onTous} /> Tous
        </label>
        <label className="check">
          <Choix name="f-sel-types-apport" checked={choix === '2'} onChange={onSelection} /> Dans la sélection
        </label>
      </fieldset>
      <Ligne>
        <a className="btn btn--ghost btn--small" href={`#/${LISTE_TYPES_APPORT}`} aria-describedby="t-f-types-apport" onClick={onLien}>
          <Icone nom="filter" />
          Sélection sur les types d'apport
        </a>
        <Bouton taille="petit" aria-describedby="t-f-types-apport" disabled>
          <Icone nom="download" />
          Importer depuis la liste
        </Bouton>
      </Ligne>
    </Carte>
  );
}

interface PeriodeProps {
  saisie: SaisieFiltre;
  onChange: (modif: Partial<SaisieFiltre>) => void;
}

function FiltrePeriode({ saisie, onChange }: Readonly<PeriodeProps>) {
  return (
    <Carte id="f-periode" aria-labelledby="t-f-periode">
      <CarteEnTete>
        <CarteTitre id="t-f-periode">Période et apports fictifs</CarteTitre>
      </CarteEnTete>
      <div className="form-grid">
        <Champ>
          <Libelle htmlFor="f-du">Du</Libelle>
          <Saisie id="f-du" type="date" aria-describedby="f-periode-aide" value={saisie.dateDebut} onChange={(event) => onChange({ dateDebut: event.target.value })} />
        </Champ>
        <Champ>
          <Libelle htmlFor="f-au">Au</Libelle>
          <Saisie id="f-au" type="date" aria-describedby="f-periode-aide" value={saisie.dateFin} onChange={(event) => onChange({ dateFin: event.target.value })} />
        </Champ>
        <p className="hint field--full" id="f-periode-aide">
          Dates d'apport incluses, format JJ/MM/AAAA.
        </p>
        <fieldset className="field field--full">
          <legend className="label">Apports fictifs</legend>
          {FICTIFS.map(([valeur, libelle]) => (
            <label key={valeur} className="check">
              <Choix name="f-fictif" checked={saisie.flagFictif === valeur} onChange={() => onChange({ flagFictif: valeur })} /> {libelle}
            </label>
          ))}
        </fieldset>
      </div>
    </Carte>
  );
}

/** Ouverture : saisie gardée au retour de la liste des types d'apport, sinon filtre de l'appelant, sinon filtre vide. */
function filtreOuverture(): Filtre {
  return brouillonEnCours() ?? filtreApportsRecu() ?? filtreVide(siteParDefaut());
}

function lignesProduits(produits: readonly Produits[]): LigneCochee[] {
  return produits.flatMap((produit) => (produit.IDPRODUITS === undefined ? [] : [{ id: produit.IDPRODUITS, libelle: produit.LIBELLE ?? '' }]));
}

function lignesTypesApporteur(types: readonly TypeApporteur[]): LigneCochee[] {
  return types.flatMap((type) => (type.IDTYPE_APPORTEUR === undefined ? [] : [{ id: type.IDTYPE_APPORTEUR, libelle: type.LIBELLE ?? '' }]));
}

export default function FiltreApports() {
  const portSites = useGateway(sitesDistilleriesGateway);
  const portProduits = useGateway(produitsGateway);
  const portTypesApporteur = useGateway(typeApporteurGateway);
  const portTypesApport = useGateway(apportTypeGateway);
  const siteDefaut = siteParDefaut();

  // Filtre de travail (filtre reçu de l'appelant) : les coches des produits en sont relues à chaque nouvel affichage
  // de la table (Cocher_Produits), comme à l'origine.
  const [filtreLocal, setFiltreLocal] = useState<Filtre>(filtreOuverture);
  const [saisie, setSaisie] = useState<SaisieFiltre>(() => saisieDuFiltre(filtreLocal, siteDefaut));
  const [affichage, setAffichage] = useState(0);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [produits, setProduits] = useState<Produits[]>([]);
  const [typesApporteur, setTypesApporteur] = useState<TypeApporteur[]>([]);
  const [typesApport, setTypesApport] = useState<ApportType[]>([]);
  const [pageProduits, setPageProduits] = useState(0);
  const [pageTypes, setPageTypes] = useState(0);
  const [message, setMessage] = useState('');

  const erreur = (cause: Error) => setMessage(cause.message);

  useEffect(() => {
    oublierBrouillon();
    portSites.list().then(setSites).catch(erreur);
    portProduits.list().then(setProduits).catch(erreur);
    portTypesApport.list().then(setTypesApport).catch(erreur);
  }, []);

  // Afficher_TypeApporteurs : la table est relue à chaque affichage du filtre (ouverture, R.A.Z.).
  useEffect(() => {
    portTypesApporteur.list().then(setTypesApporteur).catch(erreur);
  }, [affichage]);

  const produitsVisibles = lignesProduits(produitsAffiches(produits, saisie.inter));
  const typesVisibles = lignesTypesApporteur(typesApporteur);

  /** Saisie retenue par Valider_Filtre : seules les lignes affichées des tables comptent. */
  function filtreSaisi(): Filtre {
    const produitsAffichesIds = new Set(produitsVisibles.map((ligne) => ligne.id));
    const typesAffichesIds = new Set(typesVisibles.map((ligne) => ligne.id));
    return validerFiltre(
      {
        ...saisie,
        idProduitsCoches: saisie.idProduitsCoches.filter((id) => produitsAffichesIds.has(id)),
        idTypesApporteurCoches: saisie.idTypesApporteurCoches.filter((id) => typesAffichesIds.has(id)),
      },
      siteDefaut,
    );
  }
  const garderSaisie = () => garderBrouillon(filtreSaisi());

  const modifier = (modif: Partial<SaisieFiltre>) => setSaisie((courante) => ({ ...courante, ...modif }));

  // Interrupteurs : Gerer_MLV, puis nouvel affichage de la table des produits, cochée d'après le filtre de travail.
  function changerInterrupteurs(inter: Interrupteurs, forcerTous: boolean) {
    modifier({ inter: gererMLV(inter, forcerTous), idProduitsCoches: [...filtreLocal.idProduits] });
    setPageProduits(0);
  }

  // Sélecteur sur « Dans la sélection » : Selectionner_SurListe, ouverture de la liste des types d'apport.
  function selectionTypesApport() {
    garderSaisie();
    navigate(LISTE_TYPES_APPORT);
  }

  function valider() {
    transmettreFiltreApports(filtreSaisi());
    oublierBrouillon();
    fermer();
  }

  function fermerSansFiltre() {
    oublierBrouillon();
    fermer();
  }

  // R.A.Z. : RAZ_Filtre puis afficher_Filtre ; la page reste ouverte.
  function remettreAZero() {
    const vide = filtreVide(siteDefaut);
    setFiltreLocal(vide);
    setSaisie(saisieDuFiltre(vide, siteDefaut));
    setPageProduits(0);
    setPageTypes(0);
    setAffichage((rang) => rang + 1);
  }

  return (
    <div data-page="filtre-apports">
      <FilArianePage
        etapes={[
          { libelle: 'Accueil', route: 'ecran-principal' },
          { libelle: 'Récapitulatif des apports', route: 'recapitulatif-des-apports' },
          { libelle: 'Filtre des apports' },
        ]}
      />
      <EnTetePage titre="Filtre des apports" sousTitre="Critères appliqués au récapitulatif des apports : sites, produits, types d'apport et d'apporteur, période et apports fictifs." />
      <nav className="toolbar" aria-label="Rubriques du filtre">
        <GroupePuces>
          {RUBRIQUES.map(([id, libelle]) => (
            <a key={id} className="chip" href={`#${id}`} onClick={(event) => allerA(event, id)}>
              {libelle}
            </a>
          ))}
        </GroupePuces>
      </nav>
      <Message texte={message} ton="erreur" />
      <Pile id="ecran" data-page="filtre-apports">
        <FiltreSites
          key={`sites-${affichage}`}
          sites={sites}
          saisie={saisie}
          griserSiteApport={siteDefaut > 0}
          onSiteApport={(id) => modifier({ idSiteApport: id })}
          onSiteApporteur={(id) => modifier({ idSiteApporteur: id })}
        />
        <FiltreProduits
          lignes={produitsVisibles}
          saisie={saisie}
          page={pageProduits}
          onPage={setPageProduits}
          onInterrupteurs={changerInterrupteurs}
          onCoche={(id, coche) => modifier({ idProduitsCoches: basculer(saisie.idProduitsCoches, id, coche) })}
        />
        <FiltreTypesApport typesApport={typesApport} selection={saisie.idTypesApport} onTous={() => modifier({ idTypesApport: [] })} onSelection={selectionTypesApport} onLien={garderSaisie} />
        <Carte id="f-types-apporteur" aria-labelledby="t-f-types-apporteur">
          <CarteEnTete>
            <CarteTitre id="t-f-types-apporteur">Types d'apporteur</CarteTitre>
            <Badge>{pluriel(typesVisibles.filter((ligne) => saisie.idTypesApporteurCoches.includes(ligne.id)).length, 'type coché', 'types cochés')}</Badge>
          </CarteEnTete>
          <FiltreTableCochee
            legende="Types d'apporteur"
            colonne="Type apporteur"
            colonneId="Identifiant type"
            prefixe="f-t"
            lignes={typesVisibles}
            coches={saisie.idTypesApporteurCoches}
            page={pageTypes}
            onPage={setPageTypes}
            onCoche={(id, coche) => modifier({ idTypesApporteurCoches: basculer(saisie.idTypesApporteurCoches, id, coche) })}
          />
        </Carte>
        <FiltrePeriode saisie={saisie} onChange={modifier} />
      </Pile>
      <CartePied>
        <Espace />
        <Bouton variante="principal" onClick={valider}>
          <Icone nom="check" />
          Valider le filtre
        </Bouton>
        <Bouton onClick={remettreAZero}>
          <Icone nom="refresh" />
          Réinitialiser le filtre (R.A.Z.)
        </Bouton>
        <Bouton onClick={fermerSansFiltre}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
