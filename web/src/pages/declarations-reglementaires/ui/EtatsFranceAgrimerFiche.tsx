import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { etatFragrimerApporteursGateway, type EtatFragrimerApporteurs } from '../../../entities/etat-fragrimer-apporteurs';
import { etatFragrimerApportsGateway, type EtatFragrimerApports } from '../../../entities/etat-fragrimer-apports';
import { etatFragrimerDetailGateway, type EtatFragrimerDetail } from '../../../entities/etat-fragrimer-detail';
import { etatFragrimerEnteteGateway, type EtatFragrimerEntete } from '../../../entities/etat-fragrimer-entete';
import { etatFragrimerProduitsGateway, type EtatFragrimerProduits } from '../../../entities/etat-fragrimer-produits';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { typeAlcoolGateway, type TypeAlcool } from '../../../entities/type-alcool';
import {
  Aide,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  Case,
  CaseLibellee,
  Champ,
  Choix,
  Espace,
  Etiquette,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, navigate, useValeursDialogue } from '../../../shared/router';
import { Dialogue, Message, Pagination, QuestionOuiNon, formatDate, formatDateHeure, formatNombre } from '../../../shared/ui';
import {
  CLEF_TYPE_APPORT,
  ENREGISTRE,
  FAMILLE_TYPE_APPORT,
  MODE_CALCUL_ALCP,
  MODE_CALCUL_AUCUN,
  TYPE_ETAT_ENMARCS,
  campagneEnCours,
  corpsFiche,
  decimalSaisi,
  ficheVierge,
  libelleTypeEtat,
  lignesSelectionASupprimer,
  lireOuverture,
  lireParametre,
  messageCodeEtatInconnu,
  modesCalculDuType,
  typeApportLimiteAuParametre,
  nombreSaisi,
  pageDeLignes,
  rangParcouru,
  texteDecimalSaisie,
  LIGNES_PAR_PAGE,
  type ModeFiche,
} from '../model/etats-france-agrimer';

/*
 * Fiche d'un état France Agrimer (dialogue de la page #/etats-france-agrimer, sans route), lot L3. Balisage : maquette
 * table_etat_fragrimer_entete.html, section « fiche ». Écritures : POST /etat_fragrimer_entete/creer et /:id/modifier
 * (CONTRAT-LOT.md), qui portent [DR-R10] et les champs obligatoires de Controle_Fiche_Local ; leur refus s'affiche tel
 * quel. À revoir par un expert avant mise en production.
 *
 * Types d'état, modes de calcul et types M L V : hypothèse provisoire (registre) du modèle, à remplacer par
 * Tables_Memoires.wdg. RADAffiche_Local (libellé proposé, type M L V, type d'apport, « Code état … inconnu » qui ferme
 * la fiche : le message est rendu à la liste, qui l'affiche) et Remplir_ComboModeCalcul sont traduits.
 *
 * À reprendre :
 * - gere_affichage, Gere_ModeCalcul : champs visibles, obligatoires et grisés selon le type d'état et le mode de calcul
 *   (Ecrans.* absents de l'espace) ; tous les champs sont affichés, comme la maquette.
 * - Libellé du type M L V (tTab_TypeProduitMLVA, hors de l'hypothèse) : le code est affiché.
 * - Controle_Fiche_Local : obligatoires selon le mode de calcul et le type d'état (le serveur contrôle LIBELLE, DateEtat,
 *   IDAPPORT_TYPE, IDSITES_DISTILLERIES_Apport et ModeCalcul).
 * - Recalcul du détail (Gestion_EtatsFranceAgrimer.CalculerDetail) et disponible du solde (Charger_Dispo).
 * - Composition du groupe de recalcul (GP_Recalcul) et grisage du bouton « Recalcul » qui en dépend.
 * - Colonnes jointes du détail (REQ_DetailFrAgrimer : apport, apporteur, contrat) : aucune lecture au contrat.
 */

type ChampNumerique = 'VOLUMEAAffecter' | 'PDSAAffecter' | 'ALCPAAffecter' | 'CoefObtentionAlcool' | 'AlcoolAObtenir' | 'AlcoolLivre';
const CHAMPS_NUMERIQUES: ChampNumerique[] = ['VOLUMEAAffecter', 'PDSAAffecter', 'ALCPAAffecter', 'CoefObtentionAlcool', 'AlcoolAObtenir', 'AlcoolLivre'];

type Liaison = 'apports' | 'produits' | 'apporteurs';

interface Avis {
  texte: string;
  ton: 'info' | 'succes' | 'erreur';
}

/** Sélections des apports, produits et apporteurs de l'état (tables de liaison) : lignes lues, et gardées ou vidées. */
interface Selections {
  apports: EtatFragrimerApports[];
  produits: EtatFragrimerProduits[];
  apporteurs: EtatFragrimerApporteurs[];
  videes: Set<Liaison>;
}

const SELECTIONS_VIDES: Selections = { apports: [], produits: [], apporteurs: [], videes: new Set() };

/** Listes de sélection ouvertes par « Sélection sur … » (Menu_APPORTS_Modal, Menu_PRODUITS_Modal, Menu_APPORTeurs_Modal). */
const LISTES_SELECTION: Record<Liaison, { route: string; legende: string; lien: string }> = {
  apports: { route: 'liste-des-apports', legende: 'Apports', lien: 'Sélection sur apports' },
  produits: { route: 'liste-des-produits', legende: 'Produits', lien: 'Sélection sur produits' },
  apporteurs: { route: 'liste-des-apporteurs', legende: 'Apporteurs', lien: 'Sélection sur apporteurs' },
};

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/** Textes proposés à la saisie : décimaux sans arrondi (DEC-33), poids (entier) formaté. */
function textesNumeriques(fiche: EtatFragrimerEntete): Record<ChampNumerique, string> {
  return Object.fromEntries(CHAMPS_NUMERIQUES.map((champ) => [champ, champ === 'PDSAAffecter' ? formatNombre(fiche[champ]) : texteDecimalSaisie(fiche[champ])])) as Record<ChampNumerique, string>;
}

