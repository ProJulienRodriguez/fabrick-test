import { useEffect, useState, type ChangeEvent, type MouseEvent } from 'react';
import { banquesGateway } from '../../../entities/banques';
import { distillerieApporteuseGateway } from '../../../entities/distillerie-apporteuse';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway, type SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import { vitiRecettesDouanesGateway } from '../../../entities/viti-recettes-douanes';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useValeursDialogue } from '../../../shared/router';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  CelluleTitre,
  Champ,
  Espace,
  Etiquette,
  GroupeBoutons,
  Grille,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Pile,
  Point,
  Repli,
  Saisie,
  SectionFormulaire,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import {
  ChampListe,
  ChampSaisie,
  Dialogue,
  Message,
  MessagesEcran,
  MentionObligatoire,
  QuestionOuiNon,
  formatDateHeure,
  formatNombre,
  type MessageDocumente,
  type OptionListe,
} from '../../../shared/ui';
import { optionsVilles, useCodesPostaux, villeUnique } from '../model/codes-postaux';
import {
  CHAMPS_OBLIGATOIRES_SITE,
  QUESTION_ENLEVER_SOUS_ENTREPOSITAIRE,
  champsSiteManquants,
  contenuBase64,
  corpsSite,
  idSite,
  idSousEntrepositaire,
  libelleNombreSousEntrepositaires,
  rangSite,
  saisiesSite,
  sousEntrepositaireChoisiParDefaut,
  trierSousEntrepositaires,
  type ChampListeSite,
  type ChampTexteSite,
  type ModeSite,
  type SaisiesSite,
} from '../model/liste-sites-apporteurs';

/**
 * Fiche site apporteur (dialogue `liste-des-sites-apporteurs-fiche`, modèle de fiche Modele_Fiche_Mere), lot L5 —
 * Apporteurs. Sources : docs/specs/fiche_sites_distilleries.md, docs/origine/fiche_sites_distilleries.md, maquette
 * docs/maquettes/table_sites_distilleries.html (partie `#fiche`).
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les sites sélectionnés, relus par le
 * port de l'entité SITES_DISTILLERIES. Les listes Recette douane, Distillerie apporteuse et Banque sont chargées comme
 * Combos.Charge_Combo_Sur_Table (libellés VITI_RECETTES_DOUANES.LIBELLE, DISTILLERIE_APPORTEUSE.LIBELLE,
 * BANQUES.T4RIBTITU). Les sous-entrepositaires du site sont lus par MAJ_SOUS_ENTREPOSITAIRES (port de l'entité,
 * `GET /api/sous_entrepositaires/page?IDSITES_DISTILLERIES=…`, CONTRAT-LOT.md).
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, SYS_CompteurJDB, paramètres d'affichage [COM-R3] à
 *   [COM-R7]) : services du socle (DEC-13), pas faits par l'écran ; [COM-R8] MDIFenetre_En_Cours : sans équivalent (DEC-30).
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation, Validation(Vrai),
 *   Validation_Creation_Cascade, Annulation) : absent des documents ; le parcours se fait dans les fiches transmises,
 *   Validation(Vrai) est reprise comme un enregistrement sans fermeture.
 * - Avant de changer de fiche ou de fermer, l'origine (_vVerifModification) demande s'il faut appliquer les
 *   modifications : texte de la question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran : SITES_DISTILLERIES n'a pas de cas d'usage
 *   d'écriture dans les contrats (openapi.json : CRUD générique seul) ; à porter côté serveur par son propriétaire.
 * - Ville absente de la table des villes (question « La ville '…' n'est pas référencée… », ajout dans ZCODESPOSTAUX) :
 *   table d'un autre lot sans écriture pour cet écran (voir model/codes-postaux.ts).
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

const FICHE_SOUS_ENTREPOSITAIRE = 'liste-des-sous-entrepositaires-fiche';
const PAGE_LISTE = 'liste-des-sites-apporteurs';

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_SITE, contexte: 'OK (F5), Nouveau (Ins.), Ajouter, Modifier, Consulter · code, numéro d\'accise ou libellé vide' },
  { nature: 'Question', texte: QUESTION_ENLEVER_SOUS_ENTREPOSITAIRE, contexte: 'Enlever (sous-entrepositaires du site) · la ligne n\'est supprimée qu\'après « Oui »' },
];

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function sousTitre(mode: ModeSite, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

function libelleOption(options: readonly OptionListe[], valeur: string): string {
  return options.find((option) => option.valeur === valeur)?.libelle ?? '';
}

/** Valeurs proposées d'une liste chargée par un port : identifiant et libellé. */
function versOptions<T>(lignes: readonly T[], id: (ligne: T) => unknown, libelle: (ligne: T) => unknown): OptionListe[] {
  return lignes
    .map((ligne) => ({ valeur: texte(id(ligne)), libelle: texte(libelle(ligne)) }))
    .filter((option) => option.valeur !== '')
    .sort((a, b) => a.libelle.localeCompare(b.libelle, 'fr'));
}

