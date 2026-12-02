import { memo, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { apportFamilleGateway } from '../../../entities/apport-famille';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { BarreOutils, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, CelluleTitre, Espace, FilAriane, Icone, Montant, Point, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, Pagination, QuestionOuiNon, formatDate, formatMontant, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  AUCUNE_LIGNE_TYPE_APPORT,
  BASES_APPORT,
  MODES_ECHEANCE,
  QUESTION_SUPPRESSION_TYPE_APPORT,
  SEUIL_TYPES_APPORT_NOMBREUX,
  aucunTypeChoisi,
  basculerTypeApport,
  bornesPageTypes,
  demandeConfirmationTypes,
  idTypeApport,
  libelleChoix,
  libelleNombreTypes,
  lignesDeLaPage,
  messageSuppressionRefusee,
  nombrePagesTypes,
  questionTypesNombreux,
  rangBorne,
  trierTypesApport,
  typesChoisisDansLOrdre,
  type ModeTypeApport,
} from '../model/types-apport';

/**
 * Liste des types d'apport (page `#/liste-des-types-d-apport`, gabarit de liste d'origine), lot L14 — Produits.
 * Lignes de APPORT_TYPE lues par le port de l'entité apport-type, par pages de 50 ; la famille (LIBELLE_CO) vient du
 * croisement avec APPORT_FAMILLE (port apport-famille, lecture permise par DEC-04). La « Somme » est le nombre de
 * types affichés.
 *
 * Contrôles du gabarit sans effet sur cette liste :
 * - Règle d'origine : [PRO-R6] Ouvre_Fiche « Création » : BDD.Controle_Avant_Modifications(APPORT_TYPE, "", 1) ne
 *   contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT et PREFACTURES_ENTETES (docs/origine/procedures.md l. 76-107) ;
 *   pour APPORT_TYPE elle renvoie Vrai : la fiche s'ouvre toujours en création.
 * - [COM-R1], [COM-R2], [COM-R6] : transferts d'apports et mot de passe, hors périmètre de cette table (DECISIONS.md).
 * - [COM-R3] à [COM-R5], [COM-R7] : contrôle des paramètres d'affichage, repris par le socle (DEC-13).
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection : « Sélectionner » est masqué.
 * À reprendre :
 * - CONTUNIQUE (« Pas de Contrat ») n'est pas une propriété de /apport_type : la colonne montre SANSCONTRAT (déduction).
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 */

const PAGE = 'liste-des-types-d-apport';
const FICHE = 'liste-des-types-d-apport-fiche';

/** Ouverture en sélection : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: AUCUNE_LIGNE_TYPE_APPORT, contexte: 'Modifier, Consulter, Supprimer · aucune ligne choisie' },
  { nature: 'Question', texte: questionTypesNombreux(SEUIL_TYPES_APPORT_NOMBREUX), contexte: 'Modifier, Consulter · 1 000 lignes sélectionnées ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION_TYPE_APPORT, contexte: 'Supprimer (Suppr) · « Oui » supprime les lignes choisies' },
  { nature: 'Information', texte: messageSuppressionRefusee('[détail]'), contexte: 'Supprimer (Suppr) · refus de la base' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Valeur numérique de l'API (nombre, ou texte décimal NUMERIC(24,6) : DEC-33). */
function nombre(valeur: unknown): number | undefined {
  if (valeur === undefined || valeur === null || valeur === '') return undefined;
  const lu = Number(valeur);
  return Number.isFinite(lu) ? lu : undefined;
}

function tolerance(signe: string, valeur: unknown, unite: string): string {
  const affiche = formatNombre(nombre(valeur), 2);
  return affiche === '' ? '' : `${signe} ${affiche}${unite}`;
}

function nombreTypes(total: number): string {
  return libelleNombreTypes(total, formatNombre(total));
}

function jours(valeur: unknown): string {
  const lu = nombre(valeur) ?? 0;
  return `${formatNombre(lu)} jour${lu > 1 ? 's' : ''}`;
}

interface PropsLigne {
  ligne: ApportType;
  famille: string;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/**
 * Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic
 * pour consulter (gabarit de liste : DoubleClic = Consulte).
 */
const LigneTypeApport = memo(function LigneTypeApport({ ligne, famille, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idTypeApport(ligne);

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
      onDoubleClick={() => id !== undefined && onConsulter(id)}
      onKeyDown={auClavier}
    >
      <td>
        <CelluleTitre>
          <Icone nom="tag" />
          <span>
            <strong>
              <span>{texte(ligne.CODE)}</span> · <span>{texte(ligne.LIBELLE)}</span>
            </strong>
            <small>{famille}</small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{texte(ligne.REGL)}</span>
        <br />
        {ligne.SANSCONTRAT === true ? (
          <Badge ton="info">
            <Point />
            Pas de contrat
          </Badge>
        ) : (
          <Badge>Avec contrat</Badge>
        )}
      </td>
      <td className="table__num">
        <span>{tolerance('+', ligne.TVP, ' %')}</span>
        <br />
        <small className="muted">{tolerance('−', ligne.TVM, ' %')}</small>
      </td>
      <td className="table__num">
        <span>{tolerance('+', ligne.TDP, '')}</span>
        <br />
        <small className="muted">{tolerance('−', ligne.TCLIENTX, '')}</small>
      </td>
      <td className="table__num">
        <span>{tolerance('+', ligne.TAP, ' %')}</span>
        <br />
        <small className="muted">{tolerance('−', ligne.TAM, ' %')}</small>
      </td>
      <td>
        <span>{libelleChoix(MODES_ECHEANCE, ligne.MODEECH)}</span>
        <br />
        <small className="muted">
          <span>{libelleChoix(BASES_APPORT, ligne.BPDAPP) || 'sans base'}</span> · <span>{`+ ${formatNombre(nombre(ligne.NBRMOIS) ?? 0)} mois`}</span> ·{' '}
          <span>{jours(ligne.NBRJOURS)}</span> · <span>{formatDate(ligne.DTECH) || 'pas de date fixe'}</span>
        </small>
      </td>
      <td className="table__num">
        <span>{formatMontant(nombre(ligne.TAUXR))}</span>
        <br />
        <small className="muted">{formatMontant(nombre(ligne.TAUXP))}</small>
      </td>
      <td className="table__num muted">{texte(ligne.IDAPPORT_TYPE)}</td>
    </tr>
  );
});

export default function ListeDesTypesDApport() {
  const port = useGateway(apportTypeGateway);
  const familles = useGateway(apportFamilleGateway);
  const [lignes, setLignes] = useState<ApportType[]>([]);
  const [libellesFamilles, setLibellesFamilles] = useState<ReadonlyMap<number, string>>(new Map());
  const [selection, setSelection] = useState<number[]>([]);
  const [page, setPage] = useState(0);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeTypeApport; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** La page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const affichees = useMemo(() => {
    if (gardees === null) return lignes;
    const ensemble = new Set(gardees);
    return lignes.filter((ligne) => ensemble.has(idTypeApport(ligne) ?? -1));
  }, [lignes, gardees]);
  const ensembleChoisi = useMemo(() => new Set(selection), [selection]);
  const choisies = useMemo(() => typesChoisisDansLOrdre(affichees, ensembleChoisi), [affichees, ensembleChoisi]);
  const pageCourante = Math.max(0, rangBorne(page, nombrePagesTypes(affichees.length)));
  const bornes = bornesPageTypes(pageCourante, affichees.length);
  const lignesPage = useMemo(() => lignesDeLaPage(affichees, pageCourante), [affichees, pageCourante]);

  /** RAD_AFFICHE : lecture des types d'apport et des familles (libellé LIBELLE_CO). */
  async function charger() {
    try {
      const [types, lues] = await Promise.all([port.list(), familles.list()]);
      setLignes(trierTypesApport(types));
      setLibellesFamilles(new Map(lues.map((famille) => [Number(famille.IDAPPORT_FAMILLE), texte(famille.LIBELLE)])));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  const choisir = useCallback((id: number, ajout: boolean) => {
    setSelection((courante) => basculerTypeApport(courante, id, ajout));
  }, []);

  /** Ctrl+A : toutes les lignes affichées sont choisies (toutes les pages). */
  function toutChoisir() {
    setSelection(affichees.map(idTypeApport).filter((id): id is number => id !== undefined));
  }

  /** Ouverture de la fiche au-dessus de la liste ; à sa fermeture, la liste est relue. */
  function afficherFiche(mode: ModeTypeApport, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [PRO-R7] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [PRO-R8] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête.
   */
  function ouvrirSelection(mode: ModeTypeApport) {
    if (aucunTypeChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_TYPE_APPORT, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationTypes(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; [PRO-R6] sans effet pour APPORT_TYPE (voir l'en-tête). */
  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    afficherFiche('Création', []);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Modif');
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Visu');
  }

  /** Double-clic sur une ligne : « Consulter ». */
  function consulterLaLigne(id: number) {
    setSelection([id]);
    afficherFiche('Visu', [id]);
  }

  /**
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ; [PRO-R9] aucune ligne → message ; sinon
   * [PRO-R10] la question « Confirmez vous la suppression des lignes sélectionnées ? ».
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucunTypeChoisi(choisies.length)) {
      setAvis({ texte: AUCUNE_LIGNE_TYPE_APPORT, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Oui » : [PRO-R10] le contrôle avant suppression renvoie Vrai pour APPORT_TYPE (procedures.md l. 76-107) ;
   * chaque ligne choisie est supprimée ; au premier refus, message d'origine et arrêt ; la liste est relue.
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
    setSelection([]);
    await charger();
    if (refus === null) setAvis({ texte: 'Enregistré.', ton: 'succes' });
    else setAvis({ texte: messageSuppressionRefusee(messageErreur(refus)), ton: 'erreur' });
  }

  /** Origine (Imprimer : FAAExécute faaImprimeEtatSurTable) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /** Origine (Garder) : la liste est relancée sur les seules lignes choisies, jusqu'à « Tout Voir ». */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
    setPage(0);
  }

  /** Origine (ToutVoir) : filtre retiré, liste relue. */
  function toutVoir() {
    setGardees(null);
    setPage(0);
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis, séparés par « | ». */
  function selectionner() {
    if (choisies.length === 0) return;
    fermer(choisies.join('|'));
  }

  /** Origine (Fermer) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  /** Rappels stables passés aux lignes mémorisées : ils appellent la version courante des actions. */
  const actionsLigne = useRef({ toutChoisir, consulterLaLigne });
  actionsLigne.current = { toutChoisir, consulterLaLigne };
  const toutChoisirDepuisLigne = useCallback(() => actionsLigne.current.toutChoisir(), []);
  const consulterDepuisLigne = useCallback((id: number) => actionsLigne.current.consulterLaLigne(id), []);

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des types d'apport</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des types d'apport</h1>
          <p className="page-subtitle">Types d'apport avec leur famille, leurs tolérances sur le contrat, leur échéance de paiement et les produits autorisés.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-types">
        <CarteEnTete>
          <CarteTitre id="t-liste-types">Types d'apport</CarteTitre>
          <Badge>{nombreTypes(affichees.length)}</Badge>
        </CarteEnTete>
        <BarreOutils>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Insert" onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Control+M" onClick={modifier}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href={`#/${PAGE}`} onClick={consulter}>
            <Icone nom="file" />
            Consulter
          </a>
          <Bouton variante="fantome" taille="petit" onClick={toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          <Bouton variante="fantome" taille="petit" aria-keyshortcuts="Control+P" onClick={imprimer}>
            <Icone nom="print" />
            Imprimer (Ctrl+P)
          </Bouton>
          <Bouton variante="fantome" taille="petit" aria-keyshortcuts="Control+G" onClick={garder}>
            <Icone nom="filter" />
            Garder (Ctrl+G)
          </Bouton>
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>Types d'apport enregistrés (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col">
                  <span>Code</span> · <span>Libellé</span>
                  <br />
                  <small>Famille</small>
                </th>
                <th scope="col">
                  <span>Règlement</span>
                  <br />
                  <small>Pas de contrat</small>
                </th>
                <th scope="col" className="table__num">
                  Tolérance volume
                  <br />
                  <small>+ · −</small>
                </th>
                <th scope="col" className="table__num">
                  Tolérance degré
                  <br />
                  <small>+ · −</small>
                </th>
                <th scope="col" className="table__num">
                  Tolérance alcool
                  <br />
                  <small>+ · −</small>
                </th>
                <th scope="col">
                  <span>Mode de calcul d'échéance</span>
                  <br />
                  <small>Base · mois en plus · jours · date d'échéance</small>
                </th>
                <th scope="col" className="table__num">
                  <span>PU taux réduit</span>
                  <br />
                  <small>PU taux plein</small>
                </th>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant
                </th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((ligne) => {
                const id = idTypeApport(ligne);
                return (
                  <LigneTypeApport
                    key={texte(ligne.IDAPPORT_TYPE)}
                    ligne={ligne}
                    famille={libellesFamilles.get(Number(ligne.IDAPPORT_FAMILLE)) ?? ''}
                    choisie={id !== undefined && ensembleChoisi.has(id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisirDepuisLigne}
                    onConsulter={consulterDepuisLigne}
                  />
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun type d'apport à afficher.</Vide>}
        {affichees.length > 0 && (
          <Pagination
            debut={bornes.debut}
            fin={bornes.fin}
            total={affichees.length}
            onPrecedent={() => setPage(pageCourante - 1)}
            onSuivant={() => setPage(pageCourante + 1)}
          />
        )}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreTypes(affichees.length)}</strong>
        </Montant>
        <Espace />
        <BoutonSelectionner visible={OUVERTURE_EN_SELECTION} onClick={selectionner} />
        <Bouton onClick={fermerLaListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {questionLongue && (
        <Dialogue
          titre={questionLongue.mode === 'Visu' ? 'Consulter' : 'Modifier (Ctrl+M)'}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestionLongue(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setQuestionLongue(null)}>
                Ne pas passer
              </Bouton>
              <Bouton
                variante="principal"
                onClick={() => {
                  const { mode, ids } = questionLongue;
                  setQuestionLongue(null);
                  afficherFiche(mode, ids);
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          {/* Question d'origine (Ouvre_Fiche), affichée dans `.message` comme tout message de l'écran. */}
          <Message texte={questionTypesNombreux(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && <QuestionOuiNon question={QUESTION_SUPPRESSION_TYPE_APPORT} danger onOui={() => void confirmerSuppression()} onNon={() => setSuppression(null)} />}
    </div>
  );
}
