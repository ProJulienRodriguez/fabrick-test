// Écran construit sur sa maquette (docs/maquettes/fenachat_traitement_facture.html) : mêmes blocs et classes, branché.
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  Case,
  Champ,
  Choix,
  Espace,
  FilAriane,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  Pile,
  Point,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { fermer } from '../../../shared/router';
import { DialogueSelection, Message, MessagesEcran, Pagination, formatDate, formatMontant, formatNombre, type MessageDocumente } from '../../../shared/ui';
import { useFacturesAchat, type BannetteAchat, type CriteresFacturesAchat, type FactureAchat } from '../model/factures-achat';
import {
  LIGNES_PAR_PAGE,
  bannettesATraiterParDefaut,
  basculerSelection,
  dernierePage,
  nomsBannettes,
  pageDeLignes,
  rangsBannettes,
  selectionInitiale,
  selectionnerLigne,
  uuidsBannettes,
} from '../model/traitement-factures';

/**
 * Traitement factures d'achat (page `#/traitement-factures-d-achat`, lot L13), d'après
 * docs/origine/fenachat_traitement_facture.md et CONTRAT-LOT.md (« Traitement factures d'achat »).
 *
 * - Ouverture (déclarations globales l. 28-34, fin d'initialisation l. 53-56) : bannettes (celles de type 2 posées
 *   d'office), période par défaut lue au serveur, liste des factures, première ligne sélectionnée.
 * - « Visualiser (F5) », « Bannettes à traiter » : la liste est relue (Affiche_Liste_Facture_Achat) ; sans bannette
 *   choisie, la liste reste vide sans interroger le serveur (l. 90).
 * - « Importer » : les factures cochées partent au serveur, qui contrôle la sélection ([FAC-R7], [FAC-R8]) et rend les
 *   messages de Bee-Fact ; après un import réussi, la page se ferme en rendant le résultat (fermeture, l. 69).
 * - « Sortir (Echap) » : fermeture.
 *
 * Règle d'origine : [COM-R177] génération du jeton Bee-Fact (GBEEFACT_IN_Envoie_RequetteHTTP_Avec_Token) : côté
 * serveur, rien à l'écran.
 *
 * À reprendre : aperçu PDF (Affiche_PDF, `GET /api/factures-d-achat/:uuid/pdf`) : absent de la maquette validée et du
 * port provisoire.
 * À reprendre : saisie assistée du fournisseur (ChargeSaisieAssistee) et recherche du SIREN à la sortie du champ
 * (l. 676-686) : la liste des fournisseurs et le SIREN forcé sont transmis par l'appelant, que le menu ne transmet
 * pas ; le choix dans la liste des fournisseurs (fenêtre de sélection) n'a pas de dialogue au socle.
 * À reprendre : cycle de vie d'une facture ou d'une bannette (popups ouvertes au clic de la colonne) : ce sont des
 * pages d'un autre lot, qui ne reçoivent pas de valeurs ; le port provisoire ne porte pas `cycle-de-vie`.
 * À reprendre : menus « Déplacer » et « Appliquer statut » : masqués à l'ouverture dans l'origine (l. 157, l. 279),
 * liste des statuts inconnue (CONTRAT-LOT.md).
 */

const TITRE = "Traitement factures d'achat";

/** Libellés du sélecteur de date d'après CONTRAT-LOT.md (1 : date de création, 2 : date de mise à jour). */
const TYPES_DATE = [
  { valeur: 1, libelle: 'Date de création' },
  { valeur: 2, libelle: 'Date de mise à jour' },
];

