import { useEffect, useState } from 'react';
import { sv8ProduitGateway, type Sv8Produit } from '../../../entities/sv8-produit';
import { sv8ZoneViticoleProduitGateway } from '../../../entities/sv8-zone-viticole-produit';
import { zoneViticoleGateway } from '../../../entities/zone-viticole';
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
  CHAMPS_OBLIGATOIRES_PRODUIT,
  QUESTION_ENLEVER_ZONE,
  champsProduitManquants,
  idProduit,
  rangProduit,
  zonesAEcrire,
  zonesDuProduit,
  type LigneZoneProduit,
  type ModeProduitSv8,
} from '../model/liste-produits-sv8';

/**
 * Fiche produit SV8 (dialogue `liste-des-produits-sv8-fiche`, fenêtre d'origine Fiche produit SV8 sur le modèle
 * Modele_Fiche_Mere), lot L10 — Déclarations de récolte et SV8. Champs : « * Code : » (SV8_PRODUIT.CODE),
 * « * Libellé : » (SV8_PRODUIT.LIBELLE), identifiant (FicheMere_LibelleIDAuto), date de mise à jour
 * (FicheMere_DateMaj) et la table « Zones viticoles de rattachement » (Table_SV8_ZONE_VITICOLE_PRODUIT : produit SV8,
 * Zone viticole, Taux) ; docs/specs/fiche_sv8_produit.md, docs/origine/fiche_sv8_produit.md.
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
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran ; le service SV8_PRODUIT appartient au module
 *   referentiel (la base refuse déjà un code en double ou trop long : message de l'API affiché tel quel).
 * - Zones viticoles : SV8_ZONE_VITICOLE_PRODUIT (module referentiel) n'a qu'une lecture et une création dans l'API
 *   (clé composée, aucune modification ni suppression) : seules les lignes ajoutées dans la fiche sont écrites, à
 *   l'enregistrement ; les lignes déjà enregistrées sont affichées sans modification et « Enlever la zone » ne les
 *   retire pas tant que l'API ne le permet pas.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_PRODUIT, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
  { nature: 'Question', texte: QUESTION_ENLEVER_ZONE, contexte: 'Enlever la zone · la ligne n\'est retirée qu\'après « Oui »' },
];

interface Saisies {
  CODE: string;
  LIBELLE: string;
}

const VIDE: Saisies = { CODE: '', LIBELLE: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function saisiesDe(fiche: Sv8Produit | undefined): Saisies {
  return fiche ? { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE) } : VIDE;
}

function sousTitre(mode: ModeProduitSv8, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** Liste « Zone viticole » (Combos.Charge_Combo_Sur_Table : ZONE_VITICOLE.IDZONE_VITICOLE, libellé ZONE_VITICOLE.LIBELLE, tri sur le libellé). */
function useZonesViticoles(signaler: (texte: string) => void): OptionListe[] {
  const port = useGateway(zoneViticoleGateway);
  const [options, setOptions] = useState<OptionListe[]>([]);
  useEffect(() => {
    port
      .list()
      .then((lignes) =>
        setOptions(
          lignes
            .map((ligne) => ({ valeur: texte(ligne.IDZONE_VITICOLE), libelle: texte(ligne.LIBELLE) }))
            .filter((option) => option.valeur !== '')
            .sort((a, b) => a.libelle.localeCompare(b.libelle, 'fr')),
        ),
      )
      .catch((cause: unknown) => signaler(messageErreur(cause)));
  }, []);
  return options;
}

interface PropsFiche {
  mode: ModeProduitSv8;
  fiches: readonly Sv8Produit[];
}

