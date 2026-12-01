import { useEffect, useState } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { societeGateway } from '../../../entities/societe';
import { sv8ProduitGateway, type Sv8Produit } from '../../../entities/sv8-produit';
import { sv8VolumeGateway, type Sv8Volume } from '../../../entities/sv8-volume';
import { sv8ZoneViticoleProduitGateway, type Sv8ZoneViticoleProduit } from '../../../entities/sv8-zone-viticole-produit';
import { zoneViticoleGateway } from '../../../entities/zone-viticole';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, campagneDeLaPremiereSociete, rangBorne, type ModeFiche } from '../model/liste-declarations';
import {
  alcoolALivrer,
  alcoolALivrerGrise,
  champsVolumeManquants,
  hectosTotauxVisible,
  idVolume,
  produitsDeLaZone,
  tauxDuCouple,
  valeurSaisie,
  type OptionVolume,
} from '../model/liste-volumes-sv8';

/**
 * Fiche volume SV8 (dialogue `liste-des-volumes-sv8-fiche`, fenêtre d'origine Fiche volume SV8 sur le modèle
 * Modele_Fiche_Mere), lot L10 — Déclarations de récolte et SV8. Champs : « * Campagne : », « * Apporteur : »
 * (APPORTEURS, libellé RAISON_SOCIALE), « * Zone viticole : » (ZONE_VITICOLE.LIBELLE), « * Produit : » (produits de la
 * zone), « Hectos : », « Taux : », « Alcool à livrer : », « Hectos totaux : » (apporteur partiel), identifiant
 * (FicheMere_LibelleIDAuto) et date de mise à jour (FicheMere_DateMaj) ; docs/specs/fiche_sv8_volume.md,
 * docs/origine/fiche_sv8_volume.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité. À la fermeture, la liste est relue (Rafraichit_table_Liee).
 *
 * Règles de la fiche (sans identifiant dans les documents) :
 * - RADAffiche_Local : en création, CAMPAGNE = Variables.nCampagneEnCours ; produits de la zone, taux de la fiche,
 *   Maj_Champs.
 * - Filtre_Combo_Produit_Sur_Zone (choix d'une zone) : produits de la zone, TAUX = 0, Maj_Champs.
 * - Recherche_Taux (choix d'un produit) : taux du couple zone × produit (SV8_ZONE_VITICOLE_PRODUIT), Maj_Champs.
 * - Maj_Champs (hectos, taux, hectos totaux, apporteur) : SI TAUX <> 0 → ALCLIV = Arrondi(HLPRO*TAUX, 2), grisé ;
 *   sinon grisé en consultation seulement ; HLTOTAUX visible si l'apporteur est partiel.
 * - Controle_Fiche_Local : campagne, apporteur, produit et zone obligatoires.
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, SYS_CompteurJDB, paramètres d'affichage [COM-R3] à
 *   [COM-R7]) : services du socle (DEC-13), pas faites par l'écran.
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation_Creation_Cascade,
 *   Annulation) : absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine (_vVerifModification) demande s'il faut appliquer les
 *   modifications : texte de la question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Le service SV8_VOLUME appartient au module dialogues-communs : le couple (campagne, apporteur, produit) unique est
 *   refusé par la base, message de l'API affiché tel quel.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_CHAMPS_OBLIGATOIRES, contexte: 'OK (F5), Nouveau (Ins.) · campagne, apporteur, produit ou zone viticole vide' },
];

interface Saisies {
  CAMPAGNE: string;
  IDAPPORTEURS: string;
  IDZONE_VITICOLE: string;
  IDSV8_PRODUIT: string;
  HLPRO: string;
  TAUX: string;
  ALCLIV: string;
  HLTOTAUX: string;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Maj_Champs : l'alcool à livrer recalculé quand le taux n'est pas nul, sinon la saisie gardée. */
function avecAlcool(saisies: Saisies): Saisies {
  const calcule = alcoolALivrer(valeurSaisie(saisies.HLPRO), valeurSaisie(saisies.TAUX));
  return calcule === undefined ? saisies : { ...saisies, ALCLIV: String(calcule) };
}

/** RADAffiche_Local : fiche affichée ; en création, la campagne en cours. */
function saisiesDe(fiche: Sv8Volume | undefined, campagneEnCours: number | undefined): Saisies {
  if (!fiche) {
    return { CAMPAGNE: texte(campagneEnCours), IDAPPORTEURS: '', IDZONE_VITICOLE: '', IDSV8_PRODUIT: '', HLPRO: '', TAUX: '0', ALCLIV: '', HLTOTAUX: '' };
  }
  return avecAlcool({
    CAMPAGNE: texte(fiche.CAMPAGNE),
    IDAPPORTEURS: texte(fiche.IDAPPORTEURS),
    IDZONE_VITICOLE: texte(fiche.IDZONE_VITICOLE),
    IDSV8_PRODUIT: texte(fiche.IDSV8_PRODUIT),
    HLPRO: texte(fiche.HLPRO),
    TAUX: texte(fiche.TAUX),
    ALCLIV: texte(fiche.ALCLIV),
    HLTOTAUX: texte(fiche.HLTOTAUX),
  });
}

