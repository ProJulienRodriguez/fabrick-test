import { useEffect, useState } from 'react';
import { typeApporteurGateway, type TypeApporteur } from '../../../entities/type-apporteur';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_TYPE_APPORTEUR,
  champsTypeApporteurManquants,
  idTypeApporteur,
  rangTypeApporteur,
  type ModeTypeApporteur,
} from '../model/liste-types-apporteurs';

/**
 * fiche type d'apporteur (dialogue `liste-des-types-d-apporteurs-fiche`, fenêtre d'origine fiche type d'apporteur sur le
 * modèle Modele_Fiche_Mere), lot L5 — Apporteurs. Champs : « * Code : » (TYPE_APPORTEUR.CODE), « * Libellé : »
 * (TYPE_APPORTEUR.LIBELLE), « * Type de traitement : » (TYPE_APPORTEUR.TYPE_TRAITEMENT), identifiant et date de mise à
 * jour (FicheMere_DateMaj) ; docs/specs/fiche_type_apporteur.md.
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
 * - « * Type de traitement : » est une combo chargée de Tables_Memoires.tTab_TypeTraitement (Combos.
 *   Charge_Combo_Sur_Table_Memoire) : ses valeurs et libellés sont absents des documents ; la valeur numérique
 *   enregistrée se saisit directement en attendant.
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation_Creation_Cascade,
 *   Annulation) : absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine (_vVerifModification) demande s'il faut appliquer les
 *   modifications : texte de la question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran ; le service TYPE_APPORTEUR appartient au module
 *   imports-de-donnees, qui le reprendra côté serveur (la base refuse déjà un code en double ou trop long).
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_TYPE_APPORTEUR, contexte: 'OK (F5), Nouveau (Ins.) · code, libellé ou type de traitement vide' },
];

interface Saisies {
  CODE: string;
  LIBELLE: string;
  TYPE_TRAITEMENT: string;
}

const VIDE: Saisies = { CODE: '', LIBELLE: '', TYPE_TRAITEMENT: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: TypeApporteur | undefined): Saisies {
  return fiche ? { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE), TYPE_TRAITEMENT: texte(fiche.TYPE_TRAITEMENT) } : VIDE;
}

function sousTitre(mode: ModeTypeApporteur, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeTypeApporteur;
  fiches: readonly TypeApporteur[];
}

function FicheTypeApporteur({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(typeApporteurGateway);
  const [modeCourant, setModeCourant] = useState<ModeTypeApporteur>(mode);
  const [liste, setListe] = useState<readonly TypeApporteur[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly TypeApporteur[] = liste) {
    const borne = rangTypeApporteur(rang, parcourues.length);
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

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<TypeApporteur | undefined> {
    // Règle d'origine (fiche type d'apporteur.Controle_Fiche_Local, l. 16 à 18) : code, libellé et type de traitement
    // obligatoires, reprise de saisie.
    if (champsTypeApporteurManquants(saisies.CODE, saisies.LIBELLE, saisies.TYPE_TRAITEMENT)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_TYPE_APPORTEUR, ton: 'erreur' });
      return undefined;
    }
    const corps = { CODE: saisies.CODE.trim(), LIBELLE: saisies.LIBELLE.trim(), TYPE_TRAITEMENT: Number(saisies.TYPE_TRAITEMENT) };
    const id = courante ? idTypeApporteur(courante) : undefined;
    try {
      return id === undefined ? await port.create(corps) : await port.update(String(id), corps);
    } catch (cause) {
      setAvis({ texte: cause instanceof Error ? cause.message : String(cause), ton: 'erreur' });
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
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(VIDE);
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Type d'apporteur ${texte(courante.CODE)}` : "Nouveau type d'apporteur";

  return (
    <section className="stack" data-page="liste-des-types-d-apporteurs-fiche" aria-labelledby="t-fiche-type-apporteur">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-type-apporteur">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-type-apporteur">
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
          <Champ>
            <Libelle>* Type de traitement :</Libelle>
            <Saisie
              aria-required
              type="number"
              step={1}
              value={saisies.TYPE_TRAITEMENT}
              disabled={!enSaisie}
              onChange={(event) => changer('TYPE_TRAITEMENT', event.target.value)}
            />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDTYPE_APPORTEUR)} readOnly />
          </Champ>
          <Champ>
            <Libelle>Dernière modification</Libelle>
            <Saisie value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
          </Champ>
        </Ligne>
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
      </Carte>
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

export default function ListeDesTypesDApporteursFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(typeApporteurGateway);
  const mode: ModeTypeApporteur = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<TypeApporteur[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idTypeApporteur(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is TypeApporteur => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="fiche type d'apporteur" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheTypeApporteur mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
