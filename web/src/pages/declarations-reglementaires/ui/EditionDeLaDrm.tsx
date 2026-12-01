// Écran construit sur sa maquette (docs/maquettes/fen_drm_edition.html) : mêmes blocs et classes, branché.
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { drmCompteursAlcoolMensuelGateway } from '../../../entities/drm-compteurs-alcool-mensuel';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway } from '../../../entities/sous-entrepositaires';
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
  CelluleTitre,
  Champ,
  Choix,
  ElementListe,
  Espace,
  FilAriane,
  Grille,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  Liste,
  ListeElements,
  MenuDeroulant,
  Pile,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Message, Pagination, formatNombre } from '../../../shared/ui';
import {
  MOIS_DRM,
  appliquerDeblocages,
  clesDeverrouillees,
  corpsControle,
  corpsGeneration,
  couleurFeux,
  libelleMois,
  lignesTableau,
  messageApresGeneration,
  moisOuverture,
  optionsSousEntrepositaires,
  pageDeLignes,
  versGestionFeux,
  type CouleurFeuDrm,
  type ElementFeuDrmEcran,
  type LigneTableauDrm,
  type OptionDrm,
  type PeriodeSaisie,
} from '../model/drm';

/**
 * Edition de la DRM (page `#/edition-de-la-drm`, lot L3), fenêtre d'origine sur le modèle Modele_Traitement_Mere
 * (docs/origine/fen_drm_edition.md, docs/specs/fen_drm_edition.md). Opérations : CONTRAT-LOT.md (controler-drm,
 * generer-drm, depot-drm) ; mise en forme : model/drm.ts.
 *
 * Règles d'origine (Cl_DRM_ENTETE.Controle_DRM, docs/origine/procedures-3.md l. 1324-1377), portées par le serveur :
 * - Règle d'origine : [COM-R273] si taille(:m_AAAAMM) <> 6 → « Année mois de DRM non saisi »
 * - Règle d'origine : [COM-R274] si :m_IDSITES_DISTILLERIES = 0 → « Site de distillerie non saisi »
 * - Règle d'origine : [COM-R275] si PAS (:m_IDSITES_DISTILLERIES = 0) ET :MonSITE_DISTILLERIE.IDVITI_RECETTES_DOUANES = 0
 *   → « Site de distillerie sans recette douane »
 * - Règle d'origine : [COM-R276] si :m_DRM_DEPOSEE → « D.R.M de [sMois] [gauche(:m_AAAAMM, 4)] déjà déposée » (orange)
 * Les 16 contrôles de paramètres de l'ouverture (Composant_Parametres.Parametre_Lit) appartiennent au port
 * « paramètres » du serveur (DEC-13) : leur message d'erreur s'affiche tel que l'API le renvoie.
 *
 * À reprendre :
 * - PDF Etat_DRM / Etat_DRM_douence d'« Éditer la DRM » (MaDRM:Imprime_DRM(Combo_format)) : port « produire un
 *   document » (DEC-16), absent des contrats.
 * - Site présélectionné à l'ouverture (sFiltre_SITES_DISTILLERIES_Defaut, valeur inconnue).
 * - Groupe GR_Douence affiché si le paramètre « SpécifiqueDouence » vaut 1 : contenu inconnu, paramètre non exposé.
 * - Numéro de timbre (MaDRM:NumTimbre), DAA du / au, « Masquer unité » : absents du contrat, gardés à l'écran
 *   pour l'impression.
 * - « Masquer » : trois options à l'origine (Int_Masquer[1..3]) aux libellés inconnus ; une seule case ici.
 * - 3ᵉ valeur de la présentation du tableau (Sel_Detaillee = 3) : libellé inconnu.
 * - Nombre de décimales des volumes : inconnu (CONTRAT-LOT.md) ; nombres affichés sans décimales imposées.
 * - Grisage de « Déverrouiller » selon Presence_Deverouillables (DECISIONS.md, « Plus d'actions » toujours ouvert).
 */

type TonMessage = 'erreur' | 'succes' | 'avertissement';

