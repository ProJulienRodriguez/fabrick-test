// Écran construit sur sa maquette (section « fiche » de docs/maquettes/table_bon_livraison.html) : mêmes blocs et classes, branché.
import { useEffect, useState } from 'react';
import { bonLivraisonGateway, type BonLivraison } from '../../../entities/bon-livraison';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { transporteursGateway, type Transporteurs } from '../../../entities/transporteurs';
import { zcodespostauxGateway, type Zcodespostaux } from '../../../entities/zcodespostaux';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import {
  Aide,
  Bouton,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  Champ,
  Espace,
  Etiquette,
  Grille,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Pile,
  Repli,
  Saisie,
} from '../../../shared/ds';
import { Dialogue, Message, formatDateHeure, formatNombre } from '../../../shared/ui';
import { texteNombre } from '../model/nombre';
import { codeDe, elementDuCode, parLibelle, texte, type ElementCode } from '../model/element-code';
import { ChampCode } from './ChampCode';
import './liste-des-transferts-d-apports.css';

/**
 * Écran d'origine Fiche bon de livraison, lot L1 — Transferts et livraisons (modèle de fiche mère), ouvert par la
 * liste des bons de livraison en dialogue (`ouvrir`), avec son mode (« Création », « Modif », « Visu ») et les
 * identifiants choisis (`sFiltre`, séparés par « | »).
 *
 * Contrôles d'enregistrement (Controle_Fiche_Local l. 16-22 : numéro d'enveloppe, site, apporteur, produit,
 * transporteur, commune de dépôt, quantité) : portés par le serveur (`POST` / `PUT /bon_livraison`,
 * CONTRAT-LOT.md) ; l'écran affiche le message de l'API tel quel.
 * Saisie en cascade (« Nouveau (Ins.) », RADEnregistre_Local puis RADaffiche_local) : la fiche suivante reprend la
 * date et le numéro d'enveloppe, le transporteur, le site, le produit, le code postal et la ville du bon enregistré.
 * Parcours (« Premier », « Précédent », « Suivant », « Dernier ») : les bons choisis dans la liste ; sans choix
 * (création), tous les bons, par identifiant (déduction, comme la fiche des transferts).
 * Campagne d'un bon créé : campagne en cours de la société (déduction : la liste ne montre que cette campagne).
 *
 * À reprendre :
 * - Produits proposés (Charge_combo_PdtApport, `REQ_ProduitsComboApports`) et apporteurs actifs
 *   (`REQ_Apporteurs_Actifs`) : SQL absents de l'espace ; tous les produits, et les apporteurs non inactifs (plus
 *   l'apporteur du bon affiché), sont proposés.
 * - Villes du code postal (`REQ_CP`) : SQL absent ; les villes dont le code postal commence par la saisie.
 * - Ajout d'une ville non référencée (Commune de dépôt : ville › Sortie du champ, `bAutoriseVilleSansCP`, question
 *   « La ville '…' n'est pas référencée… ») : la ville se choisit dans la liste, sans saisie libre ; variable et
 *   écriture dans ZCODESPOSTAUX hors du contrat du lot.
 * - « Apporteur incorrect » / « Code apporteur incorrect » (sortie des listes d'apporteurs) : la saisie libre d'un
 *   apporteur n'existe pas dans une liste déroulante, le cas ne peut pas se produire.
 * - « Imprimer » (RADImprime) : la fiche n'a pas d'impression propre ; l'origine affiche `Variables.sEnCoursDev`,
 *   texte absent de l'espace.
 * - Contrôles des paramètres à l'ouverture ([COM-R3] à [COM-R5], [COM-R7], valeurs de paramètres) et
 *   interception des erreurs graves (journal de bord) : procédures du socle, aucune opération au contrat.
 * - « Modifier (Ctrl+M) » : [COM-R9], [COM-R10], [COM-R19] à [COM-R22] blocage de l'enregistrement du poste
 *   (Bloque_Enregistrement, `bLitEnrEnCours`) sans équivalent web ; la concurrence relève du serveur (DEC-26).
 * - « Fermer » sur une fiche modifiée : textes `MsgConfirmeModification1/2` absents de l'espace ; texte provisoire
 *   de l'équipe « Voulez-vous enregistrer les modifications : <titre de la fiche> ? » (DECISIONS.md).
 * - Raccourcis clavier F5, Ctrl+M et Insert des boutons d'origine.
 */

