import { useEffect, useState } from 'react';
import { sv8ProduitGateway } from '../../../entities/sv8-produit';
import { sv8ZoneViticoleProduitGateway } from '../../../entities/sv8-zone-viticole-produit';
import { zoneViticoleGateway, type ZoneViticole } from '../../../entities/zone-viticole';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CarteSousTitre,
  CarteTitre,
  Champ,
  Espace,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, QuestionOuiNon, formatDateHeure, type MessageDocumente, type OptionListe } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_ZONE,
  QUESTION_ENLEVER_PRODUIT,
  champsZoneManquants,
  idZone,
  produitsAEcrire,
  produitsDeLaZone,
  rangZone,
  type LigneProduitZone,
  type ModeZoneViticole,
} from '../model/liste-zones-viticoles';

/**
 * Fiche zone viticole (dialogue `liste-des-zones-viticoles-fiche`, fenêtre d'origine Fiche zone viticole sur le modèle
 * Modele_Fiche_Mere), lot L5 — Apporteurs. Champs : « * Code : » (ZONE_VITICOLE.CODE), « *Libellé : »
 * (ZONE_VITICOLE.LIBELLE), « Zone prodouane : » (ZONE_VITICOLE.IDZONEPRODOUANE), identifiant (FicheMere_LibelleIDAuto),
 * date de mise à jour (FicheMere_DateMaj) et la table « Produits SV8 de rattachement »
 * (Table_SV8_ZONE_VITICOLE_PRODUIT : Produit SV8, Zone viticole, Taux) ; docs/specs/fiche_zone_viticole.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité. À la fermeture, la liste est relue (Rafraichit_table_Liee).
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
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran ; le service ZONE_VITICOLE appartient au module
 *   imports-de-donnees (la base refuse déjà un code en double ou trop long).
 * - « Zone prodouane : » : valeurs de la table mémoire Tables_Memoires.tTab_ZoneViticoleProdouane (et libellé de
 *   Variables.sAucun) absentes des documents ; la fiche montre et saisit le code.
 * - Produits SV8 : SV8_ZONE_VITICOLE_PRODUIT (module referentiel) n'a qu'une lecture et une création dans l'API (clé
 *   composée, aucune modification ni suppression) : seules les lignes ajoutées dans la fiche sont écrites, à
 *   l'enregistrement ; les lignes déjà enregistrées sont affichées sans modification et « Enlever le produit » ne les
 *   retire pas tant que l'API ne le permet pas.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_ZONE, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
  { nature: 'Question', texte: QUESTION_ENLEVER_PRODUIT, contexte: 'Enlever le produit · la ligne n\'est retirée qu\'après « Oui »' },
];

interface Saisies {
  CODE: string;
  LIBELLE: string;
  IDZONEPRODOUANE: string;
}

const VIDE: Saisies = { CODE: '', LIBELLE: '', IDZONEPRODOUANE: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function saisiesDe(fiche: ZoneViticole | undefined): Saisies {
  return fiche
    ? { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE), IDZONEPRODOUANE: fiche.IDZONEPRODOUANE ? texte(fiche.IDZONEPRODOUANE) : '' }
    : VIDE;
}

function sousTitre(mode: ModeZoneViticole, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** Liste « Produit SV8 » (Combos.Charge_Combo_Sur_Table : SV8_PRODUIT.IDSV8_PRODUIT, libellé SV8_PRODUIT.LIBELLE, tri sur le libellé). */
function useProduitsSv8(signaler: (texte: string) => void): OptionListe[] {
  const port = useGateway(sv8ProduitGateway);
  const [options, setOptions] = useState<OptionListe[]>([]);
  useEffect(() => {
    port
      .list()
      .then((lignes) =>
        setOptions(
          lignes
            .map((ligne) => ({ valeur: texte(ligne.IDSV8_PRODUIT), libelle: texte(ligne.LIBELLE) }))
            .filter((option) => option.valeur !== '')
            .sort((a, b) => a.libelle.localeCompare(b.libelle, 'fr')),
        ),
      )
      .catch((cause: unknown) => signaler(messageErreur(cause)));
  }, []);
  return options;
}

interface PropsFiche {
  mode: ModeZoneViticole;
  fiches: readonly ZoneViticole[];
}