/** Badges des feux (Gerer_Allumage_Feux) : le texte dit l'état, pas la couleur seule. */
function BadgesFeuxDrm({ couleur }: Readonly<{ couleur: CouleurFeuDrm }>) {
  return (
    <Ligne>
      {couleur === 'rouge' ? (
        <Badge ton="danger"><span className="dot"></span>Erreur bloquante</Badge>
      ) : (
        <Badge>Pas d'erreur bloquante</Badge>
      )}
      {couleur === 'orange' ? (
        <Badge ton="alerte"><span className="dot"></span>Alerte à vérifier</Badge>
      ) : (
        <Badge>Pas d'alerte</Badge>
      )}
      {couleur === 'vert' ? (
        <Badge ton="succes"><span className="dot"></span>Conforme</Badge>
      ) : (
        <Badge>Pas encore conforme</Badge>
      )}
    </Ligne>
  );
}

/** Quantité et piquette d'une colonne du tableau. */
function CelluleQuantiteDrm({ ligne, colonne, piquette }: Readonly<{ ligne: LigneTableauDrm; colonne: keyof LigneTableauDrm['valeurs']; piquette: keyof LigneTableauDrm['valeurs'] }>) {
  return (
    <td className="table__num">
      <strong>{formatNombre(ligne.valeurs[colonne])}</strong>
      <br />
      <small className="muted">piquette <span>{formatNombre(ligne.valeurs[piquette])}</span></small>
    </td>
  );
}

/** Ligne du tableau des mouvements (TableDRM). */
function LigneMouvementDrm({ ligne, manquant, choisie, onChoisir }: Readonly<{ ligne: LigneTableauDrm; manquant: boolean; choisie: boolean; onChoisir: () => void }>) {
  const v = (colonne: keyof LigneTableauDrm['valeurs']) => <span>{formatNombre(ligne.valeurs[colonne])}</span>;
  return (
    <tr className={choisie ? 'is-selected' : undefined} aria-selected={choisie} onClick={onChoisir}>
      <td>
        <CelluleTitre>
          <Icone nom="tag" />
          <span>
            <strong>{ligne.LIBELLE_PRODUITS_DOUANES}</strong>
            <small>
              <span>{ligne.IDPRODUITS_DOUANES}</span> · <span>{ligne.CATEGORIE}</span> · <span>{ligne.UNITE}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <CelluleQuantiteDrm ligne={ligne} colonne="STOCK_DEBUT" piquette="STOCK_PIQUETTE_DEBUT" />
      <CelluleQuantiteDrm ligne={ligne} colonne="ENTREES" piquette="ENTREES_PIQUETTE" />
      <CelluleQuantiteDrm ligne={ligne} colonne="SORTIES" piquette="SORTIES_PIQUETTE" />
      {manquant && <CelluleQuantiteDrm ligne={ligne} colonne="MANQUANT" piquette="MANQUANT_PIQUETTE" />}
      <CelluleQuantiteDrm ligne={ligne} colonne="STOCK_FIN" piquette="STOCK_PIQUETTE_FIN" />
      <td className="table__num">
        {v('ACHAT')} · {v('APPORT')}
        <br />
        <small className="muted">{v('ACHAT_PIQUETTE')} · {v('APPORT_PIQUETTE')}</small>
      </td>
      <td className="table__num">
        {v('MISE_EN_OEUVRE_ENTREE')} · {v('ENTREE_DIVERSE')}
        <br />
        <small className="muted">{v('MISE_EN_OEUVRE_PIQUETTE_ENTREE')} · {v('ENTREE_DIVERSE_PIQUETTE')}</small>
      </td>
      <td className="table__num">
        {v('MISE_EN_OEUVRE_SORTIE')} · {v('DAA_DAE_DAC')}
        <br />
        <small className="muted">{v('MISE_EN_OEUVRE_PIQUETTE_SORTIE')} · {v('DAA_DAE_DAC_PIQUETTE')}</small>
      </td>
      <td className="table__num">
        {v('DSA')} · {v('CF')} · {v('DEMI_DROIT')} · {v('SORTIE_DIVERSE')}
        <br />
        <small className="muted">{v('DSA_PIQUETTE')} · {v('CF_PIQUETTE')} · {v('DEMI_DROIT_PIQUETTE')} · {v('SORTIE_DIVERSE_PIQUETTE')}</small>
      </td>
    </tr>
  );
}