/** Messages d'origine de la page, rendus par le serveur et affichés tels quels. */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: 'Veuillez sélectionner une facture à importer.', contexte: 'Importer · aucune facture cochée' },
  {
    nature: 'Contrôle',
    texte: "Vous ne pouvez importer qu'une facture à la fois. Veuillez modifier votre sélection.",
    contexte: 'Importer · plusieurs factures cochées',
  },
  { nature: 'Erreur', texte: '401 Connexion à Bee-Fact refusée', contexte: 'Importer' },
  { nature: 'Erreur', texte: '405 Requête refusée par Bee-Fact', contexte: "Ouverture de l'écran, Visualiser, Bannettes à traiter, Importer" },
  {
    nature: 'Erreur',
    texte: '429 Dépassement du nombre de requêtes envoyées par minute',
    contexte: "Ouverture de l'écran, Visualiser, Bannettes à traiter, Importer",
  },
  { nature: 'Information', texte: "Jusqu'à dix lignes de compte rendu renvoyées par l'importation", contexte: 'Importer' },
];

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Lien de la page qui ne change pas d'écran : le clic ne remonte pas à la ligne et ne suit pas l'adresse. */
function sansNavigation(event: MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}

interface LigneFactureAchatProps {
  facture: FactureAchat;
  rang: number;
  cochee: boolean;
  onSelectionner: () => void;
  onBasculer: () => void;
}

function LigneFactureAchat({ facture, rang, cochee, onSelectionner, onBasculer }: Readonly<LigneFactureAchatProps>) {
  const idNumero = `facture-achat-${rang}`;
  return (
    <tr className={cochee ? 'is-selected' : undefined} aria-selected={cochee} onClick={onSelectionner}>
      <td>
        <Case checked={cochee} aria-labelledby={idNumero} onClick={(event) => event.stopPropagation()} onChange={onBasculer} />
      </td>
      <td>
        <strong id={idNumero}>{facture.numero}</strong>
        <br />
        <small className="muted">{facture.uuid}</small>
      </td>
      <td>{facture.fournisseur}</td>
      <td>
        <span>{formatDate(facture.dateFacture)}</span>
        <br />
        <small className="muted">{formatDate(facture.dateEcheance)}</small>
      </td>
      <td>
        <Ligne>
          {/* À reprendre : couleur du badge selon l'étape du cycle de vie (aucune correspondance documentée). */}
          <Badge ton="info">
            <Point />
            {facture.cycleDeVie}
          </Badge>
          {/* À reprendre : cycle de vie de la facture (page d'un autre lot, sans valeurs transmises). */}
          <a href="#liste-factures" aria-disabled="true" aria-label={`Cycle de vie de la facture ${facture.numero}`} onClick={sansNavigation}>
            Historique
          </a>
        </Ligne>
      </td>
      <td className="table__num">
        <strong>{formatMontant(Number(facture.montantHT))}</strong>
        <br />
        <small className="muted">{`${formatMontant(Number(facture.montantTTC))} TTC`}</small>
      </td>
      <td>
        {/* À reprendre : cycle de vie de la bannette (page d'un autre lot, sans valeurs transmises). */}
        <a href="#liste-factures" aria-disabled="true" aria-label={`Cycle de vie de la bannette ${facture.nomBannette}`} onClick={sansNavigation}>
          {facture.nomBannette}
        </a>
        <br />
        <small className="muted">{facture.uuidBannette}</small>
      </td>
    </tr>
  );
}

