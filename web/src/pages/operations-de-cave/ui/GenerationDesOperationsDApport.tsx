// Écran converti du prototype (page Génération des opérations d'apport) : balisage du prototype validé, branché.
import { useEffect, useState } from 'react';
import { operationsEntetesGateway, type ApportAGenerer, type Decimal, type OperationApportPreparee } from '../../../entities/operations-entetes';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Aide, Avis, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Champ, Choix, Etapes, GrilleFormulaire, Icone, Libelle, Liste, Montant, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import { Dialogue, EnTetePage, FilArianePage, Message, QuestionOuiNon, formatDate, formatNombre } from '../../../shared/ui';
import {
  LIBELLES_TYPES_MLV,
  TYPES_MLV,
  apportsAAjouter,
  borneSaisie,
  controleFeuxSilencieux,
  controlerChamps,
  deverrouillerTous,
  feuAllume,
  hierarchiser,
  interrupteursDeUneEntree,
  interrupteursDuType,
  majChamps,
  numeroOperation,
  presenceDeverrouillables,
  selectionIncomplete,
  tonEtat,
  trierOperations,
} from '../model/generation-apports';

/**
 * Écran d'origine Génération des opérations d'apport (« Génération des opérations d'apport »), lot L2 — Opérations de cave.
 *
 * Les apports à générer sont lus, et les opérations temporaires construites, par le serveur (port
 * `operationsEntetesGateway`, décision du référent technique du lot L2, hypothèse à valider) ; la
 * génération valide chaque opération par `/operations_entetes/valider`. Les contrôles des champs
 * (feux) sont calculés par la page, comme à l'origine (`controles_champs`).
 *
 * À reprendre :
 * - date de génération proposée à l'ouverture (`gdate`) et site par défaut (`nIDSITES_DISTILLERIES_Defaut`,
 *   `sFiltre_SITES_DISTILLERIES_Defaut`) : initialisation absente des sources fournies ; les champs restent vides ;
 * - paramètre « DRM_LiesVin_En_ALCP » (`Composant_Parametres.Parametre_Lit`, sources absentes, DEC-11) et
 *   valeurs de `sTypeProduitMLVA_Lies` / `_Vins` : « Une entrée par apport » n'est donc jamais grisé par ce
 *   paramètre ; les contrôles de paramètres à l'ouverture appartiennent au même composant ;
 * - sélection sur type d'apport : la liste des types d'apport est une page, qui ne rend pas sa sélection
 *   (`Menu_APPORT_TYPE_Modal`) ; le filtre « types d'apport » reste vide (tous les types) ;
 * - modification du degré d'une ligne d'opération (`Modifie_Degree_Operation_Ligne`, `MAJ_ALCOOL_PUISSANCE`) :
 *   absente du contrat ; les lignes sont affichées sans saisie ;
 * - « Détail des messages » : la page de détail ne reçoit pas les messages de cette page (page et non dialogue).
 */

/** Une valeur décimale de l'API (DEC-33) en nombre, pour l'affichage. */
function nombre(valeur: Decimal | undefined): number | undefined {
  if (valeur === undefined || valeur === '') return undefined;
  const n = typeof valeur === 'string' ? Number(valeur) : valeur;
  return Number.isFinite(n) ? n : undefined;
}

function decimal(valeur: Decimal | undefined): string {
  return formatNombre(nombre(valeur), 2);
}

function avecUnite(valeur: Decimal | undefined, unite: string): string {
  const texte = formatNombre(nombre(valeur), unite === 'kg' ? undefined : 2);
  return texte ? `${texte} ${unite}` : '';
}

function ouiNon(valeur: boolean | undefined): string {
  return valeur ? 'oui' : 'non';
}

function texte(valeur: unknown): string {
  if (valeur === undefined || valeur === null) return '';
  return String(valeur);
}

function pluriel(nombreElements: number, mot: string): string {
  return `${formatNombre(nombreElements)} ${mot}${nombreElements > 1 ? 's' : ''}`;
}

/** Ligne du tableau des opérations temporaires (origine : `Affiche_Operations`). */
interface LigneOperationAffichee {
  cle: string;
  rang: number;
  numero: string;
  etat: number;
  libelle: string;
  site: string;
  idLigne: string;
  produit: string;
  degre: Decimal | undefined;
  qte: Decimal | undefined;
  alcool: Decimal | undefined;
}

function lignesDesOperations(operations: OperationApportPreparee[]): LigneOperationAffichee[] {
  const lignes: LigneOperationAffichee[] = [];
  operations.forEach((preparee, index) => {
    const entete = preparee.operation.entete;
    const rang = index + 1;
    (preparee.operation.lignesEntrees ?? []).forEach((ligne, numeroLigne) => {
      lignes.push({
        cle: `${rang}-${numeroLigne}`,
        rang,
        numero: numeroOperation(rang),
        etat: preparee.etat,
        libelle: texte(entete.LIBELLE_OPERATION),
        site: texte(entete.LIBELLE_SITE),
        idLigne: texte(ligne.IDOPERATIONS_LIGNES),
        produit: texte(ligne.LIBELLE_PRODUIT),
        degre: ligne.DEGRE as Decimal | undefined,
        qte: ligne.QTE_ENTREE as Decimal | undefined,
        alcool: ligne.QTE_ALCOOL_ENTREE as Decimal | undefined,
      });
    });
  });
  return lignes;
}