/** En-tête du tableau des mouvements (colonnes de TableDRM, Manquant visible selon la DRM). */
function EnTeteMouvementsDrm({ manquant }: Readonly<{ manquant: boolean }>) {
  return (
    <thead>
      <tr>
        <th scope="col">
          <span>Produit</span>
          <br />
          <small><span>Code</span> · <span>Catégorie</span> · <span>Unité</span></small>
        </th>
        <th scope="col" className="table__num"><span>Stock début de mois</span><br /><small>Stock piquette début de mois</small></th>
        <th scope="col" className="table__num"><span>Total Entrées</span><br /><small>Total Entrées piquette</small></th>
        <th scope="col" className="table__num"><span>Total Sorties</span><br /><small>Total Sorties piquette</small></th>
        {manquant && <th scope="col" className="table__num"><span>Manquant</span><br /><small>Manquant piquette</small></th>}
        <th scope="col" className="table__num"><span>Stock fin de mois</span><br /><small>Stock piquette fin de mois</small></th>
        <th scope="col" className="table__num">
          Entrées : <span>Achat</span> · <span>Apport</span>
          <br />
          <small>piquette : <span>Achat</span> · <span>Apport</span></small>
        </th>
        <th scope="col" className="table__num">
          Entrées : <span>Mise en œuvre</span> · <span>Entrées diverses (relogement, régul…)</span>
          <br />
          <small>piquette : <span>Mise en œuvre</span> · <span>Diverses</span></small>
        </th>
        <th scope="col" className="table__num">
          Sorties : <span>Mise en œuvre</span> · <span>DAA/DAE/DAC</span>
          <br />
          <small>piquette : <span>Mise en œuvre</span> · <span>DAA/DAE/DAC</span></small>
        </th>
        <th scope="col" className="table__num">
          Sorties : <span>DSA</span> · <span>Conso. fam.</span> · <span>Demi-droit</span> · <span>Sorties diverses (relogement, régul…)</span>
          <br />
          <small>piquette : <span>DSA</span> · <span>Conso. fam.</span> · <span>Demi-droit</span> · <span>Diverses</span></small>
        </th>
      </tr>
    </thead>
  );
}

/** Messages documentés d'un repli (classes fold, list, list__item de la maquette). */
function RepliMessagesDrm({ titre, messages }: Readonly<{ titre: string; messages: ReadonlyArray<{ nature: 'Contrôle' | 'Erreur'; texte: string; contexte: string }> }>) {
  return (
    <Repli titre={titre}>
      <ListeElements>
        {messages.map((m) => (
          <ElementListe key={m.texte}>
            {m.nature === 'Erreur' ? <Badge ton="danger">Erreur</Badge> : <Badge ton="alerte">Contrôle</Badge>}
            <span className="list__main">
              <strong>{m.texte}</strong>
              <small>{m.contexte}</small>
            </span>
          </ElementListe>
        ))}
      </ListeElements>
    </Repli>
  );
}

/** Messages d'« Actualiser (F5) » et d'« Éditer la DRM » ([COM-R273] à [COM-R276], docs/specs/fen_drm_edition.md). */
const MESSAGES_GENERATION = [
  { nature: 'Contrôle', texte: 'Année mois de DRM non saisi', contexte: 'Actualiser (F5), Éditer la DRM · année ou mois absent' },
  { nature: 'Contrôle', texte: 'Site de distillerie non saisi', contexte: 'Actualiser (F5), Éditer la DRM · aucun site apporteur choisi' },
  { nature: 'Contrôle', texte: 'Site de distillerie sans recette douane', contexte: "Actualiser (F5), Éditer la DRM · le site choisi n'a pas de recette des douanes" },
  { nature: 'Contrôle', texte: 'D.R.M de [mois] [année] déjà déposée', contexte: 'Actualiser (F5), Éditer la DRM · le dépôt de la DRM de ce mois est validé' },
] as const;