function sousTitre(mode: ModeFiche, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

function identifiant(saisie: string): number | undefined {
  const valeur = valeurSaisie(saisie);
  return valeur > 0 ? valeur : undefined;
}

/** Données des listes de la fiche : apporteurs, zones viticoles, produits SV8 et liens zone × produit. */
interface Referentiels {
  apporteurs: Apporteurs[];
  optionsApporteurs: OptionVolume[];
  optionsZones: OptionVolume[];
  produits: Sv8Produit[];
  liens: Sv8ZoneViticoleProduit[];
}

const REFERENTIELS_VIDES: Referentiels = { apporteurs: [], optionsApporteurs: [], optionsZones: [], produits: [], liens: [] };

function parLibelle(a: OptionVolume, b: OptionVolume): number {
  return a.libelle.localeCompare(b.libelle, 'fr');
}

/**
 * Déclarations globales : Charge_Combo_Sur_Table(IDAPPORTEURS, APPORTEURS, IDAPPORTEURS, RAISON_SOCIALE, *, tri
 * RAISON_SOCIALE) et Charge_Combo_Sur_Table(IDZONE_VITICOLE, ZONE_VITICOLE, IDZONE_VITICOLE, LIBELLE, *, tri LIBELLE) ;
 * SV8_PRODUIT et SV8_ZONE_VITICOLE_PRODUIT pour Filtre_Combo_Produit_Sur_Zone et Recherche_Taux.
 */
function useReferentiels(signaler: (texte: string) => void): Referentiels {
  const portApporteurs = useGateway(apporteursGateway);
  const portZones = useGateway(zoneViticoleGateway);
  const portProduits = useGateway(sv8ProduitGateway);
  const portLiens = useGateway(sv8ZoneViticoleProduitGateway);
  const [referentiels, setReferentiels] = useState<Referentiels>(REFERENTIELS_VIDES);
  useEffect(() => {
    Promise.all([portApporteurs.list(), portZones.list(), portProduits.list(), portLiens.list()])
      .then(([apporteurs, zones, produits, liens]) =>
        setReferentiels({
          apporteurs,
          optionsApporteurs: apporteurs
            .map((ligne) => ({ valeur: texte(ligne.IDAPPORTEURS), libelle: texte(ligne.RAISON_SOCIALE) }))
            .filter((option) => option.valeur !== '')
            .sort(parLibelle),
          optionsZones: zones
            .map((ligne) => ({ valeur: texte(ligne.IDZONE_VITICOLE), libelle: texte(ligne.LIBELLE) }))
            .filter((option) => option.valeur !== '')
            .sort(parLibelle),
          produits,
          liens,
        }),
      )
      .catch((cause: unknown) => signaler(messageErreur(cause)));
  }, []);
  return referentiels;
}

interface PropsOptions {
  options: readonly OptionVolume[];
  valeur: string;
}

/** Options d'une liste, plus la valeur enregistrée si elle n'y figure pas (elle reste visible). */
function Options({ options, valeur }: Readonly<PropsOptions>) {
  return (
    <>
      <option value=""></option>
      {options.map((option) => (
        <option key={option.valeur} value={option.valeur}>
          {option.libelle}
        </option>
      ))}
      {valeur !== '' && !options.some((option) => option.valeur === valeur) && <option value={valeur}>{valeur}</option>}
    </>
  );
}

interface PropsFiche {
  mode: ModeFiche;
  fiches: readonly Sv8Volume[];
  campagneEnCours: number | undefined;
}

function FicheVolume({ mode, fiches, campagneEnCours }: Readonly<PropsFiche>) {
  const port = useGateway(sv8VolumeGateway);
  const [modeCourant, setModeCourant] = useState<ModeFiche>(mode);
  const [liste, setListe] = useState<readonly Sv8Volume[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => saisiesDe(mode === 'Création' ? undefined : fiches[0], campagneEnCours));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const signaler = (texteAvis: string, ton: Ton = 'erreur') => setAvis({ texte: texteAvis, ton });
  const referentiels = useReferentiels((texteErreur) => signaler(texteErreur));

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const idCourant = courante ? idVolume(courante) : undefined;
  const enSaisie = modeCourant !== 'Visu';
  const optionsProduits = produitsDeLaZone(referentiels.liens, referentiels.produits, identifiant(saisies.IDZONE_VITICOLE));
  const apporteur = referentiels.apporteurs.find((ligne) => texte(ligne.IDAPPORTEURS) === saisies.IDAPPORTEURS && saisies.IDAPPORTEURS !== '');
  const alcoolGrise = alcoolALivrerGrise(valeurSaisie(saisies.TAUX), modeCourant);

  function afficherFiche(rang: number, parcourues: readonly Sv8Volume[] = liste) {
    const borne = rangBorne(rang, parcourues.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesDe(parcourues[borne], campagneEnCours));
    setModifie(false);
  }

  /** Premier, Precedent, Suivant, Dernier (gclFiche:premier…) : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    afficherFiche(rang);
  }

  /** Saisie d'un champ ; hectos, taux et hectos totaux : Maj_Champs (À chaque modification). */
  function changer(nom: keyof Saisies, valeur: string) {
    setSaisies((actuelles) => {
      const suivantes = { ...actuelles, [nom]: valeur };
      return nom === 'HLPRO' || nom === 'TAUX' || nom === 'HLTOTAUX' ? avecAlcool(suivantes) : suivantes;
    });
    setModifie(true);
  }

  /** IDZONE_VITICOLE (Sélection d'une ligne) → Filtre_Combo_Produit_Sur_Zone : liste des produits refaite, TAUX = 0. */
  function changerZone(valeur: string) {
    setSaisies((actuelles) => avecAlcool({ ...actuelles, IDZONE_VITICOLE: valeur, IDSV8_PRODUIT: '', TAUX: '0' }));
    setModifie(true);
  }

  /** IDSV8_PRODUIT (Sélection d'une ligne) → Recherche_Taux : taux du couple zone × produit s'il existe, Maj_Champs. */
  function changerProduit(valeur: string) {
    setSaisies((actuelles) => {
      const taux = tauxDuCouple(referentiels.liens, identifiant(actuelles.IDZONE_VITICOLE), identifiant(valeur));
      const suivantes = { ...actuelles, IDSV8_PRODUIT: valeur, ...(taux === undefined ? {} : { TAUX: String(taux) }) };
      return avecAlcool(suivantes);
    });
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<Sv8Volume | undefined> {
    // Origine (Fiche volume SV8.Controle_Fiche_Local, l. 16 à 19) : campagne, apporteur, produit et zone obligatoires.
    if (champsVolumeManquants(saisies.CAMPAGNE, saisies.IDAPPORTEURS, saisies.IDSV8_PRODUIT, saisies.IDZONE_VITICOLE)) {
      signaler(MESSAGE_CHAMPS_OBLIGATOIRES);
      return undefined;
    }
    const corps = {
      CAMPAGNE: valeurSaisie(saisies.CAMPAGNE),
      IDAPPORTEURS: valeurSaisie(saisies.IDAPPORTEURS),
      IDSV8_PRODUIT: valeurSaisie(saisies.IDSV8_PRODUIT),
      IDZONE_VITICOLE: valeurSaisie(saisies.IDZONE_VITICOLE),
      HLPRO: valeurSaisie(saisies.HLPRO),
      TAUX: valeurSaisie(saisies.TAUX),
      ALCLIV: valeurSaisie(saisies.ALCLIV),
      HLTOTAUX: valeurSaisie(saisies.HLTOTAUX),
    };
    try {
      return idCourant === undefined ? await port.create(corps) : await port.update(String(idCourant), corps);
    } catch (cause) {
      signaler(messageErreur(cause));
      return undefined;
    }
  }

  async function okF5() {
    if (!enSaisie) return;
    const ecrite = await enregistrer();
    if (!ecrite) return;
    if (modeCourant === 'Modif') {
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme (Terminaison).
      fermer();
      return;
    }
    // Origine (Validation, mode « Création ») : la fiche créée devient la sélection et passe en modification.
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setModeCourant('Modif');
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!enSaisie) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(saisiesDe(undefined, campagneEnCours));
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Volume SV8 n° ${texte(courante.IDSV8_VOLUME)}` : 'Nouveau volume SV8';

  return (
    <section className="stack" data-page="liste-des-volumes-sv8-fiche" aria-labelledby="t-fiche-volume-sv8">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-volume-sv8">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-volume-sv8">
        <CarteEnTete>
          <Espace />
          <GroupeBoutons role="group" aria-label="Parcourir les fiches">
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(0)}>
              <Icone nom="up" />
              Premier
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position - 1)}>
              <Icone nom="up" />
              Précédent
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position + 1)}>
              <Icone nom="down" />
              Suivant
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(liste.length - 1)}>
              <Icone nom="down" />
              Dernier
            </Bouton>
          </GroupeBoutons>
        </CarteEnTete>
        <Ligne>
          <Champ>
            <Libelle>* Campagne :</Libelle>
            <Saisie aria-required inputMode="numeric" value={saisies.CAMPAGNE} disabled={!enSaisie} onChange={(event) => changer('CAMPAGNE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Apporteur :</Libelle>
            <Liste aria-required value={saisies.IDAPPORTEURS} disabled={!enSaisie} onChange={(event) => changer('IDAPPORTEURS', event.target.value)}>
              <Options options={referentiels.optionsApporteurs} valeur={saisies.IDAPPORTEURS} />
            </Liste>
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>* Zone viticole :</Libelle>
            <Liste aria-required value={saisies.IDZONE_VITICOLE} disabled={!enSaisie} onChange={(event) => changerZone(event.target.value)}>
              <Options options={referentiels.optionsZones} valeur={saisies.IDZONE_VITICOLE} />
            </Liste>
          </Champ>
          <Champ>
            <Libelle>* Produit :</Libelle>
            <Liste aria-required value={saisies.IDSV8_PRODUIT} disabled={!enSaisie} onChange={(event) => changerProduit(event.target.value)}>
              <Options options={optionsProduits} valeur={saisies.IDSV8_PRODUIT} />
            </Liste>
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Hectos :</Libelle>
            <Saisie inputMode="decimal" value={saisies.HLPRO} disabled={!enSaisie} onChange={(event) => changer('HLPRO', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Taux :</Libelle>
            <Saisie inputMode="decimal" value={saisies.TAUX} disabled={!enSaisie} onChange={(event) => changer('TAUX', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Alcool à livrer :</Libelle>
            <Saisie inputMode="decimal" value={saisies.ALCLIV} disabled={alcoolGrise} onChange={(event) => changer('ALCLIV', event.target.value)} />
          </Champ>
          {hectosTotauxVisible(apporteur) && (
            <Champ>
              <Libelle>Hectos totaux :</Libelle>
              <Saisie inputMode="decimal" value={saisies.HLTOTAUX} disabled={!enSaisie} onChange={(event) => changer('HLTOTAUX', event.target.value)} />
            </Champ>
          )}
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDSV8_VOLUME)} readOnly />
          </Champ>
          <Champ>
            <Libelle>Dernière modification</Libelle>
            <Saisie value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
          </Champ>
        </Ligne>
      </Carte>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Ligne>
        <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
          <Icone nom="edit" />
          Modifier (Ctrl+M)
        </Bouton>
        <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
          <Icone nom="plus" />
          Nouveau (Ins.)
        </Bouton>
        <Espace />
        {/* Origine (RADImprime) : voir l'en-tête, rien à imprimer pour cette fiche. */}
        <Bouton variante="fantome" onClick={() => setAvis(null)}>
          <Icone nom="print" />
          Imprimer
        </Bouton>
        {/* Origine (Annulation → Terminaison) : la fiche se ferme ; voir l'en-tête pour la question non reprise. */}
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
        <Bouton variante="principal" aria-keyshortcuts="F5" disabled={!enSaisie} onClick={() => void okF5()}>
          <Icone nom="check" />
          OK (F5)
        </Bouton>
      </Ligne>
      <MessagesEcran titre="Messages de la fiche" messages={MESSAGES} />
    </section>
  );
}

/** Valeurs reçues de la liste : mode d'ouverture et identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesVolumesSv8Fiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(sv8VolumeGateway);
  const portSocietes = useGateway(societeGateway);
  const mode: ModeFiche = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<Sv8Volume[] | null>(null);
  /** Variables.nCampagneEnCours : campagne de la première société (HLitPremier(SOCIETE)). */
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const campagne = portSocietes
      .list()
      .then((societes) => setCampagneEnCours(campagneDeLaPremiereSociete(societes)))
      .catch(() => setCampagneEnCours(undefined));
    const lues: Promise<Sv8Volume[]> =
      mode === 'Création'
        ? Promise.resolve([])
        : port.list().then((lignes) => {
            const parId = new Map(lignes.map((ligne) => [idVolume(ligne), ligne]));
            return ids.map((id) => parId.get(id)).filter((ligne): ligne is Sv8Volume => ligne !== undefined);
          });
    Promise.all([lues, campagne])
      .then(([trouvees]) => setFiches(trouvees))
      .catch((cause: unknown) => {
        setErreur(messageErreur(cause));
        setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="Fiche volume SV8" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheVolume mode={mode} fiches={fiches} campagneEnCours={campagneEnCours} />}
    </Dialogue>
  );
}