function libelleEtat(etat: number): string {
  const ton = tonEtat(etat);
  if (ton === 'danger') return 'En erreur';
  if (ton === 'alerte') return 'En alerte';
  return 'Correcte';
}

/** Résumé de la sélection au-dessus de la liste des apports. */
function resumeSelection(sites: string[], typeMLV: string, du: string, au: string): string {
  const parties = [sites.length > 0 ? `Apports de ${sites.join(', ')}` : 'Apports'];
  if (LIBELLES_TYPES_MLV[typeMLV]) parties.push(LIBELLES_TYPES_MLV[typeMLV].toLowerCase());
  const debut = formatDate(borneSaisie(du));
  const fin = formatDate(borneSaisie(au));
  const periode = [debut && `du ${debut}`, fin && `au ${fin}`].filter(Boolean).join(' ');
  if (periode) parties.push(periode);
  return parties.join(', ');
}

function LigneApportGeneration({ apport, choisi, onChoisir }: Readonly<{ apport: ApportAGenerer; choisi: boolean; onChoisir: (choisi: boolean) => void }>) {
  return (
    <tr className={choisi ? 'is-selected' : undefined} aria-selected={choisi}>
      <td>
        <Case aria-label={`Choisir l'apport ${texte(apport.NUM_APPORT)}`} checked={choisi} onChange={(event) => onChoisir(event.target.checked)} />
        <strong>
          {texte(apport.NUM_APPORT)}
        </strong>
        <br />
        <small className="muted">
          <span>
            {formatDate(apport.DATE)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.CAMPAGNE)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.IDAPPORTS)}
          </span>
        </small>
      </td>
      <td>
        <strong>
          {texte(apport.RAISON_SOCIALE)}
        </strong>
        <br />
        <small className="muted">
          <span>
            {texte(apport.CODE_APPORTEUR)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.NUMC)}
          </span>
        </small>
      </td>
      <td>
        <span>
          {texte(apport.LIBELLE_SITEDISTI)}
        </span>
        <br />
        <small className="muted">
          <span>
            {texte(apport.LIBELLE_APPORTTYPE)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.LIBELLE_ZONE)}
          </span>
        </small>
      </td>
      <td>
        <span>
          {texte(apport.LIBELLE_PRODUIT)}
        </span>
        <br />
        <small className="muted">
          <span>
            {texte(apport.LIBELLE_TYPEVIN)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.TYPEMLV)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.LIBELLE_PDT_PAIEMENT)}
          </span>
        </small>
      </td>
      <td className="table__num">
        <span>
          {avecUnite(apport.POIDSNET, 'kg')}
        </span>
        <br />
        <small className="muted">
          <span>
            {formatNombre(nombre(apport.POIDSBRUT))}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {formatNombre(nombre(apport.TARE))}
          </span>
        </small>
      </td>
      <td className="table__num">
        <span>
          {avecUnite(apport.VOLUME, 'hl')}
        </span>
        <br />
        <small className="muted">
          <span>
            {decimal(apport.DEGRE)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {decimal(apport.DEGREA)}
          </span>
        </small>
      </td>
      <td className="table__num">
        <strong>
          {avecUnite(apport.ALCP, 'hl AP')}
        </strong>
      </td>
      <td>
        <span>
          {texte(apport.TRANSPORTEUR)}
        </span>
        <br />
        <small className="muted">
          <span>
            {ouiNon(apport.TRANSPORT_ADHERENT)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.NUM_DOC_ACCOMPAGNEMENT)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.NUEMPD)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.NUEMPA)}
          </span>
        </small>
      </td>
      <td>
        <Badge ton={apport.FLAGANALYSE ? 'succes' : undefined}>
          {apport.FLAGANALYSE ? 'Analysé' : 'Non analysé'}
        </Badge>
        {apport.ESTINACTIF ? (
          <Badge ton="danger">
            <span className="dot"></span>
            {""}
            Produit inactif
          </Badge>
        ) : (
          <Badge>
            Actif
          </Badge>
        )}
        <br />
        <small className="muted">
          <span>
            {apport.FLAGAPPORTANNULE ? 'annulé' : 'non annulé'}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {apport.FLAG_FICTIF ? 'fictif' : 'réel'}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {texte(apport.FLFACTURE) || 'non facturé'}
          </span>
        </small>
      </td>
    </tr>
  );
}

