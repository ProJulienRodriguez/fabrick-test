// Écran construit sur sa maquette (docs/maquettes/fen_generation_prefactures.html) : mêmes blocs et classes, branché.
import { useEffect, useState } from 'react';
import { apportTypeGateway, type ApportType } from '../../../entities/apport-type';
import { facturesEntetesGateway, type DemandeGenerationPrefactures, type PrefactureCalculee } from '../../../entities/factures-entetes';
import { produitsPaiementGateway, type ProduitsPaiement } from '../../../entities/produits-paiement';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import {
  Avatar,
  Avis,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  CelluleTitre,
  Champ,
  Choix,
  Espace,
  Etapes,
  FilAriane,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Montant,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { ChampListe, ChampSaisie, Dialogue, Message, MessagesEcran, formatDate, formatMontant, formatNombre, type MessageDocumente } from '../../../shared/ui';
import { feuxBloquants, feuxGeneration, visualisationPossible, type SaisieGeneration, type TypeGeneration } from '../model/generation';
import { ENREGISTRE, messageErreur } from '../model/liste';

/**
 * Génération des préfactures (page `#/generation-des-prefactures`, lot L8), fenêtre d'origine Génération des préfactures
 * sur le modèle Modele_Traitement_Mere (docs/origine/fen_generation_prefactures.md).
 *
 * - Saisie de la sélection : valeurs initiales des déclarations globales (l. 30-61) ; listes des produits de paiement,
 *   types d'apport et sites.
 * - Feux de controles_champs (l. 197-264, model/generation.ts) ; « Visualiser » grisé tant que la saisie est incomplète
 *   (l. 222, l. 238) ; « Valider la génération » grisé tant qu'un feu rouge bloque (l. 264).
 * - « Visualiser » : préfactures calculées par le serveur (`calculerPrefactures`, décision de l'équipe, option (a)),
 *   avec leur état, leur ventilation TVA et leurs lignes ; les contrôles de la sélection (« Apport sur un type
 *   d'apporteur individuel… », l. 128 ; « Apports sur un type d'apporteur Groupement/Cave… », l. 155) sont rendus par
 *   le serveur et affichés tels quels.
 * - « Valider la génération » : `genererPrefactures`, question d'origine « Confirmez-vous la génération des
 *   préfactures ? » (l. 12) posée sur 409, puis renvoi confirmé ; « Enregistré. » et retour à la sélection.
 * - « Déverrouiller les erreurs bloquantes » : seul le feu débrayable « Présence de préfactures en erreur » cesse de
 *   bloquer (Debloquer_TousFeuxRouge).
 *
 * Hors du lot : « Aperçu », « Aperçu de toutes les préfactures » (Lance_Edition_PreFactures), édition (DEC-16) ;
 * « État » (État) n'a aucun traitement à l'origine. Les « Sélection sur … » mènent aux listes : la sélection qu'elles
 * rendaient en modal n'a pas de dialogue au socle, les demandes partent sans sélection (toutes les lignes).
 * Déduction : paramètre ComptabilitéParSIte lu dans les valeurs de paramètres (première valeur, sinon valeur par défaut).
 */

const QUESTION_GENERATION = 'Confirmez-vous la génération des préfactures ?';

const MESSAGES_GENERATION: MessageDocumente[] = [
  { nature: 'Question', texte: QUESTION_GENERATION, contexte: 'Valider la génération · avant de créer les préfactures' },
  { nature: 'Contrôle', texte: 'Produit de paiement non sélectionné', contexte: 'Génération sur les collectes sans produit de paiement' },
  {
    nature: 'Contrôle',
    texte: "Produit de paiement avec paramétrage 'Montant=Qté x PU' incorrect, La collecte utilise uniquement l'alcool pur",
    contexte: 'Génération sur les collectes avec un produit de paiement calculé sur la quantité',
  },
  { nature: 'Contrôle', texte: 'Date de génération non sélectionnée', contexte: 'Date de génération absente ou incorrecte' },
  { nature: 'Contrôle', texte: 'Date de règlement non sélectionnée', contexte: 'Génération sur les collectes sans date de règlement' },
  { nature: 'Contrôle', texte: "Type d'apport non sélectionné", contexte: "Génération sur les apports sans type d'apport" },
  { nature: 'Contrôle', texte: "Site d'apport non sélectionné", contexte: 'Génération sur les apports sans site, comptabilité tenue par site' },
  { nature: 'Contrôle', texte: 'Visualisation des préfactures non lancée', contexte: '« Visualiser » pas encore demandé' },
  { nature: 'Contrôle', texte: 'Aucune préfacture à générer', contexte: 'Visualisation lancée, aucune préfacture obtenue' },
  { nature: 'Contrôle', texte: 'Présence de préfactures en erreur', contexte: 'Au moins une préfacture en erreur parmi des préfactures correctes' },
  { nature: 'Erreur', texte: 'Toutes les préfactures sont en erreur', contexte: 'Aucune préfacture correcte' },
  { nature: 'Erreur', texte: "Apport sur un type d'apporteur individuel. Sélection non valide.", contexte: 'Visualiser · un apport choisi appartient à un apporteur individuel' },
  {
    nature: 'Erreur',
    texte: "Apports sur un type d'apporteur Groupement/Cave et Adhérent groupement/cave. Sélection non valide.",
    contexte: 'Visualiser · la sélection mélange des apports de groupements ou caves et de leurs adhérents',
  },
];

const MESSAGES_PARAMETRES: MessageDocumente[] = [
  { nature: 'Erreur', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture et toutes les actions' },
  { nature: 'Erreur', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture et toutes les actions' },
  { nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture et toutes les actions' },
];

const ETATS = [
  { ton: 'succes', libelle: 'Correcte' },
  { ton: 'alerte', libelle: 'En alerte' },
  { ton: 'danger', libelle: 'En erreur' },
] as const;

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function aujourdHui(): string {
  const maintenant = new Date();
  const deux = (n: number) => String(n).padStart(2, '0');
  return `${maintenant.getFullYear()}-${deux(maintenant.getMonth() + 1)}-${deux(maintenant.getDate())}`;
}

function nombre(valeur: string): number | undefined {
  const n = Number(valeur);
  return Number.isInteger(n) && n > 0 ? n : undefined;
}

function initiales(nom: string): string {
  return nom
    .split(/\s+/)
    .filter((mot) => mot !== '')
    .slice(0, 2)
    .map((mot) => mot[0].toUpperCase())
    .join('');
}

/** Groupe de boutons radio d'un sélecteur d'origine. */
function Selecteur({ legende, nom, valeur, options, onChoix }: Readonly<{ legende: string; nom: string; valeur: number; options: string[]; onChoix: (v: number) => void }>) {
  return (
    <fieldset className="field">
      <legend className="label">{legende}</legend>
      {options.map((libelle, indice) => (
        <label className="check" key={libelle}>
          <Choix name={nom} checked={valeur === indice + 1} onChange={() => onChoix(indice + 1)} /> {libelle}
        </label>
      ))}
    </fieldset>
  );
}

interface PropsTableau {
  prefactures: PrefactureCalculee[];
  choisie: number;
  sites: SitesDistilleries[];
  onChoisir: (rang: number) => void;
}

/** Préfactures calculées (Table_tTabPrefactures) : état, apporteur, montants, accès aux lignes. */
function TableauPrefacturesCalculees({ prefactures, choisie, sites, onChoisir }: Readonly<PropsTableau>) {
  return (
    <ZoneTableau>
      <Tableau>
        <caption>Préfactures calculées à partir de la sélection (la ventilation par taux de TVA est dépliable sous le tableau)</caption>
        <thead>
          <tr>
            <th scope="col">
              <span>Préfacture</span>
              <br />
              <small>Date règlement</small>
            </th>
            <th scope="col">
              <span>État</span>
              <br />
              <small>Code d'état</small>
            </th>
            <th scope="col">
              <span>Code</span> · <span>Raison sociale</span>
              <br />
              <small>Site d'apport</small>
            </th>
            <th scope="col" className="table__num">
              <span>Montant T.T.C</span>
              <br />
              <small>
                <span>H.T.</span> · <span>TVA</span>
              </small>
            </th>
            <th scope="col" className="table__actions">
              <span>Aperçu</span> et lignes
            </th>
          </tr>
        </thead>
        <tbody>
          {prefactures.map((p, rang) => {
            const e = p.entete;
            const etat = ETATS[p.etat];
            return (
              <tr key={rang} className={rang === choisie ? 'is-selected' : undefined} aria-selected={rang === choisie} tabIndex={0} onClick={() => onChoisir(rang)}>
                <td>
                  <strong id={`gp-l${rang}`}>{texte(e.IDPREFACTURES_ENTETES ?? rang + 1)}</strong>
                  <br />
                  <small className="muted">{formatDate(e.DATE_REGLEMENT)}</small>
                </td>
                <td>
                  <Badge ton={etat.ton}>
                    <Point />
                    {etat.libelle}
                  </Badge>
                  <br />
                  <small className="muted">{p.etat}</small>
                </td>
                <td>
                  <CelluleTitre>
                    <Avatar>{initiales(texte(e.RAISON_SOCIALE))}</Avatar>
                    <span>
                      <strong>
                        <span>{texte(e.CODE_APPORTEUR)}</span> · <span>{texte(e.RAISON_SOCIALE)}</span>
                      </strong>
                      <small>{texte(sites.find((s) => s.IDSITES_DISTILLERIES === e.IDSITES_DISTILLERIES)?.LIBELLE)}</small>
                    </span>
                  </CelluleTitre>
                </td>
                <td className="table__num">
                  <strong>{formatMontant(e.MONTANT_TTC)}</strong>
                  <br />
                  <small className="muted">
                    <span>{formatNombre(e.MONTANT_HT, 2)}</span> · <span>{formatNombre(e.MONTANT_TVA, 2)}</span>
                  </small>
                </td>
                <td className="table__actions">
                  <GroupeBoutons>
                    {/* Aperçu (Image_Apercu, Lance_Edition_PreFactures) : édition du document attendue du lot L20 (DEC-16). */}
                    <Bouton variante="fantome" taille="petit" aria-describedby={`gp-l${rang}`} disabled>
                      <Icone nom="print" />
                      Aperçu
                    </Bouton>
                    <a
                      className="btn btn--ghost btn--icon btn--small"
                      href="#/generation-des-prefactures"
                      aria-label={`Voir les lignes de la préfacture ${texte(e.IDPREFACTURES_ENTETES ?? rang + 1)}`}
                      onClick={(event) => {
                        event.preventDefault();
                        onChoisir(rang);
                        document.getElementById('lignes')?.scrollIntoView();
                      }}
                    >
                      <Icone nom="list" />
                    </a>
                  </GroupeBoutons>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Tableau>
    </ZoneTableau>
  );
}

/** Ventilation par taux de TVA : quatre taux par préfacture (TAUXTVA1 à MONTANTTC4). */
function VentilationCalculee({ prefactures }: Readonly<{ prefactures: PrefactureCalculee[] }>) {
  return (
    <Repli titre="Ventilation des préfactures par taux de TVA">
      <ZoneTableau>
        <Tableau>
          <caption>Montants de chaque préfacture par taux de TVA (quatre taux possibles), en euros</caption>
          <thead>
            <tr>
              <th scope="col">Préfacture</th>
              {[1, 2, 3, 4].map((rang) => (
                <th scope="col" className="table__num" key={rang}>
                  <span>Taux TVA {rang}</span> · <span>Montant H.T. {rang}</span>
                  <br />
                  <small>
                    <span>Montant TVA {rang}</span> · <span>Montant T.T.C. {rang}</span>
                  </small>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {prefactures.map((p, rang) => (
              <tr key={rang}>
                <th scope="row">{`${texte(p.entete.IDPREFACTURES_ENTETES ?? rang + 1)} · ${texte(p.entete.RAISON_SOCIALE)}`}</th>
                {[0, 1, 2, 3].map((indice) => {
                  const d = p.detailsTva[indice];
                  return (
                    <td className={d ? 'table__num' : 'table__num muted'} key={indice}>
                      <span>{`${formatNombre(d?.TVA_TAUX ?? 0, 2)} %`}</span> · <span>{formatNombre(d?.MONTANT_HT ?? 0, 2)}</span>
                      <br />
                      <small className={d ? 'muted' : undefined}>
                        <span>{formatNombre(d?.MONTANT_TVA ?? 0, 2)}</span> · <span>{formatNombre(d?.MONTANT_TTC ?? 0, 2)}</span>
                      </small>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </Tableau>
      </ZoneTableau>
    </Repli>
  );
}

/** Lignes de la préfacture choisie (MaPrefacture_EnCours.tTab_Prefactures_Lignes). */
function LignesCalculees({ prefacture, sites }: Readonly<{ prefacture: PrefactureCalculee | undefined; sites: SitesDistilleries[] }>) {
  const lignes = prefacture?.lignes ?? [];
  const numero = texte(prefacture?.entete.IDPREFACTURES_ENTETES);
  return (
    <Carte id="lignes" aria-labelledby="t-lignes">
      <CarteEnTete>
        <CarteTitre id="t-lignes">{`Lignes de la préfacture ${numero}`.trim()}</CarteTitre>
        <Badge>{`${formatNombre(lignes.length)} ${lignes.length > 1 ? 'lignes' : 'ligne'}`}</Badge>
      </CarteEnTete>
      <p className="muted">
        {prefacture
          ? `${texte(prefacture.entete.RAISON_SOCIALE)} · ${texte(sites.find((s) => s.IDSITES_DISTILLERIES === prefacture.entete.IDSITES_DISTILLERIES)?.LIBELLE)} · préfacture sélectionnée dans le tableau ci-dessus.`
          : 'Préfacture sélectionnée dans le tableau ci-dessus.'}
      </p>
      <ZoneTableau>
        <Tableau>
          <caption>{`Lignes de la préfacture ${numero} en cours`}</caption>
          <thead>
            <tr>
              <th scope="col" className="table__num">
                N°
              </th>
              <th scope="col">Produit</th>
              <th scope="col" className="table__num">
                Qté
              </th>
              <th scope="col" className="table__num">
                Degré
              </th>
              <th scope="col" className="table__num">
                Alcool pur
              </th>
              <th scope="col" className="table__num">
                TVA
              </th>
              <th scope="col" className="table__num">
                P.U. H.T.
              </th>
              <th scope="col" className="table__num">
                Montant H.T.
              </th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((ligne, rang) => (
              <tr key={rang}>
                <td className="table__num">{texte(ligne.NUM_LIGNE)}</td>
                <td>
                  <CelluleTitre>
                    <Icone nom="euro" />
                    <span>
                      <strong>{texte(ligne.LIBELLE_PRODUITS_PAIEMENT)}</strong>
                    </span>
                  </CelluleTitre>
                </td>
                <td className="table__num">{formatNombre(ligne.QTE, 2)}</td>
                <td className="table__num">{formatNombre(ligne.DEGRE, 2)}</td>
                <td className="table__num">{formatNombre(ligne.ALCP, 2)}</td>
                <td className="table__num">{`${formatNombre(ligne.TVA_TAUX ?? 0, 2)} %`}</td>
                <td className="table__num">{formatMontant(ligne.PU)}</td>
                <td className="table__num">
                  <strong>{formatMontant(ligne.PN)}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </Tableau>
      </ZoneTableau>
    </Carte>
  );
}

export default function GenerationDesPrefactures() {
  const produitsPort = useGateway(produitsPaiementGateway);
  const typesPort = useGateway(apportTypeGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const definitionsPort = useGateway(sysParamsDefinitionsGateway);
  const valeursPort = useGateway(sysParamsValeursGateway);
  const facturesPort = useGateway(facturesEntetesGateway);
  const [produits, setProduits] = useState<ProduitsPaiement[]>([]);
  const [types, setTypes] = useState<ApportType[]>([]);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [comptaParSite, setComptaParSite] = useState(false);
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  // Valeurs initiales (déclarations globales l. 30-61).
  const [type, setType] = useState<TypeGeneration>(2);
  const [dateGeneration, setDateGeneration] = useState(aujourdHui);
  const [dateReglement, setDateReglement] = useState(aujourdHui);
  const [typeCollecte, setTypeCollecte] = useState(1);
  const [apporteurs, setApporteurs] = useState(1);
  const [codeProduit, setCodeProduit] = useState('');
  const [idProduit, setIdProduit] = useState<number | undefined>(undefined);
  const [titreCollecte, setTitreCollecte] = useState('de Collecte');
  const [idTypeApport, setIdTypeApport] = useState<number | undefined>(undefined);
  const [idSite, setIdSite] = useState<number | undefined>(undefined);
  const [typeFacture, setTypeFacture] = useState('1');
  const [titreApport, setTitreApport] = useState("d'Apport");
  const [apports, setApports] = useState(1);
  const [repartitions, setRepartitions] = useState(1);
  const [facturation, setFacturation] = useState(2);
  const [modeLigne, setModeLigne] = useState(1);
  const [destination, setDestination] = useState(1);
  const [ligneProduit, setLigneProduit] = useState(false);
  const [deduction, setDeduction] = useState(false);
  /** tTabPrefactures : préfactures de la dernière visualisation (null : visualisation non lancée, bVisuOK faux). */
  const [calculees, setCalculees] = useState<PrefactureCalculee[] | null>(null);
  const [choisie, setChoisie] = useState(0);
  const [deverrouille, setDeverrouille] = useState(false);
  const [question, setQuestion] = useState<{ texte: string; confirmees: string[] } | null>(null);

  useEffect(() => {
    const signaler = (cause: unknown) => setMessage(messageErreur(cause));
    produitsPort.list().then(setProduits).catch(signaler);
    typesPort.list().then(setTypes).catch(signaler);
    sitesPort.list().then(setSites).catch(signaler);
    Promise.all([definitionsPort.list(), valeursPort.list()])
      .then(([definitions, valeurs]) => {
        const definition = definitions.find((d) => d.Famille === 'Dossier[Options]' && d.Clef === 'ComptabilitéParSIte');
        const valeur = valeurs.find((v) => v.IDSYS_PARAMS_DEFINITIONS === definition?.IDSYS_PARAMS_DEFINITIONS)?.Valeur ?? definition?.Valeur_Par_Defaut;
        setComptaParSite(valeur === '1');
      })
      .catch(signaler);
  }, []);

  const produit = produits.find((p) => p.IDPRODUITS_PAIEMENT === idProduit);
  const saisie: SaisieGeneration = {
    type,
    idProduit,
    paramMontantProduit: produit?.PARAM_MONTANT,
    dateGeneration,
    dateReglement,
    idTypeApport,
    idSite,
    comptaParSite,
    visuOk: calculees !== null,
    etats: (calculees ?? []).map((p) => p.etat),
  };
  const feux = feuxGeneration(saisie);
  const bloquants = feuxBloquants(feux, deverrouille);
  const rouges = feux.filter((feu) => feu.niveau === 2);
  const oranges = feux.filter((feu) => feu.niveau === 1);
  const prefactures = calculees ?? [];
  const totalTtc = prefactures.reduce((somme, p) => somme + (p.entete.MONTANT_TTC ?? 0), 0);

  /** La saisie change : la visualisation précédente ne vaut plus (bVisuOK). */
  function changer<T>(modifier: (valeur: T) => void) {
    return (valeur: T) => {
      modifier(valeur);
      setCalculees(null);
      setDeverrouille(false);
    };
  }

  function demande(questionsConfirmees: string[] = []): DemandeGenerationPrefactures {
    const commun = { typeGeneration: type, DATE_GENERATION: dateGeneration, IDAPPORTEURS: [], IDAPPORTS: [], IDPRODUITS_PAIEMENT_SELECTION: [], questionsConfirmees };
    if (type === 1) {
      return { ...commun, DATE_REGLEMENT: dateReglement, TITRE: titreCollecte, typeCollecte, IDPRODUITS_PAIEMENT: idProduit };
    }
    return {
      ...commun,
      TITRE: titreApport,
      IDAPPORT_TYPE: idTypeApport,
      IDSITES_DISTILLERIES: idSite,
      typeFacture: Number(typeFacture),
      repartitions,
      facturation,
      modeLigne,
      destination,
      impressionLigneProduit: ligneProduit,
      deductionCollecte: deduction,
    };
  }

  /** Saisie_MC : le code saisi choisit le produit de paiement (super-champ code et liste). */
  function saisirCodeProduit(code: string) {
    setCodeProduit(code);
    changer(setIdProduit)(produits.find((p) => texte(p.CODE).toLowerCase() === code.trim().toLowerCase())?.IDPRODUITS_PAIEMENT);
  }

  function choisirProduit(id: number | undefined) {
    changer(setIdProduit)(id);
    setCodeProduit(texte(produits.find((p) => p.IDPRODUITS_PAIEMENT === id)?.CODE));
  }

  /** Type de facturation (l. 2449-2459) : le titre suit le type de facturation. */
  function choisirTypeFacture(valeur: string) {
    changer(setTypeFacture)(valeur);
    setTitreApport(valeur === '1' ? "d'Apport" : 'Récapitulative');
  }

  /** Annuler la sélection : les sélections reçues et la visualisation sont oubliées, les feux recalculés. */
  function annulerSelection() {
    setApporteurs(1);
    setApports(1);
    setCalculees(null);
    setDeverrouille(false);
    setMessage('');
    setEnregistre('');
  }

  /** Visualiser : préfactures calculées par le serveur, sans écriture. */
  async function visualiser() {
    setMessage('');
    setEnregistre('');
    try {
      setCalculees(await facturesPort.calculerPrefactures(demande()));
      setChoisie(0);
      setDeverrouille(false);
    } catch (cause) {
      setCalculees(null);
      setMessage(messageErreur(cause));
    }
  }

  /** Valider la génération : création des préfactures, question d'origine (l. 12) posée sur 409. */
  async function valider(questionsConfirmees: string[] = []) {
    setMessage('');
    setEnregistre('');
    try {
      const issue = await facturesPort.genererPrefactures(demande(questionsConfirmees));
      if (issue.statut === 'confirmation_requise') {
        setQuestion({ texte: issue.question, confirmees: [...questionsConfirmees, issue.question] });
        return;
      }
      setCalculees(null);
      setDeverrouille(false);
      setEnregistre(ENREGISTRE);
    } catch (cause) {
      setMessage(messageErreur(cause));
    }
  }

  const lienSelection = (cible: string, libelle: string, decrit: string) => (
    <a className="btn btn--ghost btn--small" href={`#/${cible}`} aria-describedby={decrit}>
      <Icone nom="filter" />
      {libelle}
    </a>
  );

  return (
    <div data-page="generation-des-prefactures">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/liste-des-prefactures">Liste des préfactures</a>
        <span aria-current="page">Génération des préfactures</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Génération des préfactures</h1>
          <p className="page-subtitle">Préparer les préfactures des apporteurs à partir des collectes ou des apports, les visualiser et les contrôler, puis valider leur génération.</p>
        </div>
      </div>
      <Message texte={message} ton="erreur" />
      <Message texte={message === '' ? enregistre : ''} ton="succes" />
      <Pile>
        <Etapes aria-label="Étapes de la génération">
          <li className={calculees === null ? 'is-active' : 'is-done'} aria-current={calculees === null ? 'step' : undefined}>
            Sélection
          </li>
          <li className={calculees === null ? undefined : 'is-active'} aria-current={calculees === null ? undefined : 'step'}>
            Visualisation des préfactures
          </li>
          <li>Génération</li>
        </Etapes>
        <Carte id="selection" aria-labelledby="t-selection">
          <CarteEnTete>
            <CarteTitre id="t-selection">Sélection des préfactures à générer</CarteTitre>
          </CarteEnTete>
          <p className="hint">Les champs marqués * sont obligatoires.</p>
          <GrilleFormulaire>
            <Selecteur legende="Préfactures à générer" nom="gp-type" valeur={type} options={['Sur les collectes', 'Sur les apports']} onChoix={changer((v: number) => setType(v === 1 ? 1 : 2))} />
            <ChampSaisie
              id="gp-date-gen"
              libelle="Date de génération"
              obligatoire
              type="date"
              value={dateGeneration}
              onChange={(event) => changer(setDateGeneration)(event.target.value)}
              aide="Date portée par les préfactures générées."
            />
          </GrilleFormulaire>
          <Repli open={type === 1} titre={<h3 className="card__title" id="t-collectes">Préfactures sur les collectes</h3>}>
            <Ligne>
              <Espace />
              {lienSelection('liste-des-apporteurs', 'Sélection sur apporteurs', 't-collectes')}
            </Ligne>
            <GrilleFormulaire>
              <Selecteur legende="Type de collectes" nom="gp-collecte" valeur={typeCollecte} options={['Marcs', 'Lies', 'Marcs et lies']} onChoix={changer(setTypeCollecte)} />
              <Selecteur legende="Apporteurs" nom="gp-apporteurs" valeur={apporteurs} options={['Tous les apporteurs', 'Apporteurs de la sélection']} onChoix={changer(setApporteurs)} />
              <Champ pleineLargeur>
                <Libelle obligatoire htmlFor="gp-pp-code">
                  Produit de paiement
                </Libelle>
                <Ligne>
                  <Saisie id="gp-pp-code" aria-required="true" aria-describedby="gp-pp-aide" value={codeProduit} onChange={(event) => saisirCodeProduit(event.target.value)} />
                  <Liste aria-label="Produit de paiement : choix dans la liste" value={texte(idProduit)} onChange={(event) => choisirProduit(nombre(event.target.value))}>
                    <option value=""></option>
                    {produits.map((p) => (
                      <option key={p.IDPRODUITS_PAIEMENT} value={p.IDPRODUITS_PAIEMENT}>{`${texte(p.CODE)} · ${texte(p.LIBELLE)}`}</option>
                    ))}
                  </Liste>
                </Ligne>
                <p className="hint" id="gp-pp-aide">
                  Code du produit de paiement, ou choix dans la liste. La collecte utilise uniquement l'alcool pur.
                </p>
              </Champ>
              <ChampSaisie id="gp-date-reg" libelle="Date de règlement" obligatoire type="date" value={dateReglement} onChange={(event) => changer(setDateReglement)(event.target.value)} />
              <ChampSaisie id="gp-titre-collecte" libelle="Titre des préfactures" value={titreCollecte} onChange={(event) => setTitreCollecte(event.target.value)} />
            </GrilleFormulaire>
          </Repli>
          <Repli open={type === 2} titre={<h3 className="card__title" id="t-apports">Préfactures sur les apports</h3>}>
            <Ligne>
              <Espace />
              {lienSelection('liste-des-apports', 'Sélection sur apports', 't-apports')}
              {lienSelection('liste-des-produits-de-paiement', 'Sélection sur Produits de paiement', 't-apports')}
            </Ligne>
            <GrilleFormulaire>
              <ChampListe
                id="gp-type-apport"
                libelle="Type d'apport"
                obligatoire
                value={texte(idTypeApport)}
                onChange={(event) => changer(setIdTypeApport)(nombre(event.target.value))}
                optionVide=""
                options={types.map((t) => ({ valeur: String(t.IDAPPORT_TYPE), libelle: texte(t.LIBELLE) }))}
              />
              <ChampListe
                id="gp-site"
                libelle="Site d'apport"
                obligatoire={comptaParSite}
                value={texte(idSite)}
                onChange={(event) => changer(setIdSite)(nombre(event.target.value))}
                optionVide=""
                options={sites.map((s) => ({ valeur: String(s.IDSITES_DISTILLERIES), libelle: texte(s.LIBELLE) }))}
                aide="Obligatoire quand la comptabilité est tenue par site."
              />
              <ChampListe
                id="gp-type-facture"
                libelle="Type de facturation"
                value={typeFacture}
                onChange={(event) => choisirTypeFacture(event.target.value)}
                options={[
                  { valeur: '1', libelle: 'Facture apporteur' },
                  { valeur: '2', libelle: 'Facture récapitulative' },
                ]}
              />
              <ChampSaisie id="gp-titre-apport" libelle="Titre des préfactures" value={titreApport} onChange={(event) => setTitreApport(event.target.value)} />
              <Selecteur legende="Apports" nom="gp-apports" valeur={apports} options={['Tous les apports', 'Apports de la sélection']} onChoix={changer(setApports)} />
              <Selecteur legende="Répartitions des apports" nom="gp-repartitions" valeur={repartitions} options={['Avec les répartitions', 'Sans les répartitions']} onChoix={changer(setRepartitions)} />
              <Selecteur
                legende="Facturation des apports"
                nom="gp-facturation"
                valeur={facturation}
                options={['Apports non encore facturés', 'Apports déjà facturés compris']}
                onChoix={changer(setFacturation)}
              />
              <Selecteur
                legende="Lignes des préfactures"
                nom="gp-mode-ligne"
                valeur={modeLigne}
                options={[typeFacture === '1' ? 'Une ligne de préfacture par produit de paiement' : 'Une ligne de préfacture par apporteur/produit de paiement', 'Une ligne par apport']}
                onChoix={changer(setModeLigne)}
              />
              {typeFacture === '1' && (
                <Selecteur legende="Destination des préfactures" nom="gp-destination" valeur={destination} options={['Apporteur', 'Groupement ou cave']} onChoix={changer(setDestination)} />
              )}
              {typeFacture === '1' && (
                <Champ>
                  <Libelle className="check" htmlFor="gp-ligne-produit">
                    <Case id="gp-ligne-produit" className={ligneProduit ? 'switch' : 'switch switch--off'} checked={ligneProduit} onChange={(event) => changer(setLigneProduit)(event.target.checked)} />{' '}
                    Imprimer une ligne par produit de la sélection Produit paiement
                  </Libelle>
                </Champ>
              )}
              {typeFacture === '1' && (
                <Champ>
                  <Libelle className="check" htmlFor="gp-deduction">
                    <Case id="gp-deduction" className={deduction ? 'switch' : 'switch switch--off'} checked={deduction} onChange={(event) => changer(setDeduction)(event.target.checked)} /> Déduire
                    la collecte
                  </Libelle>
                </Champ>
              )}
            </GrilleFormulaire>
          </Repli>
          <Ligne>
            <Espace />
            <Bouton variante="fantome" onClick={annulerSelection}>
              <Icone nom="x" />
              Annuler la sélection
            </Bouton>
            {/* Btn_Voir..Grisé (l. 222, l. 238) ; la raison est dans les feux de l'état des contrôles (aria-describedby). */}
            <Bouton
              disabled={!visualisationPossible(saisie)}
              aria-describedby={feux.length > 0 ? 'gp-feux' : undefined}
              onClick={() => void visualiser()}
            >
              <Icone nom="search" />
              Visualiser
            </Bouton>
          </Ligne>
        </Carte>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de la génération</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            {rouges.length > 0 ? (
              <Badge ton="danger">
                <Point />
                Erreur bloquante
              </Badge>
            ) : (
              <Badge>Pas d'erreur bloquante</Badge>
            )}
            {oranges.length > 0 ? (
              <Badge ton="alerte">
                <Point />
                Alerte à vérifier
              </Badge>
            ) : (
              <Badge>Pas d'alerte</Badge>
            )}
            {feux.length === 0 ? (
              <Badge ton="succes">
                <Point />
                Conforme
              </Badge>
            ) : (
              <Badge>Pas encore conforme</Badge>
            )}
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => setDeverrouille(false)}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" open>
              <a
                className="btn"
                href="#/generation-des-prefactures"
                aria-describedby="t-controles"
                onClick={(event) => {
                  event.preventDefault();
                  setDeverrouille(true);
                }}
              >
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
          {feux.length > 0 && (
            <Avis ton={rouges.length > 0 ? 'danger' : 'alerte'}>
              <Icone nom="alert" />
              <div id="gp-feux">
                <strong>À vérifier</strong>
                {feux.map((feu) => feu.message).join(' · ')}
              </div>
            </Avis>
          )}
          <MessagesEcran titre="Messages des contrôles de la génération" messages={MESSAGES_GENERATION} />
          <MessagesEcran titre="Messages des paramètres" messages={MESSAGES_PARAMETRES} />
        </Carte>
        <Carte id="prefactures" aria-labelledby="t-prefactures">
          <CarteEnTete>
            <CarteTitre id="t-prefactures">Préfactures à générer</CarteTitre>
            <Badge>{`${formatNombre(prefactures.length)} ${prefactures.length > 1 ? 'préfactures' : 'préfacture'}`}</Badge>
          </CarteEnTete>
          <Ligne>
            <span className="muted">Légende de l'état :</span>
            <Badge ton="danger">
              <Point />
              Préfacture en erreur
            </Badge>
            <Badge ton="alerte">
              <Point />
              Préfacture en alerte
            </Badge>
            <Espace />
            {/* Aperçu de toutes les préfactures (Btn_Apercu, Lance_Edition_PreFactures) : visible seulement quand le tableau
                a des préfactures (Btn_Apercu..Visible, l. 453) ; édition du document attendue du lot L20 (DEC-16). */}
            {prefactures.length > 0 && (
              <Bouton taille="petit" disabled>
                <Icone nom="print" />
                Aperçu de toutes les préfactures
              </Bouton>
            )}
            <MenuDeroulant libelle="Plus d'actions" open>
              {/* « État » (BTN_Etat) : aucun traitement à l'origine. */}
              <Bouton>
                <Icone nom="file" />
                État
              </Bouton>
            </MenuDeroulant>
          </Ligne>
          <TableauPrefacturesCalculees prefactures={prefactures} choisie={choisie} sites={sites} onChoisir={setChoisie} />
          {calculees === null && <Vide>Aucune préfacture : la visualisation n'a pas été lancée.</Vide>}
          {calculees !== null && calculees.length === 0 && <Vide>Aucune préfacture à générer.</Vide>}
          <VentilationCalculee prefactures={prefactures} />
        </Carte>
        <LignesCalculees prefacture={prefactures[choisie]} sites={sites} />
      </Pile>
      <CartePied>
        <span className="muted">Préfactures</span>
        <Montant>
          <strong>{formatNombre(prefactures.length)}</strong>
        </Montant>
        <span className="muted">Montant T.T.C.</span>
        <Montant>
          <strong>{formatMontant(totalTtc)}</strong>
        </Montant>
        <Espace />
        <Bouton variante="principal" disabled={bloquants.length > 0} onClick={() => void valider()}>
          <Icone nom="check" />
          Valider la génération
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {question && (
        <Dialogue
          titre={QUESTION_GENERATION}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestion(null)}
          actions={
            <>
              <Bouton variante="fantome" autoFocus onClick={() => setQuestion(null)}>
                Non
              </Bouton>
              <Bouton
                variante="principal"
                onClick={() => {
                  const confirmees = question.confirmees;
                  setQuestion(null);
                  void valider(confirmees);
                }}
              >
                Oui
              </Bouton>
            </>
          }
        >
          <Message texte={question.texte} ton="avertissement" />
        </Dialogue>
      )}
    </div>
  );
}
