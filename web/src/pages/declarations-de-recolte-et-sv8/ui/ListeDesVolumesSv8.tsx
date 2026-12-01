import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { apporteursGateway } from '../../../entities/apporteurs';
import { societeGateway } from '../../../entities/societe';
import { sv8ProduitGateway } from '../../../entities/sv8-produit';
import { sv8VolumeGateway } from '../../../entities/sv8-volume';
import { zoneViticoleGateway } from '../../../entities/zone-viticole';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { BarreOutils, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Choix, Espace, FilAriane, Icone, Montant, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { BoutonSelectionner, Dialogue, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  MESSAGE_AUCUNE_LIGNE,
  MESSAGE_CHAMPS_OBLIGATOIRES,
  QUESTION_SUPPRESSION,
  SEUIL_SELECTION_LONGUE,
  VERBE_SUPPRESSION,
  aucuneLigneChoisie,
  basculerSelection,
  campagneDeLaPremiereSociete,
  deLaCampagne,
  demandeConfirmationSelectionLongue,
  questionSelectionLongue,
  selectionDansLOrdre,
  type ModeFiche,
  type SelecteurCampagne,
} from '../model/liste-declarations';
import { SUPPRESSION_REFUSEE, idVolume, joindreVolumes, trierVolumes, type LigneVolumeSv8 } from '../model/liste-volumes-sv8';

/**
 * Liste des volumes SV8 (page `#/liste-des-volumes-sv8`, fenêtre d'origine Liste des volumes SV8 sur le modèle
 * Modele_Table_Mere), lot L10 — Déclarations de récolte et SV8. Sources : docs/specs/table_sv8_volume.md,
 * docs/origine/table_sv8_volume.md. Table Req_Table_SV8_VOLUME (SV8_VOLUME joint au produit, à l'apporteur et à la zone
 * viticole) lue par les ports des entités ; Sel_Campagne = 1 (campagne en cours) à l'ouverture ; la « Somme » est le
 * nombre de volumes affichés.
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [DEC-R59] SI sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1)
 *   → interrompu. La procédure ne contrôle que PARTS_HISTORIQUE_MVT, APPORT_TRANSFERT ([COM-R1], [COM-R2], dont la
 *   demande de mot de passe [COM-R6]) et PREFACTURES_ENTETES (docs/origine/procedures.md) : pour SV8_VOLUME elle
 *   renvoie Vrai, la fiche s'ouvre. [COM-R1], [COM-R2], [COM-R6] : hors périmètre de cette page (DECISIONS.md).
 * - Règle d'origine : [DEC-R63] même contrôle avant la suppression (action 3) : Vrai pour SV8_VOLUME, la suppression
 *   continue.
 * - [COM-R3] à [COM-R5], [COM-R7] : lectures des paramètres d'affichage du socle (DEC-13), pas faites par l'écran.
 * - [COM-R8] MDIFenetre_En_Cours : fenêtres MDI du poste, sans équivalent (DEC-30) ; la fiche s'ouvre en dialogue.
 * - [COM-R9], [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 * À reprendre :
 * - Raccourcis clavier Inser, Ctrl+M, Suppr, Ctrl+P, Ctrl+G annoncés (`aria-keyshortcuts`), non branchés.
 * - Libellés des options de Sel_Campagne absents des documents : déduits de RAD_AFFICHE (1 → campagne en cours).
 */

const PAGE = 'liste-des-volumes-sv8';
const FICHE = 'liste-des-volumes-sv8-fiche';

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_AUCUNE_LIGNE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionSelectionLongue(SEUIL_SELECTION_LONGUE), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : [détail]`, contexte: 'Supprimer (Suppr) · refus de la base' },
  { nature: 'Erreur', texte: MESSAGE_CHAMPS_OBLIGATOIRES, contexte: 'Fiche volume SV8 · OK (F5) sans campagne, apporteur, produit ou zone viticole' },
];

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreVolumes(nombre: number): string {
  return `${formatNombre(nombre)} volume${nombre > 1 ? 's' : ''} SV8`;
}

interface PropsLigne {
  ligne: LigneVolumeSv8;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une ligne : clic pour la choisir seule, Ctrl+clic pour l'ajouter ou la retirer, Ctrl+A pour tout choisir, double-clic pour consulter. */
function LigneVolume({ ligne, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = idVolume(ligne);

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
      <td className="table__num">{texte(ligne.CAMPAGNE)}</td>
      <td>{texte(ligne.LIBELLE_PRODUIT)}</td>
      <td>
        <strong>{texte(ligne.CODE_APPORTEUR)}</strong>
      </td>
      <td>{texte(ligne.Raison_sociale)}</td>
      <td>{texte(ligne.LIBELLE_ZONE_VITICOLE)}</td>
      <td className="table__num">{formatNombre(ligne.HLPRO)}</td>
      <td className="table__num">{formatNombre(ligne.TAUX)}</td>
      <td className="table__num">{formatNombre(ligne.ALCLIV)}</td>
      <td className="table__num">{formatNombre(ligne.HLTOTAUX)}</td>
      <td>{texte(ligne.NoCVI_EVV)}</td>
    </tr>
  );
}

export default function ListeDesVolumesSv8() {
  const port = useGateway(sv8VolumeGateway);
  const portProduits = useGateway(sv8ProduitGateway);
  const portApporteurs = useGateway(apporteursGateway);
  const portZones = useGateway(zoneViticoleGateway);
  const portSocietes = useGateway(societeGateway);
  const [lignes, setLignes] = useState<LigneVolumeSv8[]>([]);
  const [selecteur, setSelecteur] = useState<SelecteurCampagne>(1);
  /** Variables.nCampagneEnCours : campagne de la première société (HLitPremier(SOCIETE)). */
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeFiche; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  /** Origine (fin d'initialisation → RAD_AFFICHE) : la page ne s'annonce (`data-page`) qu'avec ses lignes. */
  const [prete, setPrete] = useState(false);
  const dialogues = useDialogues();
  const ficheOuverte = dialogues.some((ouvert) => ouvert.route === FICHE);

  const deCampagne = deLaCampagne(lignes, campagneEnCours, selecteur);
  const affichees = gardees === null ? deCampagne : deCampagne.filter((ligne) => gardees.includes(idVolume(ligne) ?? -1));
  const choisies = selectionDansLOrdre(affichees, selection, idVolume);

  /** Origine (RAD_AFFICHE) : exécution de Req_Table_SV8_VOLUME. */
  async function charger() {
    try {
      const [volumes, produits, apporteurs, zones] = await Promise.all([port.list(), portProduits.list(), portApporteurs.list(), portZones.list()]);
      setLignes(trierVolumes(joindreVolumes(volumes, produits, apporteurs, zones)));
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    portSocietes
      .list()
      .then((societes) => setCampagneEnCours(campagneDeLaPremiereSociete(societes)))
      .catch(() => setCampagneEnCours(undefined));
    void charger();
  }, []);

  function choisir(id: number, ajout: boolean) {
    setSelection((courante) => basculerSelection(courante, id, ajout));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idVolume).filter((id): id is number => id !== undefined));
  }

  /**
   * Ouverture de la fiche au-dessus de la liste (`MDIOuvre_OU_Active(sFiche, …, sModeOuverture, sFiltre)`) : une fiche
   * déjà ouverte est gardée ; à sa fermeture, la liste est relue (`Set_Refresh_Sur_Focus`).
   */
  function afficherFiche(mode: ModeFiche, ids: number[]) {
    if (ficheOuverte) return;
    setAvis(null);
    ouvrir(FICHE, { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [DEC-R60] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [DEC-R61] 1 000 lignes sélectionnées ou plus → question ; « Passer » ouvre la fiche,
   * « Ne pas passer » (2) arrête (RETOUR).
   */
  function ouvrirSelection(mode: ModeFiche) {
    if (aucuneLigneChoisie(choisies.length)) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationSelectionLongue(choisies.length)) {
      setAvis(null);
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    afficherFiche(mode, choisies);
  }

  /** Origine (Ouvre_Fiche « Création ») ; Règle d'origine : [DEC-R59] sans effet pour SV8_VOLUME (voir l'en-tête). */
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

  /** Double-clic sur une ligne : « Consulter » (Fin d'initialisation de la fenêtre du modèle). */
  function consulterLaLigne(id: number) {
    setSelection([id]);
    afficherFiche('Visu', [id]);
  }

  /**
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide).
   * Règle d'origine : [DEC-R62] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours » ;
   * sinon la question « Confirmez vous la suppression des lignes sélectionnées ? » (« Supprimer » / « Ne pas Supprimer »).
   */
  function supprimer() {
    if (affichees.length === 0) return;
    if (aucuneLigneChoisie(choisies.length)) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    setAvis(null);
    setSuppression(choisies);
  }

  /**
   * Réponse « Supprimer » : Règle d'origine : [DEC-R63] le contrôle avant suppression renvoie Vrai pour SV8_VOLUME ;
   * chaque ligne choisie est supprimée ; au premier refus, message d'origine et arrêt (`sortir`) ; la liste est relue
   * (RAD_AFFICHE).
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
    else setAvis({ texte: `${SUPPRESSION_REFUSEE} Détail technique du refus : ${messageErreur(refus)}`, ton: 'erreur' });
  }

  /** Origine (Imprimer → FAAExécute(faaImprimeEtatSurTable)) : impression de la table, par le navigateur. */
  function imprimer() {
    window.print();
  }

  /**
   * Origine (Garder) : les lignes choisies vont au volet « Sélections », dont « Garder » relance la liste sur ces
   * seules lignes (RAD_AFFICHE(sFiltreIn)). Le volet n'est pas repris : les deux étapes se font sur la liste.
   */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
  }

  /** Origine (ToutVoir) : filtre retiré (TableDésactiveFiltre, sEnreg_Filtre_A_Ouverture=""), liste relue. */
  function toutVoir() {
    setGardees(null);
    void charger();
  }

  /** Origine (BtnOK) : rend les identifiants choisis (Genere_Filtre(Vrai), séparés par « | »). */
  function selectionner() {
    if (choisies.length === 0) return;
    fermer(choisies.join('|'));
  }

  /** Origine (Sel_Campagne, À chaque modification → RAD_AFFICHE) : la liste est relue. */
  function changerCampagne(valeur: SelecteurCampagne) {
    setSelecteur(valeur);
    setSelection([]);
    void charger();
  }

  /** Origine (Fermer, ferme(MaFenêtre)) : la liste se ferme ; une fiche ouverte au-dessus d'elle aussi. */
  function fermerLaListe() {
    if (ficheOuverte) fermer();
    fermer();
  }

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des volumes SV8</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des volumes SV8</h1>
          <p className="page-subtitle">Volumes SV8 par campagne : produit, apporteur, zone viticole, hectos, taux et alcool à livrer.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-volumes-sv8">
        <CarteEnTete>
          <CarteTitre id="t-liste-volumes-sv8">Volumes SV8</CarteTitre>
          <Badge>{`${nombreVolumes(affichees.length)} ${affichees.length > 1 ? 'affichés' : 'affiché'}`}</Badge>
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
          <fieldset className="chips">
            {/* Sel_Campagne : libellés des options déduits de RAD_AFFICHE (1 → campagne en cours ; sinon toutes). */}
            <legend className="label">Campagne</legend>
            <label className="check">
              <Choix name="volumes-sv8-campagne" checked={selecteur === 1} onChange={() => changerCampagne(1)} /> Campagne en cours
            </label>
            <label className="check">
              <Choix name="volumes-sv8-campagne" checked={selecteur === 2} onChange={() => changerCampagne(2)} /> Toutes
            </label>
          </fieldset>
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
            <caption>Volumes SV8 (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num">
                  Campagne
                </th>
                <th scope="col">Produit</th>
                <th scope="col">Code apporteur</th>
                <th scope="col">Raison sociale</th>
                <th scope="col">Zone viticole</th>
                <th scope="col" className="table__num">
                  hectos
                </th>
                <th scope="col" className="table__num">
                  Taux
                </th>
                <th scope="col" className="table__num">
                  Alcool à livrer
                </th>
                <th scope="col" className="table__num">
                  hectos totaux
                </th>
                <th scope="col">CVI</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idVolume(ligne);
                return (
                  <LigneVolume
                    key={texte(ligne.IDSV8_VOLUME)}
                    ligne={ligne}
                    choisie={id !== undefined && selection.includes(id)}
                    onChoisir={choisir}
                    onToutChoisir={toutChoisir}
                    onConsulter={consulterLaLigne}
                  />
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucun volume SV8 à afficher.</Vide>}
      </Carte>
      <MessagesEcran titre="Messages de la liste des volumes SV8" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreVolumes(affichees.length)}</strong>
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
          <Message texte={questionSelectionLongue(questionLongue.ids.length)} ton="avertissement" />
        </Dialogue>
      )}
      {suppression && (
        <Dialogue
          titre={QUESTION_SUPPRESSION}
          icone="i-alert"
          ton="warning"
          onFermer={() => setSuppression(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setSuppression(null)}>
                {`Ne pas ${VERBE_SUPPRESSION}`}
              </Bouton>
              <Bouton variante="danger" onClick={() => void confirmerSuppression()}>
                {VERBE_SUPPRESSION}
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