type Valeurs = Record<string, string>;
type Mode = 'creation' | 'visu' | 'modif';
type TonMessage = 'info' | 'succes' | 'erreur';

/** Valeurs reprises par la création suivante (monBonLivraisonModeleModele). */
type Modele = Partial<Pick<BonLivraison, 'DATE_ENVELOPPE' | 'NUM_ENVELOPPE' | 'IDTRANSPORTEURS' | 'IDSITES_DISTILLERIES' | 'IDPRODUITS' | 'CODEPOSTAL' | 'VILLE'>>;

const TITRE = 'Fiche bon de livraison';

function nombre(valeur: unknown): number | undefined {
  const saisi = texte(valeur).trim().replace(',', '.');
  if (saisi === '') return undefined;
  const lu = Number(saisi);
  return Number.isFinite(lu) ? lu : undefined;
}

function identifiant(valeur: unknown): number | undefined {
  const lu = nombre(valeur);
  return lu === undefined || lu === 0 ? undefined : lu;
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function parIdentifiant(a: BonLivraison, b: BonLivraison): number {
  return (a.IDBON_LIVRAISON ?? 0) - (b.IDBON_LIVRAISON ?? 0);
}

function modeDe(recu: unknown): Mode {
  if (recu === 'Modif') return 'modif';
  if (recu === 'Visu') return 'visu';
  return 'creation';
}

/** Fiche en création (RADaffiche_local) : valeurs reprises du bon modèle, code de chaque liste repositionné. */
function valeursCreation(modele: Modele, refs: ListesCode): Valeurs {
  return {
    DATE_ENVELOPPE: texte(modele.DATE_ENVELOPPE).slice(0, 10),
    NUM_ENVELOPPE: texte(modele.NUM_ENVELOPPE),
    IDTRANSPORTEURS: texte(modele.IDTRANSPORTEURS),
    CODE_TRANSPORTEUR: codeDe(refs.transporteurs, texte(modele.IDTRANSPORTEURS)),
    IDSITES_DISTILLERIES: texte(modele.IDSITES_DISTILLERIES),
    CODE_SITE: codeDe(refs.sites, texte(modele.IDSITES_DISTILLERIES)),
    IDPRODUITS: texte(modele.IDPRODUITS),
    CODE_PRODUIT: codeDe(refs.produits, texte(modele.IDPRODUITS)),
    CODEPOSTAL: texte(modele.CODEPOSTAL),
    VILLE: texte(modele.VILLE),
  };
}

/** Champs de la fiche depuis un bon enregistré (liaisons de l'écran d'origine). */
function valeursDepuis(bon: BonLivraison, refs: ListesCode): Valeurs {
  return {
    IDAPPORTEURS: texte(bon.IDAPPORTEURS),
    // Décimal servi en chaîne par l'API (« 15.000000 ») : saisi tel que lu (« 15 »).
    QUANTITE: texteNombre(bon.QUANTITE),
    FicheMere_DateMaj: formatDateHeure(bon.DATEHEURE_MODIFICATION),
    ...valeursCreation(bon, refs),
  };
}

/** Corps envoyé à l'enregistrement (mêmes noms que la ressource). */
function bonSaisi(valeurs: Valeurs): BonLivraison {
  return {
    NUM_ENVELOPPE: nombre(valeurs.NUM_ENVELOPPE) ?? 0,
    DATE_ENVELOPPE: valeurs.DATE_ENVELOPPE || undefined,
    IDAPPORTEURS: identifiant(valeurs.IDAPPORTEURS) ?? 0,
    IDPRODUITS: identifiant(valeurs.IDPRODUITS) ?? 0,
    IDSITES_DISTILLERIES: identifiant(valeurs.IDSITES_DISTILLERIES) ?? 0,
    IDTRANSPORTEURS: identifiant(valeurs.IDTRANSPORTEURS) ?? 0,
    QUANTITE: nombre(valeurs.QUANTITE) ?? 0,
    CODEPOSTAL: valeurs.CODEPOSTAL ?? '',
    VILLE: valeurs.VILLE ?? '',
  };
}

interface ListesCode {
  produits: ElementCode[];
  sites: ElementCode[];
  transporteurs: ElementCode[];
}

const LISTES_VIDES: ListesCode = { produits: [], sites: [], transporteurs: [] };

function produitsCode(produits: Produits[]): ElementCode[] {
  return produits.map((p) => ({ id: texte(p.IDPRODUITS), code: texte(p.CODE_PRODUIT), libelle: texte(p.LIBELLE) })).sort(parLibelle);
}

function sitesCode(sites: SitesDistilleries[]): ElementCode[] {
  return sites.map((s) => ({ id: texte(s.IDSITES_DISTILLERIES), code: texte(s.CODE_SITE), libelle: texte(s.LIBELLE) })).sort(parLibelle);
}

function transporteursCode(transporteurs: Transporteurs[]): ElementCode[] {
  return transporteurs.map((t) => ({ id: texte(t.IDTRANSPORTEURS), code: texte(t.CODE), libelle: texte(t.RAISON_SOCIALE) })).sort(parLibelle);
}

/** Lib_apporteur (SurChangementApporteur) : nom, adresse et CVI de l'apporteur choisi. */
function descriptionApporteur(apporteur: Apporteurs | undefined): string {
  if (!apporteur) return '';
  const ville = [texte(apporteur.CODEPOSTALE), texte(apporteur.VILLEE)].filter(Boolean).join(' ');
  const cvi = texte(apporteur.NOCVI_EVV) === '' ? '' : `CVI : ${texte(apporteur.NOCVI_EVV)}`;
  return [texte(apporteur.NOME), texte(apporteur.ADRESSE1E), texte(apporteur.ADRESSE2E), ville, cvi].filter(Boolean).join(' · ');
}

export default function ListeDesBonsDeLivraisonFiche() {
  const recues = useValeursDialogue();
  const idsRecus = texte(recues.ids)
    .split('|')
    .map((id) => Number(id))
    .filter((id) => Number.isFinite(id) && id > 0);
  const bonsPort = useGateway(bonLivraisonGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const produitsPort = useGateway(produitsGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const transporteursPort = useGateway(transporteursGateway);
  const codesPostauxPort = useGateway(zcodespostauxGateway);
  const societePort = useGateway(societeGateway);

  const [mode, setMode] = useState<Mode>(() => modeDe(recues.mode));
  const [values, setValues] = useState<Valeurs>({});
  const [bons, setBons] = useState<BonLivraison[]>([]);
  /** Rang du bon affiché dans la sélection parcourue (1 au premier) ; 0 en création. */
  const [position, setPosition] = useState(0);
  const [courant, setCourant] = useState<BonLivraison | null>(null);
  const [listes, setListes] = useState<ListesCode>(LISTES_VIDES);
  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [codesPostaux, setCodesPostaux] = useState<Zcodespostaux[]>([]);
  const [campagne, setCampagne] = useState<number | undefined>(undefined);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<TonMessage>('erreur');
  /** GP_CHAMP..Modifié : vrai après une saisie de l'utilisateur. */
  const [modifie, setModifie] = useState(false);
  const [questionFermeture, setQuestionFermeture] = useState(false);

  function afficher(texteMessage: string, ton: TonMessage) {
    setTonMessage(ton);
    setMessage(texteMessage);
  }

  function afficherErreur(cause: unknown) {
    afficher(messageErreur(cause), 'erreur');
  }

  /** Bons parcourus : ceux reçus de la liste, sinon tous, par identifiant. */
  function selectionParcourue(lus: BonLivraison[]): BonLivraison[] {
    const tries = [...lus].sort(parIdentifiant);
    if (idsRecus.length === 0) return tries;
    return tries.filter((b) => idsRecus.includes(b.IDBON_LIVRAISON ?? 0));
  }

  // Ouverture (gclFiche:Initialisation, RADaffiche_local) : listes de la fiche, bons parcourus, premier bon affiché.
  useEffect(() => {
    Promise.all([bonsPort.list(), produitsPort.list(), sitesPort.list(), transporteursPort.list()])
      .then(([lus, produits, sites, transporteurs]) => {
        const refs = { produits: produitsCode(produits), sites: sitesCode(sites), transporteurs: transporteursCode(transporteurs) };
        const parcourus = selectionParcourue(lus);
        setListes(refs);
        setBons(parcourus);
        if (mode !== 'creation' && parcourus.length > 0) afficherBon(parcourus[0], 1, mode, refs);
        else setValues(valeursCreation({}, refs));
      })
      .catch(afficherErreur);
    apporteursPort.list().then(setApporteurs).catch(afficherErreur);
    codesPostauxPort.list().then(setCodesPostaux).catch(afficherErreur);
    societePort
      .list()
      .then((societes) => setCampagne(societes[0]?.CampagneEnCours))
      .catch(afficherErreur);
  }, []);

  function afficherBon(bon: BonLivraison, rang: number, modeSuivant: Mode, refs: ListesCode = listes) {
    setCourant(bon);
    setPosition(rang);
    setMode(modeSuivant);
    setModifie(false);
    setValues(valeursDepuis(bon, refs));
  }

  /** Premier, Precedent, Suivant, Dernier (gclFiche) : parcours de la sélection. */
  function allerA(rang: number) {
    if (bons.length === 0) return;
    const borne = Math.min(Math.max(rang, 1), bons.length);
    afficherBon(bons[borne - 1], borne, mode === 'modif' ? 'modif' : 'visu');
  }

  const change = (name: string, value: string) => {
    setModifie(true);
    setValues((current) => ({ ...current, [name]: value }));
  };

  /** Saisie_MC › À chaque modification : le code saisi, la liste suit à la sortie du champ. */
  function changerCode(champCode: string, code: string) {
    change(champCode, code);
  }

  /** Saisie_MC › Sortie du champ : la liste se positionne sur le code saisi, ou se vide s'il est inconnu. */
  function sortieCode(liste: ElementCode[], champCode: string, champId: string) {
    const trouve = elementDuCode(liste, values[champCode] ?? '');
    setValues((current) => ({ ...current, [champId]: trouve?.id ?? '', [champCode]: trouve ? trouve.code : (current[champCode] ?? '') }));
  }

  /** Combo_MC › Sélection d'une ligne : le code de l'élément choisi (Positionne_Code). */
  function choisirElement(liste: ElementCode[], champCode: string, champId: string, id: string) {
    setModifie(true);
    setValues((current) => ({ ...current, [champId]: id, [champCode]: codeDe(liste, id) }));
  }

  /** Commune de dépôt › À chaque modification : la ville est vidée. */
  function changerCodePostal(code: string) {
    setModifie(true);
    setValues((current) => ({ ...current, CODEPOSTAL: code, VILLE: '' }));
  }

  /** Commune de dépôt › Sortie du champ : une seule ville pour ce début de code postal → elle est choisie. */
  function sortieCodePostal() {
    const code = (values.CODEPOSTAL ?? '').trim();
    if (code === '') return;
    const villes = codesPostaux.filter((cp) => texte(cp.CodePostal).startsWith(code));
    if (villes.length === 1) setValues((current) => ({ ...current, CODEPOSTAL: texte(villes[0].CodePostal), VILLE: texte(villes[0].Ville) }));
  }

  /** Commune de dépôt : ville › Sélection d'une ligne : le code postal de la ville choisie. */
  function choisirVille(cle: string) {
    setModifie(true);
    const choisie = codesPostaux.find((cp) => texte(cp.IDZCODESPOSTAUX) === cle);
    setValues((current) => ({ ...current, VILLE: texte(choisie?.Ville), CODEPOSTAL: choisie ? texte(choisie.CodePostal) : (current.CODEPOSTAL ?? '') }));
  }

  /** Enregistrement (gclFiche:Validation) : création ou modification par le port ; le serveur contrôle les champs obligatoires. */
  async function enregistrer(): Promise<BonLivraison> {
    const saisie = bonSaisi(values);
    const id = mode === 'creation' ? undefined : courant?.IDBON_LIVRAISON;
    if (id === undefined) return bonsPort.create({ ...saisie, ...(campagne === undefined ? {} : { CAMPAGNE: campagne }) });
    return bonsPort.update(String(id), { ...saisie });
  }

  /** Validation : enregistrement, puis la fiche se ferme et la liste est relue. */
  async function okF5() {
    setMessage('');
    try {
      await enregistrer();
      afficher('Enregistré.', 'succes');
      fermer(true);
    } catch (cause) {
      afficherErreur(cause);
    }
  }

  /** Validation_Creation_Cascade : enregistrement, puis une nouvelle fiche reprend les valeurs du bon (RADEnregistre_Local). */
  async function nouveauIns() {
    setMessage('');
    try {
      const enregistre = await enregistrer();
      afficher('Enregistré.', 'succes');
      const saisi = bonSaisi(values);
      const modele: Modele = {
        DATE_ENVELOPPE: enregistre.DATE_ENVELOPPE ?? saisi.DATE_ENVELOPPE,
        NUM_ENVELOPPE: enregistre.NUM_ENVELOPPE ?? saisi.NUM_ENVELOPPE,
        IDTRANSPORTEURS: enregistre.IDTRANSPORTEURS ?? saisi.IDTRANSPORTEURS,
        IDSITES_DISTILLERIES: enregistre.IDSITES_DISTILLERIES ?? saisi.IDSITES_DISTILLERIES,
        IDPRODUITS: enregistre.IDPRODUITS ?? saisi.IDPRODUITS,
        CODEPOSTAL: enregistre.CODEPOSTAL ?? saisi.CODEPOSTAL,
        VILLE: enregistre.VILLE ?? saisi.VILLE,
      };
      bonsPort
        .list()
        .then((lus) => setBons(selectionParcourue(lus)))
        .catch(afficherErreur);
      setCourant(null);
      setPosition(0);
      setMode('creation');
      setModifie(false);
      setValues(valeursCreation(modele, listes));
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

  function fermetureValider() {
    setQuestionFermeture(false);
    void okF5();
  }

  function fermetureSansValider() {
    setQuestionFermeture(false);
    setModifie(false);
    fermer();
  }

  /** Modifier (gclFiche:Passer_En_Modif) : seulement sur un bon affiché de la sélection. */
  function modifierCtrlM() {
    if (position > 0 && courant) setMode('modif');
  }

  function imprimer() {
    // À reprendre : RADImprime sans impression propre à la fiche ; texte `Variables.sEnCoursDev` absent de l'espace.
  }

  const apporteursProposes = apporteurs.filter((a) => !a.EST_INACTIF || texte(a.IDAPPORTEURS) === values.IDAPPORTEURS);
  const apporteur = apporteurs.find((a) => texte(a.IDAPPORTEURS) === values.IDAPPORTEURS);
  const codePostal = (values.CODEPOSTAL ?? '').trim();
  const villes = codesPostaux.filter((cp) => codePostal === '' || texte(cp.CodePostal).startsWith(codePostal));
  const villeChoisie = villes.find((cp) => texte(cp.Ville) === values.VILLE && texte(cp.CodePostal) === values.CODEPOSTAL) ?? villes.find((cp) => texte(cp.Ville) === values.VILLE);
  const produit = listes.produits.find((p) => p.id === values.IDPRODUITS);
  const site = listes.sites.find((s) => s.id === values.IDSITES_DISTILLERIES);
  const quantite = nombre(values.QUANTITE);
  const enveloppe = values.NUM_ENVELOPPE ?? '';
  const titreCartouche = enveloppe === '' ? 'Nouveau bon de livraison' : `Enveloppe ${enveloppe}`;
  const cartouche = [
    apporteur?.RAISON_SOCIALE,
    produit?.libelle,
    quantite === undefined ? undefined : `quantité ${formatNombre(quantite)}`,
    site ? `site de ${site.libelle}` : undefined,
  ].filter((partie) => partie !== undefined && partie !== '');
  const debutSelection = position <= 1;
  const finSelection = position === 0 ? false : position >= bons.length;
  const commune = [values.CODEPOSTAL, values.VILLE].filter(Boolean).join(' ');

  return (
    <Dialogue titre={TITRE} onFermer={() => fermerAction()} actions={null}>
      <div data-page="liste-des-bons-de-livraison-fiche">
        <Pile id="fiche" aria-labelledby="t-fiche">
          <div className="card card--accent">
            <CarteEnTete>
              <h2 className="card__title" id="t-fiche">
                {titreCartouche}
              </h2>
            </CarteEnTete>
            <CarteSousTitre>{cartouche.join(' · ')}</CarteSousTitre>
          </div>
          <div className="grid-main">
            <section className="card" aria-labelledby="t-saisie">
              <CarteEnTete>
                <h3 className="card__title" id="t-saisie">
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
                  <Bouton variante="fantome" taille="petit" disabled={finSelection} onClick={() => allerA(bons.length)}>
                    Dernier
                  </Bouton>
                </GroupeBoutons>
              </CarteEnTete>
              <Aide>Les champs marqués * sont obligatoires.</Aide>
              <GrilleFormulaire>
                <div className="form-section">Enveloppe</div>
                <Champ>
                  <Libelle obligatoire htmlFor="fl-env">
                    Numéro d'enveloppe
                  </Libelle>
                  <Saisie id="fl-env" inputMode="numeric" aria-required="true" value={enveloppe} onChange={(event) => change('NUM_ENVELOPPE', event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle htmlFor="fl-date">Date d'enveloppe</Libelle>
                  <Saisie id="fl-date" type="date" value={values.DATE_ENVELOPPE ?? ''} onChange={(event) => change('DATE_ENVELOPPE', event.target.value)} />
                </Champ>
                <Champ>
                  <Libelle obligatoire htmlFor="fl-app-code">
                    Apporteur
                  </Libelle>
                  <Ligne>
                    {/* Combo_ApporteursCode et Combo_ApporteursRaisonSociale : la même valeur (l'apporteur), deux affichages. */}
                    <Liste id="fl-app-code" aria-required="true" value={values.IDAPPORTEURS ?? ''} onChange={(event) => change('IDAPPORTEURS', event.target.value)}>
                      <option value="">—</option>
                      {apporteursProposes.map((a) => (
                        <option key={texte(a.IDAPPORTEURS)} value={texte(a.IDAPPORTEURS)}>
                          {texte(a.CODE_APPORTEUR)}
                        </option>
                      ))}
                    </Liste>
                    <Liste
                     
                      aria-label="Apporteur : raison sociale"
                      aria-required="true"
                      value={values.IDAPPORTEURS ?? ''}
                      onChange={(event) => change('IDAPPORTEURS', event.target.value)}
                    >
                      <option value="">—</option>
                      {apporteursProposes.map((a) => (
                        <option key={texte(a.IDAPPORTEURS)} value={texte(a.IDAPPORTEURS)}>
                          {texte(a.RAISON_SOCIALE)}
                        </option>
                      ))}
                    </Liste>
                  </Ligne>
                </Champ>
                <ChampCode
                  id="fl-produit"
                  titre="Produit"
                  listeObligatoire
                  liste={listes.produits}
                  code={values.CODE_PRODUIT ?? ''}
                  valeur={values.IDPRODUITS ?? ''}
                  onCode={(code) => changerCode('CODE_PRODUIT', code)}
                  onSortieCode={() => sortieCode(listes.produits, 'CODE_PRODUIT', 'IDPRODUITS')}
                  onChoix={(id) => choisirElement(listes.produits, 'CODE_PRODUIT', 'IDPRODUITS', id)}
                />
                <Champ>
                  <Libelle obligatoire htmlFor="fl-qte">
                    Quantité
                  </Libelle>
                  <Saisie id="fl-qte" inputMode="numeric" aria-required="true" value={values.QUANTITE ?? ''} onChange={(event) => change('QUANTITE', event.target.value)} />
                </Champ>
                <div className="form-section">Livraison</div>
                <ChampCode
                  id="fl-site"
                  titre="Site"
                  listeObligatoire
                  liste={listes.sites}
                  code={values.CODE_SITE ?? ''}
                  valeur={values.IDSITES_DISTILLERIES ?? ''}
                  onCode={(code) => changerCode('CODE_SITE', code)}
                  onSortieCode={() => sortieCode(listes.sites, 'CODE_SITE', 'IDSITES_DISTILLERIES')}
                  onChoix={(id) => choisirElement(listes.sites, 'CODE_SITE', 'IDSITES_DISTILLERIES', id)}
                />
                <ChampCode
                  id="fl-transp"
                  titre="Transporteur"
                  listeObligatoire
                  liste={listes.transporteurs}
                  code={values.CODE_TRANSPORTEUR ?? ''}
                  valeur={values.IDTRANSPORTEURS ?? ''}
                  onCode={(code) => changerCode('CODE_TRANSPORTEUR', code)}
                  onSortieCode={() => sortieCode(listes.transporteurs, 'CODE_TRANSPORTEUR', 'IDTRANSPORTEURS')}
                  onChoix={(id) => choisirElement(listes.transporteurs, 'CODE_TRANSPORTEUR', 'IDTRANSPORTEURS', id)}
                />
                <Champ pleineLargeur>
                  <Libelle obligatoire htmlFor="fl-cp">
                    Commune de dépôt
                  </Libelle>
                  <Ligne>
                    <Saisie
                      id="fl-cp"
                     
                      maxLength={10}
                      aria-required="true"
                      aria-describedby="fl-cp-aide"
                      value={values.CODEPOSTAL ?? ''}
                      onChange={(event) => changerCodePostal(event.target.value)}
                      onBlur={() => sortieCodePostal()}
                    />
                    <Liste
                     
                      aria-label="Commune de dépôt : ville"
                      aria-required="true"
                      value={texte(villeChoisie?.IDZCODESPOSTAUX)}
                      onChange={(event) => choisirVille(event.target.value)}
                    >
                      <option value="">—</option>
                      {villes.map((cp) => (
                        <option key={texte(cp.IDZCODESPOSTAUX)} value={texte(cp.IDZCODESPOSTAUX)}>
                          {codePostal === '' ? `${texte(cp.CodePostal)} · ${texte(cp.Ville)}` : texte(cp.Ville)}
                        </option>
                      ))}
                    </Liste>
                  </Ligne>
                  <Aide id="fl-cp-aide">Code postal, puis la ville dans la liste.</Aide>
                </Champ>
              </GrilleFormulaire>
              <CartePied>
                {/* Maj_Fleches_Defilements : « OK » grisé en consultation. */}
                <Bouton variante="principal" aria-keyshortcuts="F5" disabled={mode === 'visu'} onClick={() => void okF5()}>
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
            </section>
            <aside className="stack" aria-label="Informations sur le bon de livraison">
              <Grille colonnes={2}>
                <div>
                  <Etiquette>Site</Etiquette>
                  <p>{site?.libelle ?? ''}</p>
                </div>
                <div>
                  <Etiquette>Commune de dépôt</Etiquette>
                  <p>{commune}</p>
                </div>
                <div>
                  <Etiquette>Apporteur</Etiquette>
                  <p>{descriptionApporteur(apporteur)}</p>
                </div>
              </Grille>
              <Repli titre="Données techniques">
                <Champ>
                  <Libelle htmlFor="fl-datemaj">Date de mise à jour</Libelle>
                  <Saisie id="fl-datemaj" readOnly aria-describedby="fl-datemaj-aide" value={values.FicheMere_DateMaj ?? ''} />
                  <Aide id="fl-datemaj-aide">Renseignée automatiquement à l'enregistrement.</Aide>
                </Champ>
              </Repli>
            </aside>
          </div>
        </Pile>
        {questionFermeture && (
          <Dialogue
            titre={`Voulez-vous enregistrer les modifications : ${TITRE} ?`}
            icone="i-alert"
            ton="warning"
            onFermer={() => setQuestionFermeture(false)}
            actions={
              <>
                <Bouton variante="principal" onClick={() => fermetureValider()}>
                  Valider
                </Bouton>
                <Bouton onClick={() => fermetureSansValider()}>Ne pas valider</Bouton>
                <Bouton onClick={() => setQuestionFermeture(false)}>Retourner sur la fiche</Bouton>
              </>
            }
          />
        )}
      </div>
    </Dialogue>
  );
}
