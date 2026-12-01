// Écran construit sur le modèle de fiche mère du lot (ListeDesBonsDeLivraisonFiche.tsx) : aucune maquette Fiche contrat
// dans docs/maquettes ; champs et onglets de docs/origine/fiche_contrat.md (Champs).
import { useEffect, useState } from 'react';
import { contratGateway, type Contrat } from '../../../entities/contrat';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { apportFamilleGateway, type ApportFamille } from '../../../entities/apport-famille';
import { zoneViticoleGateway, type ZoneViticole } from '../../../entities/zone-viticole';
import { typevinGateway, type Typevin } from '../../../entities/typevin';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { apportsGateway, type Apports } from '../../../entities/apports';
import { apporttypeProduitZonevitiTypevinGateway, type ApporttypeProduitZonevitiTypevin } from '../../../entities/apporttype-produit-zoneviti-typevin';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import {
  Aide,
  Bouton,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CaseLibellee,
  Champ,
  Espace,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Liste,
  MenuDeroulant,
  Onglet,
  Onglets,
  Pile,
  Repli,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { Dialogue, Message, formatDate, formatDateHeure, formatNombre } from '../../../shared/ui';
import {
  TYPES_PRODUIT,
  TYPE_PRODUIT_VINS,
  calculerAlcoolPur,
  calculerMinMax,
  degreVolumeDepuisAlcool,
  recapitulatif,
  refusChampsObligatoires,
} from '../model/contrat';
import { lireNombre, texteNombre } from '../model/nombre';
import { codeDe, elementDuCode, parLibelle, texte, type ElementCode } from '../model/element-code';
import { ChampCode } from './ChampCode';
import './liste-des-transferts-d-apports.css';

/**
 * Écran d'origine Fiche contrat (Fiche contrat, modèle de fiche mère), lot L1 — Transferts et livraisons, ouvert par la
 * liste des contrats en dialogue (`ouvrir`), avec son mode (« Création », « Modif », « Visu ») et les identifiants
 * choisis (`sFiltre`, séparés par « | »).
 *
 * Onglets d'origine (ONG_Contrat) : Paramètres, Récapitulatifs, Observations, Apports (masqué en création,
 * RADAffiche_Local).
 * Calculs (model/contrat.ts) : calculer_MinMax, calculer_AlcoolPur, calculer_DegVolume_From_Alcool, report du souscrit
 * vers le souscrit initial en création (RepercuterSouscription), récapitulatif des apports (MAJ_OngletRecap).
 * Champs grisés (Gere_Affichage_Champ) : volume, degré et alcool pur selon la famille du type d'apport (CVOL, CDEG,
 * CALC), date limite de paiement selon le type (MODEECH = 1), tout en consultation ; type de vin seulement pour les vins.
 * Contrôle d'enregistrement (Controle_Fiche_Local l. 16-23) : apporteur, zone viticole, type d'apport, numéro de
 * contrat, type de produit, type de vin pour les vins — message de la cible « Champs obligatoires non saisis : … ».
 * Parcours (« Premier », « Précédent », « Suivant », « Dernier ») : les contrats choisis dans la liste ; sans choix
 * (création), tous les contrats, par identifiant (déduction, comme les autres fiches du lot).
 * Campagne d'un contrat créé : campagne en cours de la société (déduction : la liste ne montre que cette campagne).
 *
 * À reprendre :
 * - REQ_ProduitsAutorisesContrat et REQ_ApportDuContrat : SQL absents ; produits autorisés = lignes de
 *   APPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN du type d'apport, de la zone, du type de vin (s'il est choisi) et dont le produit
 *   est du type choisi ; apports = APPORTS du contrat (déductions).
 * - Site par défaut (`nIDSITES_DISTILLERIES_Defaut`) proposé en création et filtre des apports : variable dont
 *   l'origine n'est pas dans l'espace.
 * - « Imprimer » (RADImprime) : pas d'impression propre à la fiche ; l'origine affiche `Variables.sEnCoursDev`, texte
 *   absent de l'espace.
 * - « Modifier (Ctrl+M) » : [COM-R9], [COM-R10], [COM-R19] à [COM-R22] blocage de l'enregistrement du poste
 *   (Bloque_Enregistrement, bLitEnrEnCours) sans équivalent web ; la concurrence relève du serveur (DEC-26).
 * - « Fermer » sur une fiche modifiée : textes MsgConfirmeModification1/2 absents ; texte provisoire de l'équipe
 *   « Voulez-vous enregistrer les modifications : <titre de la fiche> ? » (DECISIONS.md).
 * - Contrôles des paramètres à l'ouverture ([COM-R3] à [COM-R5], [COM-R7]) : procédures du socle.
 */

type Valeurs = Record<string, string>;
type Mode = 'creation' | 'visu' | 'modif';
type TonMessage = 'info' | 'succes' | 'erreur';
type OngletFiche = 'parametres' | 'recap' | 'observations' | 'apports';

interface References {
  apporteurs: ElementCode[];
  zones: ElementCode[];
  typesVin: ElementCode[];
  types: ApportType[];
  familles: ApportFamille[];
  sites: SitesDistilleries[];
  produits: Produits[];
  autorises: ApporttypeProduitZonevitiTypevin[];
  apports: Apports[];
}

const REFERENCES_VIDES: References = { apporteurs: [], zones: [], typesVin: [], types: [], familles: [], sites: [], produits: [], autorises: [], apports: [] };
const TITRE = 'Fiche contrat';

function nombre(valeur: unknown): number {
  const saisi = texte(valeur).trim().replace(',', '.');
  const lu = Number(saisi === '' ? 0 : saisi);
  return Number.isFinite(lu) ? lu : 0;
}

function identifiant(valeur: unknown): number | null {
  const lu = nombre(valeur);
  return lu === 0 ? null : lu;
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function parIdentifiant(a: Contrat, b: Contrat): number {
  return (a.IDCONTRAT ?? 0) - (b.IDCONTRAT ?? 0);
}

function modeDe(recu: unknown): Mode {
  if (recu === 'Modif') return 'modif';
  if (recu === 'Visu') return 'visu';
  return 'creation';
}

/** Champs de la fiche depuis un contrat enregistré (liaisons de l'écran d'origine). */
function valeursDepuis(c: Contrat, refs: References): Valeurs {
  return {
    IDAPPORTEURS: texte(c.IDAPPORTEURS),
    CODE_APPORTEUR: codeDe(refs.apporteurs, texte(c.IDAPPORTEURS)),
    IDZONE_VITICOLE: texte(c.IDZONE_VITICOLE),
    CODE_ZONE: codeDe(refs.zones, texte(c.IDZONE_VITICOLE)),
    IDTYPEVIN: texte(c.IDTYPEVIN),
    CODE_TYPEVIN: codeDe(refs.typesVin, texte(c.IDTYPEVIN)),
    NUMC: texte(c.NUMC),
    DATEC: texte(c.DATEC).slice(0, 10),
    IDAPPORT_TYPE: texte(c.IDAPPORT_TYPE),
    TypeMLV: texte(c.TypeMLV),
    IDSITES_DISTILLERIES: texte(c.IDSITES_DISTILLERIES),
    // Décimaux servis en chaîne par l'API (« 10.500000 ») : saisis tels que lus (« 10.5 »).
    VOLS: texteNombre(c.VOLS),
    DEGS: texteNombre(c.DEGS),
    APS: texteNombre(c.APS),
    VOLSI: texteNombre(c.VOLSI),
    DEGSI: texteNombre(c.DEGSI),
    APSI: texteNombre(c.APSI),
    TRANCHE: texte(c.TRANCHE),
    AVANCE: String(c.AVANCE === true),
    APURE: String(c.APURE === true),
    APURECONF: String(c.APURECONF === true),
    DATEECHP: texte(c.DATEECHP).slice(0, 10),
    FLFACTURE: texte(c.FLFACTURE),
    FLAVANCE: texte(c.FLAVANCE),
    OBSERVATION: texte(c.OBSERVATION),
    FicheMere_DateMaj: formatDateHeure(c.DATEHEURE_MODIFICATION),
  };
}

/** Corps envoyé à l'enregistrement (mêmes noms que la ressource CONTRAT). */
function contratSaisi(v: Valeurs): Record<string, unknown> {
  return {
    IDAPPORTEURS: identifiant(v.IDAPPORTEURS),
    IDZONE_VITICOLE: identifiant(v.IDZONE_VITICOLE),
    IDTYPEVIN: identifiant(v.IDTYPEVIN),
    NUMC: nombre(v.NUMC),
    DATEC: v.DATEC || null,
    IDAPPORT_TYPE: identifiant(v.IDAPPORT_TYPE),
    TypeMLV: v.TypeMLV ?? '',
    IDSITES_DISTILLERIES: identifiant(v.IDSITES_DISTILLERIES),
    VOLS: nombre(v.VOLS),
    DEGS: nombre(v.DEGS),
    APS: nombre(v.APS),
    VOLSI: nombre(v.VOLSI),
    DEGSI: nombre(v.DEGSI),
    APSI: nombre(v.APSI),
    TRANCHE: v.TRANCHE ?? '',
    AVANCE: v.AVANCE === 'true',
    APURE: v.APURE === 'true',
    APURECONF: v.APURECONF === 'true',
    DATEECHP: v.DATEECHP || null,
    FLFACTURE: v.FLFACTURE ?? '',
    FLAVANCE: v.FLAVANCE ?? '',
    OBSERVATION: v.OBSERVATION ?? '',
  };
}

function apporteursCode(apporteurs: Apporteurs[]): ElementCode[] {
  return apporteurs.map((a) => ({ id: texte(a.IDAPPORTEURS), code: texte(a.CODE_APPORTEUR), libelle: texte(a.RAISON_SOCIALE) })).sort(parLibelle);
}

/** Apporteurs proposés : les actifs, plus ceux des contrats parcourus (déduction, comme la fiche bon de livraison). */
function apporteursProposes(apporteurs: Apporteurs[], contrats: Contrat[]): Apporteurs[] {
  const deContrats = new Set(contrats.map((c) => c.IDAPPORTEURS));
  return apporteurs.filter((a) => !a.EST_INACTIF || deContrats.has(a.IDAPPORTEURS));
}

function zonesCode(zones: ZoneViticole[]): ElementCode[] {
  return zones.map((z) => ({ id: texte(z.IDZONE_VITICOLE), code: texte(z.CODE), libelle: texte(z.LIBELLE) })).sort(parLibelle);
}

function typesVinCode(types: Typevin[]): ElementCode[] {
  return types.map((t) => ({ id: texte(t.IDTYPEVIN), code: texte(t.CODE), libelle: texte(t.LIBELLE) })).sort(parLibelle);
}

function libelle<T>(liste: T[], cle: keyof T, id: unknown, champ: keyof T): string {
  if (id === undefined || id === null) return '';
  return texte(liste.find((element) => element[cle] === id)?.[champ]);
}

interface PropsNombre {
  id: string;
  titre: string;
  valeur: string;
  desactive?: boolean;
  lecture?: boolean;
  onChange?: (valeur: string) => void;
}

function ChampNombre({ id, titre, valeur, desactive, lecture, onChange }: Readonly<PropsNombre>) {
  return (
    <Champ>
      <Libelle htmlFor={id}>{titre}</Libelle>
      <Saisie id={id} inputMode="decimal" disabled={desactive} readOnly={lecture} value={valeur} onChange={(event) => onChange?.(event.target.value)} />
    </Champ>
  );
}

export default function ListeDesContratsFiche() {
  const recues = useValeursDialogue();
  const idsRecus = texte(recues.ids)
    .split('|')
    .map((id) => Number(id))
    .filter((id) => Number.isFinite(id) && id > 0);
  const contratsPort = useGateway(contratGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const typesPort = useGateway(apportTypeGateway);
  const famillesPort = useGateway(apportFamilleGateway);
  const zonesPort = useGateway(zoneViticoleGateway);
  const typesVinPort = useGateway(typevinGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const produitsPort = useGateway(produitsGateway);
  const apportsPort = useGateway(apportsGateway);
  const autorisesPort = useGateway(apporttypeProduitZonevitiTypevinGateway);
  const societePort = useGateway(societeGateway);

  const [mode, setMode] = useState<Mode>(() => modeDe(recues.mode));
  const [values, setValues] = useState<Valeurs>({});
  const [contrats, setContrats] = useState<Contrat[]>([]);
  const [position, setPosition] = useState(0);
  const [courant, setCourant] = useState<Contrat | null>(null);
  const [refs, setRefs] = useState<References>(REFERENCES_VIDES);
  const [campagne, setCampagne] = useState<number | undefined>(undefined);
  const [onglet, setOnglet] = useState<OngletFiche>('parametres');
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<TonMessage>('erreur');
  const [modifie, setModifie] = useState(false);
  const [questionFermeture, setQuestionFermeture] = useState(false);

  function afficher(texteMessage: string, ton: TonMessage) {
    setTonMessage(ton);
    setMessage(texteMessage);
  }

  function afficherErreur(cause: unknown) {
    afficher(messageErreur(cause), 'erreur');
  }

  function selectionParcourue(lus: Contrat[]): Contrat[] {
    const tries = [...lus].sort(parIdentifiant);
    if (idsRecus.length === 0) return tries;
    return tries.filter((c) => idsRecus.includes(c.IDCONTRAT ?? 0));
  }

  // Ouverture (gclFiche:Initialisation, RADAffiche_Local) : listes de la fiche, contrats parcourus, premier affiché.
  useEffect(() => {
    Promise.all([
      contratsPort.list(),
      apporteursPort.list(),
      zonesPort.list(),
      typesVinPort.list(),
      typesPort.list(),
      famillesPort.list(),
      sitesPort.list(),
      produitsPort.list(),
      autorisesPort.list(),
      apportsPort.list(),
    ])
      .then(([lus, apporteurs, zones, typesVin, types, familles, sites, produits, autorises, apports]) => {
        const lues: References = {
          apporteurs: apporteursCode(apporteursProposes(apporteurs, lus)),
          zones: zonesCode(zones),
          typesVin: typesVinCode(typesVin),
          // Déclarations globales : CMB_IDAPPORT_TYPE chargée sur APPORT_TYPE.SANSCONTRAT = 0.
          types: types.filter((t) => !t.SANSCONTRAT),
          familles,
          sites,
          produits,
          autorises,
          apports,
        };
        const parcourus = selectionParcourue(lus);
        setRefs(lues);
        setContrats(parcourus);
        if (mode !== 'creation' && parcourus.length > 0) afficherContrat(parcourus[0], 1, mode, lues);
      })
      .catch(afficherErreur);
    societePort
      .list()
      .then((societes) => setCampagne(societes[0]?.CampagneEnCours))
      .catch(afficherErreur);
  }, []);

  function afficherContrat(contrat: Contrat, rang: number, modeSuivant: Mode, lues: References = refs) {
    setCourant(contrat);
    setPosition(rang);
    setMode(modeSuivant);
    setModifie(false);
    setValues(valeursDepuis(contrat, lues));
  }

  function allerA(rang: number) {
    if (contrats.length === 0) return;
    const borne = Math.min(Math.max(rang, 1), contrats.length);
    afficherContrat(contrats[borne - 1], borne, mode === 'modif' ? 'modif' : 'visu');
  }

  function poser(maj: Valeurs) {
    setModifie(true);
    setValues((current) => ({ ...current, ...maj }));
  }

  const change = (name: string, value: string) => poser({ [name]: value });

  /** RepercuterSouscription : en création, le souscrit est reporté dans le souscrit initial. */
  function avecInitial(maj: Valeurs): Valeurs {
    if (mode !== 'creation') return maj;
    const suivant = { ...values, ...maj };
    return { ...maj, VOLSI: suivant.VOLS ?? '', DEGSI: suivant.DEGS ?? '', APSI: suivant.APS ?? '' };
  }

  /** Volume souscrit / Degré souscrit › À chaque modification : calculer_AlcoolPur, calculer_MinMax, RepercuterSouscription. */
  function changerVolumeOuDegre(champ: 'VOLS' | 'DEGS', valeur: string) {
    const suivant = { ...values, [champ]: valeur };
    poser(avecInitial({ [champ]: valeur, APS: String(calculerAlcoolPur(nombre(suivant.DEGS), nombre(suivant.VOLS))) }));
  }

  /** Alcool pur souscrit › À chaque modification : calculer_DegVolume_From_Alcool, calculer_MinMax, RepercuterSouscription. */
  function changerAlcool(valeur: string) {
    const recalcule = degreVolumeDepuisAlcool(nombre(values.VOLS), nombre(values.DEGS), nombre(valeur));
    const maj: Valeurs = recalcule ? { APS: valeur, VOLS: String(recalcule.volume), DEGS: String(recalcule.degre) } : { APS: valeur };
    poser(avecInitial(maj));
  }

  /** Volume souscrit initial / Degré souscrit initial › À chaque modification : Alcool pur souscrit initial = Arrondi(Degré souscrit initial × Volume souscrit initial / 100, 4). */
  function changerInitial(champ: 'VOLSI' | 'DEGSI', valeur: string) {
    const suivant = { ...values, [champ]: valeur };
    poser({ [champ]: valeur, APSI: String(calculerAlcoolPur(nombre(suivant.DEGSI), nombre(suivant.VOLSI))) });
  }

  /** Alcool pur souscrit initial › À chaque modification : volume et degré initiaux recalculés depuis l'alcool pur initial. */
  function changerAlcoolInitial(valeur: string) {
    const recalcule = degreVolumeDepuisAlcool(nombre(values.VOLSI), nombre(values.DEGSI), nombre(valeur));
    poser(recalcule ? { APSI: valeur, VOLSI: String(recalcule.volume), DEGSI: String(recalcule.degre) } : { APSI: valeur });
  }

  function sortieCode(liste: ElementCode[], champCode: string, champId: string) {
    const trouve = elementDuCode(liste, values[champCode] ?? '');
    setValues((current) => ({ ...current, [champId]: trouve?.id ?? '', [champCode]: trouve ? trouve.code : (current[champCode] ?? '') }));
  }

  function choisirElement(liste: ElementCode[], champCode: string, champId: string, id: string) {
    poser({ [champId]: id, [champCode]: codeDe(liste, id) });
  }

  /** Enregistrement (gclFiche:Validation, après Controle_Fiche_Local). */
  async function enregistrer(): Promise<Contrat | undefined> {
    const refus = refusChampsObligatoires(values);
    if (refus !== undefined) {
      afficher(refus, 'erreur');
      return undefined;
    }
    const saisie = contratSaisi(values);
    const id = mode === 'creation' ? undefined : courant?.IDCONTRAT;
    if (id === undefined) return contratsPort.create({ ...saisie, VOLE: 0, ...(campagne === undefined ? {} : { CAMPAGNE: campagne }) });
    return contratsPort.update(String(id), saisie);
  }

  async function okF5() {
    setMessage('');
    try {
      if ((await enregistrer()) === undefined) return;
      afficher('Enregistré.', 'succes');
      fermer(true);
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  /** Validation_Creation_Cascade : enregistrement, puis une nouvelle fiche vide en création. */
  async function nouveauIns() {
    setMessage('');
    try {
      if ((await enregistrer()) === undefined) return;
      afficher('Enregistré.', 'succes');
      contratsPort
        .list()
        .then((lus) => setContrats(selectionParcourue(lus)))
        .catch(afficherErreur);
      setCourant(null);
      setPosition(0);
      setMode('creation');
      setModifie(false);
      setOnglet('parametres');
      setValues({});
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  /** Annulation : sans modification, ou en consultation, la fiche se ferme ; sinon question à trois choix. */
  function fermerAction() {
    if (mode !== 'visu' && modifie) {
      setQuestionFermeture(true);
      return;
    }
    fermer();
  }

  function modifierCtrlM() {
    if (position > 0 && courant) setMode('modif');
  }

  function imprimer() {
    // À reprendre : RADImprime sans impression propre à la fiche ; texte `Variables.sEnCoursDev` absent de l'espace.
  }

  const visu = mode === 'visu';
  const type = refs.types.find((t) => texte(t.IDAPPORT_TYPE) === values.IDAPPORT_TYPE);
  const famille = type ? refs.familles.find((f) => f.IDAPPORT_FAMILLE === type.IDAPPORT_FAMILLE) : undefined;
  const bornes = calculerMinMax(type, nombre(values.VOLS), nombre(values.DEGS), nombre(values.APS));
  const apportsDuContrat = courant ? refs.apports.filter((a) => a.IDCONTRAT !== undefined && a.IDCONTRAT === courant.IDCONTRAT) : [];
  const recap = recapitulatif(mode === 'creation' ? [] : apportsDuContrat, nombre(values.VOLS), nombre(values.APS));
  const produitDuType = (idProduit: number | undefined) => refs.produits.find((p) => p.IDPRODUITS === idProduit)?.TypeMLV === values.TypeMLV;
  const autorises = refs.autorises.filter(
    (l) =>
      texte(l.IDAPPORT_TYPE) === values.IDAPPORT_TYPE &&
      texte(l.IDZONE_VITICOLE) === values.IDZONE_VITICOLE &&
      (nombre(values.IDTYPEVIN) <= 0 || texte(l.IDTYPEVIN) === values.IDTYPEVIN) &&
      produitDuType(l.IDPRODUITS),
  );
  const typeVinGrise = visu || (mode === 'creation' && values.TypeMLV !== TYPE_PRODUIT_VINS);
  const apporteur = refs.apporteurs.find((a) => a.id === values.IDAPPORTEURS);
  const titreCartouche = values.NUMC ? `Contrat n° ${values.NUMC}` : 'Nouveau contrat';
  const cartouche = [apporteur?.libelle, type?.LIBELLE, TYPES_PRODUIT.find((t) => t.code === values.TypeMLV)?.libelle].filter(Boolean);
  const debutSelection = position <= 1;
  const finSelection = position === 0 ? false : position >= contrats.length;

  return (
    <Dialogue titre={TITRE} onFermer={() => fermerAction()} actions={null}>
      <div data-page="liste-des-contrats-fiche">
        <Pile aria-labelledby="t-fiche-contrat">
          <div className="card card--accent">
            <CarteEnTete>
              <h2 className="card__title" id="t-fiche-contrat">
                {titreCartouche}
              </h2>
            </CarteEnTete>
            <CarteSousTitre>{cartouche.join(' · ')}</CarteSousTitre>
          </div>
          <section className="card" aria-labelledby="t-saisie-contrat">
            <CarteEnTete>
              <h3 className="card__title" id="t-saisie-contrat">
                {TITRE}
              </h3>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                <Bouton variante="fantome" taille="petit" disabled={position > 0 && debutSelection} onClick={() => allerA(1)}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" disabled={position > 0 && debutSelection} onClick={() => allerA(position - 1)}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" disabled={finSelection} onClick={() => allerA(position + 1)}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" disabled={finSelection} onClick={() => allerA(contrats.length)}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <Onglets role="tablist" aria-label="Volets de la fiche contrat">
              <Onglet role="tab" aria-selected={onglet === 'parametres'} onClick={() => setOnglet('parametres')}>
                Paramètres
              </Onglet>
              <Onglet role="tab" aria-selected={onglet === 'recap'} onClick={() => setOnglet('recap')}>
                Récapitulatifs
              </Onglet>
              <Onglet role="tab" aria-selected={onglet === 'observations'} onClick={() => setOnglet('observations')}>
                Observations
              </Onglet>
              {mode !== 'creation' && (
                <Onglet role="tab" aria-selected={onglet === 'apports'} onClick={() => setOnglet('apports')}>
                  Apports
                </Onglet>
              )}
            </Onglets>
            {onglet === 'parametres' && (
              <>
                <Aide>Les champs marqués * sont obligatoires.</Aide>
                <GrilleFormulaire>
                  <ChampCode
                    id="fc-apporteur"
                    titre="Apporteur"
                    liste={refs.apporteurs}
                    code={values.CODE_APPORTEUR ?? ''}
                    valeur={values.IDAPPORTEURS ?? ''}
                    desactive={visu}
                    onCode={(code) => change('CODE_APPORTEUR', code)}
                    onSortieCode={() => sortieCode(refs.apporteurs, 'CODE_APPORTEUR', 'IDAPPORTEURS')}
                    onChoix={(id) => choisirElement(refs.apporteurs, 'CODE_APPORTEUR', 'IDAPPORTEURS', id)}
                  />
                  <ChampCode
                    id="fc-zone"
                    titre="Zone viticole"
                    liste={refs.zones}
                    code={values.CODE_ZONE ?? ''}
                    valeur={values.IDZONE_VITICOLE ?? ''}
                    desactive={visu}
                    onCode={(code) => change('CODE_ZONE', code)}
                    onSortieCode={() => sortieCode(refs.zones, 'CODE_ZONE', 'IDZONE_VITICOLE')}
                    onChoix={(id) => choisirElement(refs.zones, 'CODE_ZONE', 'IDZONE_VITICOLE', id)}
                  />
                  <Champ>
                    <Libelle obligatoire htmlFor="fc-type-apport">
                      Type d'apport
                    </Libelle>
                    <Liste id="fc-type-apport" aria-required="true" disabled={visu} value={values.IDAPPORT_TYPE ?? ''} onChange={(event) => change('IDAPPORT_TYPE', event.target.value)}>
                      <option value="">—</option>
                      {refs.types.map((t) => (
                        <option key={texte(t.IDAPPORT_TYPE)} value={texte(t.IDAPPORT_TYPE)}>
                          {texte(t.LIBELLE)}
                        </option>
                      ))}
                    </Liste>
                  </Champ>
                  <Champ>
                    <Libelle obligatoire htmlFor="fc-type-produit">
                      Type de produit
                    </Libelle>
                    <Liste id="fc-type-produit" aria-required="true" disabled={visu} value={values.TypeMLV ?? ''} onChange={(event) => change('TypeMLV', event.target.value)}>
                      <option value="">—</option>
                      {TYPES_PRODUIT.map((t) => (
                        <option key={t.code} value={t.code}>
                          {`${t.code} · ${t.libelle}`}
                        </option>
                      ))}
                    </Liste>
                  </Champ>
                  <ChampCode
                    id="fc-typevin"
                    titre="Type de vin"
                    liste={refs.typesVin}
                    code={values.CODE_TYPEVIN ?? ''}
                    valeur={values.IDTYPEVIN ?? ''}
                    desactive={typeVinGrise}
                    onCode={(code) => change('CODE_TYPEVIN', code)}
                    onSortieCode={() => sortieCode(refs.typesVin, 'CODE_TYPEVIN', 'IDTYPEVIN')}
                    onChoix={(id) => choisirElement(refs.typesVin, 'CODE_TYPEVIN', 'IDTYPEVIN', id)}
                  />
                  <Champ>
                    <Libelle obligatoire htmlFor="fc-numc">
                      Numéro de contrat
                    </Libelle>
                    <Saisie id="fc-numc" inputMode="numeric" aria-required="true" disabled={visu} value={values.NUMC ?? ''} onChange={(event) => change('NUMC', event.target.value)} />
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="fc-datec">Date d'agrément</Libelle>
                    <Saisie id="fc-datec" type="date" disabled={visu} value={values.DATEC ?? ''} onChange={(event) => change('DATEC', event.target.value)} />
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="fc-site">Site</Libelle>
                    <Liste id="fc-site" disabled={visu} value={values.IDSITES_DISTILLERIES ?? ''} onChange={(event) => change('IDSITES_DISTILLERIES', event.target.value)}>
                      <option value="">—</option>
                      {refs.sites.map((s) => (
                        <option key={texte(s.IDSITES_DISTILLERIES)} value={texte(s.IDSITES_DISTILLERIES)}>
                          {texte(s.LIBELLE)}
                        </option>
                      ))}
                    </Liste>
                  </Champ>
                  <Champ>
                    <Libelle htmlFor="fc-tranche">Tranche</Libelle>
                    <Saisie id="fc-tranche" maxLength={10} disabled={visu} value={values.TRANCHE ?? ''} onChange={(event) => change('TRANCHE', event.target.value)} />
                  </Champ>
                  <div className="form-section">Souscrit</div>
                  <ChampNombre id="fc-vols" titre="Volume souscrit" valeur={values.VOLS ?? ''} desactive={visu || famille?.CVOL !== true} onChange={(v) => changerVolumeOuDegre('VOLS', v)} />
                  <ChampNombre id="fc-degs" titre="Degré souscrit" valeur={values.DEGS ?? ''} desactive={visu || famille?.CDEG !== true} onChange={(v) => changerVolumeOuDegre('DEGS', v)} />
                  <ChampNombre id="fc-aps" titre="Alcool pur souscrit" valeur={values.APS ?? ''} desactive={visu || famille?.CALC !== true} onChange={changerAlcool} />
                  <div className="form-section">Souscrit initial</div>
                  <ChampNombre id="fc-volsi" titre="Volume souscrit initial" valeur={values.VOLSI ?? ''} desactive={visu || famille?.CVOL !== true} onChange={(v) => changerInitial('VOLSI', v)} />
                  <ChampNombre id="fc-degsi" titre="Degré souscrit initial" valeur={values.DEGSI ?? ''} desactive={visu || famille?.CDEG !== true} onChange={(v) => changerInitial('DEGSI', v)} />
                  <ChampNombre id="fc-apsi" titre="Alcool pur souscrit initial" valeur={values.APSI ?? ''} desactive={visu || famille?.CALC !== true} onChange={changerAlcoolInitial} />
                  <div className="form-section">Minimum et maximum</div>
                  <ChampNombre id="fc-volmin" titre="Volume minimum" valeur={formatNombre(bornes.volMin)} lecture />
                  <ChampNombre id="fc-volmax" titre="Volume maximum" valeur={formatNombre(bornes.volMax)} lecture />
                  <ChampNombre id="fc-degmin" titre="Degré minimum" valeur={formatNombre(bornes.degMin)} lecture />
                  <ChampNombre id="fc-degmax" titre="Degré maximum" valeur={formatNombre(bornes.degMax)} lecture />
                  <ChampNombre id="fc-apmin" titre="Alcool pur minimum" valeur={formatNombre(bornes.apMin)} lecture />
                  <ChampNombre id="fc-apmax" titre="Alcool pur maximum" valeur={formatNombre(bornes.apMax)} lecture />
                </GrilleFormulaire>
                <ZoneTableau>
                  <Tableau>
                    <caption>Produits autorisés</caption>
                    <thead>
                      <tr>
                        <th scope="col">Zone</th>
                        <th scope="col">Type Vin</th>
                        <th scope="col">Produit</th>
                        <th scope="col" className="table__num">
                          D°max.
                        </th>
                        <th scope="col" className="table__num">
                          D° Min.
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {autorises.map((l) => (
                        <tr key={texte(l.IDAPPORTTYPE_PRODUIT_ZONEVITI_TYPEVIN)}>
                          <td>{refs.zones.find((z) => z.id === texte(l.IDZONE_VITICOLE))?.libelle ?? ''}</td>
                          <td>{refs.typesVin.find((t) => t.id === texte(l.IDTYPEVIN))?.libelle ?? ''}</td>
                          <td>{libelle(refs.produits, 'IDPRODUITS', l.IDPRODUITS, 'LIBELLE')}</td>
                          <td className="table__num">{formatNombre(lireNombre(l.DEGMAXI))}</td>
                          <td className="table__num">{formatNombre(lireNombre(l.DEGMINI))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </Tableau>
                </ZoneTableau>
                {autorises.length === 0 && <Vide>Aucun produit autorisé pour ce type d'apport, cette zone et ce type de produit.</Vide>}
              </>
            )}
            {onglet === 'recap' && (
              <GrilleFormulaire>
                <CaseLibellee libelle="Avance" disabled={visu} checked={values.AVANCE === 'true'} onChange={(event) => change('AVANCE', String(event.target.checked))} />
                <CaseLibellee libelle="Apuré" disabled={visu} checked={values.APURE === 'true'} onChange={(event) => change('APURE', String(event.target.checked))} />
                <CaseLibellee libelle="Apuration confirmée" disabled={visu} checked={values.APURECONF === 'true'} onChange={(event) => change('APURECONF', String(event.target.checked))} />
                <Champ>
                  <Libelle htmlFor="fc-dateechp">Date limite de paiement</Libelle>
                  <Saisie id="fc-dateechp" type="date" disabled={visu || nombre(type?.MODEECH) !== 1} value={values.DATEECHP ?? ''} onChange={(event) => change('DATEECHP', event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="fc-flfacture">N° de la facture (solde)</Libelle>
                  <Saisie id="fc-flfacture" maxLength={8} disabled={visu} value={values.FLFACTURE ?? ''} onChange={(event) => change('FLFACTURE', event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="fc-flavance">N° de la facture (Avance)</Libelle>
                  <Saisie id="fc-flavance" maxLength={8} disabled={visu} value={values.FLAVANCE ?? ''} onChange={(event) => change('FLAVANCE', event.target.value)} />
                </Champ>
                <div className="form-section">{`${recap.nombre} Apport(s) :`}</div>
                <ChampNombre id="fc-volapport" titre="Volume apporté" valeur={formatNombre(recap.volumeApporte)} lecture />
                <ChampNombre id="fc-degapport" titre="Degré des apports" valeur={formatNombre(recap.degre)} lecture />
                <ChampNombre id="fc-apapport" titre="Alcool pur apporté" valeur={formatNombre(recap.alcoolApporte)} lecture />
                <ChampNombre id="fc-volreste" titre="Volume restant à apporter" valeur={formatNombre(recap.volumeReste)} lecture />
                <ChampNombre id="fc-apreste" titre="Alcool pur restant à apporter" valeur={formatNombre(recap.alcoolReste)} lecture />
                <ChampNombre id="fc-premier" titre="Date du premier apport" valeur={formatDate(recap.premier)} lecture />
                <ChampNombre id="fc-dernier" titre="Date du dernier apport" valeur={formatDate(recap.dernier)} lecture />
              </GrilleFormulaire>
            )}
            {onglet === 'observations' && (
              <Champ pleineLargeur>
                <Libelle htmlFor="fc-observation">Observation</Libelle>
                <ZoneTexte id="fc-observation" rows={6} disabled={visu} value={values.OBSERVATION ?? ''} onChange={(event) => change('OBSERVATION', event.target.value)} />
              </Champ>
            )}
            {onglet === 'apports' && (
              <ZoneTableau>
                <Tableau>
                  <caption>Apports du contrat</caption>
                  <thead>
                    <tr>
                      <th scope="col">Numéro d'apport</th>
                      <th scope="col">Date</th>
                      <th scope="col">Type vin</th>
                      <th scope="col">Zone</th>
                      <th scope="col">Produit</th>
                      <th scope="col" className="table__num">
                        Poids Net
                      </th>
                      <th scope="col" className="table__num">
                        Volume récolté
                      </th>
                      <th scope="col" className="table__num">
                        Degré
                      </th>
                      <th scope="col" className="table__num">
                        Alcool
                      </th>
                      <th scope="col">Annulé</th>
                      <th scope="col">Analysé</th>
                      <th scope="col">Site</th>
                    </tr>
                  </thead>
                  <tbody>
                    {apportsDuContrat.map((a) => (
                      <tr key={texte(a.IDAPPORTS)}>
                        <td>{texte(a.NUM_APPORT)}</td>
                        <td>{formatDate(a.DATE)}</td>
                        <td>{refs.typesVin.find((t) => t.id === texte(a.IDTYPEVIN))?.libelle ?? ''}</td>
                        <td>{refs.zones.find((z) => z.id === texte(a.IDZONE_VITICOLE))?.libelle ?? ''}</td>
                        <td>{libelle(refs.produits, 'IDPRODUITS', a.IDPRODUITS, 'LIBELLE')}</td>
                        <td className="table__num">{formatNombre(lireNombre(a.POIDSNET))}</td>
                        <td className="table__num">{formatNombre(lireNombre(a.VOLUME))}</td>
                        <td className="table__num">{formatNombre(lireNombre(a.DEGRE))}</td>
                        <td className="table__num">{formatNombre(lireNombre(a.ALCP))}</td>
                        <td>{a.FLAGAPPORTANNULE ? 'Oui' : 'Non'}</td>
                        <td>{a.FLAGANALYSE ? 'Oui' : 'Non'}</td>
                        <td>{libelle(refs.sites, 'IDSITES_DISTILLERIES', a.IDSITES_DISTILLERIES, 'LIBELLE')}</td>
                      </tr>
                    ))}
                  </tbody>
                </Tableau>
              </ZoneTableau>
            )}
            <CartePied>
              <Bouton variante="principal" aria-keyshortcuts="F5" disabled={visu} onClick={() => void okF5()}>
                <Icone nom="check" />
                OK (F5)
              </Bouton>
              <Bouton aria-keyshortcuts="Control+M" onClick={() => modifierCtrlM()}>
                <Icone nom="edit" />
                Modifier (Ctrl+M)
              </Bouton>
              <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
                <Icone nom="plus" />
                Nouveau (Ins.)
              </Bouton>
              <Espace />
              {/* La liste dépliée reste dans le flux (liste-des-transferts-d-apports.css) : elle ne recouvre rien. */}
              <MenuDeroulant libelle="Plus d'actions" open className="module-menu">
                <Bouton onClick={() => imprimer()}>
                  <Icone nom="print" />
                  Imprimer
                </Bouton>
              </MenuDeroulant>
              <Bouton onClick={() => fermerAction()}>
                <Icone nom="x" />
                Fermer
              </Bouton>
            </CartePied>
            <Message texte={message} ton={tonMessage} />
            <Repli titre="Données techniques">
              <Champ>
                <Libelle htmlFor="fc-datemaj">Date de mise à jour</Libelle>
                <Saisie id="fc-datemaj" readOnly value={values.FicheMere_DateMaj ?? ''} />
              </Champ>
            </Repli>
          </section>
        </Pile>
        {questionFermeture && (
          <Dialogue
            titre={`Voulez-vous enregistrer les modifications : ${TITRE} ?`}
            icone="i-alert"
            ton="warning"
            onFermer={() => setQuestionFermeture(false)}
            actions={
              <>
                <Bouton
                  variante="principal"
                  onClick={() => {
                    setQuestionFermeture(false);
                    void okF5();
                  }}
                >
                  Valider
                </Bouton>
                <Bouton
                  onClick={() => {
                    setQuestionFermeture(false);
                    setModifie(false);
                    fermer();
                  }}
                >
                  Ne pas valider
                </Bouton>
                <Bouton onClick={() => setQuestionFermeture(false)}>Retourner sur la fiche</Bouton>
              </>
            }
          />
        )}
      </div>
    </Dialogue>
  );
}
