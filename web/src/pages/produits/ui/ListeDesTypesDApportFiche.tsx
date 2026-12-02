import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { apportFamilleGateway, type ApportFamille } from '../../../entities/apport-famille';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { apporttypeProduitZonevitiTypevinGateway, type LigneComposition, type ProduitPropose } from '../../../entities/apporttype-produit-zoneviti-typevin';
import { typevinGateway, type Typevin } from '../../../entities/typevin';
import { zoneViticoleGateway, type ZoneViticole } from '../../../entities/zone-viticole';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useValeursDialogue } from '../../../shared/router';
import {
  Aide,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  CaseLibellee,
  Champ,
  Choix,
  Espace,
  Grille,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Liste,
  Repli,
  Saisie,
  SectionFormulaire,
  Tableau,
  Vide,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, QuestionOuiNon, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  ANNEES_CAMPAGNE,
  BASES_APPORT,
  CHAMPS_OBLIGATOIRES_TYPE_APPORT,
  DETAIL_PRODUIT_NON_VIN,
  LIGNE_COMPOSITION_EXISTE,
  MODES_ECHEANCE,
  QUESTION_ENLEVER_LIGNE,
  QUESTION_PRODUIT_NON_VIN,
  TITRE_AJOUT_LIGNE,
  TITRE_IMPORT_COMPOSITION,
  TITRE_MODIFICATION_LIGNE,
  cleDe,
  dateEditable,
  decimalEditable,
  decimalSaisi,
  degreSaisi,
  demandeProduitNonVin,
  estQuestionProduitNonVin,
  ficheTypeApportIncorrecte,
  idTypeApport,
  libelleProduitPropose,
  liaison,
  rangBorne,
  rangMemeCle,
  valeursSelection,
  type ChoixTypeApport,
  type CleComposition,
  type ModeTypeApport,
} from '../model/types-apport';

/**
 * Fiche type d'apport (dialogue `liste-des-types-d-apport-fiche`, fiche d'origine sur le modèle de fiche), lot L14 —
 * Produits. Ouverte par la liste avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées. Le type
 * d'apport se lit et s'écrit par le port apport-type ; sa composition en produits par le port
 * apporttype-produit-zoneviti-typevin (`composition`, `produits-proposes`, `enregistrer-composition`, CONTRAT-LOT.md).
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, paramètres d'affichage [COM-R3] à [COM-R7]) :
 *   services du socle (DEC-13).
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * - [COM-R111] maSelection:Selectionner : ouverture du dialogue de sélection (lot L20).
 * À reprendre :
 * - Code de la classe de fiche (premier, precedent, suivant, dernier, Validation_Creation_Cascade, Annulation) :
 *   absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications
 *   (MsgAbandonAjout, MsgAbandonModification) : textes absents des documents ; la fiche change ou se ferme sans
 *   enregistrer.
 * - RADImprime : le modèle affiche Variables.sEnCoursDev, texte absent des documents : rien n'est affiché.
 * - Libellé du choix « aucun » des listes Type de vin et Zone (Variables.sAucun) : texte absent des documents, « — ».
 * - Dialogue `selection` (lot L20) : il ne lit pas encore les listes transmises et ne rend aucune valeur ; la fiche lui
 *   passe `{ titre, listes }` et attend en retour les valeurs choisies, dans l'ordre des listes.
 * - Raccourcis clavier F5, Ctrl+M, Inser annoncés (`aria-keyshortcuts`), non branchés.
 */

type Ton = 'info' | 'succes' | 'erreur';

const FICHE = 'liste-des-types-d-apport-fiche';
const RETOUR = '#/liste-des-types-d-apport';

const MESSAGES_FICHE: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_TYPE_APPORT, contexte: 'OK (F5), Nouveau (Ins.) · champ obligatoire vide' },
  { nature: 'Information', texte: LIGNE_COMPOSITION_EXISTE, contexte: 'Ajouter · même type de vin, produit et zone' },
];

const MESSAGES_COMPOSITION: MessageDocumente[] = [
  { nature: 'Question', texte: `${QUESTION_PRODUIT_NON_VIN} ${DETAIL_PRODUIT_NON_VIN}`, contexte: 'Ajouter, OK (F5) · produit choisi d\'un autre type que vin' },
  { nature: 'Question', texte: QUESTION_ENLEVER_LIGNE, contexte: 'Enlever · la ligne n\'est retirée qu\'après « Oui »' },
];

/** Saisies du type d'apport, en texte (cases à part). */
interface SaisiesType {
  CODE: string;
  LIBELLE: string;
  IDAPPORT_FAMILLE: string;
  REGL: string;
  TVP: string;
  TVM: string;
  TDP: string;
  TCLIENTX: string;
  TAP: string;
  TAM: string;
  APPORTPERIODEDEBUT: string;
  APPORTPERIODEFIN: string;
  APPORTANNEEDEBUT: string;
  APPORTANNEEFIN: string;
  MODEECH: string;
  DTECH: string;
  BPDAPP: string;
  NBRMOIS: string;
  NBRJOURS: string;
  TAUXR: string;
  TAUXP: string;
  OBSERVATION: string;
  CodeFrAgriMer: string;
  CodeFrAgriMerTypeVin: string;
  SANSCONTRAT: boolean;
}

