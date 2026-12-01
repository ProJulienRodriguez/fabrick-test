import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { declarationRecolteGateway, type DeclarationRecolte } from '../../../entities/declaration-recolte';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Badge, Choix, Espace, Icone, Montant, Tableau, ZoneTableau } from '../../../shared/ds';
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
  rendementHlHa,
  selectionDansLOrdre,
  trierParIdentifiant,
  type ModeFiche,
  type SelecteurCampagne,
} from '../model/liste-declarations';

/**
 * Écran d'origine Liste des déclarations de récoltes (Liste des déclarations de récoltes, modèle Modele_Table_Mere),
 * lot L10 — Déclarations de récolte et SV8. Sources : docs/specs, docs/origine/table_declaration_recolte.md.
 * Table Req_Table_DECLARATION_RECOLTE : DECLARATION_RECOLTE jointe à APPORTEURS (code, raison sociale, CVI) ;
 * colonne « Rdt hl/ha » calculée (Événement 21 : RENDEMENT = Division(VOLUME, SURFACE)).
 *
 * Contrôles du modèle sans effet sur cette liste :
 * - Règle d'origine : [DEC-R1] SI sModeOuverture = "Création" ET PAS BDD.Controle_Avant_Modifications(sNomFic, "", 1)
 *   → interrompu. La procédure ne contrôle que PARTS_HISTORIQUE_MVT et APPORT_TRANSFERT (procedures.md) : pour
 *   DECLARATION_RECOLTE elle renvoie Vrai, la fiche s'ouvre.
 * - Règle d'origine : [COM-R1] [COM-R2] suppression d'un transfert d'apport (APPORT_TRANSFERT) : sans objet pour
 *   cette table (hors périmètre, DECISIONS.md).
 * - Règle d'origine : [COM-R3] [COM-R4] [COM-R5] [COM-R7] [COM-R8] lectures des paramètres par le socle (DEC-13).
 * - Règle d'origine : [COM-R6] accès protégé par mot de passe : hors périmètre (DECISIONS.md).
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * Page ouverte par son adresse, jamais en sélection (bOuvertureModale faux) : « Sélectionner » est masqué.
 */

/** Ouverture en sélection (`bOuvertureModale`) : jamais pour une page ouverte par son adresse. */
const OUVERTURE_EN_SELECTION = false;

/** Messages d'origine de l'écran (repli « Messages de la liste des déclarations de récoltes »). */
const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_AUCUNE_LIGNE, contexte: 'Modifier (Ctrl+M), Consulter, Supprimer (Suppr) · aucune ligne choisie' },
  { nature: 'Question', texte: questionSelectionLongue(SEUIL_SELECTION_LONGUE), contexte: 'Modifier (Ctrl+M), Consulter · 1 000 lignes choisies ou plus' },
  { nature: 'Question', texte: QUESTION_SUPPRESSION, contexte: 'Supprimer (Suppr) · « Supprimer » ou « Ne pas Supprimer »' },
  { nature: 'Information', texte: 'La suppression a été refusé.', contexte: 'Supprimer (Suppr) · refus de la base' },
  { nature: 'Erreur', texte: MESSAGE_CHAMPS_OBLIGATOIRES, contexte: 'Fiche déclaration de récolte · OK (F5) sans campagne ou sans apporteur' },
];

type Ton = 'info' | 'succes' | 'erreur';