function idDe(valeur: string): number | undefined {
  const nombre = Number(valeur);
  return valeur === '' || !Number.isFinite(nombre) ? undefined : nombre;
}

/** Sélecteur oui / non (`fieldset` de boutons radio) d'une colonne booléenne de l'état. */
function ChoixOuiNonEtatFranceAgrimer({
  legende,
  nom,
  valeur,
  obligatoire,
  desactive,
  onChoix,
}: Readonly<{ legende: string; nom: string; valeur: boolean | undefined; obligatoire?: boolean; desactive: boolean; onChoix: (valeur: boolean) => void }>) {
  return (
    <fieldset className="field">
      <legend className={obligatoire ? 'label required' : 'label'}>{legende}</legend>
      <label className="check">
        <Choix name={nom} checked={valeur === true} disabled={desactive} aria-required={obligatoire || undefined} onChange={() => onChoix(true)} /> Oui
      </label>
      <label className="check">
        <Choix name={nom} checked={valeur === false} disabled={desactive} onChange={() => onChoix(false)} /> Non
      </label>
    </fieldset>
  );
}

/** Code et liste d'une table de référence (modèle de champs « saisie + combo ») : le code saisi choisit la ligne. */
function CodeEtListeEtatFranceAgrimer({
  id,
  libelle,
  obligatoire,
  desactive,
  valeur,
  options,
  onChoix,
}: Readonly<{ id: string; libelle: string; obligatoire?: boolean; desactive: boolean; valeur: number | undefined; options: ReadonlyArray<{ id: number; code: string; libelle: string }>; onChoix: (id: number | undefined) => void }>) {
  const choisie = options.find((o) => o.id === valeur);
  const [code, setCode] = useState(choisie?.code ?? '');
  useEffect(() => setCode(choisie?.code ?? ''), [choisie?.code]);
  return (
    <Champ>
      <Libelle obligatoire={obligatoire} htmlFor={id}>
        {libelle}
      </Libelle>
      <Saisie
        id={id}
        value={code}
        readOnly={desactive}
        aria-required={obligatoire || undefined}
        onChange={(event) => setCode(event.target.value)}
        onBlur={() => {
          // Sortie du champ (Positionne_Code) : le code saisi positionne la liste ; inconnu, la liste reste vide.
          const trouvee = options.find((o) => o.code.toLowerCase() === code.trim().toLowerCase());
          onChoix(trouvee?.id);
        }}
      />
      <Liste aria-label={`${libelle} : choix dans la liste`} aria-required={obligatoire || undefined} disabled={desactive} value={texte(valeur)} onChange={(event) => onChoix(idDe(event.target.value))}>
        <option value="">—</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.code} · {o.libelle}
          </option>
        ))}
      </Liste>
    </Champ>
  );
}

/** Champ numérique de la fiche (texte saisi, rendu en nombre à l'enregistrement), avec son unité en aide. */
function ChampNombreEtatFranceAgrimer({
  id,
  libelle,
  unite,
  obligatoire,
  desactive,
  valeur,
  onSaisie,
}: Readonly<{ id: string; libelle: string; unite?: string; obligatoire?: boolean; desactive: boolean; valeur: string; onSaisie: (valeur: string) => void }>) {
  return (
    <Champ>
      <Libelle obligatoire={obligatoire} htmlFor={id}>
        {libelle}
      </Libelle>
      <Saisie id={id} inputMode="decimal" value={valeur} readOnly={desactive} aria-required={obligatoire || undefined} aria-describedby={unite ? `${id}-aide` : undefined} onChange={(event) => onSaisie(event.target.value)} />
      {unite && <Aide id={`${id}-aide`}>{unite}</Aide>}
    </Champ>
  );
}

/** Information de la bande latérale (`p.label` et sa valeur). */
function InfoEtatFranceAgrimer({ titre, children }: Readonly<{ titre: string; children: ReactNode }>) {
  return (
    <div>
      <Etiquette>{titre}</Etiquette>
      <p>{children}</p>
    </div>
  );
}

/** Menu « Plus d'actions » toujours ouvert (DECISIONS.md l. 895) : un clic sur son titre ne le referme pas. */
function menuToujoursOuvert(event: MouseEvent<HTMLDetailsElement>) {
  if ((event.target as HTMLElement).tagName === 'SUMMARY') event.preventDefault();
}

