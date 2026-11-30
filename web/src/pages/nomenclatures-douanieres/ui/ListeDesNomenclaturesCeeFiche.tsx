import { useEffect, useState } from 'react';
import { nomenclatureCeeGateway, type NomenclatureCee } from '../../../entities/nomenclature-cee';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_NOMENCLATURE_CEE,
  codeNomenclatureManquant,
  idNomenclatureCee,
  rangNomenclatureCee,
  type ModeNomenclatureCee,
} from '../model/liste-nomenclatures-cee';

/**
 * Fiche nomenclature CEE (dialogue `liste-des-nomenclatures-cee-fiche`, fenêtre d'origine Fiche nomenclature CEE sur
 * le modèle Modele_Fiche_Mere), lot L6 — Nomenclatures douanières. Champs : « * Code : », « Libellé : »,
 * « Code stat régional : », identifiant et date de mise à jour (FicheMere_DateMaj).
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité. À la fermeture, la liste est relue (Set_Refresh_Sur_Focus).
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, SYS_CompteurJDB, paramètres d'affichage) : services
 *   du socle (DEC-13), pas faites par l'écran.
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation_Creation_Cascade,
 *   Annulation) : absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte de la
 *   question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (seul « * Code : » obligatoire) est fait par l'écran : le service NOMENCLATURE_CEE appartient
 *   au module referentiel (la base refuse déjà un code en double ou trop long).
 * - RADImprime : la fiche n'a pas d'impression propre ; rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_NOMENCLATURE_CEE, contexte: 'OK (F5), Nouveau (Ins.) · code vide' },
];

interface Saisies {
  CODE: string;
  LIBELLE: string;
  CODE_STAT_REGION: string;
}

const VIDE: Saisies = { CODE: '', LIBELLE: '', CODE_STAT_REGION: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: NomenclatureCee | undefined): Saisies {
  if (!fiche) return VIDE;
  return { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE), CODE_STAT_REGION: texte(fiche.CODE_STAT_REGION) };
}

/** Corps écrit : textes tels que saisis (sans espaces de bord). */
function corpsDe(saisies: Saisies): Record<string, unknown> {
  return { CODE: saisies.CODE.trim(), LIBELLE: saisies.LIBELLE.trim(), CODE_STAT_REGION: saisies.CODE_STAT_REGION.trim() };
}

function sousTitre(mode: ModeNomenclatureCee, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeNomenclatureCee;
  fiches: readonly NomenclatureCee[];
}

function FicheNomenclature({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(nomenclatureCeeGateway);
  const [modeCourant, setModeCourant] = useState<ModeNomenclatureCee>(mode);
  const [liste, setListe] = useState<readonly NomenclatureCee[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly NomenclatureCee[] = liste) {
    const borne = rangNomenclatureCee(rang, parcourues.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesDe(parcourues[borne]));
    setModifie(false);
  }

  /** Premier, Précédent, Suivant, Dernier : parcours des fiches transmises ; sans objet en création. */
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
  async function enregistrer(): Promise<NomenclatureCee | undefined> {
    // Règle d'origine (Fiche nomenclature CEE.Controle_Fiche_Local, l. 744) : code obligatoire ; message de
    // Controle_Champ_Obligatoire (procedures-3.md, l. 20), reprise de saisie.
    if (codeNomenclatureManquant(saisies.CODE)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_NOMENCLATURE_CEE, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idNomenclatureCee(courante) : undefined;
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

  const titre = courante ? `Nomenclature ${texte(courante.CODE)} · ${texte(courante.LIBELLE)}` : 'Nouvelle nomenclature CEE';

  return (
    <section className="stack" data-page="liste-des-nomenclatures-cee-fiche" aria-labelledby="t-fiche-nomenclature-cee">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-nomenclature-cee">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-nomenclature-cee">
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
            <Saisie aria-required maxLength={8} value={saisies.CODE} disabled={!enSaisie} onChange={(event) => changer('CODE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Libellé :</Libelle>
            <Saisie maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Code stat régional :</Libelle>
            <Saisie maxLength={4} value={saisies.CODE_STAT_REGION} disabled={!enSaisie} onChange={(event) => changer('CODE_STAT_REGION', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDNOMENCLATURE_CEE)} readOnly />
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

export default function ListeDesNomenclaturesCeeFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(nomenclatureCeeGateway);
  const mode: ModeNomenclatureCee = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<NomenclatureCee[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idNomenclatureCee(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is NomenclatureCee => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche nomenclature CEE" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheNomenclature mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