function DetailApportGeneration({ apport, ajoute }: Readonly<{ apport: ApportAGenerer; ajoute: boolean }>) {
  const identifiants: Array<[string, unknown]> = [
    ['apporteur', apport.IDAPPORTEURS],
    ['contrat', apport.IDCONTRAT],
    ['type', apport.IDAPPORT_TYPE],
    ['zone', apport.IDZONE_VITICOLE],
    ['type-vin', apport.IDTYPEVIN],
    ['produit', apport.IDPRODUITS],
    ['site', apport.IDSITES_DISTILLERIES],
    ['sous-entrepositaire', apport.IDSOUS_ENTREPOSITAIRES],
    ['transporteur', apport.IDTRANSPORTEURS],
  ];
  return (
    <tr>
      <th scope="row">
        {texte(apport.NUM_APPORT)}
      </th>
      <td className="table__num">
        <span>
          {avecUnite(apport.POIDSNETM, 'kg')}
        </span>
        <br />
        <small className="muted">
          {avecUnite(apport.POIDSNETS, 'kg')}
        </small>
      </td>
      <td className="table__num">
        <span>
          {avecUnite(apport.VOLUMEV, 'hl')}
        </span>
        <br />
        <small className="muted">
          <span>
            {decimal(apport.VOLUMEL)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {decimal(apport.VOLUMEF)}
          </span>
        </small>
      </td>
      <td className="table__num">
        <span>
          {avecUnite(apport.ALCPV, 'hl AP')}
        </span>
        <br />
        <small className="muted">
          <span>
            {decimal(apport.ALCPM)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {decimal(apport.ALCPL)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {decimal(apport.ALCPF)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {decimal(apport.ALCPS)}
          </span>
        </small>
      </td>
      <td className="table__num">
        <span>
          {avecUnite(apport.NETRAF, 'hl')}
        </span>
        <br />
        <small className="muted">
          {avecUnite(apport.ALCRAF, 'hl AP')}
        </small>
      </td>
      <td className="table__num">
        <span>
          {avecUnite(apport.NETLAF, 'hl')}
        </span>
        <br />
        <small className="muted">
          {avecUnite(apport.ALCLAF, 'hl AP')}
        </small>
      </td>
      <td>
        <span>
          {texte(apport.RAISON_SOCIALE_COURTIER) || 'sans courtier'}
        </span>
        <br />
        <small className="muted">
          {texte(apport.ID_REPARTION)}
        </small>
      </td>
      <td>
        <span>
          {texte(apport.NUM_APPORTANNULE) || 'aucun'}
        </span>
        <br />
        <small className="muted">
          {formatDate(apport.DATEANNULATION) || 'sans date'}
        </small>
      </td>
      <td>
        <small className="muted">
          {identifiants.map(([nom, valeur], index) => (
            <span key={nom}>
              {index > 0 && ' · '}
              <span>
                {texte(valeur)}
              </span>
            </span>
          ))}
          {" "}
          ·
          {" "}
          <span>
            {ouiNon(ajoute)}
          </span>
        </small>
      </td>
    </tr>
  );
}

function LigneOperationGeneration({ ligne, choisie, onChoisir }: Readonly<{ ligne: LigneOperationAffichee; choisie: boolean; onChoisir: (choisie: boolean) => void }>) {
  return (
    <tr className={choisie ? 'is-selected' : undefined} aria-selected={choisie}>
      <td>
        <Case aria-label={`Choisir l'opération ${ligne.numero}`} checked={choisie} onChange={(event) => onChoisir(event.target.checked)} />
      </td>
      <td>
        <Badge ton={tonEtat(ligne.etat)}>
          <span className="dot"></span>
          {""}
          {libelleEtat(ligne.etat)}
        </Badge>
        <br />
        <small className="muted">
          {String(ligne.etat)}
        </small>
      </td>
      <td>
        <strong>
          {ligne.numero}
        </strong>
        <br />
        <small className="muted">
          <span>
            {ligne.libelle}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {String(ligne.rang)}
          </span>
          {" "}
          ·
          {" "}
          <span>
            {ligne.idLigne}
          </span>
        </small>
      </td>
      <td>
        {ligne.site}
      </td>
      <td>
        {ligne.produit}
      </td>
      <td className="table__num">
        {avecUnite(ligne.degre, '% vol.')}
      </td>
      <td className="table__num">
        {avecUnite(ligne.qte, 'hl')}
      </td>
      <td className="table__num">
        <strong>
          {avecUnite(ligne.alcool, 'hl AP')}
        </strong>
      </td>
    </tr>
  );
}

/** Message d'origine de [OPE-R29] (`erreur("Apports", …)`), lignes de la boîte d'erreur. */
const MESSAGE_PRODUIT_INACTIF = "Apports\nLe produit de l'apport sélectionné est inactif.\nLa ligne est ignorée.";

export default function GenerationDesOperationsDApport() {
  const operationsEntetes = useGateway(operationsEntetesGateway);
  const sitesDistilleries = useGateway(sitesDistilleriesGateway);

  const [dateGeneration, setDateGeneration] = useState('');
  const [interrupteurs, setInterrupteurs] = useState({ uneEntree: false, dateSurApport: false });
  const [du, setDu] = useState('');
  const [au, setAu] = useState('');
  // Origine : Sel_TypeMLV=0 à l'ouverture, aucun type choisi.
  const [typeMLV, setTypeMLV] = useState('');
  const [sitesChoisis, setSitesChoisis] = useState<string[]>([]);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  /** `bVisuOK` : « Visualiser » a été demandé. */
  const [visualisationLancee, setVisualisationLancee] = useState(false);
  /** `GP_DETAIL..Visible` : liste des apports affichée. */
  const [detailVisible, setDetailVisible] = useState(false);
  // À reprendre : visibilité initiale de « Annuler la sélection » non lue dans les sources ; affiché.
  const [annulerVisible, setAnnulerVisible] = useState(true);
  const [apports, setApports] = useState<ApportAGenerer[]>([]);
  const [apportsChoisis, setApportsChoisis] = useState<number[]>([]);
  /** `Flag` : apports déjà ajoutés aux opérations. */
  const [apportsAjoutes, setApportsAjoutes] = useState<number[]>([]);
  /** `tTabOperations` : opérations temporaires construites par le serveur. */
  const [operations, setOperations] = useState<OperationApportPreparee[]>([]);
  const [operationChoisie, setOperationChoisie] = useState<number | null>(null);
  const [clesDebloquees, setClesDebloquees] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'erreur'>('erreur');
  const [confirmation, setConfirmation] = useState(false);
  const [generationTerminee, setGenerationTerminee] = useState(false);

  useEffect(() => {
    // Origine : `Combos.Charge_Combo_Sur_Table(IDSITES_DISTILLERIES, …)`, libellé du site.
    sitesDistilleries
      .list()
      .then(setSites)
      .catch((cause: Error) => setMessage(cause.message));
  }, []);

  // Origine : `controles_champs`, appelé à chaque changement de la sélection et des opérations.
  const gestion = controlerChamps(
    { dateGeneration, typeMLV, sitesChoisis, visualisationLancee, etatsOperations: operations.map((o) => o.etat) },
    clesDebloquees,
  );
  const messagesFeux = hierarchiser(gestion);
  const feu = feuAllume(gestion);
  // Origine : `Visualiser..Grisé` et `BtnOK..Grisé = PAS Controle_Feux(Vrai)`.
  const visualiserGrise = selectionIncomplete({ dateGeneration, typeMLV, sitesChoisis, visualisationLancee, etatsOperations: [] });
  const validerGrise = !controleFeuxSilencieux(gestion);
  // Origine : `GP_SELECTION..Grisé` pendant la visualisation.
  const selectionGrisee = visualisationLancee;
  const lignesOperations = lignesDesOperations(operations);
  const libellesSites = sites.filter((site) => sitesChoisis.includes(String(site.IDSITES_DISTILLERIES))).map((site) => texte(site.LIBELLE));

  function erreur(cause: unknown) {
    setTonMessage('erreur');
    setMessage(cause instanceof Error ? cause.message : String(cause));
  }

  function choisirApport(id: number, choisi: boolean) {
    setApportsChoisis((courants) => (choisi ? [...courants, id] : courants.filter((autre) => autre !== id)));
  }

  function choisirType(valeur: string) {
    setTypeMLV(valeur);
    setInterrupteurs(interrupteursDuType(valeur));
  }

  function selectionSurTypeDApport() {
    // À reprendre : `Menu_APPORT_TYPE_Modal` rend les types choisis ; la liste des types d'apport est une
    // page (lien), qui ne les rend pas : le filtre des types reste vide.
  }

  async function annulerLaSelection() {
    // Origine : Annuler la sélection — puis `Affiche_Operations` et `controles_champs` :
    // [OPE-R22] [OPE-R23] [OPE-R24] [OPE-R25] [OPE-R26] [OPE-R27] [OPE-R28], recalculés par `controlerChamps`.
    setVisualisationLancee(false);
    setDetailVisible(false);
    setOperations([]);
    setOperationChoisie(null);
    setAnnulerVisible(false);
    setMessage('');
  }

  async function visualiser() {
    // Origine : Visualiser — `Purger_Elements(vrai)` oublie aussi les erreurs déverrouillées, puis `RAD_AFFICHE` ;
    // [OPE-R22] à [OPE-R28] recalculés par `controlerChamps`.
    setVisualisationLancee(true);
    setClesDebloquees([]);
    setAnnulerVisible(true);
    setMessage('');
    try {
      // Origine (RAD_AFFICHE) : une borne qui n'est pas une date est ignorée sans message.
      const trouves = await operationsEntetes.apportsAGenerer({
        sites: sitesChoisis.map(Number),
        du: borneSaisie(du),
        au: borneSaisie(au),
        typeMLV,
        typesApport: [],
      });
      setApports(trouves);
      setApportsChoisis([]);
      setApportsAjoutes([]);
      setDetailVisible(true);
    } catch (cause) {
      erreur(cause);
    }
  }

  async function etatOperation() {
    // Origine : État — détail des messages de l'opération choisie, si elle n'est pas correcte.
    const choisie = operationChoisie === null ? undefined : operations[operationChoisie];
    if (!choisie || choisie.etat === 0) return;
    setTonMessage('info');
    setMessage(choisie.feux.map((f) => f.message).join('\n'));
  }

  async function ajouterLesApports() {
    // Origine : Ajouter les apports sélectionnés.
    const choisis = apports
      .filter((apport) => apport.IDAPPORTS !== undefined && apportsChoisis.includes(apport.IDAPPORTS))
      .map((apport) => ({ id: Number(apport.IDAPPORTS), inactif: apport.ESTINACTIF === true }));
    const { ajoutes, inactifs } = apportsAAjouter(choisis, apportsAjoutes);
    // [OPE-R29] si le produit de l'apport est inactif → « Apports / Le produit de l'apport sélectionné est inactif. / La ligne est ignorée. »
    if (inactifs > 0) {
      setTonMessage('erreur');
      setMessage(MESSAGE_PRODUIT_INACTIF);
    } else {
      setMessage('');
    }
    if (ajoutes.length === 0) return;
    const cumul = [...apportsAjoutes, ...ajoutes];
    try {
      const preparees = await operationsEntetes.preparerGenerationApports({
        dateGeneration,
        uneEntree: interrupteurs.uneEntree,
        dateSurApport: interrupteurs.dateSurApport,
        apports: cumul,
      });
      // Origine : `Affiche_Operations` trie sur « -m_Etat;m_LIBELLE_SITE », puis `controles_champs`
      // ([OPE-R22] à [OPE-R28], recalculés par `controlerChamps`).
      setOperations(trierOperations(preparees, (o) => ({ etat: o.etat, site: texte(o.operation.entete.LIBELLE_SITE) })));
      setOperationChoisie(null);
      setApportsAjoutes(cumul);
    } catch (cause) {
      erreur(cause);
    }
  }

  function valider() {
    // [OPE-R30] « Confirmez-vous la génération des opérations d'apports ? » : sur Non, rien n'est fait.
    setConfirmation(true);
  }

  async function genererLesOperations() {
    setConfirmation(false);
    // Origine : RAD_VALIDE — chaque opération qui n'est pas en erreur (état ≠ 2) est validée.
    // Déduction : `Valide_Operation` (procedures.md l. 745-806) ne pose ni la question de validation ni
    // celle des avertissements ; la confirmation de la génération en tient lieu.
    // À reprendre : le mode (silencieux ou non) de `Controle_Operation` dans `Valide_Operation` n'est pas lu.
    for (const preparee of operations) {
      if (preparee.etat === 2) continue;
      try {
        await operationsEntetes.valider({ ...preparee.operation, confirme: true, confirmeAvertissements: true });
      } catch (cause) {
        erreur(cause);
        return;
      }
    }
    setGenerationTerminee(true);
  }

  function fermerAction() {
    fermer();
  }

  function actualiser() {
    // Origine : Actualiser_Feux → `controles_champs` ([OPE-R22] à [OPE-R28]) : les feux sont recalculés à
    // chaque rendu ; l'action retire le message affiché.
    setMessage('');
  }

  function deverrouillerLesErreursBloquantes() {
    // Origine : `maGestionFeux:Debloquer_TousFeuxRouge` ; sans erreur déverrouillable, le lien est sans effet
    // (bouton grisé à l'origine).
    if (!presenceDeverrouillables(gestion)) return;
    setClesDebloquees(deverrouillerTous(gestion).clesDebloquees);
  }

  return (
      <div className="stack" data-page="generation-des-operations-d-apport">
        {/* Fil d'Ariane de la maquette : la page parente est la liste des apports. */}
        <FilArianePage
          etapes={[
            { libelle: 'Accueil', route: 'ecran-principal' },
            { libelle: 'Liste des apports', route: 'liste-des-apports' },
            { libelle: "Génération des opérations d'apport" },
          ]}
        />
        <EnTetePage
          titre="Génération des opérations d'apport"
          sousTitre="Créer les opérations de cave à partir des apports d'une période, d'un type (marcs, lies, vins, autres) et de sites choisis."
        />
        <Etapes aria-label="Étapes de la génération">
          <li className="is-done">
            Sélection des apports
          </li>
          <li className="is-active" aria-current="step">
            Visualisation des opérations
          </li>
          <li>
            Génération
          </li>
        </Etapes>
        <Carte id="selection" aria-labelledby="t-selection">
          <CarteEnTete>
            <CarteTitre id="t-selection">
              Sélection des apports
            </CarteTitre>
            <span className="spacer"></span>
            <a className="btn btn--ghost btn--small" href="#/liste-des-types-d-apport" aria-describedby="t-selection" onClick={() => selectionSurTypeDApport()}>
              <Icone nom="filter" />
              Sélection sur type d'apport
            </a>
          </CarteEnTete>
          <Aide>
            Les champs marqués * sont obligatoires.
          </Aide>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="gen-date">
                Date de génération
              </Libelle>
              <Saisie id="gen-date" type="date" aria-required="true" disabled={selectionGrisee || interrupteurs.dateSurApport} value={dateGeneration} onChange={(event) => setDateGeneration(event.target.value)} />
            </Champ>
            <Champ>
              <Libelle className="check" htmlFor="gen-date-apport">
                <Case className={interrupteurs.dateSurApport ? 'switch' : 'switch switch--off'} id="gen-date-apport" disabled={selectionGrisee || !interrupteurs.uneEntree} checked={interrupteurs.dateSurApport} onChange={(event) => setInterrupteurs(majChamps({ uneEntree: interrupteurs.uneEntree, dateSurApport: event.target.checked }))} />
                Date de génération sur la date de l'apport
              </Libelle>
            </Champ>
            {/* « Apports du » et « au » sont des champs date, comme le prototype validé (DECISIONS.md l. 967-973 et
                l. 2165-2171, option (a)). Une valeur qui n'est pas une date est ignorée sans message (`borneSaisie`,
                RAD_AFFICHE : si DateValide(Sai_Du) / DateValide(Sai_au)). « Annuler la sélection » ne les vide pas (origine). */}
            <Champ>
              <Libelle htmlFor="gen-du">
                Apports du
              </Libelle>
              <Saisie id="gen-du" type="date" aria-describedby="gen-du-aide" disabled={selectionGrisee} value={du} onChange={(event) => setDu(event.target.value)} />
              <Aide id="gen-du-aide">
                Format jj/mm/aaaa
              </Aide>
            </Champ>
            <Champ>
              <Libelle htmlFor="gen-au">
                au
              </Libelle>
              <Saisie id="gen-au" type="date" aria-describedby="gen-au-aide" disabled={selectionGrisee} value={au} onChange={(event) => setAu(event.target.value)} />
              <Aide id="gen-au-aide">
                Format jj/mm/aaaa
              </Aide>
            </Champ>
            <fieldset className="field" disabled={selectionGrisee}>
              <legend className="label required">
                Type Marc / Lie / Vin / Autres
              </legend>
              {TYPES_MLV.map((valeur) => (
                <Libelle className="check" key={valeur}>
                  <Choix name="gen-mlv" value={valeur} checked={typeMLV === valeur} onChange={(event) => choisirType(event.target.value)} />
                  {LIBELLES_TYPES_MLV[valeur]}
                </Libelle>
              ))}
            </fieldset>
            <Champ>
              <Libelle obligatoire htmlFor="gen-sites">
                Site apporteur
              </Libelle>
              <Liste id="gen-sites" multiple size={3} aria-required="true" aria-describedby="gen-sites-aide" disabled={selectionGrisee} value={sitesChoisis} onChange={(event) => setSitesChoisis(Array.from(event.target.selectedOptions, (option) => option.value))}>
                {sites.map((site) => (
                  <option key={String(site.IDSITES_DISTILLERIES)} value={String(site.IDSITES_DISTILLERIES)}>
                    {[site.LIBELLE, site.CODE_SITE].filter(Boolean).join(' · ')}
                  </option>
                ))}
              </Liste>
              <Aide id="gen-sites-aide">
                Un ou plusieurs sites.
              </Aide>
            </Champ>
            <Champ pleineLargeur>
              <Libelle className="check" htmlFor="gen-une-entree">
                <Case className={interrupteurs.uneEntree ? 'switch' : 'switch switch--off'} id="gen-une-entree" disabled={selectionGrisee} checked={interrupteurs.uneEntree} onChange={(event) => setInterrupteurs(interrupteursDeUneEntree(event.target.checked))} />
                Une entrée par apport
              </Libelle>
            </Champ>
          </GrilleFormulaire>
          <div className="row">
            <span className="spacer"></span>
            {annulerVisible && (
              <Bouton variante="fantome" onClick={() => void annulerLaSelection()}>
                <Icone nom="x" />
                Annuler la sélection
              </Bouton>
            )}
            {!visualisationLancee && (
              <Bouton disabled={visualiserGrise} onClick={() => void visualiser()}>
                <Icone nom="search" />
                Visualiser
              </Bouton>
            )}
          </div>
        </Carte>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">
              État des contrôles
            </CarteTitre>
            <CarteSousTitre>
              Feux des règles métier de la génération
            </CarteSousTitre>
          </CarteEnTete>
          <div className="row">
            <Badge ton={feu === 'vert' ? 'succes' : undefined} aria-current={feu === 'vert' ? 'true' : undefined}>
              Pas d'erreur bloquante
            </Badge>
            <Badge ton={feu === 'orange' ? 'alerte' : undefined} aria-current={feu === 'orange' ? 'true' : undefined}>
              <span className="dot"></span>
              {""}
              Alerte à vérifier
            </Badge>
            <Badge ton={feu === 'rouge' ? 'danger' : undefined} aria-current={feu === 'rouge' ? 'true' : undefined}>
              Pas encore conforme
            </Badge>
            <span className="spacer"></span>
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => actualiser()}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <details className="menu">
              <summary className="btn btn--ghost btn--small">
                Plus d'actions
              </summary>
              <div className="menu__list">
                <a className="btn" href="#/generation-des-operations-d-apport" aria-describedby="t-controles" onClick={() => deverrouillerLesErreursBloquantes()}>
                  <Icone nom="lock" />
                  Déverrouiller les erreurs bloquantes
                </a>
              </div>
            </details>
          </div>
          {messagesFeux.map((element) => (
            <Avis key={element.cle} ton={element.debloquee ? 'alerte' : 'danger'}>
              <Icone nom="alert" />
              <div>
                <strong>
                  À vérifier
                </strong>
                {" "}
                {element.message}
              </div>
            </Avis>
          ))}
          <details className="fold">
            <summary>
              Messages des contrôles de la génération
            </summary>
            <div className="fold__body">
              <ul className="list">
                <li className="list__item">
                  <Badge ton="info">
                    Question
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Confirmez-vous la génération des opérations d'apports ?
                    </strong>
                    <small>
                      Valider la génération · avant de créer les opérations
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="alerte">
                    Contrôle
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Date de génération non sélectionnée
                    </strong>
                    <small>
                      Ouverture, Visualiser, Annuler la sélection, Ajouter les apports, Actualiser · date de génération absente ou incorrecte
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="alerte">
                    Contrôle
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Type Marc/Lie/Vin/Autres non sélectionné
                    </strong>
                    <small>
                      Mêmes actions · aucun type coché
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="alerte">
                    Contrôle
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Site non sélectionné
                    </strong>
                    <small>
                      Mêmes actions · aucun site choisi
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="alerte">
                    Contrôle
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Visualisation des opérations d'apport non lancée
                    </strong>
                    <small>
                      Mêmes actions · « Visualiser » pas encore demandé
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="alerte">
                    Contrôle
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Aucune opération à générer
                    </strong>
                    <small>
                      Mêmes actions · visualisation lancée, aucune opération obtenue
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="alerte">
                    Contrôle
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Présence d'opérations en erreur
                    </strong>
                    <small>
                      Mêmes actions · au moins une opération en erreur parmi des opérations correctes
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Toutes les opérations sont en erreur
                    </strong>
                    <small>
                      Mêmes actions · aucune opération correcte
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Apports : le produit de l'apport sélectionné est inactif. La ligne est ignorée.
                    </strong>
                    <small>
                      Ajouter les apports sélectionnés · apport dont le produit est inactif
                    </small>
                  </span>
                </li>
              </ul>
            </div>
          </details>
          <details className="fold">
            <summary>
              Messages des paramètres à l'ouverture
            </summary>
            <div className="fold__body">
              <ul className="list">
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      La famille doit être comprise entre 0 et 50 caractères
                    </strong>
                    <small>
                      Ouverture · famille du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      La clé doit être comprise entre 0 et 50 caractères
                    </strong>
                    <small>
                      Ouverture · clé du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères
                    </strong>
                    <small>
                      Ouverture · valeur du paramètre de plus de 255 caractères
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide
                    </strong>
                    <small>
                      Ouverture · paramètre inconnu des définitions
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] doit être un booléen (0,1)
                    </strong>
                    <small>
                      Ouverture · paramètre booléen d'une autre valeur que 0 ou 1
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] doit être numérique
                    </strong>
                    <small>
                      Ouverture · paramètre numérique non numérique
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]
                    </strong>
                    <small>
                      Ouverture · trop de décimales
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] a comme borne minimum : [borne minimum]
                    </strong>
                    <small>
                      Ouverture · valeur numérique ou date sous la borne minimum
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] a comme borne maximum : [borne maximum]
                    </strong>
                    <small>
                      Ouverture · valeur numérique ou date au-dessus de la borne maximum
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] doit être une date
                    </strong>
                    <small>
                      Ouverture · paramètre date dont la valeur n'est pas une date
                    </small>
                  </span>
                </li>
              </ul>
            </div>
          </details>
        </Carte>
        <Carte id="operations" aria-labelledby="t-operations">
          <CarteEnTete>
            <CarteTitre id="t-operations">
              Opérations d'apport à générer
            </CarteTitre>
            <Badge>
              {pluriel(operations.length, 'opération')}
            </Badge>
          </CarteEnTete>
          <div className="row">
            <span className="muted">
              Légende de l'état :
            </span>
            <Badge ton="danger">
              <span className="dot"></span>
              {""}
              Opération en erreur
            </Badge>
            <Badge ton="alerte">
              <span className="dot"></span>
              {""}
              Opération en alerte
            </Badge>
            <span className="spacer"></span>
            <details className="menu">
              <summary className="btn btn--ghost btn--small">
                Plus d'actions
              </summary>
              <div className="menu__list">
                <Bouton onClick={() => void etatOperation()}>
                  <Icone nom="file" />
                  État
                </Bouton>
              </div>
            </details>
          </div>
          <ZoneTableau>
            <Tableau>
              <caption>
                Opérations temporaires calculées à partir des apports sélectionnés
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    Choix
                  </th>
                  <th scope="col">
                    <span>
                      État
                    </span>
                    <br />
                    <small>
                      Code d'état
                    </small>
                  </th>
                  <th scope="col">
                    <span>
                      N° opération temporaire
                    </span>
                    <br />
                    <small>
                      <span>
                        Libellé
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        en-tête
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        ligne
                      </span>
                    </small>
                  </th>
                  <th scope="col">
                    Site
                  </th>
                  <th scope="col">
                    Produit
                  </th>
                  <th scope="col" className="table__num">
                    Degré
                  </th>
                  <th scope="col" className="table__num">
                    Qté
                  </th>
                  <th scope="col" className="table__num">
                    Alcool puissance
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignesOperations.map((ligne) => (
                  <LigneOperationGeneration
                    key={ligne.cle}
                    ligne={ligne}
                    choisie={operationChoisie === ligne.rang - 1}
                    onChoisir={(choisie) => setOperationChoisie(choisie ? ligne.rang - 1 : null)}
                  />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </Carte>
        <Carte id="apports" aria-labelledby="t-apports" hidden={!detailVisible}>
          <CarteEnTete>
            <CarteTitre id="t-apports">
              Apports sélectionnés
            </CarteTitre>
            <Badge>
              {pluriel(apports.length, 'apport')}
            </Badge>
          </CarteEnTete>
          <div className="toolbar">
            <span className="muted">
              {resumeSelection(libellesSites, typeMLV, du, au)}
            </span>
            <span className="spacer"></span>
            <Bouton taille="petit" onClick={() => void ajouterLesApports()}>
              <Icone nom="plus" />
              Ajouter les apports sélectionnés
            </Bouton>
          </div>
          <ZoneTableau>
            <Tableau>
              <caption>
                Apports retenus pour la génération
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>
                      N° apport
                    </span>
                    <br />
                    <small>
                      <span>
                        Date
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Campagne
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        id.
                      </span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>
                      Apporteur
                    </span>
                    <br />
                    <small>
                      <span>
                        Code apporteur
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        N° contrat
                      </span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>
                      Site
                    </span>
                    <br />
                    <small>
                      <span>
                        Type apport
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Zone viti
                      </span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>
                      Produit
                    </span>
                    <br />
                    <small>
                      <span>
                        Type vin
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Type M L V A
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Produit de paiement
                      </span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>
                      Poids net
                    </span>
                    <br />
                    <small>
                      <span>
                        Poids brut
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Tare
                      </span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>
                      Volume
                    </span>
                    <br />
                    <small>
                      <span>
                        Degré
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Degré analyse
                      </span>
                    </small>
                  </th>
                  <th scope="col" className="table__num">
                    Alcool pur
                  </th>
                  <th scope="col">
                    <span>
                      Transporteur
                    </span>
                    <br />
                    <small>
                      <span>
                        Transport adhérent
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        N° d'accompagnement
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Empreinte départ
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Empreinte arrivée
                      </span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>
                      Analyse
                    </span>
                    {" "}
                    ·
                    {" "}
                    <span>
                      Inactif
                    </span>
                    <br />
                    <small>
                      <span>
                        Annulé
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Fictif
                      </span>
                      {" "}
                      ·
                      {" "}
                      <span>
                        Facturé ou soldé
                      </span>
                    </small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {apports.map((apport) => (
                  <LigneApportGeneration
                    key={texte(apport.IDAPPORTS)}
                    apport={apport}
                    choisi={apport.IDAPPORTS !== undefined && apportsChoisis.includes(apport.IDAPPORTS)}
                    onChoisir={(choisi) => choisirApport(Number(apport.IDAPPORTS), choisi)}
                  />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <details className="fold">
            <summary>
              Détail des apports : répartition par type, AF, annulation et identifiants
            </summary>
            <div className="fold__body">
              <ZoneTableau>
                <Tableau>
                  <caption>
                    Détail complémentaire des apports sélectionnés (M : marcs, S : autres solides, L : lies, V : vins, F : autres fluides)
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">
                        Apport
                      </th>
                      <th scope="col" className="table__num">
                        <span>
                          Poids net marcs
                        </span>
                        <br />
                        <small>
                          Poids net autres solides
                        </small>
                      </th>
                      <th scope="col" className="table__num">
                        <span>
                          Volume vins
                        </span>
                        <br />
                        <small>
                          <span>
                            Lies
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            Autres fluides
                          </span>
                        </small>
                      </th>
                      <th scope="col" className="table__num">
                        <span>
                          Alcool pur vins
                        </span>
                        <br />
                        <small>
                          <span>
                            M
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            L
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            F
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            S
                          </span>
                        </small>
                      </th>
                      <th scope="col" className="table__num">
                        <span>
                          Net réservé AF
                        </span>
                        <br />
                        <small>
                          Alcool pur réservé AF
                        </small>
                      </th>
                      <th scope="col" className="table__num">
                        <span>
                          Net livré AF
                        </span>
                        <br />
                        <small>
                          Alcool pur livré AF
                        </small>
                      </th>
                      <th scope="col">
                        <span>
                          Courtier
                        </span>
                        <br />
                        <small>
                          N° répartition
                        </small>
                      </th>
                      <th scope="col">
                        <span>
                          N° apport annulé
                        </span>
                        <br />
                        <small>
                          Date annulation
                        </small>
                      </th>
                      <th scope="col">
                        Identifiants
                        <br />
                        <small>
                          <span>
                            apporteur
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            contrat
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            type
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            zone
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            type vin
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            produit
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            site
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            sous-entrep.
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            transporteur
                          </span>
                          {" "}
                          ·
                          {" "}
                          <span>
                            indicateur
                          </span>
                        </small>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {apports.map((apport) => (
                      <DetailApportGeneration
                        key={texte(apport.IDAPPORTS)}
                        apport={apport}
                        ajoute={apport.IDAPPORTS !== undefined && apportsAjoutes.includes(apport.IDAPPORTS)}
                      />
                    ))}
                  </tbody>
                </Tableau>
              </ZoneTableau>
            </div>
          </details>
        </Carte>
        <CartePied>
          <span className="muted">
            Opérations
          </span>
          <Montant>
            {formatNombre(operations.length)}
          </Montant>
          <span className="muted">
            Apports
          </span>
          <Montant>
            {formatNombre(apports.length)}
          </Montant>
          <span className="spacer"></span>
          <Bouton variante="principal" disabled={validerGrise} onClick={() => valider()}>
            <Icone nom="check" />
            Valider la génération
          </Bouton>
          <Bouton onClick={() => fermerAction()}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
        <Message texte={message} ton={tonMessage} />
        {confirmation && (
          <QuestionOuiNon
            question="Confirmez-vous la génération des opérations d'apports ?"
            onOui={() => void genererLesOperations()}
            onNon={() => setConfirmation(false)}
          />
        )}
        {generationTerminee && (
          <Dialogue
            titre="Génération des opérations d'apport terminée."
            onFermer={() => fermer()}
            actions={
              <Bouton variante="principal" onClick={() => fermer()}>
                OK
              </Bouton>
            }
          />
        )}
      </div>
  );
}