function FicheZone({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(zoneViticoleGateway);
  const portProduits = useGateway(sv8ZoneViticoleProduitGateway);
  const [modeCourant, setModeCourant] = useState<ModeZoneViticole>(mode);
  const [liste, setListe] = useState<readonly ZoneViticole[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [produits, setProduits] = useState<LigneProduitZone[]>([]);
  const [produitChoisi, setProduitChoisi] = useState<string | undefined>(undefined);
  const [questionEnlever, setQuestionEnlever] = useState(false);
  const [compteur, setCompteur] = useState(0);
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const signaler = (texteAvis: string, ton: Ton = 'erreur') => setAvis({ texte: texteAvis, ton });
  const optionsProduits = useProduitsSv8((texteErreur) => signaler(texteErreur));

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const idCourant = courante ? idZone(courante) : undefined;
  const enSaisie = modeCourant !== 'Visu';

  /** Origine (RADAffiche_Local) : produits SV8 de la zone affichée. */
  async function chargerProduits(zone: number | undefined) {
    setProduitChoisi(undefined);
    if (zone === undefined) {
      setProduits([]);
      return;
    }
    try {
      setProduits(produitsDeLaZone(await portProduits.list(), zone));
    } catch (cause) {
      signaler(messageErreur(cause));
    }
  }

  useEffect(() => {
    void chargerProduits(idCourant);
  }, [idCourant]);

  function afficherFiche(rang: number, parcourues: readonly ZoneViticole[] = liste) {
    const borne = rangZone(rang, parcourues.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesDe(parcourues[borne]));
    setModifie(false);
  }

  /** Premier, Precedent, Suivant, Dernier (gclFiche:premier…) : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    afficherFiche(rang);
  }

  function changer(nom: keyof Saisies, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /**
   * Origine (Ajouter_Selection) : une ligne est ajoutée à la table, rattachée à la zone affichée, et la liste
   * « Produit SV8 » de la ligne prend la main (ComboOuvre, RepriseSaisie).
   */
  function ajouterProduit() {
    if (!enSaisie) return;
    const cle = `ajout-${compteur}`;
    setCompteur((valeur) => valeur + 1);
    setProduits((lignes) => [...lignes, { cle, IDSV8_PRODUIT: '', TAUX: '', nouvelle: true }]);
    setProduitChoisi(cle);
    setModifie(true);
    window.setTimeout(() => document.getElementById(`fzv-produit-${cle}`)?.focus(), 0);
  }

  /** Origine (Supprimer_Selection) : sans ligne choisie (TableSelect < 1), rien ; sinon la question [APP2-R37]. */
  function enleverProduit() {
    if (!enSaisie || produitChoisi === undefined) return;
    setQuestionEnlever(true);
  }

  /**
   * Règle d'origine : [APP2-R37] OuiNon("Supprimer ce enregistrement ?") <> Oui → RETOUR (rien n'est retiré) ;
   * « Oui » : TableSupprime de la ligne choisie (voir l'en-tête pour les lignes déjà enregistrées).
   */
  function repondreEnlever(oui: boolean) {
    setQuestionEnlever(false);
    if (!oui) return;
    const choisie = produits.find((ligne) => ligne.cle === produitChoisi);
    if (!choisie?.nouvelle) return;
    setProduits((lignes) => lignes.filter((ligne) => ligne.cle !== produitChoisi));
    setProduitChoisi(undefined);
  }

  function changerProduit(cle: string, nom: 'IDSV8_PRODUIT' | 'TAUX', valeur: string) {
    setProduits((lignes) => lignes.map((ligne) => (ligne.cle === cle ? { ...ligne, [nom]: valeur } : ligne)));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) et des produits ajoutés ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<ZoneViticole | undefined> {
    // Règle d'origine (Fiche zone viticole.Controle_Fiche_Local, l. 751 et 752) : code et libellé obligatoires.
    if (champsZoneManquants(saisies.CODE, saisies.LIBELLE)) {
      signaler(CHAMPS_OBLIGATOIRES_ZONE);
      return undefined;
    }
    const corps = {
      CODE: saisies.CODE.trim(),
      LIBELLE: saisies.LIBELLE.trim(),
      IDZONEPRODOUANE: saisies.IDZONEPRODOUANE.trim() === '' ? 0 : Number(saisies.IDZONEPRODOUANE),
    };
    try {
      const ecrite = idCourant === undefined ? await port.create(corps) : await port.update(String(idCourant), corps);
      const zone = idZone(ecrite);
      if (zone !== undefined) {
        for (const ligne of produitsAEcrire(produits, zone)) await portProduits.create(ligne);
      }
      return ecrite;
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
    void chargerProduits(idZone(ecrite));
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!enSaisie) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(VIDE);
    setProduits([]);
    setProduitChoisi(undefined);
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Zone viticole ${texte(courante.CODE)}` : 'Nouvelle zone viticole';

  return (
    <section className="stack" data-page="liste-des-zones-viticoles-fiche" aria-labelledby="t-fiche-zone">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-zone">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-zone">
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
            <Libelle>* Code :</Libelle>
            <Saisie aria-required maxLength={20} value={saisies.CODE} disabled={!enSaisie} onChange={(event) => changer('CODE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>*Libellé :</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Zone prodouane :</Libelle>
            <Saisie inputMode="numeric" value={saisies.IDZONEPRODOUANE} disabled={!enSaisie} onChange={(event) => changer('IDZONEPRODOUANE', event.target.value.replace(/\D/g, ''))} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDZONE_VITICOLE)} readOnly />
          </Champ>
          <Champ>
            <Libelle>Dernière modification</Libelle>
            <Saisie value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
          </Champ>
        </Ligne>
      </Carte>
      <Carte aria-labelledby="t-produits-zone">
        <CarteEnTete>
          <CarteTitre id="t-produits-zone">Produits SV8 de rattachement</CarteTitre>
          <Badge>{`${produits.length} produit${produits.length > 1 ? 's' : ''}`}</Badge>
        </CarteEnTete>
        <BarreOutils>
          <Bouton taille="petit" disabled={!enSaisie} onClick={ajouterProduit}>
            <Icone nom="plus" />
            Ajouter un produit
          </Bouton>
          <Espace />
          <Bouton variante="danger" taille="petit" disabled={!enSaisie} onClick={enleverProduit}>
            <Icone nom="trash" />
            Enlever le produit
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>Produits SV8 de rattachement de la zone</caption>
            <thead>
              <tr>
                <th scope="col">Produit SV8</th>
                <th scope="col" className="table__num">
                  Zone viticole
                </th>
                <th scope="col" className="table__num">
                  Taux
                </th>
              </tr>
            </thead>
            <tbody>
              {produits.map((ligne, rang) => {
                const choisie = ligne.cle === produitChoisi;
                const modifiable = enSaisie && ligne.nouvelle;
                return (
                  <tr key={ligne.cle} className={choisie ? 'is-selected' : undefined} aria-selected={choisie} onClick={() => setProduitChoisi(ligne.cle)} onFocus={() => setProduitChoisi(ligne.cle)}>
                    <td>
                      <Liste
                        id={`fzv-produit-${ligne.cle}`}
                        aria-label={`Produit SV8, ligne ${rang + 1}`}
                        value={ligne.IDSV8_PRODUIT}
                        disabled={!modifiable}
                        onChange={(event) => changerProduit(ligne.cle, 'IDSV8_PRODUIT', event.target.value)}
                      >
                        <option value=""></option>
                        {optionsProduits.map((option) => (
                          <option key={option.valeur} value={option.valeur}>
                            {option.libelle}
                          </option>
                        ))}
                        {ligne.IDSV8_PRODUIT !== '' && !optionsProduits.some((option) => option.valeur === ligne.IDSV8_PRODUIT) && (
                          <option value={ligne.IDSV8_PRODUIT}>{ligne.IDSV8_PRODUIT}</option>
                        )}
                      </Liste>
                    </td>
                    <td className="table__num muted">{texte(idCourant)}</td>
                    <td className="table__num">
                      <Saisie
                        aria-label={`Taux, ligne ${rang + 1}`}
                        inputMode="decimal"
                        value={ligne.TAUX}
                        disabled={!modifiable}
                        onChange={(event) => changerProduit(ligne.cle, 'TAUX', event.target.value)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {produits.length === 0 && <Vide>Aucun produit SV8 rattaché à cette zone.</Vide>}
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
      {questionEnlever && <QuestionOuiNon question={QUESTION_ENLEVER_PRODUIT} danger onOui={() => repondreEnlever(true)} onNon={() => repondreEnlever(false)} />}
    </section>
  );
}

/** Valeurs reçues de la liste : mode d'ouverture et identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesZonesViticolesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(zoneViticoleGateway);
  const mode: ModeZoneViticole = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<ZoneViticole[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idZone(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is ZoneViticole => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche zone viticole" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheZone mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