function FicheProduitSv8({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(sv8ProduitGateway);
  const portZones = useGateway(sv8ZoneViticoleProduitGateway);
  const [modeCourant, setModeCourant] = useState<ModeProduitSv8>(mode);
  const [liste, setListe] = useState<readonly Sv8Produit[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [zones, setZones] = useState<LigneZoneProduit[]>([]);
  const [zoneChoisie, setZoneChoisie] = useState<string | undefined>(undefined);
  const [questionEnlever, setQuestionEnlever] = useState(false);
  const [compteur, setCompteur] = useState(0);
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const signaler = (texteAvis: string, ton: Ton = 'erreur') => setAvis({ texte: texteAvis, ton });
  const optionsZones = useZonesViticoles((texteErreur) => signaler(texteErreur));

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const idCourant = courante ? idProduit(courante) : undefined;
  const enSaisie = modeCourant !== 'Visu';

  /** Origine (RADAffiche_Local) : zones viticoles du produit affiché. */
  async function chargerZones(produit: number | undefined) {
    setZoneChoisie(undefined);
    if (produit === undefined) {
      setZones([]);
      return;
    }
    try {
      setZones(zonesDuProduit(await portZones.list(), produit));
    } catch (cause) {
      signaler(messageErreur(cause));
    }
  }

  useEffect(() => {
    void chargerZones(idCourant);
  }, [idCourant]);

  function afficherFiche(rang: number, parcourues: readonly Sv8Produit[] = liste) {
    const borne = rangProduit(rang, parcourues.length);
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
   * Origine (Ajouter_Selection) : une ligne est ajoutée à la table, rattachée au produit affiché
   * (IDSV8_PRODUIT = SV8_PRODUIT.IDSV8_PRODUIT), et la liste « Zone viticole » de la ligne prend la main (ComboOuvre,
   * RepriseSaisie) ; la ligne ajoutée devient la ligne choisie.
   */
  function ajouterZone() {
    if (!enSaisie) return;
    const cle = `ajout-${compteur}`;
    setCompteur((valeur) => valeur + 1);
    setZones((lignes) => [...lignes, { cle, IDZONE_VITICOLE: '', TAUX: '', nouvelle: true }]);
    setZoneChoisie(cle);
    setModifie(true);
    window.setTimeout(() => document.getElementById(`fsp-zone-${cle}`)?.focus(), 0);
  }

  /** Origine (Supprimer_Selection) : sans ligne choisie (TableSelect < 1), rien ; sinon la question [DEC-R58]. */
  function enleverZone() {
    if (!enSaisie || zoneChoisie === undefined) return;
    setQuestionEnlever(true);
  }

  /**
   * Règle d'origine : [DEC-R58] OuiNon("Supprimer ce enregistrement ?") <> Oui → RETOUR (rien n'est retiré) ;
   * « Oui » : TableSupprime de la ligne choisie (voir l'en-tête pour les lignes déjà enregistrées).
   */
  function repondreEnlever(oui: boolean) {
    setQuestionEnlever(false);
    if (!oui) return;
    const choisie = zones.find((ligne) => ligne.cle === zoneChoisie);
    if (!choisie?.nouvelle) return;
    setZones((lignes) => lignes.filter((ligne) => ligne.cle !== zoneChoisie));
    setZoneChoisie(undefined);
  }

  function changerZone(cle: string, nom: 'IDZONE_VITICOLE' | 'TAUX', valeur: string) {
    setZones((lignes) => lignes.map((ligne) => (ligne.cle === cle ? { ...ligne, [nom]: valeur } : ligne)));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) et des zones ajoutées ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<Sv8Produit | undefined> {
    // Règle d'origine (Fiche produit SV8.Controle_Fiche_Local, l. 752 et 753) : code et libellé obligatoires.
    if (champsProduitManquants(saisies.CODE, saisies.LIBELLE)) {
      signaler(CHAMPS_OBLIGATOIRES_PRODUIT);
      return undefined;
    }
    const corps = { CODE: saisies.CODE.trim(), LIBELLE: saisies.LIBELLE.trim() };
    try {
      const ecrite = idCourant === undefined ? await port.create(corps) : await port.update(String(idCourant), corps);
      const produit = idProduit(ecrite);
      if (produit !== undefined) {
        for (const ligne of zonesAEcrire(zones, produit)) await portZones.create(ligne);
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
    // Origine (Validation, mode « Création », bFermerApresCreation = Faux) : la fiche créée devient la sélection et
    // passe en modification.
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setModeCourant('Modif');
    void chargerZones(idProduit(ecrite));
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!enSaisie) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(VIDE);
    setZones([]);
    setZoneChoisie(undefined);
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Produit SV8 ${texte(courante.CODE)}` : 'Nouveau produit SV8';
  const codeAffiche = courante ? texte(courante.CODE) : saisies.CODE;

  return (
    <section className="stack" data-page="liste-des-produits-sv8-fiche" aria-labelledby="t-fiche-produit-sv8">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-produit-sv8">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-produit-sv8">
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
            <Libelle>* Libellé :</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDSV8_PRODUIT)} readOnly />
          </Champ>
          <Champ>
            <Libelle>Dernière modification</Libelle>
            <Saisie value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
          </Champ>
        </Ligne>
      </Carte>
      <Carte aria-labelledby="t-zones-produit-sv8">
        <CarteEnTete>
          <CarteTitre id="t-zones-produit-sv8">Zones viticoles de rattachement</CarteTitre>
          <Badge>{`${zones.length} zone${zones.length > 1 ? 's' : ''}`}</Badge>
        </CarteEnTete>
        <BarreOutils>
          <Bouton taille="petit" disabled={!enSaisie} onClick={ajouterZone}>
            <Icone nom="plus" />
            Ajouter une zone
          </Bouton>
          <Espace />
          <Bouton variante="danger" taille="petit" disabled={!enSaisie} onClick={enleverZone}>
            <Icone nom="trash" />
            Enlever la zone
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>Zones viticoles de rattachement du produit</caption>
            <thead>
              <tr>
                <th scope="col">Produit SV8</th>
                <th scope="col">Zone viticole</th>
                <th scope="col" className="table__num">
                  Taux
                </th>
              </tr>
            </thead>
            <tbody>
              {zones.map((ligne, rang) => {
                const choisie = ligne.cle === zoneChoisie;
                const modifiable = enSaisie && ligne.nouvelle;
                return (
                  <tr key={ligne.cle} className={choisie ? 'is-selected' : undefined} aria-selected={choisie} onClick={() => setZoneChoisie(ligne.cle)} onFocus={() => setZoneChoisie(ligne.cle)}>
                    <td className="muted">{codeAffiche}</td>
                    <td>
                      <Liste
                        id={`fsp-zone-${ligne.cle}`}
                        aria-label={`Zone viticole, ligne ${rang + 1}`}
                        value={ligne.IDZONE_VITICOLE}
                        disabled={!modifiable}
                        onChange={(event) => changerZone(ligne.cle, 'IDZONE_VITICOLE', event.target.value)}
                      >
                        <option value=""></option>
                        {optionsZones.map((option) => (
                          <option key={option.valeur} value={option.valeur}>
                            {option.libelle}
                          </option>
                        ))}
                        {ligne.IDZONE_VITICOLE !== '' && !optionsZones.some((option) => option.valeur === ligne.IDZONE_VITICOLE) && (
                          <option value={ligne.IDZONE_VITICOLE}>{ligne.IDZONE_VITICOLE}</option>
                        )}
                      </Liste>
                    </td>
                    <td className="table__num">
                      <Saisie
                        aria-label={`Taux, ligne ${rang + 1}`}
                        inputMode="decimal"
                        value={ligne.TAUX}
                        disabled={!modifiable}
                        onChange={(event) => changerZone(ligne.cle, 'TAUX', event.target.value)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {zones.length === 0 && <Vide>Aucune zone viticole rattachée à ce produit.</Vide>}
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
      {questionEnlever && <QuestionOuiNon question={QUESTION_ENLEVER_ZONE} danger onOui={() => repondreEnlever(true)} onNon={() => repondreEnlever(false)} />}
    </section>
  );
}

/** Valeurs reçues de la liste : mode d'ouverture et identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesProduitsSv8Fiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(sv8ProduitGateway);
  const mode: ModeProduitSv8 = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<Sv8Produit[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idProduit(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is Sv8Produit => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche produit SV8" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheProduitSv8 mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