/** Messages des contrôles de paramètres à l'ouverture (docs/specs/fen_drm_edition.md), renvoyés par le serveur. */
const MESSAGES_PARAMETRES = [
  { nature: 'Erreur', texte: 'La famille doit être comprise entre 0 et 50 caractères', contexte: 'Ouverture · famille du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)' },
  { nature: 'Erreur', texte: 'La clé doit être comprise entre 0 et 50 caractères', contexte: 'Ouverture · clé du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)' },
  { nature: 'Erreur', texte: 'Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères', contexte: 'Ouverture · valeur du paramètre de plus de 255 caractères' },
  { nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu des définitions' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être un booléen (0,1)', contexte: "Ouverture · paramètre booléen d'une autre valeur que 0 ou 1" },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être numérique', contexte: 'Ouverture · paramètre numérique non numérique' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', contexte: 'Ouverture · trop de décimales' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', contexte: 'Ouverture · valeur numérique ou date sous la borne minimum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', contexte: 'Ouverture · valeur numérique ou date au-dessus de la borne maximum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être une date', contexte: "Ouverture · paramètre date dont la valeur n'est pas une date" },
] as const;

function parLibelle(a: SitesDistilleries, b: SitesDistilleries): number {
  return (a.LIBELLE ?? '').localeCompare(b.LIBELLE ?? '', 'fr');
}

