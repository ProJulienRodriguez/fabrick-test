import { useEffect, useState } from 'react';
import { typesDroitsGateway, type TypesDroits } from '../../../entities/types-droits';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_TYPE_DROIT,
  champsTypeDroitManquants,
  idTypeDroit,
  rangTypeDroit,
  type ModeTypeDroit,
} from '../model/liste-types-droits';

/**
 * Fiche type de droit (dialogue `liste-des-types-de-droits-fiche`, fenêtre d'origine Liste des types de droits sur le modèle
 * Modele_Fiche_Mere), lot L6 — Nomenclatures douanières. Champs : « * Code : », « * Libellé : », « Droit de
 * circulation », « Droit de sécurité sociale », identifiant (FicheMere_LibelleIDAuto) et date de mise à jour
 * (FicheMere_DateMaj) ; docs/specs/fiche_types_droits.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité. À la fermeture, la liste est relue (Set_Refresh_Sur_Focus).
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
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte de la
 *   question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran : le service TYPES_DROITS appartient au module
 *   referentiel, qui le reprendra côté serveur (la base refuse déjà un code en double ou trop long).
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_TYPE_DROIT, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
];

interface Saisies {
  CODE_TYPE_DROIT: string;
  LIBELLE: string;
  DROIT_CIRCULATION: string;
  DROIT_SECU: string;
}

const VIDE: Saisies = { CODE_TYPE_DROIT: '', LIBELLE: '', DROIT_CIRCULATION: '', DROIT_SECU: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: TypesDroits | undefined): Saisies {
  if (!fiche) return VIDE;
  return {
    CODE_TYPE_DROIT: texte(fiche.CODE_TYPE_DROIT),
    LIBELLE: texte(fiche.LIBELLE),
    DROIT_CIRCULATION: texte(fiche.DROIT_CIRCULATION),
    DROIT_SECU: texte(fiche.DROIT_SECU),
  };
}

/** Montant saisi : vide écrit 0 (valeur par défaut des rubriques DROIT_CIRCULATION et DROIT_SECU). */
function montant(valeur: string): number {
  const nettoye = valeur.trim().replace(',', '.');
  return nettoye === '' ? 0 : Number(nettoye);
}

/** Corps écrit : textes tels que saisis (sans espaces de bord), droits en nombres. */
function corpsDe(saisies: Saisies): Record<string, unknown> {
  return {
    CODE_TYPE_DROIT: saisies.CODE_TYPE_DROIT.trim(),
    LIBELLE: saisies.LIBELLE.trim(),
    DROIT_CIRCULATION: montant(saisies.DROIT_CIRCULATION),
    DROIT_SECU: montant(saisies.DROIT_SECU),
  };
}

function sousTitre(mode: ModeTypeDroit, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeTypeDroit;
  fiches: readonly TypesDroits[];
}

function FicheTypeDroit({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(typesDroitsGateway);
  const [modeCourant, setModeCourant] = useState<ModeTypeDroit>(mode);
  const [liste, setListe] = useState<readonly TypesDroits[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly TypesDroits[] = liste) {
    const borne = rangTypeDroit(rang, parcourues.length);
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
  async function enregistrer(): Promise<TypesDroits | undefined> {
    // Règle d'origine (Liste des types de droits.Controle_Fiche_Local, l. 16 et 17) : code et libellé obligatoires ; message
    // de Controle_Champ_Obligatoire (procedures-3.md, l. 20), reprise de saisie.
    if (champsTypeDroitManquants(saisies.CODE_TYPE_DROIT, saisies.LIBELLE)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_TYPE_DROIT, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idTypeDroit(courante) : undefined;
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

  const titre = courante ? `Type de droit ${texte(courante.CODE_TYPE_DROIT)} · ${texte(courante.LIBELLE)}` : 'Nouveau type de droit';

  return (
    <section className="stack" data-page="liste-des-types-de-droits-fiche" aria-labelledby="t-fiche-type-droit">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-type-droit">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-type-droit">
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
            <Saisie aria-required maxLength={20} value={saisies.CODE_TYPE_DROIT} disabled={!enSaisie} onChange={(event) => changer('CODE_TYPE_DROIT', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Libellé :</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Droit de circulation</Libelle>
            <Saisie inputMode="decimal" value={saisies.DROIT_CIRCULATION} disabled={!enSaisie} onChange={(event) => changer('DROIT_CIRCULATION', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Droit de sécurité sociale</Libelle>
            <Saisie inputMode="decimal" value={saisies.DROIT_SECU} disabled={!enSaisie} onChange={(event) => changer('DROIT_SECU', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDTYPES_DROITS)} readOnly />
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

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesTypesDeDroitsFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(typesDroitsGateway);
  const mode: ModeTypeDroit = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<TypesDroits[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idTypeDroit(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is TypesDroits => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche type de droit" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheTypeDroit mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