type ChampTexte = Exclude<keyof SaisiesType, 'SANSCONTRAT'>;

const VIDE: SaisiesType = {
  CODE: '',
  LIBELLE: '',
  IDAPPORT_FAMILLE: '',
  REGL: '',
  TVP: '',
  TVM: '',
  TDP: '',
  TCLIENTX: '',
  TAP: '',
  TAM: '',
  APPORTPERIODEDEBUT: '',
  APPORTPERIODEFIN: '',
  APPORTANNEEDEBUT: '',
  APPORTANNEEFIN: '',
  MODEECH: '',
  DTECH: '',
  BPDAPP: '',
  NBRMOIS: '',
  NBRJOURS: '',
  TAUXR: '',
  TAUXP: '',
  OBSERVATION: '',
  CodeFrAgriMer: '',
  CodeFrAgriMerTypeVin: '',
  SANSCONTRAT: false,
};

/** Ligne de la grille de composition, en cours de saisie. */
interface LigneGrille extends CleComposition {
  DEGMINI: string;
  DEGMAXI: string;
  DEGOBL: boolean;
}

/** Option d'une liste : identifiant (0 = aucun) et libellé. */
interface OptionId {
  valeur: number;
  libelle: string;
}

/** Question en cours : produit non vin, retrait d'une ligne, ou question du serveur à l'enregistrement. */
type QuestionFiche =
  | { nature: 'nonVin'; cle: CleComposition; depart: number }
  | { nature: 'enlever'; rang: number }
  | { nature: 'serveur'; id: number; suite: Suite; avant: ModeTypeApport };