/** Listes de la fiche (Combos.Charge_Combo_Sur_Table, tri sur le libellé). */
function useListesSite(signaler: (texte: string) => void): Record<ChampListeSite, OptionListe[]> {
  const recettes = useGateway(vitiRecettesDouanesGateway);
  const distilleries = useGateway(distillerieApporteuseGateway);
  const banques = useGateway(banquesGateway);
  const [options, setOptions] = useState<Record<ChampListeSite, OptionListe[]>>({ IDVITI_RECETTES_DOUANES: [], IDDISTILLERIE_APPORTEUSE: [], IDBANQUES: [] });

  useEffect(() => {
    const poser = (champ: ChampListeSite, valeurs: OptionListe[]) => setOptions((courantes) => ({ ...courantes, [champ]: valeurs }));
    recettes
      .list()
      .then((lignes) => poser('IDVITI_RECETTES_DOUANES', versOptions(lignes, (l) => l.IDVITI_RECETTES_DOUANES, (l) => l.LIBELLE)))
      .catch((cause: unknown) => signaler(messageErreur(cause)));
    distilleries
      .list()
      .then((lignes) => poser('IDDISTILLERIE_APPORTEUSE', versOptions(lignes, (l) => l.IDDISTILLERIE_APPORTEUSE, (l) => l.LIBELLE)))
      .catch((cause: unknown) => signaler(messageErreur(cause)));
    banques
      .list()
      .then((lignes) => poser('IDBANQUES', versOptions(lignes, (l) => l.IDBANQUES, (l) => l.T4RIBTITU)))
      .catch((cause: unknown) => signaler(messageErreur(cause)));
  }, []);

  return options;
}

interface PropsSousEntrepositaires {
  site: SitesDistilleries | undefined;
  enSaisie: boolean;
  /** Validation(Vrai) de la fiche avant d'ouvrir un sous-entrepositaire ; rend le site enregistré, ou rien. */
  valider: () => Promise<SitesDistilleries | undefined>;
  signaler: (texte: string, ton: Ton) => void;
}