/** Ligne de Req_Table_DECLARATION_RECOLTE : la déclaration et son apporteur. */
interface LigneDeclaration extends DeclarationRecolte {
  CODE_APPORTEUR?: string;
  RAISON_SOCIALE?: string;
  NOCVI_EVV?: string;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function idDe(ligne: DeclarationRecolte): number | undefined {
  return ligne.IDDECLARATION_RECOLTE === undefined ? undefined : Number(ligne.IDDECLARATION_RECOLTE);
}

/** Jointure de Req_Table_DECLARATION_RECOLTE avec APPORTEURS. */
function joindre(declarations: readonly DeclarationRecolte[], apporteurs: readonly Apporteurs[]): LigneDeclaration[] {
  const parId = new Map(apporteurs.map((apporteur) => [Number(apporteur.IDAPPORTEURS), apporteur]));
  return declarations.map((declaration) => {
    const apporteur = parId.get(Number(declaration.IDAPPORTEURS));
    return { ...declaration, CODE_APPORTEUR: apporteur?.CODE_APPORTEUR, RAISON_SOCIALE: apporteur?.RAISON_SOCIALE, NOCVI_EVV: apporteur?.NOCVI_EVV };
  });
}

export default function ListeDesDeclarationsDeRecoltes() {
  const declarations = useGateway(declarationRecolteGateway);
  const apporteurs = useGateway(apporteursGateway);
  const societe = useGateway(societeGateway);
  const [lignes, setLignes] = useState<LigneDeclaration[]>([]);
  const [selecteur, setSelecteur] = useState<SelecteurCampagne>(1);
  /** Variables.nCampagneEnCours : campagne de la première société (HLitPremier(SOCIETE)). */
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [selection, setSelection] = useState<number[]>([]);
  /** Lignes gardées (« Garder (Ctrl+G) ») : la liste n'affiche qu'elles jusqu'à « Tout Voir ». */
  const [gardees, setGardees] = useState<number[] | null>(null);
  const [questionLongue, setQuestionLongue] = useState<{ mode: ModeFiche; ids: number[] } | null>(null);
  const [suppression, setSuppression] = useState<number[] | null>(null);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const [prete, setPrete] = useState(false);

  const deCampagne = deLaCampagne(lignes, campagneEnCours, selecteur);
  const affichees = gardees === null ? deCampagne : deCampagne.filter((ligne) => gardees.includes(Number(ligne.IDDECLARATION_RECOLTE)));
  const choisies = selectionDansLOrdre(affichees, selection, idDe);

  /** Origine (RAD_AFFICHE) : exécution de Req_Table_DECLARATION_RECOLTE. */
  async function charger() {
    try {
      const [lues, lesApporteurs] = await Promise.all([declarations.list(), apporteurs.list()]);
      setLignes(trierParIdentifiant(joindre(lues, lesApporteurs)));
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    } finally {
      setPrete(true);
    }
  }

  useEffect(() => {
    societe
      .list()
      .then((societes) => setCampagneEnCours(campagneDeLaPremiereSociete(societes)))
      .catch(() => setCampagneEnCours(undefined));
    void charger();
  }, []);

  /** Clic, Entrée ou Espace sur une ligne ; avec Ctrl (ou Cmd), la ligne est ajoutée au choix ou en est retirée. */
  function choisir(event: { ctrlKey: boolean; metaKey: boolean }, id: number | undefined) {
    if (id === undefined) return;
    setSelection((courante) => basculerSelection(courante, id, event.ctrlKey || event.metaKey));
  }

  /** Ctrl+A : toutes les lignes affichées sont choisies, comme dans la table multisélection d'origine. */
  function toutChoisir() {
    setSelection(affichees.map(idDe).filter((id): id is number => id !== undefined));
  }

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>, id: number | undefined) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      toutChoisir();
      return;
    }
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    choisir(event, id);
  }

  /** Ouvre_Fiche : la fiche (dialogue) reçoit le mode et les fiches choisies ; à son retour, la liste est relue. */
  function ouvrirFiche(mode: ModeFiche, ids: number[]) {
    setAvis(null);
    ouvrir('liste-des-declarations-de-recoltes-fiche', { mode, ids }, () => void charger());
  }

  /**
   * Origine (Ouvre_Fiche « Modif » / « Visu »).
   * Règle d'origine : [DEC-R2] aucune ligne sélectionnée → « Aucune ligne sélectionnée dans la liste en cours ».
   * Règle d'origine : [DEC-R3] 1 000 lignes sélectionnées ou plus → question ; « Ne pas passer » (2) : rien.
   */
  function ouvrirSelection(mode: ModeFiche) {
    if (aucuneLigneChoisie(choisies.length)) {
      setAvis({ texte: MESSAGE_AUCUNE_LIGNE, ton: 'erreur' });
      return;
    }
    if (demandeConfirmationSelectionLongue(choisies.length)) {
      setQuestionLongue({ mode, ids: choisies });
      return;
    }
    ouvrirFiche(mode, choisies);
  }

  function nouveau(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    // Origine (Ouvre_Fiche « Création ») ; [DEC-R1] sans effet pour DECLARATION_RECOLTE (voir l'en-tête).
    ouvrirFiche('Création', []);
  }

  function modifier(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Modif');
  }

  function consulter(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    ouvrirSelection('Visu');
  }

  /**
   * Origine (Supprimer, volet « Liste ») : table vide, rien (EstVide) ;
   * Règle d'origine : [DEC-R4] aucune ligne → « Aucune ligne sélectionnée dans la liste en cours » ;
   * Règle d'origine : [DEC-R5] sinon la question « Confirmez vous la suppression des lignes sélectionnées ? »
   * (« Supprimer » / « Ne pas Supprimer ») ; Controle_Avant_Modifications(…, 3) renvoie Vrai pour cette table.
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

  /** Réponse « Supprimer » : chaque ligne choisie est supprimée ; au premier refus, message et arrêt ; la liste est relue. */
  async function confirmerSuppression() {
    const ids = suppression ?? [];
    setSuppression(null);
    for (const id of ids) {
      try {
        await declarations.remove(String(id));
      } catch (cause) {
        // Origine : Info("La suppression a été refusé.", "", "Détail technique du refus :", …) ; le détail est celui de l'API.
        setAvis({ texte: `La suppression a été refusé. ${(cause as Error).message}`, ton: 'erreur' });
        await charger();
        return;
      }
    }
    setSelection([]);
    await charger();
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Imprimer → FAAExécute(faaImprimeEtatSurTable)) : impression de la table. */
  function imprimer() {
    window.print();
  }

  /**
   * Origine (Garder) : les lignes choisies vont au volet « Sélections », dont « Garder » relance la liste sur
   * ces seules lignes (RAD_AFFICHE(sFiltreIn)). Le volet « Sélections » n'est pas repris : les deux étapes se
   * font sur la liste (même choix que la liste des campagnes, L4).
   */
  function garder() {
    if (choisies.length === 0) return;
    setGardees(choisies);
  }

  /** Origine (ToutVoir) : filtre retiré, liste relue. */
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

  if (!prete) return <div aria-busy="true" />;

  return (
    <div data-page={"liste-des-declarations-de-recoltes"}>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des déclarations de récoltes</h1>
          <p className="page-subtitle">Déclarations de récolte des apporteurs, par campagne.</p>
        </div>
      </div>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-liste-declarations">
        <CarteEnTete>
          <CarteTitre id="t-liste-declarations">Liste des déclarations de récoltes</CarteTitre>
          <Badge>{`${affichees.length} déclaration(s)`}</Badge>
        </CarteEnTete>
        <BarreOutils>
          <a className="btn btn--small" href="#/liste-des-declarations-de-recoltes" aria-keyshortcuts="Insert" onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href="#/liste-des-declarations-de-recoltes" aria-keyshortcuts="Control+M" onClick={modifier}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href="#/liste-des-declarations-de-recoltes" onClick={consulter}>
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
              <Choix name="declarations-campagne" checked={selecteur === 1} onChange={() => changerCampagne(1)} /> Campagne en cours
            </label>
            <label className="check">
              <Choix name="declarations-campagne" checked={selecteur === 2} onChange={() => changerCampagne(2)} /> Toutes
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
            <caption>Déclarations de récolte (Ctrl+clic pour choisir plusieurs lignes ou retirer une ligne du choix, Ctrl+A pour tout choisir)</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num">Identifiant de DECLARATION_RECOLTE</th>
                <th scope="col" className="table__num">Campagne</th>
                <th scope="col">Code apporteur</th>
                <th scope="col">Raison sociale</th>
                <th scope="col">CVI</th>
                <th scope="col" className="table__num">Volume récolté</th>
                <th scope="col" className="table__num">Surface</th>
                <th scope="col" className="table__num">Rdt hl/ha</th>
                <th scope="col" className="table__num">Alcool en franchise</th>
                <th scope="col" className="table__num">Rdt kg/hl</th>
                <th scope="col" className="table__num">Volume lies ligne 16</th>
                <th scope="col" className="table__num">Alcool apporté ailleurs</th>
                <th scope="col" className="table__num">Degré</th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const id = idDe(ligne);
                const choisie = id !== undefined && selection.includes(id);
                return (
                  <tr key={texte(ligne.IDDECLARATION_RECOLTE)} className={choisie ? 'is-selected' : undefined} aria-selected={choisie} tabIndex={0} onClick={(event) => choisir(event, id)} onKeyDown={(event) => auClavier(event, id)}>
                    <td className="table__num">{texte(ligne.IDDECLARATION_RECOLTE)}</td>
                    <td className="table__num">{texte(ligne.CAMPAGNE)}</td>
                    <td>{texte(ligne.CODE_APPORTEUR)}</td>
                    <td>{texte(ligne.RAISON_SOCIALE)}</td>
                    <td>{texte(ligne.NOCVI_EVV)}</td>
                    <td className="table__num">{formatNombre(ligne.VOLUME)}</td>
                    <td className="table__num">{formatNombre(ligne.SURFACE)}</td>
                    <td className="table__num">{formatNombre(rendementHlHa(ligne.VOLUME, ligne.SURFACE), 2)}</td>
                    <td className="table__num">{formatNombre(ligne.ALCOOL_EN_FRANCHISE)}</td>
                    <td className="table__num">{formatNombre(ligne.RENDEMENT_KG_HL)}</td>
                    <td className="table__num">{formatNombre(ligne.VOLUME_LIES)}</td>
                    <td className="table__num">{formatNombre(ligne.ALCOOL_APPORTE_AILLEURS)}</td>
                    <td className="table__num">{formatNombre(ligne.DEGRE)}</td>
                  </tr>
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
      </Carte>
      <MessagesEcran titre="Messages de la liste des déclarations de récoltes" messages={MESSAGES} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>{`${affichees.length} déclaration(s)`}</Montant>
        <Espace />
        <BoutonSelectionner visible={OUVERTURE_EN_SELECTION} onClick={selectionner} />
        <Bouton onClick={() => fermer()}>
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
                  ouvrirFiche(mode, ids);
                }}
              >
                Passer
              </Bouton>
            </>
          }
        >
          {/* Question d'origine (Ouvre_Fiche l. 62) affichée dans `.message`, comme tout message de l'écran. */}
          <Message texte={questionSelectionLongue(questionLongue.ids.length)} ton="info" />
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