export default function EtatsFranceAgrimerFiche() {
  const valeurs = useValeursDialogue();
  const [ouverture] = useState(() => lireOuverture(valeurs));
  const etatsPort = useGateway(etatFragrimerEnteteGateway);
  const detailPort = useGateway(etatFragrimerDetailGateway);
  const apportsPort = useGateway(etatFragrimerApportsGateway);
  const produitsPort = useGateway(etatFragrimerProduitsGateway);
  const apporteursPort = useGateway(etatFragrimerApporteursGateway);
  const typesApportPort = useGateway(apportTypeGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const typesAlcoolPort = useGateway(typeAlcoolGateway);
  const societePort = useGateway(societeGateway);
  const definitionsPort = useGateway(sysParamsDefinitionsGateway);
  const valeursPort = useGateway(sysParamsValeursGateway);

  const [mode, setMode] = useState<ModeFiche>(ouverture.mode);
  const [rang, setRang] = useState(ouverture.rang);
  const [campagne, setCampagne] = useState<number | undefined>(undefined);
  const [fiche, setFiche] = useState<EtatFragrimerEntete>(() => ficheVierge(undefined, ouverture.typeEtat) ?? {});
  // nIdTypeApportFrAgrimer : type d'apport paramétré, lu à l'ouverture (undefined tant qu'il n'est pas lu).
  const [idTypeApportParametre, setIdTypeApportParametre] = useState<number | undefined>(undefined);
  const [nombres, setNombres] = useState<Record<ChampNumerique, string>>(() => textesNumeriques({}));
  const [detail, setDetail] = useState<EtatFragrimerDetail[]>([]);
  const [pageDetail, setPageDetail] = useState(0);
  const [selections, setSelections] = useState<Selections>(SELECTIONS_VIDES);
  // GP_Recalcul..Modifié : une modification entraîne un recalcul du détail.
  const [recalculModifie, setRecalculModifie] = useState(false);
  const [typesApport, setTypesApport] = useState<ApportType[]>([]);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [typesAlcool, setTypesAlcool] = useState<TypeAlcool[]>([]);
  const [avis, setAvis] = useState<Avis | null>(null);
  const [questionRecalcul, setQuestionRecalcul] = useState<(() => void) | null>(null);
  // Impression demandée après un enregistrement réussi : lancée une fois « Enregistré. » affiché (bImprimer).
  const impressionDemandee = useRef(false);

  useEffect(() => {
    if (!impressionDemandee.current || avis?.texte !== ENREGISTRE) return;
    impressionDemandee.current = false;
    window.print();
  }, [avis]);

  const lectureSeule = mode === 'Visu';
  const idEtat = fiche.IDETAT_FRAGRIMER_ENTETE;
  const afficher = (texteAvis: string, ton: Avis['ton']) => setAvis({ texte: texteAvis, ton });

  /** Affichage d'un état (RADAffiche_Local, hors création) : en-tête, détail et sélections (tables de liaison). */
  const afficherEtat = useCallback(
    async (id: number) => {
      const [etat, details, apports, produits, apporteurs] = await Promise.all([etatsPort.lire(String(id)), detailPort.list(), apportsPort.list(), produitsPort.list(), apporteursPort.list()]);
      // RADAffiche_Local l. 801-809 : type d'état de l'enregistrement inconnu → erreur, puis la fiche se ferme.
      if (libelleTypeEtat(etat.TypeEtat) === undefined) {
        fermer({ erreur: messageCodeEtatInconnu(etat.TypeEtat) });
        return;
      }
      setFiche(etat);
      setNombres(textesNumeriques(etat));
      setDetail(details.filter((d) => d.IDETAT_FRAGRIMER_ENTETE === id));
      setPageDetail(0);
      setSelections({
        apports: apports.filter((l) => l.IDETAT_FRAGRIMER_ENTETE === id),
        produits: produits.filter((l) => l.IDETAT_FRAGRIMER_ENTETE === id),
        apporteurs: apporteurs.filter((l) => l.IDETAT_FRAGRIMER_ENTETE === id),
        videes: new Set(),
      });
      setRecalculModifie(false);
    },
    [etatsPort, detailPort, apportsPort, produitsPort, apporteursPort],
  );

  useEffect(() => {
    // RADAffiche_Local l. 762-771 : en création, type d'état transmis inconnu → erreur, puis la fiche se ferme.
    if (ouverture.mode === 'Création' && libelleTypeEtat(ouverture.typeEtat) === undefined) {
      fermer({ erreur: messageCodeEtatInconnu(ouverture.typeEtat) });
      return;
    }
    Promise.all([typesApportPort.list(), sitesPort.list(), typesAlcoolPort.list(), societePort.list(), definitionsPort.list(), valeursPort.list()])
      .then(([types, sitesLus, alcools, societes, definitions, valeursParametres]) => {
        setTypesApport(types);
        setSites(sitesLus);
        setTypesAlcool(alcools);
        const enCours = campagneEnCours(societes);
        setCampagne(enCours);
        // nIdTypeApportFrAgrimer (déclarations globales l. 25) : type d'apport paramétré des états.
        const parametre = lireParametre(definitions, valeursParametres, FAMILLE_TYPE_APPORT, CLEF_TYPE_APPORT);
        const idParametre = Number.parseInt(parametre.valeur, 10);
        const idLu = Number.isFinite(idParametre) ? idParametre : 0;
        setIdTypeApportParametre(idLu);
        // Création (RADAffiche_Local l. 772-795, l. 850-851) : campagne en cours, type transmis, libellé proposé, type
        // M L V et, pour les marcs, lies et vins, type d'apport paramétré.
        if (ouverture.mode === 'Création') {
          const vierge = ficheVierge(enCours, ouverture.typeEtat);
          if (vierge !== undefined) setFiche(typeApportLimiteAuParametre(ouverture.typeEtat) ? { ...vierge, IDAPPORT_TYPE: idLu } : vierge);
        }
      })
      .catch((cause: Error) => afficher(cause.message, 'erreur'));
    const id = ouverture.ids[ouverture.rang];
    if (ouverture.mode !== 'Création' && id !== undefined) afficherEtat(id).catch((cause: Error) => afficher(cause.message, 'erreur'));
  }, [ouverture, afficherEtat, typesApportPort, sitesPort, typesAlcoolPort, societePort, definitionsPort, valeursPort]);

  function changer<K extends keyof EtatFragrimerEntete>(champ: K, valeur: EtatFragrimerEntete[K]) {
    setFiche((courante) => ({ ...courante, [champ]: valeur }));
  }

  function saisirNombre(champ: ChampNumerique, valeur: string) {
    setNombres((courants) => ({ ...courants, [champ]: valeur }));
  }

  /** Fiche à écrire : saisie complétée des nombres tapés (décimaux en chaîne au point, DEC-33 ; poids entier). */
  function ficheSaisie(): EtatFragrimerEntete {
    const complete: EtatFragrimerEntete = { ...fiche };
    for (const champ of CHAMPS_NUMERIQUES) {
      if (champ === 'PDSAAffecter') complete.PDSAAffecter = nombreSaisi(nombres.PDSAAffecter);
      else complete[champ] = decimalSaisi(nombres[champ]);
    }
    return complete;
  }

  /**
   * RADApres_Enregistrement : écriture des liaisons de sélection. Une sélection vidée (sélecteur à 1) supprime ses
   * lignes par les routes génériques (CONTRAT-LOT.md « Non couvert »). À reprendre : ajout de lignes choisies dans les
   * listes (retour de sélection impossible depuis une page) et recalcul du détail (CalculerDetail).
   */
  async function ecrireSelections(id: number) {
    const aSupprimer = [
      ...lignesSelectionASupprimer(selections.apports, id, (l) => l.IDETAT_FRAGRIMER_ENTETE, !selections.videes.has('apports')).map((l) => () => apportsPort.remove(String(l.IDETAT_FRAGRIMER_APPORTS))),
      ...lignesSelectionASupprimer(selections.produits, id, (l) => l.IDETAT_FRAGRIMER_ENTETE, !selections.videes.has('produits')).map((l) => () => produitsPort.remove(String(l.IDETAT_FRAGRIMER_PRODUITS))),
      ...lignesSelectionASupprimer(selections.apporteurs, id, (l) => l.IDETAT_FRAGRIMER_ENTETE, !selections.videes.has('apporteurs')).map((l) => () => apporteursPort.remove(String(l.IDETAT_FRAGRIMER_APPORTEURS))),
    ];
    for (const supprimer of aSupprimer) await supprimer();
  }

  /** Écriture de la fiche par le cas d'usage du serveur : création (creer) ou modification (:id/modifier). */
  async function ecrire(): Promise<EtatFragrimerEntete | null> {
    try {
      const corps = corpsFiche(ficheSaisie());
      const ecrit = mode === 'Création' || idEtat === undefined ? await etatsPort.creer(corps) : await etatsPort.modifier(String(idEtat), corps);
      const id = Number(ecrit.IDETAT_FRAGRIMER_ENTETE);
      await ecrireSelections(id);
      setFiche(ecrit);
      setNombres(textesNumeriques(ecrit));
      setMode('Modif');
      setRecalculModifie(false);
      afficher(ENREGISTRE, 'succes');
      return ecrit;
    } catch (cause) {
      // Refus du serveur ([DR-R10], champs obligatoires de Controle_Fiche_Local) : message d'origine tel quel.
      afficher((cause as Error).message, 'erreur');
      return null;
    }
  }

  /**
   * Validation (gclFiche:Validation → Controle_Fiche_Local, puis enregistrement).
   * Règle d'origine (Controle_Fiche_Local l. 18) : modifications du groupe de recalcul → question « Les modifications
   * saisies entraîneront un recalcul du détail. Voulez vous continuer? » ; autre réponse que Oui : rien n'est enregistré.
   */
  function valider(apres: (ecrit: EtatFragrimerEntete) => void) {
    setAvis(null);
    const lancer = () => {
      void ecrire().then((ecrit) => {
        if (ecrit) apres(ecrit);
      });
    };
    if (recalculModifie) {
      setQuestionRecalcul(() => lancer);
      return;
    }
    lancer();
  }

  /** OK (F5) : enregistrement puis fermeture, la liste est relue ; en consultation, la fiche se ferme sans écrire. */
  function okF5() {
    if (lectureSeule) {
      fermer();
      return;
    }
    valider(() => fermer(true));
  }

  /** Nouveau (Ins.) (Validation_Creation_Cascade) : la fiche est enregistrée, puis une fiche vierge s'ouvre en création. */
  function nouveauIns() {
    // sTypeEtat : type transmis en création, type de l'état affiché sinon (RADAffiche_Local l. 801).
    const typeEtat = fiche.TypeEtat ?? ouverture.typeEtat;
    const repartir = () => {
      const vierge = ficheVierge(campagne, typeEtat);
      if (vierge === undefined) {
        fermer({ erreur: messageCodeEtatInconnu(typeEtat) });
        return;
      }
      setMode('Création');
      setFiche(typeApportLimiteAuParametre(typeEtat) ? { ...vierge, IDAPPORT_TYPE: idTypeApportParametre } : vierge);
      setNombres(textesNumeriques({}));
      setDetail([]);
      setSelections(SELECTIONS_VIDES);
      setRecalculModifie(false);
    };
    if (lectureSeule) {
      repartir();
      return;
    }
    valider(repartir);
  }

  /** Recalcul (gclFiche:Validation(vrai)) : enregistrement sans fermer, puis détail relu. */
  function recalcul() {
    if (lectureSeule) return;
    valider((ecrit) => {
      void afficherEtat(Number(ecrit.IDETAT_FRAGRIMER_ENTETE)).catch((cause: Error) => afficher(cause.message, 'erreur'));
    });
  }

  /**
   * Premier, Précédent, Suivant, Dernier (gclFiche:premier, precedent, suivant, dernier) : parcours des états transmis
   * par la liste. À reprendre : en création, comportement de la classe de fiche absent (DEC-11) : rien ne se passe.
   */
  function parcourir(action: 'premier' | 'precedent' | 'suivant' | 'dernier') {
    if (mode === 'Création' || ouverture.ids.length === 0) return;
    const suivant = rangParcouru(action, rang, ouverture.ids.length);
    if (suivant === rang) return;
    setAvis(null);
    setRang(suivant);
    afficherEtat(ouverture.ids[suivant]).catch((cause: Error) => afficher(cause.message, 'erreur'));
  }

  /**
   * Imprimer (RADImprime_Local) : en consultation, l'état s'imprime (ImprimerEtat) ; sinon la fiche est d'abord
   * enregistrée (bImprimer, gclFiche:Validation(vrai)) : en création par creer, et l'impression n'est lancée qu'après
   * « Enregistré. » ; un refus de l'API s'affiche et rien n'est imprimé. Équivalent web : impression du navigateur.
   * À reprendre : état d'origine selon le type d'état (Etat_FranceAgrimer_*, références FA_PV_* et FA_AU_*) : port
   * « produire un document » (lot L20, DEC-16).
   */
  function imprimer() {
    if (lectureSeule) {
      window.print();
      return;
    }
    valider(() => {
      impressionDemandee.current = true;
    });
  }

  /** Modifier (Ctrl+M) (Passer_En_Modif) : la fiche consultée passe en modification ; sinon rien à faire. */
  function modifierCtrlM() {
    setMode((courant) => (courant === 'Visu' ? 'Modif' : courant));
    // À reprendre : [COM-R9], [COM-R10] (Bloque_Enregistrement) et [COM-R19] à [COM-R22] (bLitEnrEnCours) : blocage
    // de l'enregistrement du poste et message de la classe de fiche (code absent, DEC-11).
  }

  /**
   * Fermer (Annulation → gclFiche:Annulation) : la saisie est abandonnée et la fiche se ferme.
   * À reprendre : question d'enregistrement d'une fiche modifiée (textes de la classe de fiche absents, DEC-11).
   */
  function fermerAction() {
    fermer();
  }

  /**
   * Sélecteur « Sel » (À chaque modification) : 2 ouvre la liste de sélection (Sélection sur apports) ; 1 vide la sélection et
   * marque la fiche à recalculer (GP_Recalcul..Modifié).
   */
  function changerSelection(liaison: Liaison, avecSelection: boolean) {
    if (avecSelection) {
      ouvrirListe(liaison);
      return;
    }
    setSelections((courantes) => ({ ...courantes, videes: new Set([...courantes.videes, liaison]) }));
    setRecalculModifie(true);
  }

  /**
   * Sélection sur apports / produits / apporteurs (Sélection sur apports) : la liste correspondante.
   * À reprendre : choix rendu à la fiche (Menu_*_Modal, filtre IN) et apports disponibles (DonneChaineIdApportsDispo) :
   * une liste est une page, elle ne rend pas de sélection au dialogue (CONTRAT-LOT.md « Non couvert »).
   */
  function ouvrirListe(liaison: Liaison) {
    navigate(LISTES_SELECTION[liaison].route);
  }

  /**
   * Solde de l'annexe (Solde de l'annexe, À chaque modification) : cochée, SolderCochable contrôle le site apporteur et le
   * type d'apport et, pour les états de marcs, la réponse « Collecte par le distillateur » (SolderCochable l. 25, texte
   * d'origine tel quel) ; refusée, la case se décoche ; acceptée, la fiche est à recalculer et un mode de calcul « Aucun »
   * devient « Alcool puissance à affecter » (Solde de l'annexe l. 7-8).
   * À reprendre : calcul du disponible (Gere_SoldeAnnexe(vrai), Charger_Dispo), code absent du contrat.
   */
  function changerSolde(coche: boolean) {
    if (coche) {
      const refus: string[] = [];
      if (!fiche.IDSITES_DISTILLERIES_Apport) refus.push('Le site apporteur doit être saisi');
      if (!fiche.IDAPPORT_TYPE) refus.push("Le type d'apport doit être saisi");
      if (fiche.TypeEtat === TYPE_ETAT_ENMARCS && fiche.Collecte === undefined) refus.push('"Collecte pas le distillateur" doit être saisi');
      if (refus.length > 0) {
        afficher(refus.join(' '), 'erreur');
        changer('SoldeAnnexe', false);
        return;
      }
      setRecalculModifie(true);
      if ((fiche.ModeCalcul ?? MODE_CALCUL_AUCUN) === MODE_CALCUL_AUCUN) changer('ModeCalcul', MODE_CALCUL_ALCP);
    }
    changer('SoldeAnnexe', coche);
  }

  /**
   * Mode de calcul (Sélection d'une ligne → Gere_ModeCalcul). À reprendre : quantités obligatoires et grisées selon le
   * mode et composition du groupe de recalcul (Ecrans.Marque_Obligatoire, AjouterRetirer_Champ_Dans_Groupe : composants
   * absents de l'espace) ; le serveur contrôle les quantités obligatoires à l'enregistrement.
   */
  function changerModeCalcul(code: number) {
    changer('ModeCalcul', code);
  }

  /** VSI (À chaque modification → affecter_VSI) : la ligne du détail est modifiée ; refusée, la case revient. */
  async function changerVsi(ligne: EtatFragrimerDetail, coche: boolean) {
    try {
      const modifiee = await detailPort.update(String(ligne.IDETAT_FRAGRIMER_DETAIL), { VSI: coche });
      setDetail((lignes) => lignes.map((l) => (l.IDETAT_FRAGRIMER_DETAIL === ligne.IDETAT_FRAGRIMER_DETAIL ? { ...l, ...modifiee, VSI: coche } : l)));
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    }
  }

  const optionsSites = sites.map((s) => ({ id: Number(s.IDSITES_DISTILLERIES), code: texte(s.CODE_SITE), libelle: texte(s.LIBELLE) }));
  const limiteAuParametre = typeApportLimiteAuParametre(fiche.TypeEtat);
  const optionsTypesApport = typesApport
    .filter((t) => idTypeApportParametre === undefined || (Number(t.IDAPPORT_TYPE) === idTypeApportParametre) === limiteAuParametre)
    .map((t) => ({ id: Number(t.IDAPPORT_TYPE), code: texte(t.CODE), libelle: texte(t.LIBELLE) }));
  const optionsModeCalcul = modesCalculDuType(fiche.TypeEtat);
  const libelleType = libelleTypeEtat(fiche.TypeEtat) ?? texte(fiche.TypeEtat);
  const tranche = pageDeLignes(detail, pageDetail);
  const titre = mode === 'Création' || idEtat === undefined ? 'Nouvel état' : `État n° ${texte(idEtat)} · ${texte(fiche.Campagne)}`;
  const sousTitre = [libelleType, texte(fiche.LIBELLE), fiche.DebutPeriode ? `distillation du ${formatDate(fiche.DebutPeriode)} au ${formatDate(fiche.FinPeriode)}` : '']
    .filter((partie) => partie !== '')
    .join(' · ');
  const selectionActive = (liaison: Liaison) => selections[liaison].length > 0 && !selections.videes.has(liaison);
  const date = (champ: 'DateEtat' | 'DebutPeriode' | 'FinPeriode' | 'DateLivraison') => ({
    type: 'date',
    value: texte(fiche[champ]).slice(0, 10),
    readOnly: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(champ, event.target.value),
  });

  return (
    <Dialogue titre="Fiche état FranceAgriMer" onFermer={fermerAction} actions={null}>
      <section className="stack" id="fiche" data-page="etats-france-agrimer-fiche" aria-labelledby="t-fiche">
        <Carte accent>
          <CarteEnTete>
            <h2 className="card__title" id="t-fiche">
              {titre}
            </h2>
          </CarteEnTete>
          {sousTitre && <CarteSousTitre>{sousTitre}</CarteSousTitre>}
        </Carte>
        {avis && <Message texte={avis.texte} ton={avis.ton} />}
        <div className="grid-main">
          <Carte aria-labelledby="t-saisie">
            <CarteEnTete>
              <h3 className="card__title" id="t-saisie">
                Fiche état FranceAgriMer
              </h3>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('premier')}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('precedent')}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('suivant')}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('dernier')}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <Aide>Les champs marqués * sont obligatoires. Pour les sites et le type d'apport, saisissez le code ou choisissez dans la liste.</Aide>
            <GrilleFormulaire>
              <div className="form-section">Identification</div>
              <Champ pleineLargeur>
                <Libelle obligatoire htmlFor="ffa-libelle">
                  Libellé
                </Libelle>
                <Saisie id="ffa-libelle" aria-required="true" readOnly={lectureSeule} value={texte(fiche.LIBELLE)} onChange={(event) => changer('LIBELLE', event.target.value)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="ffa-type">Type d'état</Libelle>
                <Saisie id="ffa-type" readOnly value={texte(fiche.TypeEtat)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="ffa-campagne">Campagne</Libelle>
                <Saisie id="ffa-campagne" inputMode="numeric" readOnly={lectureSeule} value={texte(fiche.Campagne)} onChange={(event) => changer('Campagne', idDe(event.target.value))} />
              </Champ>
              <Champ>
                <Libelle htmlFor="ffa-mlv">Type M L V</Libelle>
                <Saisie id="ffa-mlv" readOnly={lectureSeule} value={texte(fiche.TypeMLV)} onChange={(event) => changer('TypeMLV', event.target.value)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="ffa-alcool">Type d'alcool</Libelle>
                <Liste id="ffa-alcool" disabled={lectureSeule} value={texte(fiche.IDTYPE_ALCOOL)} onChange={(event) => changer('IDTYPE_ALCOOL', idDe(event.target.value))}>
                  <option value="">—</option>
                  {typesAlcool.map((a) => (
                    <option key={texte(a.IDTYPE_ALCOOL)} value={texte(a.IDTYPE_ALCOOL)}>
                      {texte(a.CodeTypeAlcool)}
                    </option>
                  ))}
                </Liste>
              </Champ>
              <div className="form-section">Sites et type d'apport</div>
              <CodeEtListeEtatFranceAgrimer id="ffa-siteapp" libelle="Site apporteur" obligatoire desactive={lectureSeule} valeur={fiche.IDSITES_DISTILLERIES_Apport} options={optionsSites} onChoix={(id) => changer('IDSITES_DISTILLERIES_Apport', id)} />
              {/* RADAffiche_Local l. 848-860 : types d'apport = paramètre (marcs, lies, vins) ou ≠ paramètre (autres types). */}
              <CodeEtListeEtatFranceAgrimer id="ffa-typeapp" libelle="Type d'apport" obligatoire desactive={lectureSeule} valeur={fiche.IDAPPORT_TYPE} options={optionsTypesApport} onChoix={(id) => changer('IDAPPORT_TYPE', id)} />
              <CodeEtListeEtatFranceAgrimer id="ffa-siteent" libelle="Site en-tête" desactive={lectureSeule} valeur={fiche.IDSITES_DISTILLERIES_Annexe} options={optionsSites} onChoix={(id) => changer('IDSITES_DISTILLERIES_Annexe', id)} />
              <div className="form-section">Période</div>
              <Champ>
                <Libelle obligatoire htmlFor="ffa-dateetat">
                  Date de l'annexe
                </Libelle>
                <Saisie id="ffa-dateetat" aria-required="true" {...date('DateEtat')} />
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="ffa-debut">
                  Période de distillation du
                </Libelle>
                <Saisie id="ffa-debut" aria-required="true" {...date('DebutPeriode')} />
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="ffa-fin">
                  Au
                </Libelle>
                <Saisie id="ffa-fin" aria-required="true" {...date('FinPeriode')} />
              </Champ>
              <div className="form-section">Caractéristiques de l'état</div>
              <ChoixOuiNonEtatFranceAgrimer legende="Collecte par le distillateur" nom="ffa-collecte" obligatoire valeur={fiche.Collecte} desactive={lectureSeule} onChoix={(v) => changer('Collecte', v)} />
              <fieldset className="field">
                <legend className="label">Type de vin</legend>
                {/* À reprendre : valeurs du sélecteur « Type de vin » (TypeDeVin) absentes de la fiche d'origine ; la maquette donne des exemples. */}
                <label className="check">
                  <Choix name="ffa-typevin" disabled /> Blanc
                </label>
                <label className="check">
                  <Choix name="ffa-typevin" disabled /> Rouge
                </label>
              </fieldset>
              <ChoixOuiNonEtatFranceAgrimer legende="Sollicitation de l'aide" nom="ffa-aide" valeur={fiche.AideDistillation} desactive={lectureSeule} onChoix={(v) => changer('AideDistillation', v)} />
              <ChoixOuiNonEtatFranceAgrimer legende="Expérimentation" nom="ffa-experim" valeur={fiche.Experimentation} desactive={lectureSeule} onChoix={(v) => changer('Experimentation', v)} />
              <ChoixOuiNonEtatFranceAgrimer legende="Alcool expédié à la carburation" nom="ffa-carbu" valeur={fiche.AideCarbuIndustrie} desactive={lectureSeule} onChoix={(v) => changer('AideCarbuIndustrie', v)} />
              <ChoixOuiNonEtatFranceAgrimer legende="Redistillation" nom="ffa-redistil" valeur={fiche.Redistillation} desactive={lectureSeule} onChoix={(v) => changer('Redistillation', v)} />
              <div className="form-section">Apports retenus</div>
              {(Object.keys(LISTES_SELECTION) as Liaison[]).map((liaison) => {
                const liste = LISTES_SELECTION[liaison];
                const idLegende = `ffa-sel-${liaison}`;
                const grise = lectureSeule || fiche.SoldeAnnexe === true;
                return (
                  <fieldset className="field" key={liaison}>
                    <legend className="label" id={idLegende}>
                      {liste.legende}
                    </legend>
                    <label className="check">
                      <Choix name={`ffa-sel-${liaison}-choix`} checked={selectionActive(liaison)} disabled={grise} onChange={() => changerSelection(liaison, true)} /> Dans la sélection
                    </label>
                    <label className="check">
                      <Choix name={`ffa-sel-${liaison}-choix`} checked={!selectionActive(liaison)} disabled={grise} onChange={() => changerSelection(liaison, false)} /> Hors de la sélection
                    </label>
                    <a
                      className="btn btn--ghost btn--small"
                      href={`#/${liste.route}`}
                      aria-describedby={idLegende}
                      aria-disabled={grise || undefined}
                      onClick={(event) => {
                        event.preventDefault();
                        if (!grise) ouvrirListe(liaison);
                      }}
                    >
                      <Icone nom="filter" />
                      {liste.lien}
                    </a>
                  </fieldset>
                );
              })}
              <div className="form-section">Quantités à affecter</div>
              <Champ>
                <Libelle obligatoire htmlFor="ffa-mode">
                  Mode de calcul
                </Libelle>
                {/* Remplir_ComboModeCalcul : options selon le type d'état (hypothèse provisoire du modèle). */}
                <Liste id="ffa-mode" aria-required="true" disabled={lectureSeule} value={texte(fiche.ModeCalcul ?? MODE_CALCUL_AUCUN)} onChange={(event) => changerModeCalcul(Number(event.target.value))}>
                  {optionsModeCalcul.map((option) => (
                    <option key={option.code} value={texte(option.code)}>
                      {option.libelle}
                    </option>
                  ))}
                </Liste>
              </Champ>
              <Champ>
                <label className="check" htmlFor="ffa-solde">
                  <Case id="ffa-solde" className={fiche.SoldeAnnexe ? 'switch' : 'switch switch--off'} checked={fiche.SoldeAnnexe === true} disabled={lectureSeule} onChange={(event) => changerSolde(event.target.checked)} /> Solde de l'annexe
                </label>
              </Champ>
              <ChampNombreEtatFranceAgrimer id="ffa-vol" libelle="Volume à affecter" unite="En hl." desactive={lectureSeule} valeur={nombres.VOLUMEAAffecter} onSaisie={(v) => saisirNombre('VOLUMEAAffecter', v)} />
              <ChampNombreEtatFranceAgrimer id="ffa-pds" libelle="Poids à affecter" unite="En kg." desactive={lectureSeule} valeur={nombres.PDSAAffecter} onSaisie={(v) => saisirNombre('PDSAAffecter', v)} />
              <ChampNombreEtatFranceAgrimer id="ffa-alcp" libelle="Alcool puissance à affecter" unite="En hl AP." desactive={lectureSeule} valeur={nombres.ALCPAAffecter} onSaisie={(v) => saisirNombre('ALCPAAffecter', v)} />
              <ChampNombreEtatFranceAgrimer id="ffa-coef" libelle="Coefficient d'obtention de l'alcool en puissance" desactive={lectureSeule} valeur={nombres.CoefObtentionAlcool} onSaisie={(v) => saisirNombre('CoefObtentionAlcool', v)} />
              <ChampNombreEtatFranceAgrimer id="ffa-obtenir" libelle="Alcool obtenu à affecter" unite="En hl AP." desactive={lectureSeule} valeur={nombres.AlcoolAObtenir} onSaisie={(v) => saisirNombre('AlcoolAObtenir', v)} />
              <Champ>
                <p className="label" id="ffa-recalcul-titre">
                  Affectation aux apports
                </p>
                <Ligne>
                  <Bouton taille="petit" aria-describedby="ffa-recalcul-titre" disabled={lectureSeule} onClick={recalcul}>
                    <Icone nom="refresh" />
                    Recalcul
                  </Bouton>
                </Ligne>
              </Champ>
              <div className="form-section">Livraison</div>
              <Champ>
                <Libelle obligatoire htmlFor="ffa-datelivr">
                  Date de livraison
                </Libelle>
                <Saisie id="ffa-datelivr" aria-required="true" {...date('DateLivraison')} />
              </Champ>
              <ChampNombreEtatFranceAgrimer id="ffa-livre" libelle="Alcool livré" unite="En hl AP." obligatoire desactive={lectureSeule} valeur={nombres.AlcoolLivre} onSaisie={(v) => saisirNombre('AlcoolLivre', v)} />
              <div className="form-section">Commentaire et observations</div>
              <Champ pleineLargeur>
                <Libelle htmlFor="ffa-comm">Commentaire</Libelle>
                <ZoneTexte id="ffa-comm" readOnly={lectureSeule} value={texte(fiche.Commentaire)} onChange={(event) => changer('Commentaire', event.target.value)} />
              </Champ>
              <Champ pleineLargeur>
                <Libelle htmlFor="ffa-obs">Observations</Libelle>
                <ZoneTexte id="ffa-obs" readOnly={lectureSeule} value={texte(fiche.OBSERVATIONS)} onChange={(event) => changer('OBSERVATIONS', event.target.value)} />
              </Champ>
            </GrilleFormulaire>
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
              {/* Menu de la maquette déplié à l'ouverture : « Imprimer » reste un bouton direct, comme à l'origine. */}
              <MenuDeroulant libelle="Plus d'actions" open onClick={menuToujoursOuvert}>
                <Bouton onClick={imprimer}>
                  <Icone nom="print" />
                  Imprimer
                </Bouton>
              </MenuDeroulant>
              <Bouton onClick={fermerAction}>
                <Icone nom="x" />
                Fermer
              </Bouton>
            </CartePied>
          </Carte>
          <aside className="stack" aria-label="Informations sur l'état">
            <div className="grid-2">
              <InfoEtatFranceAgrimer titre="Type d'état">{libelleType}</InfoEtatFranceAgrimer>
              <InfoEtatFranceAgrimer titre="Campagne">{texte(fiche.Campagne)}</InfoEtatFranceAgrimer>
              <InfoEtatFranceAgrimer titre="Alcool à obtenir">
                <strong className="amount">{formatNombre(nombreSaisi(nombres.AlcoolAObtenir), 2)} hl AP</strong>
              </InfoEtatFranceAgrimer>
              <InfoEtatFranceAgrimer titre="Alcool livré">
                <strong className="amount">{formatNombre(nombreSaisi(nombres.AlcoolLivre), 2)} hl AP</strong>
              </InfoEtatFranceAgrimer>
              <InfoEtatFranceAgrimer titre="Apports affectés">
                {detail.length} {detail.length > 1 ? 'apports' : 'apport'} ·{' '}
                <a
                  href="#fa-detail"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById('fa-detail')?.scrollIntoView();
                  }}
                >
                  voir le détail
                </a>
              </InfoEtatFranceAgrimer>
            </div>
            <Repli titre="Données techniques">
              <Champ>
                <Libelle htmlFor="ffa-datemaj">Date de mise à jour</Libelle>
                <Saisie id="ffa-datemaj" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aria-describedby="ffa-datemaj-aide" />
                <Aide id="ffa-datemaj-aide">Renseignée automatiquement à l'enregistrement.</Aide>
              </Champ>
            </Repli>
          </aside>
        </div>
        <Carte id="fa-detail" aria-labelledby="t-detail">
          <CarteEnTete>
            <h3 className="card__title" id="t-detail">
              Apports affectés à l'état
            </h3>
            <Badge>
              {detail.length} {detail.length > 1 ? 'apports' : 'apport'}
            </Badge>
          </CarteEnTete>
          <ZoneTableau>
            <Tableau>
              <caption>Détail de l'état {idEtat === undefined ? '' : `n° ${texte(idEtat)} `}: apports retenus et quantités affectées</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>N° apport</span>
                    <br />
                    <small>Date</small>
                  </th>
                  <th scope="col">
                    <span>Code</span> · <span>Nom</span>
                    <br />
                    <small>
                      Contrat <span>n°</span> · <span>terminé</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Volume apporté</span>
                    <br />
                    <small>
                      <span>Poids</span> · <span>Alc. puissance</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    Alc. obtenu
                  </th>
                  <th scope="col" className="table__num">
                    <span>Volume affecté</span>
                    <br />
                    <small>
                      <span>Poids</span> · <span>Alc. puissance</span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    Alc. obtenu affecté
                  </th>
                  <th scope="col" className="table__num">
                    <span>Alcool livré</span>
                    <br />
                    <small>VSI</small>
                  </th>
                  <th scope="col" className="table__num">
                    Identifiants
                    <br />
                    <small>
                      <span>Détail</span> · <span>État</span> · <span>Apport</span>
                    </small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {tranche.lignes.map((ligne) => (
                  <tr key={texte(ligne.IDETAT_FRAGRIMER_DETAIL)}>
                    {/* À reprendre : colonnes jointes de REQ_DetailFrAgrimer (apport, apporteur, contrat), sans lecture au contrat. */}
                    <td>
                      <strong>{texte(ligne.IDAPPORTS)}</strong>
                    </td>
                    <td></td>
                    <td className="table__num"></td>
                    <td className="table__num"></td>
                    <td className="table__num">
                      <strong>{formatNombre(ligne.VOLAffecte, 2)} hl</strong>
                      <br />
                      <small className="muted">
                        <span>{formatNombre(ligne.PDSAffecte)} kg</span> · <span>{formatNombre(ligne.ALCPAffecte, 2)} hl AP</span>
                      </small>
                    </td>
                    <td className="table__num">{formatNombre(ligne.AlcObtenuAffecte, 2)} hl AP</td>
                    <td className="table__num">
                      <span>{formatNombre(ligne.AlcLivre, 2)} hl AP</span>
                      <br />
                      <CaseLibellee libelle={`VSI : ${ligne.VSI ? 'oui' : 'non'}`} checked={ligne.VSI === true} disabled={lectureSeule} onChange={(event) => void changerVsi(ligne, event.target.checked)} />
                    </td>
                    <td className="table__num muted">
                      <span>{texte(ligne.IDETAT_FRAGRIMER_DETAIL)}</span> · <span>{texte(ligne.IDETAT_FRAGRIMER_ENTETE)}</span> · <span>{texte(ligne.IDAPPORTS)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {/* Pagination seulement au-delà de 50 lignes : ses « Précédent » / « Suivant » ne doublent pas ceux de la fiche. */}
          {detail.length > LIGNES_PAR_PAGE && (
            <Pagination debut={tranche.debut} fin={tranche.fin} total={detail.length} onPrecedent={() => setPageDetail(tranche.page - 1)} onSuivant={() => setPageDetail(tranche.page + 1)} />
          )}
        </Carte>
        {questionRecalcul && (
          <QuestionOuiNon
            question="Les modifications saisies entraîneront un recalcul du détail."
            detail="Voulez vous continuer?"
            onOui={() => {
              const lancer = questionRecalcul;
              setQuestionRecalcul(null);
              lancer();
            }}
            onNon={() => setQuestionRecalcul(null)}
          />
        )}
      </section>
    </Dialogue>
  );
}