/** Carte « Sous-entrepositaires du site » (Liste des sous entrepositaires et ses boutons). */
function SousEntrepositairesDuSite({ site, enSaisie, valider, signaler }: Readonly<PropsSousEntrepositaires>) {
  const port = useGateway(sousEntrepositairesGateway);
  const [lignes, setLignes] = useState<SousEntrepositaires[]>([]);
  const [choisi, setChoisi] = useState<number | undefined>(undefined);
  const [question, setQuestion] = useState(false);
  const id = site ? idSite(site) : undefined;

  /** Origine (MAJ_SOUS_ENTREPOSITAIRES) : lecture des sous-entrepositaires du site ; la première ligne est choisie. */
  async function charger(site: number | undefined = id) {
    if (site === undefined || site <= 0) {
      setLignes([]);
      setChoisi(undefined);
      return;
    }
    try {
      const lues = trierSousEntrepositaires(await port.duSite(site));
      setLignes(lues);
      setChoisi((courant) => sousEntrepositaireChoisiParDefaut(lues, courant));
    } catch (cause) {
      signaler(messageErreur(cause), 'erreur');
    }
  }

  useEffect(() => {
    void charger();
  }, [id]);

  /** Validation(Vrai) en saisie ; en consultation, la fiche n'est pas enregistrée. */
  async function siteValide(): Promise<SitesDistilleries | undefined> {
    return enSaisie ? valider() : site;
  }

  /** Origine (Ajouter_Selection) : le site est enregistré, puis un sous-entrepositaire est créé pour lui (mode 2). */
  async function ajouter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const enregistre = await siteValide();
    const idSiteEnregistre = enregistre ? idSite(enregistre) : undefined;
    if (idSiteEnregistre === undefined || idSiteEnregistre <= 0) return;
    ouvrir(FICHE_SOUS_ENTREPOSITAIRE, { mode: 'Création', ids: [], IDSITES_DISTILLERIES: idSiteEnregistre }, () => void charger(idSiteEnregistre));
  }

  /** Origine (Modifier_Selection, Visualiser_Selection) : le site est enregistré, puis le sous-entrepositaire choisi s'ouvre. */
  async function ouvrirChoisi(event: MouseEvent<HTMLAnchorElement>, mode: 'Modif' | 'Visu') {
    event.preventDefault();
    await siteValide();
    if (choisi === undefined) return;
    ouvrir(FICHE_SOUS_ENTREPOSITAIRE, { mode, ids: [choisi] }, () => void charger());
  }

  /** Origine (Supprimer_Selection) : sans ligne choisie, rien ; sinon la question [APP2-R50]. */
  function enlever() {
    if (choisi === undefined) return;
    setQuestion(true);
  }

  /** Réponse « Oui » : suppression par le cas d'usage du lot, puis relecture (MAJ_SOUS_ENTREPOSITAIRES). */
  async function confirmerEnlever() {
    setQuestion(false);
    if (choisi === undefined) return;
    try {
      await port.supprimer(String(choisi));
    } catch (cause) {
      signaler(messageErreur(cause), 'erreur');
      return;
    }
    setChoisi(undefined);
    await charger();
    signaler('Enregistré.', 'succes');
  }

  const nombre = libelleNombreSousEntrepositaires(lignes.length, formatNombre(lignes.length));

  return (
    <Carte aria-labelledby="t-sous" id="t-sous-carte">
      <CarteEnTete>
        <CarteTitre id="t-sous">Sous-entrepositaires du site</CarteTitre>
        <Badge>{nombre}</Badge>
      </CarteEnTete>
      <BarreOutils>
        <a className="btn btn--small" href={`#/${PAGE_LISTE}`} aria-describedby="t-sous" onClick={(event) => void ajouter(event)}>
          <Icone nom="plus" />
          Ajouter
        </a>
        <a className="btn btn--small" href={`#/${PAGE_LISTE}`} aria-describedby="t-sous" onClick={(event) => void ouvrirChoisi(event, 'Modif')}>
          <Icone nom="edit" />
          Modifier
        </a>
        <a className="btn btn--ghost btn--small" href={`#/${PAGE_LISTE}`} aria-describedby="t-sous" onClick={(event) => void ouvrirChoisi(event, 'Visu')}>
          <Icone nom="file" />
          Consulter
        </a>
        <Espace />
        <Bouton variante="danger" taille="petit" aria-describedby="fsd-enlever-q" onClick={enlever}>
          <Icone nom="trash" />
          Enlever
        </Bouton>
      </BarreOutils>
      <p className="hint" id="fsd-enlever-q">
        Enlever le sous-entrepositaire sélectionné demande confirmation : « {QUESTION_ENLEVER_SOUS_ENTREPOSITAIRE} »
      </p>
      <ZoneTableau>
        <Tableau>
          <caption>Sous-entrepositaires rattachés au site</caption>
          <thead>
            <tr>
              <th scope="col">Code · Libellé</th>
              <th scope="col">Numéro d&apos;accise</th>
              <th scope="col">Dernière modification</th>
              <th scope="col" className="table__num">
                Identifiant
                <br />
                <small>Site</small>
              </th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((ligne) => {
              const idLigne = idSousEntrepositaire(ligne);
              const estChoisi = idLigne !== undefined && idLigne === choisi;
              return (
                <tr
                  key={texte(ligne.IDSOUS_ENTREPOSITAIRES)}
                  className={estChoisi ? 'is-selected' : undefined}
                  aria-selected={estChoisi}
                  tabIndex={0}
                  onClick={() => setChoisi(idLigne)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setChoisi(idLigne);
                    }
                  }}
                >
                  <td>
                    <CelluleTitre>
                      <Icone nom="folder" />
                      <span>
                        <strong>{texte(ligne.CODE_SOUS_ENTREPOSITAIRE)}</strong>
                        <small>{texte(ligne.LIBELLE)}</small>
                      </span>
                    </CelluleTitre>
                  </td>
                  <td>{texte(ligne.NUM_ACCISE)}</td>
                  <td>{formatDateHeure(ligne.DATEHEURE_MODIFICATION)}</td>
                  <td className="table__num muted">
                    <span>{texte(ligne.IDSOUS_ENTREPOSITAIRES)}</span>
                    <br />
                    <small>{texte(ligne.IDSITES_DISTILLERIES)}</small>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Tableau>
      </ZoneTableau>
      {lignes.length === 0 && <Vide>Aucun sous-entrepositaire rattaché à ce site.</Vide>}
      {question && <QuestionOuiNon question={QUESTION_ENLEVER_SOUS_ENTREPOSITAIRE} danger onOui={() => void confirmerEnlever()} onNon={() => setQuestion(false)} />}
    </Carte>
  );
}

