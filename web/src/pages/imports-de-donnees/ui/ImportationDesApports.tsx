import { useEffect, useId, useMemo, useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { modeleImportapportEnteteGateway, type ModeleImportapportEntete } from '../../../entities/modele-importapport-entete';
import { chargerModele, modeleImportapportDetailGateway, type ModeleImportapportDetail } from '../../../entities/modele-importapport-detail';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { apportTypeGateway } from '../../../entities/apport-type';
import { zoneViticoleGateway } from '../../../entities/zone-viticole';
import { typevinGateway } from '../../../entities/typevin';
import { produitsGateway } from '../../../entities/produits';
import { transporteursGateway } from '../../../entities/transporteurs';
import { produitsPaiementGateway } from '../../../entities/produits-paiement';
import { sysParamsDefinitionsGateway, type SysParamsDefinitions } from '../../../entities/sys-params-definitions';
import { sysParamsValeursGateway, type SysParamsValeurs } from '../../../entities/sys-params-valeurs';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import {
  Aide,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Choix,
  Espace,
  Etapes,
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
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { EnTetePage, FilArianePage, Message, MessagesEcran, QuestionOuiNon, formatNombre } from '../../../shared/ui';
import {
  controleFeux,
  couleurFeux,
  deverrouillerTous,
  feuxDeLaPage,
  lireParametre,
  type FeuControle,
  type ValeursSaisies,
} from '../model/controles-import-apports';
import { MESSAGES_CONTROLE, MESSAGES_PARAMETRES } from '../model/messages-import-apports';
import {
  OPTION_AUCUN,
  chercherParCode,
  codeDe,
  optionsProduits,
  optionsProduitsPaiement,
  optionsSites,
  optionsTransporteurs,
  optionsTypesApport,
  optionsTypesVin,
  optionsZones,
  type OptionCode,
} from '../model/options-import-apports';

/*
 * Écran d'origine Importation des apports, lot L18 — Imports de données (docs/origine/fen_import_apport.md).
 * Balisage de la maquette docs/maquettes/fen_import_apport.html (zone principale), relié aux ports des entités.
 * L'origine ouvre la page sur une seule source (plan 1 : fichier ; plan 3 : application de quai, selon le menu
 * d'appel) ; la maquette affiche les deux sources sur la même page : les contrôles des deux sources sont affichés,
 * chaque « Suivant » ne s'arrête que sur les feux de sa source (déduction, signalée au rapport).
 */

const TITRE = 'Importation des apports';
const DELAI_FERMETURE_MS = 1200;

interface Parametres {
  definitions: SysParamsDefinitions[];
  valeurs: SysParamsValeurs[];
}

interface Avis {
  texte: string;
  ton: 'succes' | 'erreur' | 'info';
}

type CleRecherche = 'site' | 'typeApport' | 'produit' | 'transporteur' | 'produitPaiement';

const VALEURS_INITIALES: ValeursSaisies = {
  site: '0',
  typeApport: '0',
  zone: '0',
  typeVin: '0',
  produit: '0',
  numero: '',
  date: '',
  transporteur: '0',
  degre: '',
  produitPaiement: '0',
};

const RECHERCHES_INITIALES: Record<CleRecherche, string> = { site: '', typeApport: '', produit: '', transporteur: '', produitPaiement: '' };

/** Zone de l'apporteur : ligne ajoutée à la liste des zones (identifiant -1, Charge_Combo_Sur_Table l. 31). */
const OPTION_ZONE_APPORTEUR: OptionCode = { valeur: '-1', libelle: "<Zone de l'apporteur>", code: '' };

function charger<T>(lire: () => Promise<T[]>, ranger: (lignes: T[]) => void, signaler: (texte: string) => void): void {
  lire()
    .then(ranger)
    .catch((cause: Error) => signaler(cause.message));
}

/** Éléments `<option>` d'une liste déroulante. */
function elementsOptions(options: readonly OptionCode[]) {
  return options.map((o) => (
    <option key={o.valeur} value={o.valeur}>
      {o.libelle}
    </option>
  ));
}

function libelleModele(modele: ModeleImportapportEntete): string {
  return [modele.CODE, modele.LIBELLE].filter((t) => t !== undefined && t !== '').join(' - ');
}

/** Clés déverrouillées rendues par « Détail des messages » (`fermer({ valide, gestionFeux })`). */
function clesRendues(resultat: unknown): string[] | null {
  if (typeof resultat !== 'object' || resultat === null) return null;
  const gestion = (resultat as { gestionFeux?: unknown }).gestionFeux;
  if (typeof gestion !== 'object' || gestion === null) return null;
  const cles = (gestion as { clesDebloquees?: unknown }).clesDebloquees;
  return Array.isArray(cles) ? cles.filter((c): c is string => typeof c === 'string') : null;
}

/**
 * Gerer_Allumage_Feux : un seul feu allumé — 0 et 1000 vert, 1 orange, 2 rouge, -2 rouge clignotant.
 * À reprendre : grisage de « Détail des messages » (sans message) et de « Déverrouiller les erreurs bloquantes »
 * (Presence_Deverouillables), animation du rouge clignotant et GererEtatsChampsSelonCouleur (code de l'objet des
 * feux absent des documents).
 */
function badgesFeux(couleur: number) {
  const rouge = couleur === 2 || couleur === -2;
  const orange = couleur === 1;
  const vert = couleur === 0 || couleur === 1000;
  return (
    <>
      {rouge ? (
        <Badge ton="danger">
          <Point />
          Erreur bloquante
        </Badge>
      ) : (
        <Badge>Pas d&apos;erreur bloquante</Badge>
      )}
      {orange ? (
        <Badge ton="alerte">
          <Point />
          Alerte à vérifier
        </Badge>
      ) : (
        <Badge>Pas d&apos;alerte</Badge>
      )}
      {vert ? (
        <Badge ton="succes">
          <Point />
          Conforme
        </Badge>
      ) : (
        <Badge>Pas encore conforme</Badge>
      )}
    </>
  );
}

/** Classe de l'interrupteur du kit : `switch--off` quand la case n'est pas cochée. */
function classeInterrupteur(coche: boolean): string {
  return coche ? 'switch' : 'switch switch--off';
}

function tonFeu(feu: FeuControle): 'erreur' | 'avertissement' {
  return feu.niveau === 2 && !feu.debloquee ? 'erreur' : 'avertissement';
}

export default function ImportationDesApports() {
  const portModeles = useGateway(modeleImportapportEnteteGateway);
  const portDetails = useGateway(modeleImportapportDetailGateway);
  const portSites = useGateway(sitesDistilleriesGateway);
  const portTypes = useGateway(apportTypeGateway);
  const portZones = useGateway(zoneViticoleGateway);
  const portTypesVin = useGateway(typevinGateway);
  const portProduits = useGateway(produitsGateway);
  const portTransporteurs = useGateway(transporteursGateway);
  const portProduitsPaiement = useGateway(produitsPaiementGateway);
  const portDefinitions = useGateway(sysParamsDefinitionsGateway);
  const portValeurs = useGateway(sysParamsValeursGateway);

  const idSelecteur = useId();
  const zoneControle = useRef<HTMLDivElement>(null);

  const [modeles, setModeles] = useState<ModeleImportapportEntete[]>([]);
  const [lignesDetail, setLignesDetail] = useState<ModeleImportapportDetail[]>([]);
  const [listes, setListes] = useState<Record<string, OptionCode[]>>({});
  const [parametres, setParametres] = useState<Parametres | null>(null);

  // CMB_ModeleImport = 0 à l'ouverture : aucun modèle présélectionné.
  const [idModele, setIdModele] = useState('');
  const [valeurs, setValeurs] = useState<ValeursSaisies>(VALEURS_INITIALES);
  const [recherches, setRecherches] = useState<Record<CleRecherche, string>>(RECHERCHES_INITIALES);
  const [degreAnalyse, setDegreAnalyse] = useState(false);
  const [transportAdherent, setTransportAdherent] = useState(false);
  const [nomFichier, setNomFichier] = useState('');
  const [fichier, setFichier] = useState<File | null>(null);
  const [base, setBase] = useState<1 | 2>(1);
  const [du, setDu] = useState('');
  const [au, setAu] = useState('');
  const [clesDebloquees, setClesDebloquees] = useState<string[]>([]);
  const [etape, setEtape] = useState<1 | 2>(1);
  const [question, setQuestion] = useState(false);
  const [avis, setAvis] = useState<Avis | null>(null);

  const signaler = (texte: string) => setAvis({ texte, ton: 'erreur' });
  const ranger = (cle: string) => (options: OptionCode[]) => setListes((courantes) => ({ ...courantes, [cle]: options }));

  function rangerParametres(definitions: SysParamsDefinitions[], lignes: SysParamsValeurs[], ouverture: boolean) {
    setParametres({ definitions, valeurs: lignes });
    // Fin d'initialisation : Fichier = Parametre_Lit("Apports[Import]", "FichierImport").
    if (ouverture) setNomFichier(lireParametre(definitions, lignes, 'Apports[Import]', 'FichierImport').valeur);
  }

  function chargerParametres(ouverture: boolean) {
    Promise.all([portDefinitions.list(), portValeurs.list()])
      .then(([definitions, lignes]) => rangerParametres(definitions, lignes, ouverture))
      .catch((cause: Error) => signaler(cause.message));
  }

  useEffect(() => {
    charger(() => portModeles.list(), setModeles, signaler);
    charger(() => portDetails.list(), setLignesDetail, signaler);
    charger(() => portSites.list().then(optionsSites), ranger('site'), signaler);
    charger(() => portTypes.list().then(optionsTypesApport), ranger('typeApport'), signaler);
    charger(() => portZones.list().then(optionsZones), ranger('zone'), signaler);
    charger(() => portTypesVin.list().then(optionsTypesVin), ranger('typeVin'), signaler);
    // À reprendre : la liste des produits est filtrée par le type d'apport et la zone (Charge_combo_PdtApport,
    // requête REQ_ProduitsComboApports absente des documents) : tous les produits sont proposés.
    charger(() => portProduits.list().then(optionsProduits), ranger('produit'), signaler);
    charger(() => portTransporteurs.list().then(optionsTransporteurs), ranger('transporteur'), signaler);
    charger(() => portProduitsPaiement.list().then(optionsProduitsPaiement), ranger('produitPaiement'), signaler);
    chargerParametres(true);
  }, []);

  // Options des listes construites une fois par chargement (et non à chaque saisie) : les référentiels du jeu
  // d'essai comptent plus de mille lignes, reconstruites sinon à chaque frappe.
  const optionsRendues = useMemo(() => {
    const rendues: Record<string, ReturnType<typeof elementsOptions>> = {};
    for (const [cle, options] of Object.entries(listes)) rendues[cle] = elementsOptions([OPTION_AUCUN, ...options]);
    rendues.zone = elementsOptions([OPTION_AUCUN, OPTION_ZONE_APPORTEUR, ...(listes.zone ?? [])]);
    return rendues;
  }, [listes]);
  const optionsModeles = useMemo(
    () =>
      modeles.map((m) => (
        <option key={String(m.IDMODELE_IMPORTAPPORT_ENTETE)} value={String(m.IDMODELE_IMPORTAPPORT_ENTETE)}>
          {libelleModele(m)}
        </option>
      )),
    [modeles],
  );

  const numeroModele = Number(idModele) || 0;
  const details = useMemo(() => chargerModele(lignesDetail, numeroModele), [lignesDetail, numeroModele]);
  // controles_champs : recalculés à chaque changement de saisie (l'origine les relance à la sortie des champs,
  // au choix du fichier, à « Actualiser » et à « Suivant »).
  const { feuxFichier, feuxQuai, feux, erreursParametres } = feuxDeLaPage({
    source: { idModele: numeroModele, details, valeurs, nomFichier, fichierChoisi: fichier !== null },
    du,
    au,
    base,
    parametres,
    clesDebloquees,
  });

  function changerValeur(cle: keyof ValeursSaisies, valeur: string) {
    setValeurs((courantes) => ({ ...courantes, [cle]: valeur }));
  }

  function choisirDansListe(cle: CleRecherche, valeur: string) {
    changerValeur(cle, valeur);
    // Positionne_Code : la saisie du code reprend le code de la ligne choisie.
    setRecherches((courantes) => ({ ...courantes, [cle]: codeDe(listes[cle] ?? [], valeur) }));
  }

  function sortirDeLaRecherche(cle: CleRecherche) {
    // Sortie de la saisie du code : la liste se place sur la ligne de ce code.
    const trouvee = chercherParCode(listes[cle] ?? [], recherches[cle]);
    if (trouvee) changerValeur(cle, trouvee.valeur);
  }

  function selectionnerFichier() {
    // Sélectionner le fichier : sélecteur de fichier (fSélecteur), puis controles_champs.
    setAvis(null);
    document.getElementById(idSelecteur)?.click();
  }

  function surFichierChoisi(event: ChangeEvent<HTMLInputElement>) {
    const choisi = event.target.files?.[0];
    if (!choisi) return;
    setFichier(choisi);
    setNomFichier(choisi.name);
  }

  function saisirNomFichier(nom: string) {
    // Fichier (à chaque modification) : le nom saisi ne désigne plus le fichier choisi.
    setNomFichier(nom);
    setFichier(null);
  }

  function suivant(source: 'fichier' | 'quai') {
    // Passer_Etape2 : controles_champs, puis arrêt tant qu'un feu de la source reste rouge (Controle_Feux).
    setAvis(null);
    if (!controleFeux(source === 'fichier' ? feuxFichier : feuxQuai)) return;
    // [COM-R124] [COM-R125] [COM-R126] À reprendre : lecture du fichier selon le format du modèle
    // (monModeleImport:ImporterFichier, jauge, tickets reçus et leur état), port de lecture des fichiers demandé au
    // lead back (DEC-37) ; aucune opération des contrats ne lit le fichier ou la base de l'application de quai.
    // [COM-R127] à [COM-R138] À reprendre : mémorisation du chemin (Parametre_Ecrit("Apports[Import]",
    // "FichierImport")), écriture des paramètres relevant du socle (DEC-13) ; aucune opération dans les contrats.
  }

  function retourSource(event: MouseEvent<HTMLAnchorElement>) {
    // Retour à la source : retour au plan de départ.
    event.preventDefault();
    setEtape(1);
    document.getElementById('source')?.scrollIntoView();
  }

  function afficherControle(event: MouseEvent<HTMLAnchorElement>) {
    // Afficher le contrôle du ticket : monModeleImport:AfficherControle du ticket. À reprendre : contrôle d'un ticket lu (aucun ticket
    // tant que la lecture du fichier n'est pas disponible) ; le repli des messages du contrôle est ouvert.
    event.preventDefault();
    const repli = zoneControle.current?.querySelector('details');
    repli?.setAttribute('open', '');
    repli?.scrollIntoView();
  }

  function detailDesMessages(event: MouseEvent<HTMLAnchorElement>) {
    // Détail des messages : maGestionFeux:AfficheDetail, puis Gerer_Allumage_Feux au retour.
    event.preventDefault();
    ouvrir('detail-des-messages', { gestionFeux: { elements: feux, clesDebloquees }, bValiderAnnule: false, sTitreFenetre: TITRE }, (resultat) => {
      const cles = clesRendues(resultat);
      if (cles) setClesDebloquees(cles);
    });
  }

  function actualiser() {
    // Actualiser : Actualiser_Feux → controles_champs ; les paramètres lus sont relus.
    setAvis(null);
    chargerParametres(false);
  }

  function deverrouillerLesErreursBloquantes(event: MouseEvent<HTMLAnchorElement>) {
    // Déverrouiller les erreurs bloquantes : maGestionFeux:Debloquer_TousFeuxRouge, puis Gerer_Allumage_Feux.
    event.preventDefault();
    setClesDebloquees((courantes) => deverrouillerTous(feux, courantes));
  }

  function valider() {
    // [IMP-R52] RAD_VALIDE : la question est posée avant tout envoi ; « Non » : rien n'est écrit.
    setAvis(null);
    setQuestion(true);
  }

  async function confirmerValidation() {
    setQuestion(false);
    try {
      // [COM-R139] [COM-R140] messages renvoyés par l'API et affichés tels quels.
      await portDetails.validerImportApports(true);
      setAvis({ texte: 'Enregistré.', ton: 'succes' });
      window.setTimeout(() => fermer(), DELAI_FERMETURE_MS);
    } catch (cause) {
      signaler(cause instanceof Error ? cause.message : String(cause));
    }
  }

  function paireRecherche(cle: CleRecherche, libelleRecherche: string, libelleListe: string) {
    return (
      <>
        <Champ>
          <Libelle htmlFor={`imp-${cle}-recherche`}>{libelleRecherche}</Libelle>
          <Saisie
            id={`imp-${cle}-recherche`}
            type="search"
            value={recherches[cle]}
            onChange={(event) => setRecherches((courantes) => ({ ...courantes, [cle]: event.target.value }))}
            onBlur={() => sortirDeLaRecherche(cle)}
          />
        </Champ>
        <Champ>
          <Libelle htmlFor={`imp-${cle}`}>{libelleListe}</Libelle>
          <Liste id={`imp-${cle}`} value={valeurs[cle]} onChange={(event) => choisirDansListe(cle, event.target.value)}>
            {optionsRendues[cle] ?? elementsOptions([OPTION_AUCUN])}
          </Liste>
        </Champ>
      </>
    );
  }

  return (
    <div data-page="importation-des-apports">
      <FilArianePage
        etapes={[
          { libelle: 'Accueil', route: 'ecran-principal' },
          { libelle: 'Liste des apports', route: 'liste-des-apports' },
          { libelle: TITRE },
        ]}
      />
      <EnTetePage
        titre={TITRE}
        sousTitre="Lire les tickets d'apport d'un fichier, selon un modèle d'importation, ou de la base de l'application de quai, les contrôler, puis intégrer les tickets valides."
      />
      <Etapes aria-label="Étapes de l'importation">
        <li className={etape === 1 ? 'is-active' : 'is-done'} aria-current={etape === 1 ? 'step' : undefined}>
          Source et valeurs par défaut
        </li>
        <li className={etape === 2 ? 'is-active' : undefined} aria-current={etape === 2 ? 'step' : undefined}>
          Contrôle des tickets
        </li>
        <li>Intégration</li>
      </Etapes>
      <Pile id="ecran">
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de l&apos;importation</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            {badgesFeux(couleurFeux(feux))}
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles" onClick={detailDesMessages}>
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" open>
              <a className="btn" href="#etat-controles" aria-describedby="t-controles" onClick={deverrouillerLesErreursBloquantes}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
          {/* Messages des feux (info-bulle des feux à l'origine), affichés dans `.message`. */}
          {feux.map((feu) => (
            <Message key={`${feu.cle}-${feu.message}`} texte={feu.message} ton={tonFeu(feu)} />
          ))}
          {erreursParametres.map((texte) => (
            <Message key={texte} texte={texte} ton="erreur" />
          ))}
        </Carte>

        <Repli id="source" open titre={<CarteTitre id="t-source">1. Source : fichier selon un modèle d&apos;importation</CarteTitre>}>
          <Aide>Les champs marqués * sont obligatoires.</Aide>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="imp-modele">
                Modèle d&apos;import
              </Libelle>
              <Liste id="imp-modele" aria-required="true" aria-describedby="imp-modele-aide" value={idModele} onChange={(event) => setIdModele(event.target.value)}>
                <option value="">{"<Choisir un modèle d'import>"}</option>
                {optionsModeles}
              </Liste>
              <Aide id="imp-modele-aide">
                Paramétrage des modèles : <a href="#/table-modele-d-importation-apports">modèles d&apos;importation des apports</a>.
              </Aide>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="imp-fichier">
                Fichier
              </Libelle>
              <Ligne>
                <Saisie id="imp-fichier" aria-required="true" aria-describedby="imp-fichier-aide" value={nomFichier} onChange={(event) => saisirNomFichier(event.target.value)} />
                <Bouton variante="fantome" taille="petit" aria-describedby="imp-fichier-aide" onClick={selectionnerFichier}>
                  <Icone nom="folder" />
                  Sélectionner le fichier
                </Bouton>
                <Saisie id={idSelecteur} type="file" hidden aria-label="Fichier de tickets à importer" onChange={surFichierChoisi} />
              </Ligne>
              <Aide id="imp-fichier-aide">Fichier de tickets conforme au modèle choisi.</Aide>
            </Champ>
          </GrilleFormulaire>
          <h3 className="card__title">Valeurs par défaut des tickets</h3>
          <Aide>Reprises sur chaque ticket quand le fichier ne les porte pas ; un champ que le modèle déclare « à saisir » doit être renseigné.</Aide>
          {/* À reprendre : l'origine grise ces champs tant qu'aucun modèle n'est choisi, puis ne dégrise que les champs
              « à saisir » du modèle et y place leur valeur traduite (Selection_format, TraduireValeur) ; ils restent
              saisissables ici (TraduireValeur cherche dans plusieurs tables, sans opération de l'API). */}
          <GrilleFormulaire>
            {paireRecherche('site', "Rechercher le site d'apport", "Site d'apport")}
            {paireRecherche('typeApport', "Rechercher le type d'apport", "Type d'apport")}
            <Champ>
              <Libelle htmlFor="imp-zone">Zone</Libelle>
              <Liste id="imp-zone" value={valeurs.zone} onChange={(event) => changerValeur('zone', event.target.value)}>
                {optionsRendues.zone}
              </Liste>
            </Champ>
            <Champ>
              <Libelle htmlFor="imp-typevin">Type de vin</Libelle>
              <Liste id="imp-typevin" value={valeurs.typeVin} onChange={(event) => changerValeur('typeVin', event.target.value)}>
                {optionsRendues.typeVin ?? elementsOptions([OPTION_AUCUN])}
              </Liste>
            </Champ>
            {paireRecherche('produit', 'Rechercher le produit', 'Produit')}
            <Champ>
              <Libelle htmlFor="imp-num">N° d&apos;apport</Libelle>
              <Saisie id="imp-num" inputMode="numeric" aria-describedby="imp-num-aide" value={valeurs.numero} onChange={(event) => changerValeur('numero', event.target.value)} />
              <Aide id="imp-num-aide">Numéro de départ, supérieur à 0.</Aide>
            </Champ>
            <Champ>
              <Libelle htmlFor="imp-date">Date</Libelle>
              <Saisie id="imp-date" type="date" value={valeurs.date} onChange={(event) => changerValeur('date', event.target.value)} />
            </Champ>
            {paireRecherche('transporteur', 'Rechercher le transporteur', 'Transporteur')}
            <Champ>
              <Libelle htmlFor="imp-degre">Degré</Libelle>
              <Saisie id="imp-degre" inputMode="decimal" aria-describedby="imp-degre-aide" value={valeurs.degre} onChange={(event) => changerValeur('degre', event.target.value)} />
              <Aide id="imp-degre-aide">En % vol.</Aide>
            </Champ>
            <div className="field">
              <label className="check" htmlFor="imp-analyse">
                <Case id="imp-analyse" className={classeInterrupteur(degreAnalyse)} checked={degreAnalyse} onChange={(event) => setDegreAnalyse(event.target.checked)} /> Degré analysé
              </label>
              <label className="check" htmlFor="imp-transp-adh">
                <Case
                  id="imp-transp-adh"
                  className={classeInterrupteur(transportAdherent)}
                  checked={transportAdherent}
                  onChange={(event) => setTransportAdherent(event.target.checked)}
                />{' '}
                Transport adhérent
              </label>
            </div>
            {paireRecherche('produitPaiement', 'Rechercher le produit de paiement', 'Produit de paiement')}
          </GrilleFormulaire>
          <Ligne>
            <Espace />
            <Bouton aria-describedby="t-source" onClick={() => suivant('fichier')}>
              <Icone nom="down" />
              Suivant : contrôler les tickets
            </Bouton>
          </Ligne>
        </Repli>

        <Repli id="source-quai" titre={<CarteTitre id="t-quai">1 bis. Source : base de l&apos;application de quai</CarteTitre>}>
          <GrilleFormulaire>
            <fieldset className="field field--full">
              <legend className="label">Base à importer</legend>
              <label className="check">
                <Choix name="imp-base" checked={base === 1} onChange={() => setBase(1)} /> Application de quai n° 1
              </label>
              <label className="check">
                <Choix name="imp-base" checked={base === 2} onChange={() => setBase(2)} /> Application de quai n° 2
              </label>
            </fieldset>
            <Champ>
              <Libelle obligatoire htmlFor="imp-du">
                Apports du
              </Libelle>
              <Saisie id="imp-du" type="date" aria-required="true" value={du} onChange={(event) => setDu(event.target.value)} />
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="imp-au">
                Au
              </Libelle>
              <Saisie id="imp-au" type="date" aria-required="true" value={au} onChange={(event) => setAu(event.target.value)} />
            </Champ>
          </GrilleFormulaire>
          <Ligne>
            <Espace />
            <Bouton aria-describedby="t-quai" onClick={() => suivant('quai')}>
              <Icone nom="down" />
              Suivant : contrôler les tickets
            </Bouton>
          </Ligne>
        </Repli>

        <Repli id="tickets" open titre={<CarteTitre id="t-tickets">2. Contrôle des tickets lus</CarteTitre>}>
          <Ligne>
            <span className="muted">Légende de l&apos;état :</span>
            <Badge ton="danger">
              <Point />
              Ticket en erreur
            </Badge>
            <Badge ton="alerte">
              <Point />
              Ticket en alerte
            </Badge>
            <Espace />
            <a className="btn btn--ghost btn--small" href="#controle-tickets" onClick={afficherControle}>
              <Icone nom="info" />
              Afficher le contrôle du ticket
            </a>
            <a className="btn btn--ghost btn--small" href="#source" onClick={retourSource}>
              <Icone nom="up" />
              Retour à la source
            </a>
          </Ligne>
          <ZoneTableau>
            <Tableau>
              <caption>{nomFichier ? `Tickets lus dans ${nomFichier}` : 'Tickets lus'}</caption>
              <thead>
                <tr>
                  <th scope="col">
                    Valide
                    <br />
                    <small>Code d&apos;état · Ligne</small>
                  </th>
                  <th scope="col">
                    N° importé
                    <br />
                    <small>Date</small>
                  </th>
                  <th scope="col">
                    Apporteur
                    <br />
                    <small>Code app.</small>
                  </th>
                  <th scope="col">Produit</th>
                  <th scope="col">
                    Transporteur
                    <br />
                    <small>N° accompagnement · Lieu de l&apos;acquit</small>
                  </th>
                  <th scope="col" className="table__num">
                    Volume
                  </th>
                  <th scope="col" className="table__num">
                    Poids net
                    <br />
                    <small>Poids brut · Tare</small>
                  </th>
                  <th scope="col">Observation</th>
                </tr>
              </thead>
              <tbody>
                {/* À reprendre : tickets reçus (Table_tabTicketsRecus), lus par monModeleImport:ImporterFichier ; aucune
                    opération des contrats ne lit le fichier (DEC-37). À leur arrivée : pages de 50 lignes (Pagination),
                    état par ligne (GererAffichageTable : 1 orange, 2 et -2 rouge) et n° d'accompagnement masqué. */}
                <tr>
                  <td colSpan={8}>
                    <Vide>Aucun ticket lu.</Vide>
                  </td>
                </tr>
              </tbody>
            </Tableau>
          </ZoneTableau>
          <div id="controle-tickets" ref={zoneControle}>
            <MessagesEcran titre="Messages du contrôle et de l'importation" messages={MESSAGES_CONTROLE} />
          </div>
          <MessagesEcran titre="Messages des paramètres à l'ouverture" messages={MESSAGES_PARAMETRES} />
        </Repli>
      </Pile>

      <CartePied>
        <span className="muted">Tickets lus</span>
        <strong className="amount">{formatNombre(0)}</strong>
        <span className="muted">Tickets valides</span>
        <strong className="amount">{formatNombre(0)}</strong>
        <Espace />
        <Bouton variante="principal" onClick={valider}>
          <Icone nom="check" />
          Valider l&apos;import des tickets valides
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      <Message texte={avis?.texte} ton={avis?.ton} />
      {question && <QuestionOuiNon question="Valider l'import des tickets valides?" onOui={() => void confirmerValidation()} onNon={() => setQuestion(false)} />}
    </div>
  );
}