export default function EditionDeLaDrm() {
  const drm = useGateway(drmCompteursAlcoolMensuelGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const sousEntrepositairesPort = useGateway(sousEntrepositairesGateway);

  const [annee, setAnnee] = useState('');
  const [mois, setMois] = useState('');
  const [idSite, setIdSite] = useState('');
  const [sousEntrepositaire, setSousEntrepositaire] = useState('0');
  const [numTimbre, setNumTimbre] = useState('');
  const [duDaa, setDuDaa] = useState('');
  const [auDaa, setAuDaa] = useState('');
  const [typeEtat, setTypeEtat] = useState('1');
  const [typeDrm, setTypeDrm] = useState('1');
  const [masquerUnite, setMasquerUnite] = useState(false);
  const [masquer, setMasquer] = useState(false);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [optionsSe, setOptionsSe] = useState<OptionDrm[]>(() => optionsSousEntrepositaires([]));
  const [elements, setElements] = useState<ElementFeuDrmEcran[]>([]);
  const [generable, setGenerable] = useState(false);
  const [clesDebloquees, setClesDebloquees] = useState<string[]>([]);
  const [lignes, setLignes] = useState<LigneTableauDrm[]>([]);
  const [nbProduits, setNbProduits] = useState(0);
  const [presenceManquant, setPresenceManquant] = useState(false);
  const [page, setPage] = useState(0);
  const [choisie, setChoisie] = useState('');
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<TonMessage>('erreur');
  // Dernière demande au serveur : la réponse d'une demande plus ancienne n'écrase pas son message.
  const derniere = useRef(0);

  const elementsAffiches = appliquerDeblocages(elements, clesDebloquees);
  const couleur = couleurFeux(elementsAffiches);
  const site = sites.find((s) => String(s.IDSITES_DISTILLERIES) === idSite);
  const periodeTexte = `${libelleMois(mois).toLowerCase()} ${annee}`.trim();
  const affichees = pageDeLignes(lignes, page);

  function afficher(texte: string, tonMessage: TonMessage) {
    setMessage(texte);
    setTon(tonMessage);
  }

  /** controles_champs : vide le tableau, relit les feux (Controle_DRM) et grise « Éditer la DRM » s'il reste un feu rouge. */
  async function controler(saisie: PeriodeSaisie & { idSite: string }) {
    const demande = ++derniere.current;
    setLignes([]);
    setNbProduits(0);
    setPage(0);
    try {
      const reponse = await drm.controlerDrm(corpsControle(saisie));
      setElements(versGestionFeux(reponse.elements));
      setGenerable(reponse.generable);
    } catch (cause) {
      if (demande === derniere.current) afficher((cause as Error).message, 'erreur');
    }
  }

  /** Ouverture (déclarations globales) : mois proposé, sites, puis contrôle des feux. */
  async function ouvrirPage() {
    const jour = new Date();
    const aujourdhui = { annee: jour.getFullYear(), mois: jour.getMonth() + 1 };
    let periode = moisOuverture(null, aujourdhui);
    try {
      periode = moisOuverture(await drm.lireDepotDrm(), aujourdhui);
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
    setAnnee(periode.annee);
    setMois(periode.mois);
    try {
      setSites([...(await sitesPort.list())].sort(parLibelle));
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
    await controler({ ...periode, idSite: '' });
  }

  useEffect(() => {
    void ouvrirPage();
  }, []);

  /** Site apporteur (sélection d'une ligne) : sous-entrepositaires du site, « aucun » choisi, puis contrôle. */
  async function changerSite(valeur: string) {
    setIdSite(valeur);
    setSousEntrepositaire('0');
    try {
      const id = Number(valeur);
      setOptionsSe(optionsSousEntrepositaires(id > 0 ? await sousEntrepositairesPort.duSite(id) : []));
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
    await controler({ annee, mois, idSite: valeur });
  }

  /**
   * « Actualiser (F5) » et « Éditer la DRM » (RAD_VALIDE → Cl_DRM_ENTETE.Genere_DRM) :
   * [COM-R273] « Année mois de DRM non saisi », [COM-R274] « Site de distillerie non saisi »,
   * [COM-R275] « Site de distillerie sans recette douane » : refus 400 du serveur, message affiché tel quel ;
   * [COM-R276] « D.R.M de <Mois> <AAAA> déjà déposée » : avertissement (orange) renvoyé avec les lignes.
   */
  async function actualiserF5() {
    const demande = ++derniere.current;
    afficher('', 'erreur');
    try {
      const reponse = await drm.genererDrm(corpsGeneration({ annee, mois, idSite, sousEntrepositaire, typeDrm, typeEtat }));
      setLignes(lignesTableau(reponse.lignes));
      setNbProduits(reponse.lignes.length);
      setPresenceManquant(reponse.presenceManquant);
      setPage(0);
      const apres = messageApresGeneration(reponse.elements);
      afficher(apres.texte, apres.avertissement ? 'avertissement' : 'succes');
    } catch (cause) {
      if (demande === derniere.current) afficher((cause as Error).message, 'erreur');
    }
  }

  /**
   * « Éditer la DRM » (BtnOK : bLanceEdition = Vrai puis RAD_VALIDE) : même génération et mêmes refus
   * ([COM-R273] à [COM-R276]) qu'« Actualiser (F5) ».
   */
  async function editer() {
    await actualiserF5();
    // À reprendre : MaDRM:Imprime_DRM(Combo_format) (Etat_DRM, Etat_DRM_douence) : port « produire un document »
    // (DEC-16), absent des contrats ; Numéro de timbre, DAA du / au et « Masquer unité » le serviront.
  }

  /** Détail des messages (maGestionFeux:AfficheDetail) : la page reçoit les éléments du feu et rend les clés débloquées. */
  function detailFeux() {
    ouvrir('detail-des-messages', { gestionFeux: { elements: elementsAffiches, clesDebloquees }, bValiderAnnule: false, sTitreFenetre: 'Edition de la DRM' }, (resultat) => {
      const retour = resultat as { gestionFeux?: { clesDebloquees?: string[] } } | undefined;
      if (retour?.gestionFeux?.clesDebloquees) setClesDebloquees(retour.gestionFeux.clesDebloquees);
    });
  }

  /** Raccourci F5 d'« Actualiser (F5) ». */
  function touche(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'F5') return;
    event.preventDefault();
    void actualiserF5();
  }

  return (
    <div data-page="edition-de-la-drm" onKeyDown={touche}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Edition de la DRM</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Edition de la DRM</h1>
          <p className="page-subtitle">
            Déclaration récapitulative mensuelle de {periodeTexte}
            {site ? ` · site de ${site.LIBELLE ?? ''}` : ''} : stocks, entrées, sorties et manquants par produit douane.
          </p>
        </div>
      </div>
      <Pile data-page="edition-de-la-drm">
        <Aide>Les champs marqués * sont obligatoires.</Aide>
        <Grille colonnes="principale">
          <Carte id="parametres" aria-labelledby="t-parametres">
            <CarteEnTete>
              <CarteTitre id="t-parametres">Paramètres de la DRM</CarteTitre>
            </CarteEnTete>
            <GrilleFormulaire>
              <div className="form-section">Période et site</div>
              <Champ>
                <Libelle obligatoire htmlFor="drm-annee">Année :</Libelle>
                <Saisie
                  id="drm-annee"
                 
                  type="number"
                  inputMode="numeric"
                  aria-required="true"
                  aria-describedby="drm-periode-aide"
                  value={annee}
                  onChange={(event) => setAnnee(event.target.value)}
                  onBlur={() => void controler({ annee, mois, idSite })}
                />
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="drm-mois">Mois :</Libelle>
                <Liste
                  id="drm-mois"
                 
                  aria-required="true"
                  aria-describedby="drm-periode-aide"
                  value={mois}
                  onChange={(event) => {
                    setMois(event.target.value);
                    void controler({ annee, mois: event.target.value, idSite });
                  }}
                >
                  {MOIS_DRM.map((libelle, indice) => (
                    <option key={libelle} value={String(indice + 1)}>{libelle}</option>
                  ))}
                </Liste>
              </Champ>
              <Aide className="field--full" id="drm-periode-aide">Année sur quatre chiffres et mois de la DRM : sans eux, « Année mois de DRM non saisi ».</Aide>
              <Champ>
                <Libelle obligatoire htmlFor="drm-site">Site apporteur :</Libelle>
                <Liste id="drm-site" aria-required="true" aria-describedby="drm-site-aide" value={idSite} onChange={(event) => void changerSite(event.target.value)}>
                  <option value="">—</option>
                  {sites.map((s) => (
                    <option key={s.IDSITES_DISTILLERIES} value={String(s.IDSITES_DISTILLERIES)}>{s.LIBELLE}</option>
                  ))}
                </Liste>
                <Aide id="drm-site-aide">Le site doit être rattaché à une recette des douanes.</Aide>
              </Champ>
              <Champ>
                <Libelle htmlFor="drm-se">Sous entrepositaire :</Libelle>
                <Liste
                  id="drm-se"
                 
                  value={sousEntrepositaire}
                  onChange={(event) => {
                    setSousEntrepositaire(event.target.value);
                    void controler({ annee, mois, idSite });
                  }}
                >
                  {optionsSe.map((option) => (
                    <option key={option.valeur} value={option.valeur}>{option.libelle}</option>
                  ))}
                </Liste>
              </Champ>
              <div className="form-section">Numéros de timbre</div>
              <Champ pleineLargeur>
                <Libelle htmlFor="drm-timbre">Numéro de timbre :</Libelle>
                <Saisie id="drm-timbre" inputMode="numeric" value={numTimbre} onChange={(event) => setNumTimbre(event.target.value)} onBlur={() => void controler({ annee, mois, idSite })} />
              </Champ>
              <Champ>
                <Libelle htmlFor="drm-daa-du">Numéro de timbre (DAA/DSA/DCA) du :</Libelle>
                <Saisie id="drm-daa-du" inputMode="numeric" value={duDaa} onChange={(event) => setDuDaa(event.target.value)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="drm-daa-au">au :</Libelle>
                <Saisie id="drm-daa-au" inputMode="numeric" value={auDaa} onChange={(event) => setAuDaa(event.target.value)} />
              </Champ>
              <div className="form-section">Présentation de l'édition</div>
              <Champ>
                <Libelle htmlFor="drm-format">Format d'impression :</Libelle>
                <Liste id="drm-format" value={typeEtat} onChange={(event) => setTypeEtat(event.target.value)}>
                  <option value="1">DRM (modèle standard)</option>
                  <option value="2">DRM au format Douence</option>
                </Liste>
              </Champ>
              <fieldset className="field">
                <legend className="label">Présentation du tableau</legend>
                <Libelle className="check">
                  <Choix name="drm-detaillee" value="1" checked={typeDrm === '1'} onChange={() => setTypeDrm('1')} /> Détaillée
                </Libelle>
                <Libelle className="check">
                  <Choix name="drm-detaillee" value="2" checked={typeDrm === '2'} onChange={() => setTypeDrm('2')} /> Non détaillée
                </Libelle>
              </fieldset>
              <Champ>
                <Libelle className="check" htmlFor="drm-masquer-unite">
                  <Case id="drm-masquer-unite" className={masquerUnite ? 'switch' : 'switch switch--off'} checked={masquerUnite} onChange={(event) => setMasquerUnite(event.target.checked)} /> Masquer unité
                </Libelle>
              </Champ>
              <Champ>
                <Libelle className="check" htmlFor="drm-masquer">
                  <Case id="drm-masquer" className={masquer ? 'switch' : 'switch switch--off'} checked={masquer} onChange={(event) => setMasquer(event.target.checked)} /> Masquer
                </Libelle>
              </Champ>
            </GrilleFormulaire>
            <Ligne>
              <Aide id="drm-actualise-aide">Recalcule les stocks et les mouvements du mois choisi, et les relevés mensuels des compteurs d'alcool du site.</Aide>
              <Espace />
              <Bouton aria-keyshortcuts="F5" aria-describedby="drm-actualise-aide" onClick={() => void actualiserF5()}>
                <Icone nom="refresh" />
                Actualiser (F5)
              </Bouton>
            </Ligne>
          </Carte>

          <aside className="stack" aria-label="Contrôles et messages de la DRM">
            <Carte id="etat-controles" aria-labelledby="t-controles">
              <CarteEnTete>
                <CarteTitre id="t-controles">État des contrôles</CarteTitre>
                <CarteSousTitre>Feux des règles métier de la DRM</CarteSousTitre>
              </CarteEnTete>
              <BadgesFeuxDrm couleur={couleur} />
              <Ligne>
                <a
                  className="btn btn--ghost btn--small"
                 
                  href="#/detail-des-messages"
                  aria-describedby="t-controles"
                  onClick={(event) => {
                    event.preventDefault();
                    detailFeux();
                  }}
                >
                  <Icone nom="info" />
                  Détail des messages
                </a>
                <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => void controler({ annee, mois, idSite })}>
                  <Icone nom="refresh" />
                  Actualiser
                </Bouton>
                <MenuDeroulant libelle="Plus d'actions" open>
                  <a
                    className="btn"
                   
                    href="#etat-controles"
                    aria-describedby="t-controles"
                    onClick={(event) => {
                      event.preventDefault();
                      setClesDebloquees(clesDeverrouillees(elements));
                    }}
                  >
                    <Icone nom="lock" />
                    Déverrouiller les erreurs bloquantes
                  </a>
                </MenuDeroulant>
              </Ligne>
              <Aide>L'édition est grisée tant qu'une erreur bloquante reste allumée.</Aide>
            </Carte>
            <RepliMessagesDrm titre="Messages d'Actualiser (F5) et d'Éditer" messages={MESSAGES_GENERATION} />
            <RepliMessagesDrm titre="Messages des paramètres à l'ouverture" messages={MESSAGES_PARAMETRES} />
          </aside>
        </Grille>

        <Carte id="mouvements" aria-labelledby="t-mouvements">
          <CarteEnTete>
            <CarteTitre id="t-mouvements">Mouvements du mois par produit douane</CarteTitre>
            <Badge>{`${formatNombre(nbProduits)} produits`}</Badge>
          </CarteEnTete>
          <Aide>Chaque quantité s'exprime dans l'unité du produit ; la seconde ligne de chaque cellule donne la piquette.</Aide>
          <ZoneTableau>
            <Tableau>
              <caption>{`DRM de ${periodeTexte}${site ? `, ${site.LIBELLE ?? ''}` : ''} : stocks, entrées, sorties et manquants`}</caption>
              <EnTeteMouvementsDrm manquant={presenceManquant} />
              <tbody>
                {affichees.lignes.map((ligne) => (
                  <LigneMouvementDrm key={ligne.cle} ligne={ligne} manquant={presenceManquant} choisie={choisie === ligne.cle} onChoisir={() => setChoisie(ligne.cle)} />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {lignes.length > affichees.lignes.length && (
            <Pagination debut={affichees.debut} fin={affichees.fin} total={lignes.length} onPrecedent={() => setPage((p) => Math.max(0, p - 1))} onSuivant={() => setPage((p) => p + 1)} />
          )}
        </Carte>
      </Pile>

      <Message texte={message} ton={ton} />

      <CartePied>
        <span className="muted">Produits douane</span>
        <strong className="amount">{formatNombre(nbProduits)}</strong>
        <Espace />
        <Bouton variante="principal" disabled={!generable} onClick={() => void editer()}>
          <Icone nom="print" />
          Éditer la DRM
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