interface PropsFiche {
  mode: ModeSite;
  fiches: readonly SitesDistilleries[];
}

function FicheSite({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(sitesDistilleriesGateway);
  const [modeCourant, setModeCourant] = useState<ModeSite>(mode);
  const [liste, setListe] = useState<readonly SitesDistilleries[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<SaisiesSite>(() => saisiesSite(mode === 'Création' ? undefined : fiches[0]));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const signaler = (texteAvis: string, ton: Ton = 'erreur') => setAvis({ texte: texteAvis, ton });
  const options = useListesSite((texteErreur) => signaler(texteErreur));
  const codesPostaux = useCodesPostaux((texteErreur) => signaler(texteErreur));

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly SitesDistilleries[] = liste) {
    const borne = rangSite(rang, parcourues.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesSite(parcourues[borne]));
    setModifie(false);
  }

  /** Premier, Precedent, Suivant, Dernier (gclFiche:premier…) : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    afficherFiche(rang);
  }

  function changer<K extends keyof SaisiesSite>(nom: K, valeur: SaisiesSite[K]) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /**
   * Origine (Code postal, à chaque modification et en sortie) : changer le code postal vide la ville ; une seule
   * ville du code postal est prise d'office.
   */
  function changerCodePostal(valeur: string) {
    codesPostaux.charger();
    const seule = villeUnique(codesPostaux.codes, valeur);
    changer('CODEPOSTAL', valeur);
    changer('VILLE', seule?.CodePostal === valeur ? (seule.Ville ?? '') : '');
  }

  /** Origine (Ville, sélection d'une ligne) : la ville choisie donne son code postal. */
  function changerVille(ville: string) {
    changer('VILLE', ville);
    const trouvee = codesPostaux.codes.find((code) => code.Ville === ville && (code.CodePostal ?? '').startsWith(saisies.CODEPOSTAL.trim()));
    if (trouvee?.CodePostal) changer('CODEPOSTAL', trouvee.CodePostal);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<SitesDistilleries | undefined> {
    // Règle d'origine (Controle_Fiche_Local, l. 16 à 18) : code, numéro d'accise et libellé obligatoires.
    if (champsSiteManquants(saisies.CODE_SITE, saisies.NUM_ACCISE, saisies.LIBELLE)) {
      signaler(CHAMPS_OBLIGATOIRES_SITE);
      return undefined;
    }
    const id = courante ? idSite(courante) : undefined;
    try {
      const ecrite = id === undefined ? await port.create(corpsSite(saisies)) : await port.update(String(id), corpsSite(saisies));
      if (id === undefined) {
        // La fiche créée devient la fiche affichée (et passe en modification).
        setListe([ecrite]);
        setPosition(0);
        setModeCourant('Modif');
      } else {
        setListe((actuelles) => actuelles.map((fiche, rang) => (rang === position ? ecrite : fiche)));
      }
      setModifie(false);
      return ecrite;
    } catch (cause) {
      signaler(messageErreur(cause));
      return undefined;
    }
  }

  /** Validation(Vrai) demandée par la carte des sous-entrepositaires : enregistrement sans fermer. */
  async function validerSansFermer(): Promise<SitesDistilleries | undefined> {
    const ecrite = await enregistrer();
    if (ecrite) setAvis({ texte: 'Enregistré.', ton: 'succes' });
    return ecrite;
  }

  async function okF5() {
    if (!enSaisie) return;
    const enModification = modeCourant === 'Modif';
    const ecrite = await enregistrer();
    if (!ecrite) return;
    if (enModification) {
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme (Terminaison).
      fermer();
      return;
    }
    // Origine (Validation, mode « Création », bFermerApresCreation = Faux) : la fiche créée reste affichée.
    setSaisies(saisiesSite(ecrite));
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!enSaisie) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(saisiesSite(undefined));
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  /** Origine (AjouterImage, Logo du site : aucun logo chargé, choisir une image et BtnAjouterImage) : sélecteur d'image du poste ; équivalent web : choix d'un fichier. */
  function ajouterImage() {
    if (!enSaisie) return;
    document.getElementById('fsd-logo-fichier')?.click();
  }

  /**
   * Origine (AjouterImage) : sélecteur abandonné (sFichier = ""), rien ne change. L'abandon du sélecteur de fichier émet
   * `cancel`, qui remonte jusqu'au dialogue de la fiche et le fermerait comme Échap : il est arrêté sur le champ.
   */
  useEffect(() => {
    const champ = document.getElementById('fsd-logo-fichier');
    const arreter = (event: Event) => event.stopPropagation();
    champ?.addEventListener('cancel', arreter);
    return () => champ?.removeEventListener('cancel', arreter);
  }, []);

  function imageChoisie(event: ChangeEvent<HTMLInputElement>) {
    const fichier = event.target.files?.[0];
    event.target.value = '';
    // Origine : sans fichier choisi, rien ne change.
    if (!fichier) return;
    const lecteur = new FileReader();
    // À reprendre : taille et format d'image admis par le serveur (openapi.json : chaîne base64, sans limite décrite).
    lecteur.onload = () => changer('Logo', contenuBase64(String(lecteur.result ?? '')));
    lecteur.readAsDataURL(fichier);
  }

  /** Origine (EnleverImage) : le logo est vidé et la fiche est marquée modifiée. */
  function enleverImage() {
    if (!enSaisie) return;
    changer('Logo', '');
  }

  const saisie = (nom: ChampTexteSite, longueur: number) => ({
    value: saisies[nom],
    maxLength: longueur,
    disabled: !enSaisie,
    onChange: (event: ChangeEvent<HTMLInputElement>) => changer(nom, event.target.value),
  });
  const listeDe = (nom: ChampListeSite) => ({
    value: saisies[nom],
    disabled: !enSaisie,
    options: options[nom],
    optionVide: '',
    onChange: (event: ChangeEvent<HTMLSelectElement>) => changer(nom, event.target.value),
  });

  const titre = saisies.LIBELLE.trim() || texte(courante?.LIBELLE) || 'Nouveau site apporteur';
  const recette = libelleOption(options.IDVITI_RECETTES_DOUANES, saisies.IDVITI_RECETTES_DOUANES);
  const banque = libelleOption(options.IDBANQUES, saisies.IDBANQUES);
  const distillerie = libelleOption(options.IDDISTILLERIE_APPORTEUSE, saisies.IDDISTILLERIE_APPORTEUSE);
  const resume = [
    saisies.CODE_SITE && `Site apporteur ${saisies.CODE_SITE}`,
    saisies.CODE_APPORT && `code apport ${saisies.CODE_APPORT}`,
    distillerie,
    sousTitre(modeCourant, position + 1, liste.length),
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <section className="stack" data-page="liste-des-sites-apporteurs-fiche" aria-labelledby="t-fiche-site">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-site">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{resume}</CarteSousTitre>
      </Carte>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Grille colonnes="principale">
        <Carte aria-labelledby="t-saisie-site">
          <CarteEnTete>
            <CarteTitre id="t-saisie-site">Fiche site apporteur</CarteTitre>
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
          <MentionObligatoire />
          <GrilleFormulaire>
            <SectionFormulaire>Identification</SectionFormulaire>
            <ChampSaisie id="fsd-code" libelle="Code" obligatoire {...saisie('CODE_SITE', 20)} />
            <ChampSaisie id="fsd-apport" libelle="Code apport" {...saisie('CODE_APPORT', 20)} />
            <ChampSaisie id="fsd-libelle" libelle="Libellé" obligatoire {...saisie('LIBELLE', 50)} />
            <ChampSaisie id="fsd-nom" libelle="Nom du site" {...saisie('NOM_SITE', 50)} />
            <ChampSaisie id="fsd-accise" libelle="Numéro d'accise" obligatoire {...saisie('NUM_ACCISE', 20)} />
            <SectionFormulaire>Adresse et contact</SectionFormulaire>
            <ChampSaisie id="fsd-adr1" libelle="Adresse" {...saisie('ADRESSE1', 100)} />
            <ChampSaisie id="fsd-adr2" libelle="Complément d'adresse" {...saisie('ADRESSE2', 100)} />
            <Champ pleineLargeur>
              <Etiquette id="fsd-cpville">CP et ville</Etiquette>
              <Ligne>
                {/* Libellé-bouton d'origine : aucun effet dans le code (traitement en commentaire, Menu.Menu_CP). */}
                <Bouton variante="fantome" taille="petit" aria-describedby="fsd-cpville">
                  <Icone nom="search" />
                  CP et ville
                </Bouton>
                <Saisie
                  aria-label="Code postal"
                  maxLength={10}
                  value={saisies.CODEPOSTAL}
                  disabled={!enSaisie}
                  onFocus={codesPostaux.charger}
                  onChange={(event) => changerCodePostal(event.target.value)}
                />
                <Liste aria-label="Ville" value={saisies.VILLE} disabled={!enSaisie} onFocus={codesPostaux.charger} onChange={(event) => changerVille(event.target.value)}>
                  <option value=""></option>
                  {optionsVilles(codesPostaux.codes, saisies.CODEPOSTAL, saisies.VILLE).map((option) => (
                    <option key={option.valeur} value={option.valeur}>
                      {option.libelle}
                    </option>
                  ))}
                </Liste>
              </Ligne>
            </Champ>
            <ChampSaisie id="fsd-tel1" type="tel" libelle="Téléphone 1" {...saisie('TELEPHONE1', 20)} />
            <ChampSaisie id="fsd-tel2" type="tel" libelle="Téléphone 2" {...saisie('TELEPHONE2', 20)} />
            <ChampSaisie id="fsd-port" type="tel" libelle="Téléphone portable" {...saisie('TELEPHONEPORTABLE', 20)} />
            <ChampSaisie id="fsd-fax" type="tel" libelle="Télécopie" {...saisie('TELECOPIE', 20)} />
            <ChampSaisie id="fsd-mail" libelle="Adresse électronique" {...saisie('ADRESSEEMAIL', 80)} />
            <ChampSaisie id="fsd-web" libelle="Site internet" {...saisie('ADRESSESITE', 80)} />
            <SectionFormulaire>Identifiants réglementaires</SectionFormulaire>
            <ChampSaisie id="fsd-sav" libelle="Code FranceAgriMer" {...saisie('CodeFRAgrimer', 6)} />
            <ChampSaisie id="fsd-grpsav" libelle="N° de groupe FranceAgriMer" inputMode="numeric" {...saisie('GRPFRAgrimer', 6)} />
            <ChampSaisie id="fsd-insee" libelle="Code INSEE" {...saisie('INSE', 14)} />
            <ChampSaisie id="fsd-ape" libelle="Code APE" {...saisie('APE', 4)} />
            <ChampSaisie id="fsd-ppmcvi" libelle="Code PPMCVI" {...saisie('PPMCVI', 15)} />
            <ChampSaisie id="fsd-tva" libelle="Numéro de TVA" {...saisie('NUM_TVA', 20)} />
            <ChampSaisie id="fsd-siret" libelle="Numéro de SIRET" {...saisie('NUM_SIRET', 20)} />
            <SectionFormulaire>Rattachements</SectionFormulaire>
            <ChampListe id="fsd-recette" libelle="Recette douane" {...listeDe('IDVITI_RECETTES_DOUANES')} />
            <ChampListe id="fsd-distil" libelle="Distillerie apporteuse" {...listeDe('IDDISTILLERIE_APPORTEUSE')} />
            <ChampListe id="fsd-banque" libelle="Banque" {...listeDe('IDBANQUES')} />
            <Champ>
              <Libelle className="check" htmlFor="fsd-reloge">
                <Case
                  id="fsd-reloge"
                  className="switch"
                  checked={saisies.GENERATION_RELOGEMENT_ENTREE}
                  disabled={!enSaisie}
                  onChange={(event) => changer('GENERATION_RELOGEMENT_ENTREE', event.target.checked)}
                />{' '}
                Génération des relogements en entrée
              </Libelle>
            </Champ>
          </GrilleFormulaire>
          <CartePied>
            <Bouton variante="principal" aria-keyshortcuts="F5" disabled={!enSaisie} onClick={() => void okF5()}>
              <Icone nom="check" />
              OK (F5)
            </Bouton>
            <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
              <Icone nom="edit" />
              Modifier (Ctrl+M)
            </Bouton>
            <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
              <Icone nom="plus" />
              Nouveau (Ins.)
            </Bouton>
            <Espace />
            {/* Menu de la maquette déplié : « Imprimer » reste un bouton direct. Origine (RADImprime) : voir l'en-tête. */}
            <MenuDeroulant libelle="Plus d'actions" open>
              <Bouton onClick={() => setAvis(null)}>
                <Icone nom="print" />
                Imprimer
              </Bouton>
            </MenuDeroulant>
            {/* Origine (Annulation → Terminaison) : la fiche se ferme ; voir l'en-tête pour la question non reprise. */}
            <Bouton onClick={() => fermer()}>
              <Icone nom="x" />
              Fermer
            </Bouton>
          </CartePied>
        </Carte>
        <Pile aria-label="Informations sur le site">
          <Carte aria-labelledby="t-logo-site">
            <CarteEnTete>
              <CarteTitre id="t-logo-site">Logo du site</CarteTitre>
            </CarteEnTete>
            <Bouton variante="fantome" aria-describedby="t-logo-site" aria-label="Logo du site : aucun logo chargé, choisir une image" onClick={ajouterImage}>
              {saisies.Logo ? (
                <img src={`data:image;base64,${saisies.Logo}`} alt="" width={64} height={64} />
              ) : (
                <>
                  <Icone nom="file" grande />
                  Aucun logo chargé
                </>
              )}
            </Bouton>
            <Ligne>
              <Bouton taille="petit" aria-describedby="t-logo-site" onClick={ajouterImage}>
                <Icone nom="plus" />
                Ajouter un logo
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-describedby="t-logo-site" onClick={enleverImage}>
                <Icone nom="x" />
                Enlever le logo
              </Bouton>
            </Ligne>
            <Saisie id="fsd-logo-fichier" type="file" accept=".jpg,.jpeg,.bmp,.gif,image/jpeg,image/bmp,image/gif" hidden aria-label="Fichier du logo" onChange={imageChoisie} />
          </Carte>
          <Pile>
            <div>
              <Etiquette>Recette douane</Etiquette>
              <p>{recette}</p>
            </div>
            <div>
              <Etiquette>Banque</Etiquette>
              <p>{banque}</p>
            </div>
            <div>
              <Etiquette>Relogements en entrée</Etiquette>
              <p>
                <Badge ton="info">
                  <Point />
                  {saisies.GENERATION_RELOGEMENT_ENTREE ? 'Générés' : 'Non générés'}
                </Badge>
              </p>
            </div>
          </Pile>
          <Repli titre="Données techniques">
            <ChampSaisie
              id="fsd-datemaj"
              libelle="Date de mise à jour"
              readOnly
              value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)}
              aide="Renseignée automatiquement à l'enregistrement."
            />
          </Repli>
        </Pile>
      </Grille>
      <SousEntrepositairesDuSite site={courante} enSaisie={enSaisie} valider={validerSansFermer} signaler={signaler} />
      <MessagesEcran titre="Messages de la fiche" messages={MESSAGES} />
    </section>
  );
}

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesSitesApporteursFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(sitesDistilleriesGateway);
  const mode: ModeSite = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<SitesDistilleries[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idSite(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is SitesDistilleries => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche site apporteur" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheSite mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
