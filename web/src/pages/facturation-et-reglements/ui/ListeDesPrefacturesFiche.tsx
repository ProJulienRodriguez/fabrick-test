import { useEffect, useState } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { facturesEntetesGateway, type ControlePrefacture, type FacturesEntetes, type LigneCalculee, type PrefactureCalculee } from '../../../entities/factures-entetes';
import { produitsPaiementGateway, type ProduitsPaiement } from '../../../entities/produits-paiement';
import { modeReglementGateway, type ModeReglement } from '../../../entities/mode-reglement';
import { prefacturesEntetesGateway, type PrefacturesEntetes } from '../../../entities/prefactures-entetes';
import { prefacturesLignesGateway, type PrefacturesLignes } from '../../../entities/prefactures-lignes';
import { prefacturesTvaDetailGateway, type PrefacturesTvaDetail } from '../../../entities/prefactures-tva-detail';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { zcodespostauxGateway, type Zcodespostaux } from '../../../entities/zcodespostaux';
import {
  Aide,
  Avis,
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
  Grille,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Point,
  Repli,
  Saisie,
  SectionFormulaire,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir, useValeursDialogue } from '../../../shared/router';
import { ChampListe, ChampSaisie, ChampZoneTexte, Dialogue, DialogueSelection, Message, QuestionOuiNon, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';
import { ENREGISTRE, identifiant, messageErreur, type ModeFiche } from '../model/liste';

/**
 * Fiche préfacture (dialogue, lot L8), fenêtre d'origine Fiche préfacture sur le modèle Modele_Fiche_Mere
 * (docs/origine/fiche_prefactures_entetes.md), ouverte par la liste avec `mode` et `id`.
 *
 * - Feux (controles_champs, l. 971-992) : `POST /factures_entetes/controler-prefacture` (CONTRAT-LOT.md, [COM-R294] à
 *   [COM-R303]) à l'ouverture, par « Actualiser » et après chaque calcul ; OK grisé sur feu rouge (l. 992).
 * - Lignes (décision de l'équipe, option (a)) : « Ajouter » (choix des produits de paiement), « Enlever », monter /
 *   descendre et « Actualiser la TVA » envoient la préfacture au serveur (`calculerPrefacture`, Calcule_Prefacture,
 *   Applique_Numero_Ligne), qui rend en-tête, lignes et éclaté TVA ; rien n'est calculé ici.
 * - OK (Validation_Local → Valide_Prefacture, l. 1129-1140) : `enregistrerPrefacture` ; erreurs bloquantes rendues
 *   en 400 (« Il y a des erreurs bloquantes. », [FR-R6]), avertissements en 409 puis renvoi confirmé ; fermeture.
 * - « Edition facture » (Genere_Facture) : `POST /factures_entetes/generer` ; avertissements confirmés puis renvoyés.
 *
 * - « Edition préfacture » (l. 2510-2521) : Valide_Prefacture (`enregistrerPrefacture`, même gestion qu'OK), puis
 *   l'édition du document.
 *
 * À reprendre :
 * - Édition des documents (Lance_Edition, après « Edition préfacture » et après la facture) : hors du lot
 *   (DECISIONS.md l. 2323, DEC-16).
 * - « Déverrouiller les erreurs bloquantes » : les feux viennent du serveur, sans paramètre de déblocage.
 * - Parcours Premier…Dernier : classe de fiche absente de l'espace.
 * - Recopie des rubriques de l'apporteur choisi : seuls identifiant, code et raison sociale sont documentés.
 * - Création : DATE_PREFACTURE = gdate (RADAffiche, l. 332), `gdate` n'est défini dans aucun document de l'espace.
 * - « Imprimer » (RADImprime, l. 460-468) : RADImprime_Local absent, seul `info(Variables.sEnCoursDev)` s'exécute,
 *   texte sEnCoursDev absent de l'espace.
 */

/** Cl_Prefacture_Entete::nTypeFacture_Manuel (DECISIONS.md l. 2271 : 3 = Manuel), type imposé en création (RADAffiche, l. 330-331). */
const TYPE_MANUEL = 3;

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function modeOuverture(valeur: unknown): ModeFiche {
  return valeur === 'Création' || valeur === 'Visu' ? valeur : 'Modif';
}

/** Corps du contrôle : la fiche, ses lignes et son éclaté TVA. */
function demandeControle(fiche: PrefacturesEntetes, facture: FacturesEntetes | undefined, lignes: PrefacturesLignes[], tva: PrefacturesTvaDetail[]) {
  return {
    IDPREFACTURES_ENTETES: fiche.IDPREFACTURES_ENTETES ?? 0,
    IDFACTURES_ENTETES: facture?.IDFACTURES_ENTETES ?? 0,
    NUM_PREFACTURE: fiche.NUM_PREFACTURE ?? '',
    TYPE: fiche.TYPE ?? 0,
    CAMPAGNE: fiche.CAMPAGNE ?? 0,
    DATE_PREFACTURE: fiche.DATE_PREFACTURE ?? '',
    IDAPPORTEURS: fiche.IDAPPORTEURS ?? 0,
    MONTANT_HT: fiche.MONTANT_HT ?? 0,
    MONTANT_TVA: fiche.MONTANT_TVA ?? 0,
    MONTANT_TTC: fiche.MONTANT_TTC ?? 0,
    nombreLignes: lignes.length,
    detailsTva: tva.map((d) => ({ IDTVA_TAUX: d.IDTVA_TAUX ?? 0, TVA_TAUX: d.TVA_TAUX ?? 0 })),
  };
}

/** État des contrôles : feux écrits en badges, liens et actions des feux. */
function EtatControles({ controle, onActualiser, onDetail }: Readonly<{ controle: ControlePrefacture | null; onActualiser: () => void; onDetail: () => void }>) {
  const rouges = (controle?.feux ?? []).filter((feu) => feu.niveau === 2);
  const oranges = (controle?.feux ?? []).filter((feu) => feu.niveau === 1);
  const conforme = controle?.etat === 'OK';
  return (
    <Carte id="etat-controles" aria-labelledby="fpf-t-feux">
      <CarteEnTete>
        <h3 className="card__title" id="fpf-t-feux">
          État des contrôles
        </h3>
        <CarteSousTitre>Feux des règles métier de la préfacture</CarteSousTitre>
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
        {conforme ? (
          <Badge ton="succes">
            <Point />
            Conforme
          </Badge>
        ) : (
          <Badge>Pas encore conforme</Badge>
        )}
        <Espace />
        {/* Détail des messages (Btn_Detail) : dialogue commun, ouvert avec les feux de la fiche, sans quitter la fiche. */}
        <a
          className="btn btn--ghost btn--small"
          href="#/detail-des-messages"
          aria-describedby="fpf-t-feux"
          onClick={(event) => {
            event.preventDefault();
            onDetail();
          }}
        >
          <Icone nom="info" />
          Détail des messages
        </a>
        <Bouton variante="fantome" taille="petit" aria-describedby="fpf-t-feux" onClick={onActualiser}>
          <Icone nom="refresh" />
          Actualiser
        </Bouton>
        <MenuDeroulant libelle="Plus d'actions" open>
          {/* Déblocage des feux rouges (Debloquer_TousFeuxRouge) : les feux viennent du serveur, sans paramètre de déblocage. */}
          <a className="btn" href="#/liste-des-prefactures" aria-describedby="fpf-t-feux" onClick={(event) => event.preventDefault()}>
            <Icone nom="lock" />
            Déverrouiller les erreurs bloquantes
          </a>
        </MenuDeroulant>
      </Ligne>
      {conforme && (
        <Avis ton="succes" role="status">
          <Icone nom="check" />
          <div>
            <strong>Conforme</strong>La préfacture peut être éditée et passée en facture.
          </div>
        </Avis>
      )}
      {!conforme && controle && (
        <Avis ton={rouges.length > 0 ? 'danger' : 'alerte'} role="status">
          <Icone nom="alert" />
          <div>
            <strong>{rouges.length > 0 ? 'Erreurs bloquantes' : 'À vérifier'}</strong>
            {controle.feux.map((feu) => feu.message).join(' · ')}
          </div>
        </Avis>
      )}
    </Carte>
  );
}

interface PropsLignes {
  lignes: PrefacturesLignes[];
  numero: string;
  verrouillee: boolean;
  choisie: number | null;
  onChoisir: (rang: number) => void;
  onAjouter: () => void;
  onEnlever: () => void;
  onDeplacer: (sens: -1 | 1) => void;
}

/** Lignes de la préfacture (tTab_Prefactures_Lignes) et total H.T. */
function LignesDeLaPrefacture({ lignes, numero, verrouillee, choisie, onChoisir, onAjouter, onEnlever, onDeplacer }: Readonly<PropsLignes>) {
  const total = lignes.reduce((somme, ligne) => somme + (ligne.PN ?? 0), 0);
  // Grisés seulement sur fiche verrouillée (RADAffiche, l. 343-352) ; sans ligne choisie, le clic ne fait rien (l. 933).
  const sansLigne = verrouillee;
  return (
    <Carte aria-labelledby="fpf-t-lignes">
      <CarteEnTete>
        <h3 className="card__title" id="fpf-t-lignes">
          Lignes de la préfacture
        </h3>
        <Badge>{`${formatNombre(lignes.length)} ${lignes.length > 1 ? 'lignes' : 'ligne'}`}</Badge>
      </CarteEnTete>
      <BarreOutils>
        {/* Ajouter (Ajouter_Ligne_Prefacture) : choix des produits de paiement, lignes calculées par le serveur. */}
        <a
          className="btn btn--small"
          href="#/liste-des-prefactures"
          aria-describedby="fpf-t-lignes"
          aria-disabled={verrouillee}
          onClick={(event) => {
            event.preventDefault();
            if (!verrouillee) onAjouter();
          }}
        >
          <Icone nom="plus" />
          Ajouter
        </a>
        <GroupeBoutons role="group" aria-label="Ordre des lignes">
          <Bouton variante="fantome" taille="petit" seuleIcone aria-label="Monter la ligne sélectionnée" disabled={sansLigne} onClick={() => onDeplacer(-1)}>
            <Icone nom="up" />
          </Bouton>
          <Bouton variante="fantome" taille="petit" seuleIcone aria-label="Descendre la ligne sélectionnée" disabled={sansLigne} onClick={() => onDeplacer(1)}>
            <Icone nom="down" />
          </Bouton>
        </GroupeBoutons>
        <Espace />
        <Bouton variante="danger" taille="petit" aria-describedby="fpf-t-lignes" disabled={sansLigne} onClick={onEnlever}>
          <Icone nom="trash" />
          Enlever
        </Bouton>
      </BarreOutils>
      <ZoneTableau>
        <Tableau>
          <caption>Lignes de la préfacture {numero} ; (*) la TVA de chaque ligne est ventilée par taux ci-dessous</caption>
          <thead>
            <tr>
              <th scope="col" className="table__num">
                N° ligne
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
                TVA (*)
              </th>
              <th scope="col" className="table__num">
                P.U. H.T.
              </th>
              <th scope="col" className="table__num">
                Montant H.T.
              </th>
              <th scope="col" className="table__num">
                <span>Produit</span> · <span>ligne</span>
                <br />
                <small>Identifiants</small>
              </th>
            </tr>
          </thead>
          <tbody>
            {lignes.map((ligne, rang) => (
              <tr key={rang} className={rang === choisie ? 'is-selected' : undefined} aria-selected={rang === choisie} tabIndex={0} onClick={() => onChoisir(rang)}>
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
                <td className="table__num muted">
                  <span>{texte(ligne.IDPRODUITS_PAIEMENT)}</span> · <span>{texte(ligne.IDPREFACTURES_LIGNES)}</span>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colSpan={7}>
                Total H.T.
              </th>
              <td className="table__num">
                <strong>{formatMontant(total)}</strong>
              </td>
              <td></td>
            </tr>
          </tfoot>
        </Tableau>
      </ZoneTableau>
    </Carte>
  );
}

/** (*) Ventilation par taux de TVA (tTab_PreFacture_Tva_Detail) et total. */
function VentilationTva({ tva, onActualiser, verrouillee }: Readonly<{ tva: PrefacturesTvaDetail[]; onActualiser: () => void; verrouillee: boolean }>) {
  const somme = (cle: 'MONTANT_HT' | 'MONTANT_TVA' | 'MONTANT_TTC') => tva.reduce((total, detail) => total + (detail[cle] ?? 0), 0);
  return (
    <Carte aria-labelledby="fpf-t-ventil">
      <CarteEnTete>
        <h3 className="card__title" id="fpf-t-ventil">
          (*) Ventilation par taux de TVA
        </h3>
        <Espace />
        <Bouton variante="fantome" taille="petit" aria-describedby="fpf-t-ventil" disabled={verrouillee} onClick={onActualiser}>
          <Icone nom="refresh" />
          Actualiser la TVA
        </Bouton>
      </CarteEnTete>
      <ZoneTableau>
        <Tableau>
          <caption>Montants de la préfacture par taux de TVA</caption>
          <thead>
            <tr>
              <th scope="col" className="table__num">
                Taux
              </th>
              <th scope="col" className="table__num">
                Hors taxe
              </th>
              <th scope="col" className="table__num">
                T.V.A
              </th>
              <th scope="col" className="table__num">
                T.T.C
              </th>
            </tr>
          </thead>
          <tbody>
            {tva.map((detail) => (
              <tr key={detail.IDPREFACTURES_TVA_DETAIL}>
                <td className="table__num">{`${formatNombre(detail.TVA_TAUX ?? 0, 2)} %`}</td>
                <td className="table__num">{formatMontant(detail.MONTANT_HT)}</td>
                <td className="table__num">{formatMontant(detail.MONTANT_TVA)}</td>
                <td className="table__num">{formatMontant(detail.MONTANT_TTC)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Total</th>
              <td className="table__num">{formatMontant(somme('MONTANT_HT'))}</td>
              <td className="table__num">{formatMontant(somme('MONTANT_TVA'))}</td>
              <td className="table__num">
                <strong>{formatMontant(somme('MONTANT_TTC'))}</strong>
              </td>
            </tr>
          </tfoot>
        </Tableau>
      </ZoneTableau>
    </Carte>
  );
}

export default function ListeDesPrefacturesFiche() {
  const ouverture = useValeursDialogue();
  const idOuverture = identifiant(ouverture.id);
  const prefacturesPort = useGateway(prefacturesEntetesGateway);
  const lignesPort = useGateway(prefacturesLignesGateway);
  const tvaPort = useGateway(prefacturesTvaDetailGateway);
  const facturesPort = useGateway(facturesEntetesGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const modesPort = useGateway(modeReglementGateway);
  const codesPort = useGateway(zcodespostauxGateway);
  const [mode, setMode] = useState<ModeFiche>(() => modeOuverture(ouverture.mode));
  const [fiche, setFiche] = useState<PrefacturesEntetes>({});
  const [lignes, setLignes] = useState<PrefacturesLignes[]>([]);
  const [tva, setTva] = useState<PrefacturesTvaDetail[]>([]);
  const [facture, setFacture] = useState<FacturesEntetes | undefined>(undefined);
  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [modes, setModes] = useState<ModeReglement[]>([]);
  const [codes, setCodes] = useState<Zcodespostaux[] | null>(null);
  const [controle, setControle] = useState<ControlePrefacture | null>(null);
  const [question, setQuestion] = useState<{ texte: string; onOui: () => void } | null>(null);
  const [ligneChoisie, setLigneChoisie] = useState<number | null>(null);
  const [produits, setProduits] = useState<ProduitsPaiement[]>([]);
  /** Choix des produits de paiement à ajouter (null : dialogue fermé). */
  const [choixProduits, setChoixProduits] = useState<number[] | null>(null);
  const produitsPort = useGateway(produitsPaiementGateway);
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  const lectureSeule = mode === 'Visu';
  /** Est_Facture : préfacture passée en facture, apporteur, site, lignes et TVA grisés. */
  const facturee = (facture?.IDFACTURES_ENTETES ?? 0) > 0;

  // [COM-R294] à [COM-R303] : feux rendus par le serveur (controler-prefacture), affichés dans l'avis des contrôles.
  async function controler(courante: PrefacturesEntetes, f: FacturesEntetes | undefined, l: PrefacturesLignes[], t: PrefacturesTvaDetail[]): Promise<ControlePrefacture | null> {
    try {
      const resultat = await facturesPort.controlerPrefacture(demandeControle(courante, f, l, t));
      setControle(resultat);
      return resultat;
    } catch (cause) {
      setMessage(messageErreur(cause));
      return null;
    }
  }

  async function charger(id: number) {
    const [entetes, toutesLignes, details, factures] = await Promise.all([prefacturesPort.list(), lignesPort.list(), tvaPort.list(), facturesPort.list()]);
    const lue = entetes.find((p) => p.IDPREFACTURES_ENTETES === id) ?? {};
    const sesLignes = toutesLignes.filter((l) => l.IDPREFACTURES_ENTETES === id).sort((a, b) => (a.NUM_LIGNE ?? 0) - (b.NUM_LIGNE ?? 0));
    const saTva = details.filter((d) => d.IDPREFACTURES_ENTETES === id);
    const saFacture = factures.find((f) => f.IDPREFACTURES_ENTETES === id);
    setFiche(lue);
    setLignes(sesLignes);
    setTva(saTva);
    setFacture(saFacture);
    await controler(lue, saFacture, sesLignes, saTva);
  }

  /** Préfacture vierge (RADAffiche, l. 330-334) : type Manuel imposé, puis les feux. */
  function nouvelle() {
    const vierge: PrefacturesEntetes = { TYPE: TYPE_MANUEL };
    // À reprendre : DATE_PREFACTURE = gdate (l. 332), `gdate` n'est défini dans aucun document de l'espace.
    setFiche(vierge);
    setLignes([]);
    setTva([]);
    setFacture(undefined);
    setLigneChoisie(null);
    void controler(vierge, undefined, [], []);
  }

  useEffect(() => {
    const signaler = (cause: unknown) => setMessage(messageErreur(cause));
    apporteursPort.list().then(setApporteurs).catch(signaler);
    sitesPort.list().then(setSites).catch(signaler);
    modesPort.list().then(setModes).catch(signaler);
    if (modeOuverture(ouverture.mode) !== 'Création' && idOuverture !== undefined) charger(idOuverture).catch(signaler);
    else nouvelle();
  }, []);

  function chargerCodes() {
    if (codes !== null) return;
    setCodes([]);
    codesPort
      .list()
      .then(setCodes)
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
  }

  const changer = <K extends keyof PrefacturesEntetes>(nom: K, valeur: PrefacturesEntetes[K]) => setFiche((courante) => ({ ...courante, [nom]: valeur }));

  /** Choix dans une liste ou une case (controles_champs à la sélection, l. 953) : valeur appliquée, puis les feux sur la fiche à jour. */
  function changerEtControler<K extends keyof PrefacturesEntetes>(nom: K, valeur: PrefacturesEntetes[K]) {
    const suivante = { ...fiche, [nom]: valeur };
    setFiche(suivante);
    void controler(suivante, facture, lignes, tva);
  }

  /** Choix de l'apporteur dans la liste (sélection d'une ligne → controles_champs, l. 953). */
  function choisirApporteur(id: number | undefined) {
    const apporteur = apporteurs.find((a) => a.IDAPPORTEURS === id);
    const suivante = { ...fiche, IDAPPORTEURS: id, CODE_APPORTEUR: apporteur?.CODE_APPORTEUR, RAISON_SOCIALE: apporteur?.RAISON_SOCIALE };
    setFiche(suivante);
    void controler(suivante, facture, lignes, tva);
  }

  function saisirCodeApporteur(code: string) {
    const apporteur = apporteurs.find((a) => texte(a.CODE_APPORTEUR).toLowerCase() === code.trim().toLowerCase());
    setFiche((courante) => ({ ...courante, CODE_APPORTEUR: code, IDAPPORTEURS: apporteur?.IDAPPORTEURS, RAISON_SOCIALE: apporteur?.RAISON_SOCIALE }));
  }

  /** Préfacture recalculée par le serveur : en-tête (montants), lignes, éclaté TVA, puis feux. */
  async function appliquer(calcul: PrefactureCalculee) {
    const entete = { ...fiche, ...calcul.entete } as PrefacturesEntetes;
    setFiche(entete);
    setLignes(calcul.lignes);
    setTva(calcul.detailsTva);
    await controler(entete, facture, calcul.lignes, calcul.detailsTva);
  }

  /**
   * Calcule_Prefacture : lignes ajoutées, retirées ou réordonnées et TVA recalculées par le serveur, sans écriture.
   * Les feux sont relancés même si le calcul échoue (Affiche_Objet → controles_champs).
   */
  async function recalculer(nouvellesLignes: LigneCalculee[]) {
    setMessage('');
    setEnregistre('');
    try {
      await appliquer(await facturesPort.calculerPrefacture({ entete: { ...fiche }, lignes: nouvellesLignes }));
    } catch (cause) {
      setMessage(messageErreur(cause));
      await controler(fiche, facture, lignes, tva);
    }
  }

  function enlever() {
    if (ligneChoisie === null) return;
    setLigneChoisie(null);
    void recalculer(lignes.filter((_, rang) => rang !== ligneChoisie));
  }

  /** Monter la ligne sélectionnée / Descendre la ligne sélectionnée : la ligne choisie change de place, le serveur renumérote (Applique_Numero_Ligne). */
  function deplacer(sens: -1 | 1) {
    if (ligneChoisie === null) return;
    const cible = ligneChoisie + sens;
    if (cible < 0 || cible >= lignes.length) return;
    const suivantes = [...lignes];
    [suivantes[ligneChoisie], suivantes[cible]] = [suivantes[cible], suivantes[ligneChoisie]];
    setLigneChoisie(cible);
    void recalculer(suivantes);
  }

  function ouvrirChoixProduits() {
    setChoixProduits([]);
    if (produits.length > 0) return;
    produitsPort
      .list()
      .then(setProduits)
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
  }

  /** Ajouter_Ligne_Prefacture (l. 896-904) : seul le premier produit choisi est ajouté (ExtraitChaîne(…, 1, "|")), ligne calculée par le serveur. */
  function ajouterProduits() {
    const premier = (choixProduits ?? [])[0];
    setChoixProduits(null);
    if (premier === undefined) return;
    void recalculer([...lignes, { IDPRODUITS_PAIEMENT: produits[premier]?.IDPRODUITS_PAIEMENT }]);
  }

  /**
   * Valide_Prefacture (l. 1129-1140) par le serveur : [FR-R6] feux rouges en 400 (« Il y a des erreurs bloquantes. … »),
   * feux orange en 409 puis question et renvoi confirmé ; `suite` reçoit la préfacture enregistrée.
   */
  async function validerPrefacture(confirmeAvertissements: boolean, suite: (entete: PrefacturesEntetes) => void) {
    setMessage('');
    setEnregistre('');
    try {
      const issue = await facturesPort.enregistrerPrefacture({ entete: { ...fiche }, lignes, confirmeAvertissements });
      if (issue.statut === 'confirmation_requise') {
        setQuestion({ texte: issue.question, onOui: () => void validerPrefacture(true, suite) });
        return;
      }
      setEnregistre(ENREGISTRE);
      suite(issue.resultat.entete as PrefacturesEntetes);
    } catch (cause) {
      setMessage(messageErreur(cause));
    }
  }

  /** OK (Validation_Local → Valide_Prefacture), puis fermeture ; en consultation, fermeture seule. */
  function okF5() {
    if (lectureSeule) {
      setMessage('');
      setEnregistre('');
      fermer();
      return;
    }
    void validerPrefacture(false, (entete) => fermer(entete));
  }

  /** Edition préfacture (l. 2518-2520) : Valide_Prefacture, puis l'édition du document. */
  function editionPrefacture() {
    void validerPrefacture(false, (entete) => {
      setFiche((courante) => ({ ...courante, ...entete }));
      // À reprendre : Lance_Edition, édition du document hors du lot (DECISIONS.md l. 2323, DEC-16).
    });
  }

  /** Edition facture : Genere_Facture par le serveur ; avertissements confirmés puis renvoyés. */
  async function editionFacture(confirmeAvertissements: boolean) {
    setMessage('');
    setEnregistre('');
    if (fiche.IDPREFACTURES_ENTETES === undefined) return;
    try {
      const resultat = await facturesPort.generer(fiche.IDPREFACTURES_ENTETES, confirmeAvertissements);
      if (resultat.statut === 'avertissements_a_confirmer') {
        setQuestion({ texte: resultat.message, onOui: () => void editionFacture(true) });
        return;
      }
      setFacture(resultat.facture);
      setEnregistre(ENREGISTRE);
      await controler(fiche, resultat.facture, lignes, tva);
    } catch (cause) {
      setMessage(messageErreur(cause));
    }
  }

  function parcourir() {
    // Premier, Précédent, Suivant, Dernier : la fiche reste sur la préfacture affichée (classe de fiche absente de l'espace).
  }

  /** controles_champs sur la fiche courante (Actualiser, sortie d'un champ). */
  const actualiser = () => void controler(fiche, facture, lignes, tva);
  /** Détail des messages (Détail des messages) : dialogue commun, ouvert avec les feux de la fiche. */
  const detailDesMessages = () => ouvrir('detail-des-messages', { gestionFeux: { elements: controle?.feux ?? [] }, sTitreFenetre: 'Fiche préfacture' });
  const site = sites.find((s) => s.IDSITES_DISTILLERIES === fiche.IDSITES_DISTILLERIES);
  const villes = (codes ?? []).filter((code) => code.CodePostal === texte(fiche.CODEPOSTAL));
  // Sortie du champ → controles_champs (l. 953).
  const saisie = (nom: keyof PrefacturesEntetes) => ({
    value: texte(fiche[nom]),
    readOnly: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(nom, event.target.value as never),
    onBlur: actualiser,
  });

  return (
    <Dialogue titre="Fiche préfacture" onFermer={() => fermer()} actions={null}>
      <section className="stack" data-page="liste-des-prefactures-fiche" aria-labelledby="fpf-titre">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="fpf-titre">{fiche.NUM_PREFACTURE ? `Préfacture n° ${texte(fiche.NUM_PREFACTURE)} · ${texte(fiche.CAMPAGNE)}` : 'Nouvelle préfacture'}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            {[texte(fiche.RAISON_SOCIALE), texte(site?.LIBELLE), `${formatMontant(fiche.MONTANT_HT ?? 0)} HT`, `${formatMontant(fiche.MONTANT_TTC ?? 0)} TTC`, facturee ? `facture ${texte(facture?.NUM_FACTURE)}` : 'pas encore facturée']
              .filter((part) => part !== '')
              .join(' · ')}
          </CarteSousTitre>
        </Carte>
        <EtatControles controle={controle} onActualiser={actualiser} onDetail={detailDesMessages} />
        <Grille colonnes="principale">
          <Carte aria-labelledby="fpf-t-saisie">
            <CarteEnTete>
              <h3 className="card__title" id="fpf-t-saisie">
                Fiche préfacture
              </h3>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <Aide>Pour l'apporteur, saisissez le code ou choisissez dans la liste. Le numéro et la date de facture sont attribués à l'édition de la facture.</Aide>
            <GrilleFormulaire>
              <SectionFormulaire>Préfacture et facture</SectionFormulaire>
              <ChampSaisie id="fpf-num" libelle="N° préfacture" {...saisie('NUM_PREFACTURE')} />
              <ChampSaisie
                id="fpf-date"
                libelle="Date préfacture"
                type="date"
                readOnly={lectureSeule}
                value={texte(fiche.DATE_PREFACTURE).slice(0, 10)}
                onChange={(event) => changer('DATE_PREFACTURE', event.target.value)}
                onBlur={actualiser}
              />
              <ChampSaisie id="fpf-numfac" libelle="Numéro facture" readOnly placeholder="Pas encore facturée" value={texte(facture?.NUM_FACTURE)} />
              <ChampSaisie id="fpf-datefac" libelle="Date facture" type="date" readOnly value={texte(facture?.DATE_FACTURE).slice(0, 10)} />
              <ChampSaisie id="fpf-titre" libelle="Titre" pleineLargeur {...saisie('TITRE')} />
              <ChampListe
                id="fpf-site"
                libelle="Site d'apport"
                disabled={lectureSeule || facturee}
                value={texte(fiche.IDSITES_DISTILLERIES)}
                onChange={(event) => changerEtControler('IDSITES_DISTILLERIES', identifiant(event.target.value))}
                optionVide=""
                options={sites.map((s) => ({ valeur: String(s.IDSITES_DISTILLERIES), libelle: texte(s.LIBELLE) }))}
              />
              <Champ>
                <Libelle className="check" htmlFor="fpf-groupement">
                  <Case
                    id="fpf-groupement"
                    className={fiche.DESTINATION_GROUPEMENT ? 'switch' : 'switch switch--off'}
                    checked={fiche.DESTINATION_GROUPEMENT === true}
                    disabled={lectureSeule}
                    onChange={(event) => changerEtControler('DESTINATION_GROUPEMENT', event.target.checked)}
                  />{' '}
                  Destination groupement
                </Libelle>
              </Champ>
              <SectionFormulaire>Apporteur facturé</SectionFormulaire>
              <Champ pleineLargeur>
                <Libelle htmlFor="fpf-app-code">Apporteur</Libelle>
                <Ligne>
                  <Saisie
                    id="fpf-app-code"
                    aria-describedby="fpf-app-aide"
                    readOnly={lectureSeule || facturee}
                    value={texte(fiche.CODE_APPORTEUR)}
                    onChange={(event) => saisirCodeApporteur(event.target.value)}
                    onBlur={actualiser}
                  />
                  <Liste
                    aria-label="Apporteur : choix dans la liste"
                    disabled={lectureSeule || facturee}
                    value={texte(fiche.IDAPPORTEURS)}
                    onChange={(event) => choisirApporteur(identifiant(event.target.value))}
                  >
                    <option value=""></option>
                    {apporteurs.map((a) => (
                      <option key={a.IDAPPORTEURS} value={a.IDAPPORTEURS}>{`${texte(a.CODE_APPORTEUR)} · ${texte(a.RAISON_SOCIALE)}`}</option>
                    ))}
                  </Liste>
                </Ligne>
                <p className="hint" id="fpf-app-aide">
                  Code apporteur, ou choix dans la liste.
                </p>
              </Champ>
              <ChampSaisie id="fpf-nom" libelle="Nom" {...saisie('NOM')} />
              <ChampSaisie id="fpf-prenom" libelle="Prénom" {...saisie('PRENOM')} />
              <ChampSaisie id="fpf-adr1" libelle="Adresse" {...saisie('ADRESSE1')} />
              <ChampSaisie id="fpf-adr2" libelle="Complément d'adresse" {...saisie('ADRESSE2')} />
              <Champ pleineLargeur>
                <p className="label" id="fpf-cpville">
                  CP et ville
                </p>
                <Ligne>
                  {/* « CP et Ville » (BTN_Lien) : aucun traitement à l'origine. */}
                  <Bouton variante="fantome" taille="petit" aria-describedby="fpf-cpville" disabled={lectureSeule}>
                    <Icone nom="search" />
                    CP et ville
                  </Bouton>
                  <Saisie
                    aria-label="Code postal"
                    readOnly={lectureSeule}
                    value={texte(fiche.CODEPOSTAL)}
                    onFocus={chargerCodes}
                    onChange={(event) => changer('CODEPOSTAL', event.target.value)}
                    onBlur={actualiser}
                  />
                  <Liste aria-label="Ville" disabled={lectureSeule} value={texte(fiche.VILLE)} onFocus={chargerCodes} onChange={(event) => changerEtControler('VILLE', event.target.value)}>
                    <option value=""></option>
                    {fiche.VILLE && !villes.some((code) => code.Ville === fiche.VILLE) && <option value={fiche.VILLE}>{fiche.VILLE}</option>}
                    {villes.map((code) => (
                      <option key={code.IDZCODESPOSTAUX} value={code.Ville}>
                        {code.Ville}
                      </option>
                    ))}
                  </Liste>
                </Ligne>
              </Champ>
              <Champ>
                <Libelle className="check" htmlFor="fpf-assuj">
                  <Case
                    id="fpf-assuj"
                    className={fiche.ASSUJETTITVA ? 'switch' : 'switch switch--off'}
                    checked={fiche.ASSUJETTITVA === true}
                    disabled={lectureSeule || facturee}
                    onChange={(event) => changerEtControler('ASSUJETTITVA', event.target.checked)}
                  />{' '}
                  Assujetti à la TVA
                </Libelle>
              </Champ>
              <SectionFormulaire>Textes</SectionFormulaire>
              <ChampZoneTexte
                id="fpf-entete"
                libelle="En-tête"
                pleineLargeur
                readOnly={lectureSeule}
                value={texte(fiche.TEXTE_ENTETE)}
                onChange={(event) => changer('TEXTE_ENTETE', event.target.value)}
                onBlur={actualiser}
              />
              <ChampZoneTexte
                id="fpf-pied"
                libelle="Pied"
                pleineLargeur
                readOnly={lectureSeule}
                value={texte(fiche.TEXTE_PIED)}
                onChange={(event) => changer('TEXTE_PIED', event.target.value)}
                onBlur={actualiser}
              />
              <SectionFormulaire>Règlement</SectionFormulaire>
              <ChampSaisie
                id="fpf-datereg"
                libelle="Date règlement"
                type="date"
                readOnly={lectureSeule}
                value={texte(fiche.DATE_REGLEMENT).slice(0, 10)}
                onChange={(event) => changer('DATE_REGLEMENT', event.target.value)}
                onBlur={actualiser}
              />
              <ChampListe
                id="fpf-modereg"
                libelle="Mode règlement"
                disabled={lectureSeule}
                value={texte(fiche.IDMODE_REGLEMENT)}
                onChange={(event) => changerEtControler('IDMODE_REGLEMENT', identifiant(event.target.value))}
                optionVide=""
                options={modes.map((m) => ({ valeur: String(m.IDMODE_REGLEMENT), libelle: texte(m.LIBELLE) }))}
              />
            </GrilleFormulaire>
            <CartePied>
              {/* OK grisé tant qu'un feu rouge est allumé (controles_champs, l. 992). */}
              <Bouton variante="principal" aria-keyshortcuts="F5" disabled={controle?.etat === 'Rouge' && !lectureSeule} onClick={okF5}>
                <Icone nom="check" />
                OK (F5)
              </Bouton>
              <Bouton aria-keyshortcuts="Control+M" onClick={() => mode === 'Visu' && setMode('Modif')}>
                <Icone nom="edit" />
                Modifier (Ctrl+M)
              </Bouton>
              <Bouton
                aria-keyshortcuts="Insert"
                onClick={() => {
                  setMode('Création');
                  nouvelle();
                }}
              >
                <Icone nom="plus" />
                Nouveau (Ins.)
              </Bouton>
              <Espace />
              <MenuDeroulant libelle="Plus d'actions" open>
                {/* Edition préfacture : masquée sur une préfacture facturée (RADAffiche, l. 356-359). */}
                <Bouton hidden={facturee} onClick={editionPrefacture}>
                  <Icone nom="file" />
                  Edition préfacture
                </Bouton>
                <Bouton onClick={() => void editionFacture(false)} disabled={fiche.IDPREFACTURES_ENTETES === undefined}>
                  <Icone nom="file" />
                  Edition facture
                </Bouton>
                {/* À reprendre : Imprimer (RADImprime, l. 460-468), RADImprime_Local absent, texte sEnCoursDev absent de l'espace. */}
                <Bouton onClick={() => undefined}>
                  <Icone nom="print" />
                  Imprimer
                </Bouton>
              </MenuDeroulant>
              <Bouton onClick={() => fermer()}>
                <Icone nom="x" />
                Fermer
              </Bouton>
            </CartePied>
            <Message texte={message} ton="erreur" />
            <Message texte={message === '' ? enregistre : ''} ton="succes" />
          </Carte>
          <aside className="stack" aria-label="Montants de la préfacture">
            <Carte aria-labelledby="fpf-t-montants">
              <CarteEnTete>
                <h3 className="card__title" id="fpf-t-montants">
                  Montants
                </h3>
              </CarteEnTete>
              <ChampSaisie id="fpf-ht" libelle="Montant H.T" inputMode="decimal" readOnly value={formatNombre(fiche.MONTANT_HT ?? 0, 2)} aria-describedby="fpf-euros" />
              <ChampSaisie id="fpf-tva" libelle="Montant T.V.A" inputMode="decimal" readOnly value={formatNombre(fiche.MONTANT_TVA ?? 0, 2)} aria-describedby="fpf-euros" />
              <ChampSaisie id="fpf-ttc" libelle="Montant T.T.C" inputMode="decimal" readOnly value={formatNombre(fiche.MONTANT_TTC ?? 0, 2)} aria-describedby="fpf-euros" />
              <p className="hint" id="fpf-euros">
                En euros, calculés à partir des lignes.
              </p>
            </Carte>
            <Repli titre="Données techniques">
              <ChampSaisie id="fpf-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
            </Repli>
          </aside>
        </Grille>
        <LignesDeLaPrefacture
          lignes={lignes}
          numero={texte(fiche.NUM_PREFACTURE)}
          verrouillee={lectureSeule || facturee}
          choisie={ligneChoisie}
          onChoisir={setLigneChoisie}
          onAjouter={ouvrirChoixProduits}
          onEnlever={enlever}
          onDeplacer={deplacer}
        />
        {/* Actualiser la TVA (Btn_Actualise_TVA) : MaPrefacture:Calcule_Prefacture par le serveur, puis les feux. */}
        <VentilationTva tva={tva} onActualiser={() => void recalculer(lignes)} verrouillee={lectureSeule || facturee} />
      </section>
      {choixProduits && (
        <DialogueSelection
          ecran="liste-des-produits-de-paiement"
          titre="Liste des produits de paiement"
          colonnes={[
            { nom: 'CODE', libelle: 'Code' },
            { nom: 'LIBELLE', libelle: 'Libellé' },
          ]}
          lignes={produits.map((p) => ({ CODE: p.CODE, LIBELLE: p.LIBELLE }))}
          multiple
          selection={choixProduits}
          onSelection={setChoixProduits}
          onFermer={() => setChoixProduits(null)}
          actions={[
            { nom: 'annuler', libelle: 'Annuler', onClick: () => setChoixProduits(null) },
            { nom: 'ajouter', libelle: 'Sélectionner', principal: true, onClick: ajouterProduits },
          ]}
        />
      )}
      {question && (
        <QuestionOuiNon
          question={question.texte}
          onOui={() => {
            const suite = question.onOui;
            setQuestion(null);
            suite();
          }}
          onNon={() => setQuestion(null)}
        />
      )}
    </Dialogue>
  );
}
