import { useEffect, useState, type MouseEvent } from 'react';
import { sysChampsComplementsDefinitionGateway, type SysChampsComplementsDefinition } from '../../../entities/sys-champs-complements-definition';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import {
  Aide,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Champ,
  Espace,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  Montant,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { FilArianePage, Message, QuestionOuiNon, formatNombre } from '../../../shared/ui';
import {
  MESSAGE_NOM_OBLIGATOIRE,
  QUESTION_CONFIRMATION,
  choixDeLigne,
  construireArbre,
  controlerSortie,
  definitionModifiee,
  libelleChamp,
  lignesDeDefinition,
  nomObligatoireManquant,
  reinitialiserValeurs,
  valeurApresSortie,
  valeurDuCalendrier,
  verrouillerLignes,
  type LigneConfiguration,
} from '../model/complements';
import {
  ETAT_INITIAL,
  TAILLES,
  TexteMisEnForme,
  aligner,
  appliquer,
  inserer,
  lireMiseEnForme,
  selectionDans,
  type Alignement,
  type EtatMiseEnForme,
} from './TexteMisEnForme';

/**
 * Page « Compléments » (lot L4 — Paramétrage) : configuration d'un champ complémentaire, d'après sa maquette
 * (docs/maquettes/fen_complements.html), sa spécification (docs/specs/fen_complements.md) et le code d'origine
 * (docs/origine/fen_complements.md, classe de configuration : docs/origine/procedures-2.md l. 447-1080).
 *
 * Ouverte par son adresse (depuis le menu principal) : pas de table liée (sTableHF_Lie = "") ni de mode
 * « Visu » ; l'enregistrement passe par PUT. Avec une table liée (appel depuis la saisie des compléments),
 * il passerait par l'opération « valider » du port (CONTRAT-LOT.md).
 * À reprendre : table liée et mode d'affichage transmis par l'écran appelant (une page n'en reçoit pas) ;
 * en mode « Visu », l'origine grise le groupe GP_VISU dont le contenu n'est pas dans les documents.
 */

/** sTableHF_Lie : vide pour une ouverture par l'adresse de la page. */
const TABLE_LIEE = '';

/** Temps laissé pour lire « Enregistré. » avant la fermeture d'origine (bFermeEcran). */
const DELAI_FERMETURE_MS = 1200;

/** Couleurs de la combo d'origine (Couleur — Initialisation) : libellés non lisibles dans les sources, déduits des constantes. */
const COULEURS = ['Noir', 'Blanc', 'Cyan clair', 'Magenta clair', 'Rouge foncé', 'Rouge clair', 'Bleu foncé', 'Bleu clair', 'Vert foncé', 'Vert clair'];

const ID_TEXTE = 'complements-texte';
const ID_LIBELLE_TEXTE = 'complements-texte-libelle';

/**
 * Polices proposées : l'origine liste les polices du poste (PoliceListe), sans équivalent dans le navigateur ;
 * la liste est celle de la maquette, Arial choisie à l'ouverture comme à l'origine.
 */
const POLICES = ['Arial', 'Calibri', 'Times New Roman', 'Verdana'];

/** Garde la sélection du texte quand on clique un bouton de la barre de mise en forme. */
function garderSelection(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
}

type Ton = 'info' | 'succes' | 'erreur';

function idDe(definition: SysChampsComplementsDefinition): string {
  return definition.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION === undefined ? '' : String(definition.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION);
}

/**
 * Après le choix d'une valeur (Image — Clic) : valeur choisie reportée (rien si le choix est abandonné), puis
 * pour les lignes 2, 13 et 14 Verrouille_Ligne et, pour la ligne 2, Reinitialise_Valeur_Par_Defaut.
 */
function apresChoix(lignes: readonly LigneConfiguration[], numero: number, valeur: string | null): LigneConfiguration[] {
  let suite = valeur === null ? [...lignes] : lignes.map((l) => (l.numero === numero ? { ...l, valeur } : l));
  if ([2, 13, 14].includes(numero)) suite = verrouillerLignes(suite, TABLE_LIEE);
  if (numero === 2) suite = reinitialiserValeurs(suite);
  return suite;
}

interface PropsLigne {
  ligne: LigneConfiguration;
  choisie: boolean;
  refusee: boolean;
  onChoisir: () => void;
  onSaisir: (valeur: string) => void;
  onSortir: () => void;
  onImage: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/** Ligne de Table_Complements : saisie libre si elle n'a pas de bouton de choix (Image = "") ; grisée, elle ne se choisit pas. */
function LigneParametre({ ligne, choisie, refusee, onChoisir, onSaisir, onSortir, onImage }: Readonly<PropsLigne>) {
  const idParametre = `p-${ligne.numero}`;
  const saisieLibre = !ligne.choix && !ligne.grisee;
  const date = ligne.numero === 8 || ligne.numero === 9;
  return (
    <tr className={choisie ? 'is-selected' : undefined} aria-selected={choisie} aria-disabled={ligne.grisee || undefined} onClick={onChoisir}>
      <td className="table__num">
        {ligne.numero}
      </td>
      <td>
        <strong id={idParametre} className={ligne.grisee ? 'muted' : undefined}>
          {ligne.numero === 1 ? `${ligne.parametre} *` : ligne.parametre}
        </strong>
      </td>
      <td>
        <Saisie
         
          aria-labelledby={idParametre}
          aria-required={ligne.numero === 1 || undefined}
          aria-describedby={ligne.numero === 1 ? 'regle-nom' : undefined}
          aria-invalid={refusee || undefined}
          readOnly={!saisieLibre}
          inputMode={[4, 6, 7].includes(ligne.numero) ? 'numeric' : undefined}
          value={ligne.valeur}
          onFocus={onChoisir}
          onChange={(event) => onSaisir(event.target.value)}
          onBlur={saisieLibre ? onSortir : undefined}
        />
      </td>
      <td className="table__actions">
        {ligne.choix && !ligne.grisee && (
          <a className="btn btn--ghost btn--small" href="#/complements" aria-label={`Choisir la valeur « ${ligne.parametre} »`} onClick={onImage}>
            <Icone nom={date ? 'calendar' : 'list'} />
            Choisir
          </a>
        )}
        {saisieLibre && <span className="muted">Saisie libre</span>}
      </td>
      <td className="table__num muted">
        {ligne.idComplement}
      </td>
    </tr>
  );
}

export default function Complements() {
  const complements = useGateway(sysChampsComplementsDefinitionGateway);
  const [definitions, setDefinitions] = useState<SysChampsComplementsDefinition[]>([]);
  /** Gestion_Complement:sBrancheEncours : identifiant du champ affiché. */
  const [idChoisi, setIdChoisi] = useState('');
  const [lignes, setLignes] = useState<LigneConfiguration[]>([]);
  /** Saisie_Aide.SaisieTexte : texte (commentaire) du champ. */
  const [texte, setTexte] = useState('');
  /** tComplement_Configuration_Modifies : une ligne en attente d'enregistrement. */
  const [modifie, setModifie] = useState(false);
  const [ligneChoisie, setLigneChoisie] = useState<number | null>(null);
  /** Ligne dont la sortie a été refusée (RepriseSaisie) : « OK » attend sa correction. */
  const [refusee, setRefusee] = useState<number | null>(null);
  /** Champ demandé dans l'arbre pendant la question de confirmation. */
  const [demande, setDemande] = useState<string | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const [prete, setPrete] = useState(false);
  const [miseEnForme, setMiseEnForme] = useState<EtatMiseEnForme>(ETAT_INITIAL);
  /** Couleur — Initialisation : « Noir » (rang 1). */
  const [couleur, setCouleur] = useState('1');

  const definition = definitions.find((d) => idDe(d) === idChoisi);
  const arbre = construireArbre(definitions, TABLE_LIEE);
  const valeurLigne2 = lignes.find((l) => l.numero === 2)?.valeur ?? '';

  function afficherChamp(id: string, liste: readonly SysChampsComplementsDefinition[]) {
    const trouvee = liste.find((d) => idDe(d) === id);
    setIdChoisi(id);
    setLignes(trouvee ? lignesDeDefinition(trouvee, TABLE_LIEE) : []);
    setTexte(trouvee ? (trouvee.Commentaire ?? '') : '');
    setLigneChoisie(null);
    setRefusee(null);
  }

  /** Construit_Arbre_Configurations : lecture des définitions ; l'arbre devient la liste des champs. */
  async function charger(): Promise<SysChampsComplementsDefinition[]> {
    try {
      const lues = await complements.list();
      setDefinitions(lues);
      return lues;
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
      return [];
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger().then((lues) => {
      // Déduction : l'arbre d'origine s'ouvre sans feuille choisie ; la liste de la page montre le premier champ.
      const premier = construireArbre(lues, TABLE_LIEE)[0]?.champs[0];
      if (premier) afficherChamp(idDe(premier), lues);
    });
  }, []);

  /** Enregistre_Ligne_Table_Configurations : la configuration affichée est à enregistrer. */
  function enregistrerLigne() {
    if (definition && definitionModifiee(definition, lignes, texte)) setModifie(true);
  }

  /**
   * Valide_Enregistrement_Complements(bDemandeConfirmation, bFermeEcran), une fois la confirmation obtenue :
   * [COM-R277] nom vide → « Nom du champ complémentaire obligatoire », rien n'est écrit ;
   * sinon écriture par le port ([COM-R113] appliquée par le serveur), puis relecture des champs.
   * Renvoie faux si l'enregistrement est refusé.
   */
  async function enregistrer(): Promise<{ ok: boolean; liste: SysChampsComplementsDefinition[] }> {
    const modifiee = definition ? definitionModifiee(definition, lignes, texte) : null;
    if (!modifiee) return { ok: true, liste: definitions };
    // Règle d'origine : [COM-R277] (Valide_Enregistrement_Complements l. 18-21, procedures-2.md l. 872).
    if (nomObligatoireManquant(modifiee)) {
      setAvis({ texte: MESSAGE_NOM_OBLIGATOIRE, ton: 'info' });
      return { ok: false, liste: definitions };
    }
    // L'identifiant est dans l'adresse (lecture seule dans le contrat) : il ne passe pas dans le corps.
    const champs: Record<string, unknown> = { ...modifiee };
    delete champs.IDSYS_CHAMPS_COMPLEMENTS_DEFINITION;
    try {
      if (TABLE_LIEE === '') await complements.update(idChoisi, champs);
      else await complements.valider(idChoisi, TABLE_LIEE, champs);
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
      return { ok: false, liste: definitions };
    }
    setModifie(false);
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
    return { ok: true, liste: await charger() };
  }

  /**
   * Choix d'un champ dans l'arbre (Ajout_Ligne_Table_Configurations) : une modification en cours est d'abord
   * confirmée (« Confirmez vous l'enregistrement du  champ complémentaire modifié ? ») ; si l'enregistrement est
   * refusé, le champ affiché reste choisi.
   */
  function choisirChamp(id: string) {
    setAvis(null);
    if (modifie) {
      setDemande(id);
      return;
    }
    afficherChamp(id, definitions);
  }

  async function confirmer(oui: boolean) {
    const id = demande ?? '';
    setDemande(null);
    if (!oui) {
      // « Je ne confirme » : la modification est abandonnée (Dimension du tableau à 0), l'arbre relu.
      setModifie(false);
      afficherChamp(id, await charger());
      return;
    }
    const resultat = await enregistrer();
    if (resultat.ok) afficherChamp(id, resultat.liste);
  }

  /** Table_Complements — Sélection d'une ligne : une ligne grisée ne se choisit pas (TableSelectMoins). */
  function choisirLigne(ligne: LigneConfiguration) {
    setLigneChoisie(ligne.grisee ? null : ligne.numero);
  }

  function saisir(numero: number, valeur: string) {
    setLignes((courantes) => courantes.map((l) => (l.numero === numero ? { ...l, valeur } : l)));
  }

  /** Valeur — Sortie du champ : contrôle de la ligne (message d'origine), puis Enregistre_Ligne_Table_Configurations. */
  function sortir(ligne: LigneConfiguration) {
    const erreur = controlerSortie(ligne.numero, ligne.valeur, valeurLigne2);
    if (erreur) {
      setAvis({ texte: erreur, ton: 'erreur' });
      setRefusee(ligne.numero);
      return;
    }
    setRefusee(null);
    if (refusee !== null) setAvis(null);
    saisir(ligne.numero, valeurApresSortie(ligne.numero, ligne.valeur));
    setModifie(true);
  }

  /**
   * Image — Clic : Selectionne_Valeur_Configuration (liste de valeurs ou calendrier), puis pour les lignes 2, 13
   * et 14 Verrouille_Ligne et, pour la ligne 2, Reinitialise_Valeur_Par_Defaut et Enregistre_Ligne.
   */
  function image(event: MouseEvent<HTMLAnchorElement>, ligne: LigneConfiguration) {
    event.preventDefault();
    event.stopPropagation();
    if (ligne.grisee) return;
    setLigneChoisie(ligne.numero);
    const choix = choixDeLigne(ligne.numero);
    const appliquer = (valeur: string | null) => {
      setLignes((courantes) => apresChoix(courantes, ligne.numero, valeur));
      if (valeur !== null || ligne.numero === 2) setModifie(true);
    };
    if (choix?.nature === 'liste') {
      ouvrir('choix-param', { sListe: choix.liste, sValeur: ligne.valeur, bAutoriseSuppression: false }, (resultat) => {
        appliquer(typeof resultat === 'string' && resultat !== '' ? resultat : null);
      });
    } else if (choix?.nature === 'calendrier') {
      // À reprendre : noms des paramètres d'ouverture du calendrier (OuvrePopup(Fen_Calendrier, vrai, sDate)) à convenir avec L20.
      ouvrir('selection-d-une-date', { date: ligne.valeur }, (resultat) => appliquer(valeurDuCalendrier(resultat)));
    }
  }

  /** OK — Clic : Valide_Enregistrement_Complements(faux, vrai), sans confirmation, puis fermeture de la page. */
  async function ok() {
    if (refusee !== null) return;
    setAvis(null);
    if (!modifie) {
      fermer();
      return;
    }
    const resultat = await enregistrer();
    if (resultat.ok) window.setTimeout(() => fermer(), DELAI_FERMETURE_MS);
  }

  /** BtnCouper / BtnCopier / BtnColler : presse-papiers sur la sélection du texte (équivalent du navigateur). */
  async function copier(couper: boolean) {
    if (!selectionDans(ID_TEXTE)) return;
    try {
      await navigator.clipboard.writeText(window.getSelection()?.toString() ?? '');
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
      return;
    }
    // Origine (BtnCouper) : saisietexte..modifie = vrai, puis la sélection est retirée du texte.
    if (couper) setTexte(appliquer(ID_TEXTE, 'delete'));
  }

  async function coller() {
    try {
      const colle = await navigator.clipboard.readText();
      setTexte(inserer(ID_TEXTE, colle));
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  /** StyleGras, StyleItalique, StyleSouligné : bascule du style de la sélection (RTFSélection). */
  function basculer(commande: 'bold' | 'italic' | 'underline') {
    setTexte(appliquer(ID_TEXTE, commande));
    suivreCurseur();
  }

  /** BtnGauche, BtnCentrer, BtnDroite, BtnJustifier : alignement de la sélection, les autres boutons relâchés. */
  function alignerTexte(alignement: Alignement) {
    setTexte(aligner(ID_TEXTE, alignement));
    setMiseEnForme((etat) => ({ ...etat, alignement }));
  }

  /** Police — Sélection d'une ligne : police de la sélection. */
  function changerPolice(police: string) {
    setMiseEnForme((etat) => ({ ...etat, police }));
    setTexte(appliquer(ID_TEXTE, 'fontName', police));
  }

  /** TaillePolice — Sélection d'une ligne : taille de la sélection. */
  function changerTaille(points: string) {
    setMiseEnForme((etat) => ({ ...etat, taille: points }));
    const rang = TAILLES.find((t) => t.points === points)?.rang;
    if (rang) setTexte(appliquer(ID_TEXTE, 'fontSize', rang));
  }

  /** ModifierMiseEnForme : les réglages suivent le texte sous le curseur. */
  function suivreCurseur() {
    setMiseEnForme(lireMiseEnForme());
  }

  /**
   * BtnCorrigé : l'origine pilote le correcteur de Word sur le poste (bCorrigerTexte) ; la vérification est faite
   * par le correcteur du navigateur dans le texte (DECISIONS.md, scénarios « Vérifier l'orthographe » hors périmètre).
   * Règles d'origine, propres à l'appel de Word, sans message lisible dans les sources :
   * [PAR-R1] type de vérification hors 1 à 3 ; [PAR-R2] texte vide ; [PAR-R3] presse-papiers vide ;
   * [PAR-R4] synonymes sans sélection ; [PAR-R5] Word absent du poste.
   */
  function verifierOrthographe() {
    document.getElementById(ID_TEXTE)?.focus();
  }

  if (!prete) return <div aria-busy="true" />;

  const texteActif = definition !== undefined;

  return (
    <div data-page={"complements"}>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: '' }, { libelle: 'Compléments' }]} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Compléments</h1>
          <p className="page-subtitle">Configuration d'un champ complémentaire : ses paramètres, puis le texte qui l'accompagne.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <div className="grid-main" data-page="complements">
        <Carte aria-labelledby="t-parametres">
          <CarteEnTete>
            <div>
              <CarteTitre id="t-parametres">{definition ? `Champ « ${libelleChamp(definition)} »` : 'Champs complémentaires'}</CarteTitre>
              {definition && <CarteSousTitre>{`Champ complémentaire de la table ${definition.Table_Lie ?? ''}`}</CarteSousTitre>}
            </div>
          </CarteEnTete>
          <Champ>
            <Libelle>Champs complémentaires</Libelle>
            <Liste value={idChoisi} onChange={(event) => choisirChamp(event.target.value)}>
              <option value="">—</option>
              {arbre.map((branche) => (
                <optgroup key={branche.table} label={branche.table}>
                  {branche.champs.map((champ) => (
                    <option key={idDe(champ)} value={idDe(champ)}>
                      {libelleChamp(champ)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </Liste>
          </Champ>
          <Aide>Les champs marqués * sont obligatoires. Le bouton « Choisir » ouvre la liste des valeurs possibles, ou le calendrier pour une date.</Aide>
          <ZoneTableau>
            <Tableau>
              <caption>{definition ? `Paramètres de configuration du champ complémentaire « ${definition.Nom_Champ ?? ''} »` : 'Paramètres de configuration du champ complémentaire'}</caption>
              <thead>
                <tr>
                  <th scope="col" className="table__num">
                    N°
                  </th>
                  <th scope="col">
                    Paramètre
                  </th>
                  <th scope="col">
                    Valeur
                  </th>
                  <th scope="col" className="table__actions">
                    Choix
                  </th>
                  <th scope="col" className="table__num">
                    Identifiant
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((ligne) => (
                  <LigneParametre
                    key={ligne.numero}
                    ligne={ligne}
                    choisie={ligneChoisie === ligne.numero}
                    refusee={refusee === ligne.numero}
                    onChoisir={() => choisirLigne(ligne)}
                    onSaisir={(valeur) => saisir(ligne.numero, valeur)}
                    onSortir={() => sortir(ligne)}
                    onImage={(event) => image(event, ligne)}
                  />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <Aide id="regle-nom">Le nom du champ est obligatoire : s'il est vide, l'enregistrement s'arrête sur le message « Nom du champ complémentaire obligatoire ».</Aide>
        </Carte>
        <Carte aria-labelledby="t-texte">
          <CarteEnTete>
            <CarteTitre id="t-texte">Texte du champ</CarteTitre>
          </CarteEnTete>
          <GrilleFormulaire>
            <Champ>
              <Libelle>Police</Libelle>
              <Liste disabled={!texteActif} value={miseEnForme.police} onChange={(event) => changerPolice(event.target.value)}>
                {!POLICES.includes(miseEnForme.police) && <option>{miseEnForme.police}</option>}
                {POLICES.map((police) => (
                  <option key={police}>{police}</option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle>Taille de la police</Libelle>
              <Liste disabled={!texteActif} value={miseEnForme.taille} onChange={(event) => changerTaille(event.target.value)}>
                {TAILLES.map((taille) => (
                  <option key={taille.points}>{taille.points}</option>
                ))}
              </Liste>
            </Champ>
            <Champ pleineLargeur>
              <Libelle>Couleur de la police</Libelle>
              {/*
               * La liste se choisit (« Noir » à l'ouverture, valeur d'origine).
               * À reprendre : l'application de la couleur à la sélection (Couleur — Sélection d'une ligne,
               * RTFSélection(rtfCouleur)) demande les valeurs des dix couleurs d'origine, qui ne sont pas des jetons
               * du design system (couleur en dur refusée dans un écran).
               */}
              <Liste disabled={!texteActif} value={couleur} onChange={(event) => setCouleur(event.target.value)}>
                {COULEURS.map((couleur, rang) => (
                  <option key={couleur} value={String(rang + 1)}>
                    {couleur}
                  </option>
                ))}
              </Liste>
            </Champ>
          </GrilleFormulaire>
          <div className="toolbar" role="toolbar" aria-label="Mise en forme du texte">
            <GroupeBoutons role="group" aria-label="Style">
              <Bouton variante="fantome" taille="petit" aria-pressed={miseEnForme.gras} disabled={!texteActif} onMouseDown={garderSelection} onClick={() => basculer('bold')}>
                Gras
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-pressed={miseEnForme.italique} disabled={!texteActif} onMouseDown={garderSelection} onClick={() => basculer('italic')}>
                Italique
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-pressed={miseEnForme.souligne} disabled={!texteActif} onMouseDown={garderSelection} onClick={() => basculer('underline')}>
                Souligné
              </Bouton>
            </GroupeBoutons>
            <GroupeBoutons role="group" aria-label="Alignement">
              <Bouton variante="fantome" taille="petit" aria-pressed={miseEnForme.alignement === 'gauche'} disabled={!texteActif} onMouseDown={garderSelection} onClick={() => alignerTexte('gauche')}>
                Alignement à gauche
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-pressed={miseEnForme.alignement === 'centre'} disabled={!texteActif} onMouseDown={garderSelection} onClick={() => alignerTexte('centre')}>
                Centrer
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-pressed={miseEnForme.alignement === 'droite'} disabled={!texteActif} onMouseDown={garderSelection} onClick={() => alignerTexte('droite')}>
                Alignement à droite
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-pressed={miseEnForme.alignement === 'justifie'} disabled={!texteActif} onMouseDown={garderSelection} onClick={() => alignerTexte('justifie')}>
                Justifier
              </Bouton>
            </GroupeBoutons>
            <GroupeBoutons role="group" aria-label="Presse-papiers">
              <Bouton variante="fantome" taille="petit" disabled={!texteActif} onMouseDown={garderSelection} onClick={() => void copier(true)}>
                Couper
              </Bouton>
              <Bouton variante="fantome" taille="petit" disabled={!texteActif} onMouseDown={garderSelection} onClick={() => void copier(false)}>
                Copier
              </Bouton>
              <Bouton variante="fantome" taille="petit" disabled={!texteActif} onMouseDown={garderSelection} onClick={() => void coller()}>
                Coller
              </Bouton>
            </GroupeBoutons>
          </div>
          <Champ pleineLargeur>
            <Libelle id={ID_LIBELLE_TEXTE}>
              Texte
            </Libelle>
            <TexteMisEnForme
              id={ID_TEXTE}
              libelle={ID_LIBELLE_TEXTE}
              testid="SaisieTexte"
              cle={idChoisi}
              valeurInitiale={definition?.Commentaire ?? ''}
              desactive={!texteActif}
              onSaisie={setTexte}
              onSortie={enregistrerLigne}
              onCurseur={suivreCurseur}
            />
          </Champ>
          <Ligne>
            <Espace />
            <Bouton taille="petit" disabled={!texteActif} onClick={verifierOrthographe}>
              <Icone nom="check" />
              Vérifier l'orthographe
            </Bouton>
          </Ligne>
        </Carte>
      </div>
      <CartePied>
        <span className="muted">Paramètres</span>
        <Montant>{formatNombre(lignes.length)}</Montant>
        <Espace />
        <Bouton variante="principal" aria-describedby="regle-nom" onClick={() => void ok()}>
          <Icone nom="check" />
          OK
        </Bouton>
      </CartePied>
      {demande !== null && <QuestionOuiNon question={QUESTION_CONFIRMATION} onOui={() => void confirmer(true)} onNon={() => void confirmer(false)} />}
    </div>
  );
}
