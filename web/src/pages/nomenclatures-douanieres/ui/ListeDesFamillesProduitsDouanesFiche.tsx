import { useEffect, useState } from 'react';
import { famillesProduitsDouanesGateway, type FamillesProduitsDouanes } from '../../../entities/familles-produits-douanes';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_FAMILLE_DOUANE,
  champsFamilleDouaneManquants,
  idFamilleDouane,
  rangFamilleDouane,
  type ModeFamilleDouane,
} from '../model/liste-familles-produits-douanes';

/**
 * Fiche famille de produit douane (dialogue `liste-des-familles-produits-douanes-fiche`, fenêtre d'origine
 * Fiche famille de produit douane sur le modèle Modele_Fiche_Mere), lot L6 — Nomenclatures douanières. Champs :
 * « * Code : », « * Libellé : », « Ordre dans les éditions de régie : », identifiant (FicheMere_LibelleIDAuto) et
 * date de mise à jour (FicheMere_DateMaj) ; docs/specs/fiche_familles_produits_douanes.md.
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
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran : le service FAMILLES_PRODUITS_DOUANES appartient
 *   au module referentiel, qui le reprendra côté serveur (la base refuse déjà un code en double ou trop long).
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_FAMILLE_DOUANE, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
];

interface Saisies {
  CODE_FAMILLE: string;
  LIBELLE: string;
  ORDRE_REGIE: string;
}

const VIDE: Saisies = { CODE_FAMILLE: '', LIBELLE: '', ORDRE_REGIE: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: FamillesProduitsDouanes | undefined): Saisies {
  if (!fiche) return VIDE;
  return { CODE_FAMILLE: texte(fiche.CODE_FAMILLE), LIBELLE: texte(fiche.LIBELLE), ORDRE_REGIE: texte(fiche.ORDRE_REGIE) };
}

/** Corps écrit : textes tels que saisis (sans espaces de bord) ; ordre vide écrit 0 (valeur par défaut de la rubrique). */
function corpsDe(saisies: Saisies): Record<string, unknown> {
  const ordre = saisies.ORDRE_REGIE.trim();
  return {
    CODE_FAMILLE: saisies.CODE_FAMILLE.trim(),
    LIBELLE: saisies.LIBELLE.trim(),
    ORDRE_REGIE: ordre === '' ? 0 : Number(ordre),
  };
}

function sousTitre(mode: ModeFamilleDouane, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeFamilleDouane;
  fiches: readonly FamillesProduitsDouanes[];
}

function FicheFamille({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(famillesProduitsDouanesGateway);
  const [modeCourant, setModeCourant] = useState<ModeFamilleDouane>(mode);
  const [liste, setListe] = useState<readonly FamillesProduitsDouanes[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly FamillesProduitsDouanes[] = liste) {
    const borne = rangFamilleDouane(rang, parcourues.length);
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
  async function enregistrer(): Promise<FamillesProduitsDouanes | undefined> {
    // Règle d'origine (Fiche famille de produit douane.Controle_Fiche_Local, l. 16 et 17) : code et libellé
    // obligatoires ; message de Controle_Champ_Obligatoire (procedures-3.md, l. 20), reprise de saisie.
    if (champsFamilleDouaneManquants(saisies.CODE_FAMILLE, saisies.LIBELLE)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_FAMILLE_DOUANE, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idFamilleDouane(courante) : undefined;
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

  const titre = courante ? `Famille ${texte(courante.CODE_FAMILLE)} · ${texte(courante.LIBELLE)}` : 'Nouvelle famille de produit douane';

  return (
    <section className="stack" data-page="liste-des-familles-produits-douanes-fiche" aria-labelledby="t-fiche-famille-douane">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-famille-douane">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-famille-douane">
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
            <Saisie aria-required maxLength={20} value={saisies.CODE_FAMILLE} disabled={!enSaisie} onChange={(event) => changer('CODE_FAMILLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Libellé :</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Ordre dans les éditions de régie :</Libelle>
            <Saisie type="number" step={1} value={saisies.ORDRE_REGIE} disabled={!enSaisie} onChange={(event) => changer('ORDRE_REGIE', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDFAMILLES_PRODUITS_DOUANES)} readOnly />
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

export default function ListeDesFamillesProduitsDouanesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(famillesProduitsDouanesGateway);
  const mode: ModeFamilleDouane = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<FamillesProduitsDouanes[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idFamilleDouane(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is FamillesProduitsDouanes => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche famille de produit douane" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheFamille mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
