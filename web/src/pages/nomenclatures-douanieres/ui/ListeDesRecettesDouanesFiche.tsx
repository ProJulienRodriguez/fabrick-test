import { useEffect, useState } from 'react';
import { vitiRecettesDouanesGateway, type VitiRecettesDouanes } from '../../../entities/viti-recettes-douanes';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_RECETTE_DOUANE,
  champsRecetteManquants,
  idRecetteDouane,
  rangRecette,
  type ModeRecetteDouane,
} from '../model/liste-recettes-douanes';

/**
 * Fiche recette douanière (dialogue `liste-des-recettes-douanes-fiche`, fenêtre d'origine Fiche recette douanière
 * sur le modèle Modele_Fiche_Mere), lot L6 — Nomenclatures douanières. Champs : « * Code : », « * Libellé : »,
 * adresses, code postal, ville, téléphones, télécopie, e-mail, identifiant et date de mise à jour (FicheMere_DateMaj).
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité. À la fermeture, la liste est relue (Set_Refresh_Sur_Focus).
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, paramètres d'affichage [COM-R3] à [COM-R7]) :
 *   services du socle (DEC-13), pas faites par l'écran.
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation_Creation_Cascade,
 *   Annulation) : absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte de la
 *   question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran : le service appartient au module imports-de-donnees.
 * - Code postal et ville (Code postal, Ville) : saisie libre ; la liste des villes d'un code postal
 *   (ZCODESPOSTAUX) n'est pas reprise. Bouton « CP et Ville » (`Menu.Menu_CP()` d'origine) : sans effet, non affiché.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_RECETTE_DOUANE, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
];

type Nom =
  | 'CODE'
  | 'LIBELLE'
  | 'ADRESSE1'
  | 'ADRESSE2'
  | 'CODEPOSTAL'
  | 'VILLE'
  | 'TELEPHONE1'
  | 'TELEPHONE2'
  | 'TELEPHONEPORTABLE'
  | 'TELECOPIE'
  | 'ADRESSEEMAIL';

type Saisies = Record<Nom, string>;

const VIDE: Saisies = {
  CODE: '',
  LIBELLE: '',
  ADRESSE1: '',
  ADRESSE2: '',
  CODEPOSTAL: '',
  VILLE: '',
  TELEPHONE1: '',
  TELEPHONE2: '',
  TELEPHONEPORTABLE: '',
  TELECOPIE: '',
  ADRESSEEMAIL: '',
};

interface ChampDef {
  nom: Nom;
  libelle: string;
  max: number;
  requis?: boolean;
}

const CHAMPS: ChampDef[] = [
  { nom: 'CODE', libelle: '* Code :', max: 20, requis: true },
  { nom: 'LIBELLE', libelle: '* Libellé :', max: 50, requis: true },
  { nom: 'ADRESSE1', libelle: 'Adresse1 :', max: 100 },
  { nom: 'ADRESSE2', libelle: 'Adresse2 :', max: 100 },
  { nom: 'CODEPOSTAL', libelle: 'Code postal', max: 10 },
  { nom: 'VILLE', libelle: 'Ville', max: 50 },
  { nom: 'TELEPHONE1', libelle: 'Téléphone 1 :', max: 20 },
  { nom: 'TELEPHONE2', libelle: 'Téléphone 2 :', max: 20 },
  { nom: 'TELEPHONEPORTABLE', libelle: 'Téléphone Portable :', max: 20 },
  { nom: 'TELECOPIE', libelle: 'Télécopie :', max: 20 },
  { nom: 'ADRESSEEMAIL', libelle: 'EMail :', max: 80 },
];

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: VitiRecettesDouanes | undefined): Saisies {
  if (!fiche) return VIDE;
  return {
    CODE: texte(fiche.CODE),
    LIBELLE: texte(fiche.LIBELLE),
    ADRESSE1: texte(fiche.ADRESSE1),
    ADRESSE2: texte(fiche.ADRESSE2),
    CODEPOSTAL: texte(fiche.CODEPOSTAL),
    VILLE: texte(fiche.VILLE),
    TELEPHONE1: texte(fiche.TELEPHONE1),
    TELEPHONE2: texte(fiche.TELEPHONE2),
    TELEPHONEPORTABLE: texte(fiche.TELEPHONEPORTABLE),
    TELECOPIE: texte(fiche.TELECOPIE),
    ADRESSEEMAIL: texte(fiche.ADRESSEEMAIL),
  };
}

/** Corps écrit : textes tels que saisis (sans espaces de bord). */
function corpsDe(saisies: Saisies): Record<string, unknown> {
  const corps: Record<string, unknown> = {};
  for (const { nom } of CHAMPS) corps[nom] = saisies[nom].trim();
  return corps;
}

function sousTitre(mode: ModeRecetteDouane, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeRecetteDouane;
  fiches: readonly VitiRecettesDouanes[];
}

function FicheRecetteDouane({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(vitiRecettesDouanesGateway);
  const [modeCourant, setModeCourant] = useState<ModeRecetteDouane>(mode);
  const [liste, setListe] = useState<readonly VitiRecettesDouanes[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly VitiRecettesDouanes[] = liste) {
    const borne = rangRecette(rang, parcourues.length);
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

  function changer(nom: Nom, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<VitiRecettesDouanes | undefined> {
    // Règle d'origine (Controle_Fiche_Local, l. 16 et 17) : code et libellé obligatoires ; message de
    // Controle_Champ_Obligatoire (procedures-3.md), reprise de saisie.
    if (champsRecetteManquants(saisies.CODE, saisies.LIBELLE)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_RECETTE_DOUANE, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idRecetteDouane(courante) : undefined;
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

  const titre = courante ? `Recette douanière ${texte(courante.CODE)} · ${texte(courante.LIBELLE)}` : 'Nouvelle recette douanière';

  return (
    <section className="stack" data-page="liste-des-recettes-douanes-fiche" aria-labelledby="t-fiche-recette-douane">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-recette-douane">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-recette-douane">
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
          {CHAMPS.map((champ) => (
            <Champ key={champ.nom}>
              <Libelle>{champ.libelle}</Libelle>
              <Saisie
                aria-required={champ.requis}
                maxLength={champ.max}
                value={saisies[champ.nom]}
                disabled={!enSaisie}
                onChange={(event) => changer(champ.nom, event.target.value)}
              />
            </Champ>
          ))}
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDVITI_RECETTES_DOUANES)} readOnly />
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

export default function ListeDesRecettesDouanesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(vitiRecettesDouanesGateway);
  const mode: ModeRecetteDouane = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<VitiRecettesDouanes[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idRecetteDouane(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is VitiRecettesDouanes => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche recette douanière" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheRecetteDouane mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