/** Suite d'un enregistrement réussi : « OK (F5) » ou « Nouveau (Ins.) ». */
type Suite = 'ok' | 'nouveau';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function entierTexte(valeur: unknown): string {
  const lu = texte(valeur);
  return lu === '0' ? '' : lu;
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function saisiesDe(fiche: ApportType | undefined): SaisiesType {
  if (!fiche) return VIDE;
  return {
    CODE: texte(fiche.CODE),
    LIBELLE: texte(fiche.LIBELLE),
    IDAPPORT_FAMILLE: entierTexte(fiche.IDAPPORT_FAMILLE),
    REGL: texte(fiche.REGL),
    TVP: decimalEditable(fiche.TVP),
    TVM: decimalEditable(fiche.TVM),
    TDP: decimalEditable(fiche.TDP),
    TCLIENTX: decimalEditable(fiche.TCLIENTX),
    TAP: decimalEditable(fiche.TAP),
    TAM: decimalEditable(fiche.TAM),
    APPORTPERIODEDEBUT: dateEditable(fiche.APPORTPERIODEDEBUT),
    APPORTPERIODEFIN: dateEditable(fiche.APPORTPERIODEFIN),
    APPORTANNEEDEBUT: entierTexte(fiche.APPORTANNEEDEBUT),
    APPORTANNEEFIN: entierTexte(fiche.APPORTANNEEFIN),
    MODEECH: entierTexte(fiche.MODEECH),
    DTECH: dateEditable(fiche.DTECH),
    BPDAPP: entierTexte(fiche.BPDAPP),
    NBRMOIS: texte(fiche.NBRMOIS),
    NBRJOURS: texte(fiche.NBRJOURS),
    TAUXR: decimalEditable(fiche.TAUXR),
    TAUXP: decimalEditable(fiche.TAUXP),
    OBSERVATION: texte(fiche.OBSERVATION),
    CodeFrAgriMer: texte(fiche.CodeFrAgriMer),
    CodeFrAgriMerTypeVin: texte(fiche.CodeFrAgriMerTypeVin),
    SANSCONTRAT: fiche.SANSCONTRAT === true,
  };
}

/** Corps écrit dans APPORT_TYPE (ressource /apport_type). */
function corpsDe(saisies: SaisiesType): Record<string, unknown> {
  return {
    CODE: saisies.CODE.trim(),
    LIBELLE: saisies.LIBELLE.trim(),
    IDAPPORT_FAMILLE: liaison(saisies.IDAPPORT_FAMILLE),
    REGL: saisies.REGL,
    SANSCONTRAT: saisies.SANSCONTRAT,
    TVP: decimalSaisi(saisies.TVP),
    TVM: decimalSaisi(saisies.TVM),
    TDP: decimalSaisi(saisies.TDP),
    TCLIENTX: decimalSaisi(saisies.TCLIENTX),
    TAP: decimalSaisi(saisies.TAP),
    TAM: decimalSaisi(saisies.TAM),
    APPORTPERIODEDEBUT: saisies.APPORTPERIODEDEBUT || null,
    APPORTPERIODEFIN: saisies.APPORTPERIODEFIN || null,
    APPORTANNEEDEBUT: liaison(saisies.APPORTANNEEDEBUT),
    APPORTANNEEFIN: liaison(saisies.APPORTANNEEFIN),
    MODEECH: liaison(saisies.MODEECH),
    DTECH: saisies.DTECH || null,
    BPDAPP: liaison(saisies.BPDAPP),
    NBRMOIS: decimalSaisi(saisies.NBRMOIS),
    NBRJOURS: decimalSaisi(saisies.NBRJOURS),
    TAUXR: decimalSaisi(saisies.TAUXR),
    TAUXP: decimalSaisi(saisies.TAUXP),
    OBSERVATION: saisies.OBSERVATION,
    CodeFrAgriMer: saisies.CodeFrAgriMer.trim(),
    CodeFrAgriMerTypeVin: saisies.CodeFrAgriMerTypeVin.trim(),
  };
}

function ligneGrilleDe(ligne: LigneComposition): LigneGrille {
  return { ...cleDe(ligne), DEGMINI: decimalEditable(ligne.DEGMINI), DEGMAXI: decimalEditable(ligne.DEGMAXI), DEGOBL: ligne.DEGOBL === true };
}

function sousTitre(mode: ModeTypeApport, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** Options triées par libellé, précédées du choix « aucun » (0). */
function optionsAvecAucun(lignes: ReadonlyArray<{ id: unknown; libelle: unknown }>): OptionId[] {
  const options = lignes.map((ligne) => ({ valeur: liaison(ligne.id as number), libelle: texte(ligne.libelle) }));
  return [{ valeur: 0, libelle: '—' }, ...[...options].sort((a, b) => a.libelle.localeCompare(b.libelle))];
}

/** Option d'une liste pour une valeur absente des options (produit inactif, par exemple) : son identifiant. */
function avecValeur(options: readonly OptionId[], valeur: number): readonly OptionId[] {
  return options.some((option) => option.valeur === valeur) ? options : [...options, { valeur, libelle: String(valeur) }];
}

interface Referentiels {
  familles: readonly ApportFamille[];
  typesVin: readonly OptionId[];
  zones: readonly OptionId[];
  produits: readonly ProduitPropose[];
  optionsProduits: readonly OptionId[];
  tousTypes: readonly ApportType[];
}

interface PropsSelecteur {
  nom: string;
  legende: string;
  obligatoire?: boolean;
  choix: readonly ChoixTypeApport[];
  valeur: string;
  actif: boolean;
  onChange: (valeur: string) => void;
}

/** Sélecteur d'origine (boutons radio dans un groupe titré). */
function SelecteurTypeApport({ nom, legende, obligatoire = false, choix, valeur, actif, onChange }: Readonly<PropsSelecteur>) {
  return (
    <fieldset className="field">
      <legend className={obligatoire ? 'label required' : 'label'}>{legende}</legend>
      {choix.map((option) => (
        <label key={option.valeur} className="check">
          <Choix name={nom} value={option.valeur} checked={valeur === option.valeur} disabled={!actif} onChange={() => onChange(option.valeur)} /> {option.libelle}
        </label>
      ))}
    </fieldset>
  );
}

interface PropsLigneComposition {
  rang: number;
  ligne: LigneGrille;
  choisie: boolean;
  actif: boolean;
  referentiels: Referentiels;
  onChoisir: (rang: number) => void;
  onModifier: (rang: number) => void;
  onCle: (rang: number, cle: CleComposition) => void;
  onDegre: (rang: number, nom: 'DEGMINI' | 'DEGMAXI', valeur: string) => void;
  onObligatoire: (rang: number, valeur: boolean) => void;
}

/** Ligne de la composition : produit, zone, type de vin, degrés ; clic pour la choisir, double-clic pour la modifier. */
function LigneCompositionType({ rang, ligne, choisie, actif, referentiels, onChoisir, onModifier, onCle, onDegre, onObligatoire }: Readonly<PropsLigneComposition>) {
  const numero = rang + 1;
  const changerCle = (nom: keyof CleComposition, valeur: string) => onCle(rang, { IDTYPEVIN: ligne.IDTYPEVIN, IDPRODUITS: ligne.IDPRODUITS, IDZONE_VITICOLE: ligne.IDZONE_VITICOLE, [nom]: liaison(valeur) });
  return (
    <tr className={choisie ? 'is-selected' : undefined} aria-selected={choisie} onClick={() => onChoisir(rang)} onDoubleClick={() => onModifier(rang)}>
      <td>
        <Liste aria-label={`Produit, ligne ${numero}`} value={ligne.IDPRODUITS} disabled={!actif} onChange={(event) => changerCle('IDPRODUITS', event.target.value)}>
          {avecValeur(referentiels.optionsProduits, ligne.IDPRODUITS).map((option) => (
            <option key={option.valeur} value={option.valeur}>
              {option.libelle}
            </option>
          ))}
        </Liste>
        <br />
        <Liste aria-label={`Zone, ligne ${numero}`} value={ligne.IDZONE_VITICOLE} disabled={!actif} onChange={(event) => changerCle('IDZONE_VITICOLE', event.target.value)}>
          {avecValeur(referentiels.zones, ligne.IDZONE_VITICOLE).map((option) => (
            <option key={option.valeur} value={option.valeur}>
              {option.libelle}
            </option>
          ))}
        </Liste>
        <Liste aria-label={`Type vin, ligne ${numero}`} value={ligne.IDTYPEVIN} disabled={!actif} onChange={(event) => changerCle('IDTYPEVIN', event.target.value)}>
          {avecValeur(referentiels.typesVin, ligne.IDTYPEVIN).map((option) => (
            <option key={option.valeur} value={option.valeur}>
              {option.libelle}
            </option>
          ))}
        </Liste>
      </td>
      <td className="table__num">
        <Saisie inputMode="decimal" aria-label={`Degré mini, ligne ${numero}, en % vol.`} value={ligne.DEGMINI} disabled={!actif} onChange={(event) => onDegre(rang, 'DEGMINI', event.target.value)} />
        <Saisie inputMode="decimal" aria-label={`Degré maxi, ligne ${numero}, en % vol.`} value={ligne.DEGMAXI} disabled={!actif} onChange={(event) => onDegre(rang, 'DEGMAXI', event.target.value)} />
        <br />
        <CaseLibellee libelle="D° obligatoire" aria-label={`D° obligatoire, ligne ${numero}`} checked={ligne.DEGOBL} disabled={!actif} onChange={(event) => onObligatoire(rang, event.target.checked)} />
      </td>
    </tr>
  );
}

interface PropsFiche {
  mode: ModeTypeApport;
  fiches: readonly ApportType[];
  referentiels: Referentiels;
}

function FicheTypeApport({ mode, fiches, referentiels }: Readonly<PropsFiche>) {
  const port = useGateway(apportTypeGateway);
  const portComposition = useGateway(apporttypeProduitZonevitiTypevinGateway);
  const [modeCourant, setModeCourant] = useState<ModeTypeApport>(mode);
  const [liste, setListe] = useState<readonly ApportType[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<SaisiesType>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [composition, setComposition] = useState<LigneGrille[]>([]);
  const [ligneChoisie, setLigneChoisie] = useState(-1);
  const [modifie, setModifie] = useState(false);
  const [question, setQuestion] = useState<QuestionFiche | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Grille courante, lue par les retours du dialogue de sélection (appelés après le rendu qui les a créés). */
  const grille = useRef(composition);
  grille.current = composition;

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';
  const familleCourante = referentiels.familles.find((famille) => texte(famille.IDAPPORT_FAMILLE) === saisies.IDAPPORT_FAMILLE);

  /** Remplir_Table_Produits : composition du type affiché ; vide en création. */
  async function chargerComposition(fiche: ApportType | undefined) {
    const id = fiche ? idTypeApport(fiche) : undefined;
    setLigneChoisie(-1);
    if (id === undefined) {
      setComposition([]);
      return;
    }
    try {
      setComposition((await portComposition.composition(id)).map(ligneGrilleDe));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    }
  }

  useEffect(() => {
    void chargerComposition(courante);
  }, []);

  function afficherFiche(rang: number) {
    const borne = rangBorne(rang, liste.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesDe(liste[borne]));
    setModifie(false);
    void chargerComposition(liste[borne]);
  }

  /** Premier, Précédent, Suivant, Dernier : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    afficherFiche(rang);
  }

  function changer(nom: ChampTexte, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  function cocherSansContrat(valeur: boolean) {
    setSaisies((actuelles) => ({ ...actuelles, SANSCONTRAT: valeur }));
    setModifie(true);
  }

  /** Fin de AjouterModifier_Selection : doublon refusé, sinon la ligne est ajoutée ou sa clé remplacée. */
  function placerCle(cle: CleComposition, depart: number) {
    const lignes = grille.current;
    if (rangMemeCle(lignes, cle) >= 0) {
      setAvis({ texte: LIGNE_COMPOSITION_EXISTE, ton: 'info' });
      return;
    }
    setAvis(null);
    if (depart >= 0) setComposition(lignes.map((ligne, rang) => (rang === depart ? { ...ligne, ...cle } : ligne)));
    else setComposition([...lignes, { ...cle, DEGMINI: '', DEGMAXI: '', DEGOBL: false }]);
    setModifie(true);
  }

  /** Règle d'origine : [PRO-R37] produit non vin lié à un type de vin → question avant de placer la ligne. */
  function traiterCle(cle: CleComposition, depart: number) {
    if (demandeProduitNonVin(cle, referentiels.produits)) {
      setQuestion({ nature: 'nonVin', cle, depart });
      return;
    }
    placerCle(cle, depart);
  }

  /** AjouterModifier_Selection : sélection du type de vin, du produit et de la zone (dialogue `selection`, lot L20). */
  function ouvrirSelectionLigne(depart: number) {
    if (!enSaisie) return;
    const cle = depart >= 0 ? cleDe(grille.current[depart]) : { IDTYPEVIN: 0, IDPRODUITS: 0, IDZONE_VITICOLE: 0 };
    const listes = [
      { libelle: 'Type de vin', valeur: cle.IDTYPEVIN, options: referentiels.typesVin },
      { libelle: 'Produit', valeur: cle.IDPRODUITS, options: referentiels.optionsProduits },
      { libelle: 'Zone', valeur: cle.IDZONE_VITICOLE, options: referentiels.zones },
    ];
    ouvrir('selection', { titre: depart >= 0 ? TITRE_MODIFICATION_LIGNE : TITRE_AJOUT_LIGNE, listes }, (resultat) => {
      const valeurs = valeursSelection(resultat);
      if (!valeurs) return;
      traiterCle({ IDTYPEVIN: valeurs[0] ?? 0, IDPRODUITS: valeurs[1] ?? 0, IDZONE_VITICOLE: valeurs[2] ?? 0 }, depart);
    });
  }

  function ajouter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelectionLigne(-1);
  }

  /** CopierDepuis_Type : la grille prend la composition d'un autre type d'apport, ou se vide sans choix. */
  async function copierDepuis(idSource: number) {
    try {
      const lignes = idSource > 0 ? await portComposition.composition(idSource) : [];
      setComposition(lignes.map(ligneGrilleDe));
      setLigneChoisie(-1);
      setModifie(true);
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    }
  }

  function importer(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const idCourant = courante ? idTypeApport(courante) : undefined;
    const autres = referentiels.tousTypes.filter((type) => idTypeApport(type) !== idCourant);
    const options = optionsAvecAucun(autres.map((type) => ({ id: type.IDAPPORT_TYPE, libelle: type.LIBELLE }))).slice(1);
    ouvrir('selection', { titre: TITRE_IMPORT_COMPOSITION, listes: [{ libelle: "Type d'apport", valeur: 0, options }] }, (resultat) => {
      const valeurs = valeursSelection(resultat);
      if (valeurs) void copierDepuis(valeurs[0] ?? 0);
    });
  }

  /** Supprimer_Selection : hors création ou modification, ou sans ligne choisie, rien ; sinon [PRO-R38] la question. */
  function enlever() {
    if (!enSaisie || ligneChoisie < 0) return;
    setQuestion({ nature: 'enlever', rang: ligneChoisie });
  }

  function changerDegre(rang: number, nom: 'DEGMINI' | 'DEGMAXI', valeur: string) {
    setComposition((lignes) => lignes.map((ligne, indice) => (indice === rang ? { ...ligne, [nom]: valeur } : ligne)));
    setModifie(true);
  }

  function changerObligatoire(rang: number, valeur: boolean) {
    setComposition((lignes) => lignes.map((ligne, indice) => (indice === rang ? { ...ligne, DEGOBL: valeur } : ligne)));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture du type (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrerType(): Promise<ApportType | undefined> {
    if (ficheTypeApportIncorrecte(saisies)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_TYPE_APPORT, ton: 'erreur' });
      return undefined;
    }
    const id = courante ? idTypeApport(courante) : undefined;
    try {
      return id === undefined ? await port.create(corpsDe(saisies)) : await port.update(String(id), corpsDe(saisies));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
      return undefined;
    }
  }

  /** La fiche écrite devient la fiche courante ; une création passe en modification (elle existe désormais). */
  function adopter(ecrite: ApportType) {
    if (modeCourant === 'Création') {
      setListe([ecrite]);
      setPosition(0);
      setModeCourant('Modif');
      return;
    }
    setListe(liste.map((fiche, rang) => (rang === position ? ecrite : fiche)));
  }

  /** Suite d'un enregistrement complet (type et composition). */
  function terminer(suite: Suite, avant: ModeTypeApport) {
    setModifie(false);
    if (suite === 'nouveau') {
      setModeCourant('Création');
      setSaisies(VIDE);
      setComposition([]);
      setLigneChoisie(-1);
      setAvis({ texte: 'Enregistré.', ton: 'succes' });
      return;
    }
    // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme.
    if (avant === 'Modif') {
      fermer();
      return;
    }
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /**
   * RADApres_Enregistrement : la composition s'enregistre après le type, avec son identifiant. Règle d'origine :
   * [PRO-R37] le serveur pose la question « produit non vin » (409) ; elle est posée ici, « Oui » renvoie la demande
   * confirmée.
   */
  async function enregistrerComposition(id: number, confirme: boolean, suite: Suite, avant: ModeTypeApport) {
    const lignes = grille.current.map((ligne) => ({ ...cleDe(ligne), DEGMINI: degreSaisi(ligne.DEGMINI), DEGMAXI: degreSaisi(ligne.DEGMAXI), DEGOBL: ligne.DEGOBL }));
    try {
      const enregistree = await portComposition.enregistrerComposition({ IDAPPORT_TYPE: id, lignes }, confirme);
      if (suite === 'ok') setComposition(enregistree.map(ligneGrilleDe));
      terminer(suite, avant);
    } catch (cause) {
      const message = messageErreur(cause);
      if (!confirme && estQuestionProduitNonVin(message)) setQuestion({ nature: 'serveur', id, suite, avant });
      else setAvis({ texte: message, ton: 'erreur' });
    }
  }

  /** Enregistrement de la fiche : type d'apport, puis sa composition. */
  async function enregistrer(suite: Suite) {
    const avant = modeCourant;
    const ecrite = await enregistrerType();
    const id = ecrite ? idTypeApport(ecrite) : undefined;
    if (!ecrite || id === undefined) return;
    adopter(ecrite);
    await enregistrerComposition(id, false, suite, avant);
  }

  /** OK (F5) : Validation. */
  function okF5() {
    if (enSaisie) void enregistrer('ok');
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  function nouveauIns() {
    if (enSaisie && modifie) {
      void enregistrer('nouveau');
      return;
    }
    setModeCourant('Création');
    setSaisies(VIDE);
    setComposition([]);
    setLigneChoisie(-1);
    setModifie(false);
    setAvis(null);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  function repondreOui() {
    const enCours = question;
    setQuestion(null);
    if (!enCours) return;
    if (enCours.nature === 'nonVin') placerCle({ ...enCours.cle, IDTYPEVIN: 0 }, enCours.depart);
    else if (enCours.nature === 'enlever') {
      setComposition(grille.current.filter((_, rang) => rang !== enCours.rang));
      setLigneChoisie(-1);
      setModifie(true);
    } else void enregistrerComposition(enCours.id, true, enCours.suite, enCours.avant);
  }

  const titre = courante ? texte(courante.LIBELLE) : "Nouveau type d'apport";
  const details = courante ? ` · code ${texte(courante.CODE)} · famille ${texte(familleCourante?.LIBELLE)} · identifiant ${texte(courante.IDAPPORT_TYPE)}` : '';
  const champ = (nom: ChampTexte) => ({ value: saisies[nom], disabled: !enSaisie, onChange: (event: { target: { value: string } }) => changer(nom, event.target.value) });

  return (
    <section className="stack" data-page={FICHE} aria-labelledby="t-fiche-type">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-type">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{`Type d'apport · ${sousTitre(modeCourant, position + 1, liste.length)}${details}`}</CarteSousTitre>
      </Carte>
      <Grille colonnes="principale">
        <Carte aria-labelledby="t-saisie-type">
          <CarteEnTete>
            <h3 className="card__title" id="t-saisie-type">
              Fiche type d'apport
            </h3>
            <Espace />
            <GroupeBoutons role="group" aria-label="Parcourir les fiches">
              <Bouton variante="fantome" taille="petit" onClick={() => parcourir(0)}>
                Premier
              </Bouton>
              <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position - 1)}>
                Précédent
              </Bouton>
              <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position + 1)}>
                Suivant
              </Bouton>
              <Bouton variante="fantome" taille="petit" onClick={() => parcourir(liste.length - 1)}>
                Dernier
              </Bouton>
            </GroupeBoutons>
          </CarteEnTete>
          <Aide>Les champs marqués * sont obligatoires.</Aide>
          <GrilleFormulaire>
            <SectionFormulaire>Identification</SectionFormulaire>
            <Champ>
              <Libelle obligatoire>Code type</Libelle>
              <Saisie aria-required maxLength={20} {...champ('CODE')} />
            </Champ>
            <Champ>
              <Libelle obligatoire>Libellé</Libelle>
              <Saisie aria-required maxLength={50} {...champ('LIBELLE')} />
            </Champ>
            <Champ>
              <Libelle obligatoire>Famille d'apport</Libelle>
              <Liste aria-required {...champ('IDAPPORT_FAMILLE')}>
                <option value="">—</option>
                {referentiels.familles.map((famille) => (
                  <option key={texte(famille.IDAPPORT_FAMILLE)} value={texte(famille.IDAPPORT_FAMILLE)}>
                    {texte(famille.LIBELLE)}
                  </option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle>Règlement</Libelle>
              <Saisie {...champ('REGL')} />
            </Champ>
            <Champ>
              <label className="check">
                <Case className="switch" checked={saisies.SANSCONTRAT} disabled={!enSaisie} onChange={(event) => cocherSansContrat(event.target.checked)} /> Sans contrat
              </label>
            </Champ>
            <SectionFormulaire>Codes France AgriMer</SectionFormulaire>
            <Champ>
              <Libelle obligatoire>Code France AgriMer</Libelle>
              <Saisie aria-required maxLength={4} {...champ('CodeFrAgriMer')} />
            </Champ>
            <Champ>
              <Libelle>Code type vin France AgriMer</Libelle>
              <Saisie maxLength={5} {...champ('CodeFrAgriMerTypeVin')} />
            </Champ>
            <SectionFormulaire>Tolérances sur le contrat</SectionFormulaire>
            <Champ>
              <Libelle>Tolérance volume +</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-pct-aide" {...champ('TVP')} />
            </Champ>
            <Champ>
              <Libelle>Tolérance volume −</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-pct-aide" {...champ('TVM')} />
            </Champ>
            <Champ>
              <Libelle>Tolérance degré +</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-deg-aide" {...champ('TDP')} />
            </Champ>
            <Champ>
              <Libelle>Tolérance degré −</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-deg-aide" {...champ('TCLIENTX')} />
              <Aide id="ft-deg-aide">En % vol.</Aide>
            </Champ>
            <Champ>
              <Libelle>Tolérance alcool +</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-pct-aide" {...champ('TAP')} />
            </Champ>
            <Champ>
              <Libelle>Tolérance alcool −</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-pct-aide" {...champ('TAM')} />
              <Aide id="ft-pct-aide">En % de la quantité du contrat.</Aide>
            </Champ>
            <SectionFormulaire>Période d'apport</SectionFormulaire>
            <Champ>
              <Libelle>Période d'apport début</Libelle>
              <Saisie type="date" {...champ('APPORTPERIODEDEBUT')} />
            </Champ>
            <Champ>
              <Libelle>de la</Libelle>
              <Liste {...champ('APPORTANNEEDEBUT')}>
                <option value="">—</option>
                {ANNEES_CAMPAGNE.map((annee) => (
                  <option key={annee.valeur} value={annee.valeur}>
                    {annee.libelle}
                  </option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle>Période d'apport fin</Libelle>
              <Saisie type="date" {...champ('APPORTPERIODEFIN')} />
            </Champ>
            <Champ>
              <Libelle>de la</Libelle>
              <Liste {...champ('APPORTANNEEFIN')}>
                <option value="">—</option>
                {ANNEES_CAMPAGNE.map((annee) => (
                  <option key={annee.valeur} value={annee.valeur}>
                    {annee.libelle}
                  </option>
                ))}
              </Liste>
            </Champ>
            <SectionFormulaire>Échéance de paiement</SectionFormulaire>
            <SelecteurTypeApport nom="ft-mode" legende="Mode de calcul de l'échéance" choix={MODES_ECHEANCE} valeur={saisies.MODEECH} actif={enSaisie} onChange={(valeur) => changer('MODEECH', valeur)} />
            <Champ>
              <Libelle obligatoire>Le</Libelle>
              <Saisie type="date" aria-describedby="ft-dtech-aide" {...champ('DTECH')} />
              <Aide id="ft-dtech-aide">Obligatoire pour une échéance à date fixe.</Aide>
            </Champ>
            <SelecteurTypeApport nom="ft-base" legende="Du" obligatoire choix={BASES_APPORT} valeur={saisies.BPDAPP} actif={enSaisie} onChange={(valeur) => changer('BPDAPP', valeur)} />
            <Champ>
              <Libelle>Plus</Libelle>
              <Saisie inputMode="numeric" aria-describedby="ft-mois-aide" {...champ('NBRMOIS')} />
              <Aide id="ft-mois-aide">Nombre de mois en plus.</Aide>
            </Champ>
            <Champ>
              <Libelle>Et moins</Libelle>
              <Saisie inputMode="numeric" aria-describedby="ft-jours-aide" {...champ('NBRJOURS')} />
              <Aide id="ft-jours-aide">Nombre de jours.</Aide>
            </Champ>
            <SectionFormulaire>Prix unitaires</SectionFormulaire>
            <Champ>
              <Libelle>Taux réduit</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-eur-aide" {...champ('TAUXR')} />
            </Champ>
            <Champ>
              <Libelle>Taux plein</Libelle>
              <Saisie inputMode="decimal" aria-describedby="ft-eur-aide" {...champ('TAUXP')} />
              <Aide id="ft-eur-aide">En euros.</Aide>
            </Champ>
            <SectionFormulaire>Observation</SectionFormulaire>
            <Champ pleineLargeur>
              <Libelle>Observation</Libelle>
              <ZoneTexte {...champ('OBSERVATION')} />
            </Champ>
          </GrilleFormulaire>
          {avis && <Message texte={avis.texte} ton={avis.ton} />}
          <CartePied>
            <Bouton variante="principal" aria-keyshortcuts="F5" onClick={okF5}>
              <Icone nom="check" />
              OK (F5)
            </Bouton>
            <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
              <Icone nom="edit" />
              Modifier (Ctrl+M)
            </Bouton>
            <Bouton aria-keyshortcuts="Insert" onClick={nouveauIns}>
              <Icone nom="plus" />
              Nouveau (Ins.)
            </Bouton>
            <Espace />
            {/* Origine (RADImprime) : voir l'en-tête, rien à imprimer pour cette fiche. */}
            <Bouton variante="fantome" onClick={() => setAvis(null)}>
              <Icone nom="print" />
              Imprimer
            </Bouton>
            {/* Origine (Annulation) : la fiche se ferme ; voir l'en-tête pour la question non reprise. */}
            <Bouton onClick={() => fermer()}>
              <Icone nom="x" />
              Fermer
            </Bouton>
          </CartePied>
        </Carte>
        <aside className="stack" aria-label="Informations sur le type d'apport">
          <Carte aria-labelledby="t-compo-type">
            <CarteEnTete>
              <h3 className="card__title" id="t-compo-type">
                Produits autorisés
              </h3>
              <Badge>{`${composition.length} ligne${composition.length > 1 ? 's' : ''}`}</Badge>
            </CarteEnTete>
            <BarreOutils>
              <a className="btn btn--small" href={RETOUR} onClick={ajouter}>
                <Icone nom="plus" />
                Ajouter
              </a>
              <a className="btn btn--ghost btn--small" href={RETOUR} onClick={importer}>
                <Icone nom="download" />
                Importer
              </a>
              <Espace />
              <Bouton variante="danger" taille="petit" onClick={enlever}>
                <Icone nom="trash" />
                Enlever
              </Bouton>
            </BarreOutils>
            <ZoneTableau>
              <Tableau>
                <caption>Produits, zones et types de vin autorisés pour ce type d'apport</caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span>Produit</span>
                      <br />
                      <small>Zone · Type vin</small>
                    </th>
                    <th scope="col" className="table__num">
                      <span>D° mini.</span> – <span>D° maxi</span>
                      <br />
                      <small>D° obligatoire</small>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {composition.map((ligne, rang) => (
                    <LigneCompositionType
                      key={`${ligne.IDTYPEVIN}-${ligne.IDPRODUITS}-${ligne.IDZONE_VITICOLE}`}
                      rang={rang}
                      ligne={ligne}
                      choisie={rang === ligneChoisie}
                      actif={enSaisie}
                      referentiels={referentiels}
                      onChoisir={setLigneChoisie}
                      onModifier={ouvrirSelectionLigne}
                      onCle={(ligneModifiee, cle) => traiterCle(cle, ligneModifiee)}
                      onDegre={changerDegre}
                      onObligatoire={changerObligatoire}
                    />
                  ))}
                </tbody>
              </Tableau>
            </ZoneTableau>
            {composition.length === 0 && <Vide>Aucun produit autorisé.</Vide>}
            <MessagesEcran titre="Messages de la composition" messages={MESSAGES_COMPOSITION} />
          </Carte>
          <Repli titre="Données techniques">
            <Champ>
              <Libelle>Date de mise à jour</Libelle>
              <Saisie value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly aria-describedby="ft-datemaj-aide" />
              <Aide id="ft-datemaj-aide">Renseignée automatiquement à l'enregistrement.</Aide>
            </Champ>
            <Champ>
              <Libelle>Identifiant</Libelle>
              <Saisie value={texte(courante?.IDAPPORT_TYPE)} readOnly />
            </Champ>
          </Repli>
        </aside>
      </Grille>
      <MessagesEcran titre="Messages de la fiche" messages={MESSAGES_FICHE} />
      {question?.nature === 'enlever' && <QuestionOuiNon question={QUESTION_ENLEVER_LIGNE} danger onOui={repondreOui} onNon={() => setQuestion(null)} />}
      {question && question.nature !== 'enlever' && (
        <QuestionOuiNon question={QUESTION_PRODUIT_NON_VIN} detail={DETAIL_PRODUIT_NON_VIN} onOui={repondreOui} onNon={() => setQuestion(null)} />
      )}
    </section>
  );
}

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

/** Lecture tolérante : une liste de référence illisible n'empêche pas la fiche de s'ouvrir ; son erreur s'affiche. */
async function lire<T>(lecture: Promise<T[]>, erreurs: string[]): Promise<T[]> {
  try {
    return await lecture;
  } catch (cause) {
    erreurs.push(messageErreur(cause));
    return [];
  }
}

export default function ListeDesTypesDApportFiche() {
  const valeurs = useValeursDialogue();
  const portType = useGateway(apportTypeGateway);
  const portFamille = useGateway(apportFamilleGateway);
  const portTypeVin = useGateway(typevinGateway);
  const portZone = useGateway(zoneViticoleGateway);
  const portComposition = useGateway(apporttypeProduitZonevitiTypevinGateway);
  const mode: ModeTypeApport = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [donnees, setDonnees] = useState<{ fiches: ApportType[]; referentiels: Referentiels } | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const erreurs: string[] = [];
    void Promise.all([
      lire<ApportType>(portType.list(), erreurs),
      lire<ApportFamille>(portFamille.list(), erreurs),
      lire<Typevin>(portTypeVin.list(), erreurs),
      lire<ZoneViticole>(portZone.list(), erreurs),
      lire<ProduitPropose>(portComposition.produitsProposes(), erreurs),
    ]).then(([types, familles, typesVin, zones, produits]) => {
      const parId = new Map(types.map((type) => [idTypeApport(type), type]));
      const fiches = mode === 'Création' ? [] : ids.map((id) => parId.get(id)).filter((type): type is ApportType => type !== undefined);
      const optionsProduits = [{ valeur: 0, libelle: '—' }, ...produits.map((produit) => ({ valeur: liaison(produit.IDPRODUITS), libelle: libelleProduitPropose(produit) }))];
      setErreur(erreurs.join(' ; '));
      setDonnees({
        fiches,
        referentiels: {
          // Combos.Charge_Combo_Sur_Table : familles triées par libellé.
          familles: [...familles].sort((a, b) => texte(a.LIBELLE).localeCompare(texte(b.LIBELLE))),
          typesVin: optionsAvecAucun(typesVin.map((type) => ({ id: type.IDTYPEVIN, libelle: type.LIBELLE }))),
          zones: optionsAvecAucun(zones.map((zone) => ({ id: zone.IDZONE_VITICOLE, libelle: zone.LIBELLE }))),
          produits,
          optionsProduits,
          tousTypes: types,
        },
      });
    });
  }, []);

  return (
    <Dialogue titre="Fiche type d'apport" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {donnees && <FicheTypeApport mode={mode} fiches={donnees.fiches} referentiels={donnees.referentiels} />}
    </Dialogue>
  );
}