export default function TraitementFacturesDAchat() {
  const port = useFacturesAchat();
  const [message, setMessage] = useState('');
  const [bannettes, setBannettes] = useState<BannetteAchat[]>([]);
  const [choisies, setChoisies] = useState<string[]>([]);
  const [typeDate, setTypeDate] = useState(1);
  const [du, setDu] = useState('');
  const [au, setAu] = useState('');
  const [fournisseur, setFournisseur] = useState('');
  const [siren, setSiren] = useState('');
  const [factures, setFactures] = useState<FactureAchat[]>([]);
  const [selection, setSelection] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  /** Rangs choisis dans le dialogue des bannettes ; `null` : dialogue fermé. */
  const [rangsDialogue, setRangsDialogue] = useState<number[] | null>(null);

  const criteres = (bannettesChoisies: string[] = choisies): CriteresFacturesAchat => ({ bannettes: bannettesChoisies, typeDate, du, au, siren });

  /**
   * Affiche_Liste_Facture_Achat : la liste est vidée, puis relue seulement si une bannette est choisie (l. 88-96).
   * Règle d'origine : [COM-R178] réponse 405 de Bee-Fact → « 405 Requête refusée par Bee-Fact » (message du serveur).
   * Règle d'origine : [COM-R179] réponse 429 → « 429 Dépassement du nombre de requêtes envoyées par minute ».
   */
  async function afficherListe(demande: CriteresFacturesAchat): Promise<FactureAchat[]> {
    setMessage('');
    setFactures([]);
    setPage(0);
    if (demande.bannettes.length === 0) return [];
    try {
      const lignes = await port.liste(demande);
      setFactures(lignes);
      return lignes;
    } catch (cause) {
      setMessage(messageErreur(cause));
      return [];
    }
  }

  /** Ouverture : Charge_Liste_Bannette, période par défaut, liste, puis première ligne sélectionnée (l. 54-56). */
  async function ouvrirPage() {
    try {
      const [liste, periode] = await Promise.all([port.bannettes(), port.periodeParDefaut()]);
      const parDefaut = bannettesATraiterParDefaut(liste);
      setBannettes(liste);
      setChoisies(parDefaut);
      setDu(periode.du);
      setAu(periode.au);
      const lignes = await afficherListe({ bannettes: parDefaut, typeDate, du: periode.du, au: periode.au, siren });
      setSelection(selectionInitiale(lignes.map((facture) => facture.uuid)));
    } catch (cause) {
      setMessage(messageErreur(cause));
    }
  }

  /** Relecture de la liste (Visualiser, bannettes) : la sélection garde les factures encore affichées (déduction). */
  async function relire(bannettesChoisies?: string[]) {
    const lignes = await afficherListe(criteres(bannettesChoisies));
    const presentes = new Set(lignes.map((facture) => facture.uuid));
    setSelection((courante) => courante.filter((uuid) => presentes.has(uuid)));
  }

  /** « Visualiser (F5) » : Affiche_Liste_Facture_Achat avec les critères saisis. */
  function visualiser() {
    void relire();
  }

  /** « Bannettes à traiter » : choix des bannettes (sélection multiple), puis relecture de la liste. */
  function ouvrirBannettes(event: MouseEvent) {
    event.preventDefault();
    setRangsDialogue(rangsBannettes(bannettes, choisies));
  }

  function validerBannettes() {
    const nouvelles = uuidsBannettes(bannettes, rangsDialogue ?? []);
    setRangsDialogue(null);
    setChoisies(nouvelles);
    void relire(nouvelles);
  }

  /** Clic sur « Bannettes à traiter » puis Annuler : l'origine relit la liste après la popup (l. 858-859). */
  function annulerBannettes() {
    setRangsDialogue(null);
    void relire();
  }

  /**
   * « Importer » : les factures cochées partent au serveur, qui applique les contrôles d'origine et rend son message.
   * Règle d'origine : [FAC-R7] aucune facture sélectionnée → « Veuillez sélectionner une facture à importer. »
   * Règle d'origine : [FAC-R8] plus d'une facture → « Vous ne pouvez importer qu'une facture à la fois.
   * Veuillez modifier votre sélection. »
   * Règle d'origine : [COM-R178] 405, [COM-R179] 429, [COM-R180] 401 « 401 Connexion à Bee-Fact refusée » : réponses de
   * Bee-Fact rendues par le serveur.
   * Règle d'origine : [COM-R153] [COM-R154] [COM-R155] [COM-R156] [COM-R157] [COM-R158] [COM-R159] [COM-R160] [COM-R161]
   * [COM-R162] : lignes 1 à 10 du compte rendu, rendues par le serveur sur des lignes séparées et affichées telles quelles.
   */
  async function importer() {
    setMessage('');
    try {
      const resultat = await port.importer(selection);
      fermer(resultat);
    } catch (cause) {
      setMessage(messageErreur(cause));
    }
  }

  /** Sortie du champ Fournisseur vide : le SIREN est effacé (l. 687-688). */
  function sortieFournisseur() {
    if (fournisseur.trim() === '') setSiren('');
  }

  useEffect(() => {
    void ouvrirPage();
  }, []);

  /** Raccourcis de l'origine : F5 (Visualiser), Échap (Sortir), sauf pendant le choix des bannettes. */
  const raccourcis = useRef({ visualiser, dialogueOuvert: false });
  raccourcis.current = { visualiser, dialogueOuvert: rangsDialogue !== null };
  useEffect(() => {
    const surTouche = (event: KeyboardEvent) => {
      if (raccourcis.current.dialogueOuvert) return;
      if (event.key === 'F5') {
        event.preventDefault();
        raccourcis.current.visualiser();
      } else if (event.key === 'Escape') {
        fermer();
      }
    };
    window.addEventListener('keydown', surTouche);
    return () => window.removeEventListener('keydown', surTouche);
  }, []);

  const noms = nomsBannettes(bannettes, choisies);
  const pageAffichee = Math.min(page, dernierePage(factures.length));
  const lignesPage = pageDeLignes(factures, pageAffichee);
  const debut = pageAffichee * LIGNES_PAR_PAGE;

  return (
    <div data-page="traitement-factures-d-achat">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/menu">Facturation électronique</a>
        <span aria-current="page">{TITRE}</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">{TITRE}</h1>
          <p className="page-subtitle">Factures reçues sur la plateforme de facturation électronique, à importer une par une.</p>
        </div>
      </div>
      <Message texte={message} ton="erreur" />
      <Pile>
        <Carte aria-labelledby="t-criteres">
          <CarteEnTete>
            <CarteTitre id="t-criteres">Critères de recherche</CarteTitre>
          </CarteEnTete>
          <GrilleFormulaire>
            <fieldset className="field field--full">
              <legend className="label">Période portant sur</legend>
              {TYPES_DATE.map((type) => (
                <label key={type.valeur} className="check">
                  <Choix name="fa-type-date" checked={typeDate === type.valeur} onChange={() => setTypeDate(type.valeur)} /> {type.libelle}
                </label>
              ))}
            </fieldset>
            <Champ>
              <Libelle htmlFor="fa-date-du">Du</Libelle>
              <Saisie id="fa-date-du" type="date" value={du} onChange={(event) => setDu(event.target.value)} />
            </Champ>
            <Champ>
              <Libelle htmlFor="fa-date-au">Au</Libelle>
              <Saisie id="fa-date-au" type="date" value={au} onChange={(event) => setAu(event.target.value)} />
            </Champ>
            <Champ>
              <Libelle htmlFor="fa-fournisseur">Fournisseur</Libelle>
              <Saisie
                id="fa-fournisseur"
                placeholder="Nom du fournisseur"
                aria-describedby="fa-fournisseur-aide"
                value={fournisseur}
                onChange={(event) => setFournisseur(event.target.value)}
                onBlur={sortieFournisseur}
              />
              {/* À reprendre : choix dans la liste des fournisseurs (fenêtre de sélection sans dialogue au socle). */}
              <p className="hint" id="fa-fournisseur-aide">
                Saisie assistée, ou{' '}
                <a href="#fa-fournisseur" aria-disabled="true" onClick={sansNavigation}>
                  choisir dans la liste des fournisseurs
                </a>.
              </p>
            </Champ>
            <Champ>
              <Libelle htmlFor="fa-siren">SIREN</Libelle>
              <Saisie
                id="fa-siren"
                inputMode="numeric"
                placeholder="••• ••• •••"
                aria-describedby="fa-siren-aide"
                value={siren}
                onChange={(event) => setSiren(event.target.value)}
              />
              <p className="hint" id="fa-siren-aide">
                Neuf chiffres.
              </p>
            </Champ>
            <Champ pleineLargeur>
              <Libelle htmlFor="fa-bannettes">Bannettes à traiter</Libelle>
              <Saisie id="fa-bannettes" readOnly aria-describedby="fa-bannettes-aide" value={noms} />
              <p className="hint" id="fa-bannettes-aide">
                Une ou plusieurs bannettes, séparées par une virgule.
              </p>
            </Champ>
          </GrilleFormulaire>
          <Ligne>
            <Espace />
            <a className="btn btn--small" href="#liste-factures" onClick={ouvrirBannettes}>
              <Icone nom="folder" />
              Bannettes à traiter
            </a>
            <a
              className="btn btn--small"
              href="#liste-factures"
              aria-keyshortcuts="F5"
              onClick={(event) => {
                event.preventDefault();
                visualiser();
              }}
            >
              <Icone nom="search" />
              Visualiser (F5)
            </a>
          </Ligne>
        </Carte>
        <Carte id="liste-factures" aria-labelledby="t-factures">
          <CarteEnTete>
            <CarteTitre id="t-factures">Factures reçues</CarteTitre>
            <Badge>{`${formatNombre(factures.length)} factures affichées`}</Badge>
          </CarteEnTete>
          <ZoneTableau>
            <Tableau>
              <caption>{`Factures d'achat reçues du ${formatDate(du)} au ${formatDate(au)}, bannettes ${noms}`}</caption>
              <thead>
                <tr>
                  <th scope="col">Choix</th>
                  <th scope="col">
                    <span>N° facture</span>
                    <br />
                    <small>Identifiant UUID</small>
                  </th>
                  <th scope="col">Fournisseur</th>
                  <th scope="col">
                    <span>Date de facture</span>
                    <br />
                    <small>Échéance</small>
                  </th>
                  <th scope="col">Cycle de vie</th>
                  <th scope="col" className="table__num">
                    <span>HT</span>
                    <br />
                    <small>TTC</small>
                  </th>
                  <th scope="col">
                    <span>Bannette</span>
                    <br />
                    <small>Identifiant UUID</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignesPage.map((facture, rang) => (
                  <LigneFactureAchat
                    key={facture.uuid}
                    facture={facture}
                    rang={debut + rang}
                    cochee={selection.includes(facture.uuid)}
                    onSelectionner={() => setSelection((courante) => selectionnerLigne(courante, facture.uuid))}
                    onBasculer={() => setSelection((courante) => basculerSelection(courante, facture.uuid))}
                  />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {factures.length === 0 && <Vide>Aucune facture d'achat à afficher.</Vide>}
          {factures.length > 0 && (
            <Pagination
              debut={debut + 1}
              fin={debut + lignesPage.length}
              total={factures.length}
              onPrecedent={() => setPage(Math.max(0, pageAffichee - 1))}
              onSuivant={() => setPage(Math.min(dernierePage(factures.length), pageAffichee + 1))}
            />
          )}
          <p className="hint" id="regle-import">
            Une seule facture à la fois : cochez la facture à importer, puis « Importer ».
          </p>
          <MessagesEcran titre="Messages de l'importation et de la plateforme" messages={MESSAGES} />
        </Carte>
        {rangsDialogue !== null && (
          <DialogueSelection
            ecran="choix-des-bannettes"
            titre="Bannettes à traiter"
            colonnes={[{ nom: 'nom', libelle: 'Bannette' }]}
            lignes={bannettes.map((bannette) => ({ nom: bannette.nom }))}
            multiple
            selection={rangsDialogue}
            onSelection={setRangsDialogue}
            actions={[
              { nom: 'ok', libelle: 'OK', principal: true, onClick: validerBannettes },
              { nom: 'annuler', libelle: 'Annuler', onClick: annulerBannettes },
            ]}
            onFermer={annulerBannettes}
          />
        )}
      </Pile>
      <CartePied>
        <Espace />
        <Bouton variante="principal" aria-describedby="regle-import" onClick={() => void importer()}>
          <Icone nom="download" />
          Importer
        </Bouton>
        <Bouton aria-keyshortcuts="Escape" onClick={() => fermer()}>
          <Icone nom="x" />
          Sortir (Echap)
        </Bouton>
      </CartePied>
    </div>
  );
}
