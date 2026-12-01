import { useEffect, useState } from 'react';
import { fournisseursGateway, type Fournisseurs } from '../../../entities/fournisseurs';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message } from '../../../shared/ui';
import {
  MESSAGE_CHAMPS_OBLIGATOIRES_FOURNISSEUR,
  champsObligatoiresManquantsFournisseur,
  idFournisseur,
  type ModeFournisseur,
} from '../model/liste-fournisseurs';
import { rangPays } from '../model/liste-pays';

/**
 * Fiche fournisseur (dialogue `liste-des-fournisseurs-fiche`, fenêtre d'origine Fiche fournisseur sur le modèle Modele_Fiche_Mere),
 * lot L7 — Tiers et pays. Source : docs/origine/fiche_fournisseurs.md. Même code que la fiche des courtiers.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` ; les fiches sont relues par le port de l'entité `fournisseurs`
 * (pas de lecture par identifiant dans le port). FOURNISSEURS appartient au module `referentiel` : l'écriture passe par
 * le CRUD générique (décision L7, partie provisoire côté interface).
 *
 * Règle d'origine : Controle_Fiche_Local : CODE_FOURNISSEUR et RAISON_SOCIALE obligatoires (Controle_Champ_Obligatoire_Unitaire) ;
 * message de la décision L7 : « Saisie de la fiche incorrecte. Les champs * sont obligatoires. ».
 *
 * Contrôles du modèle sans effet ici :
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - SC_CP_Ville (ville et code postal liés) : la ville et le code postal sont deux champs texte simples. Le contrôle
 *   d'origine dépend de la table ZCODESPOSTAUX, absente des entités du lot, et de la décision L6
 *   (bAutoriseVilleSansCP = faux). Aucun message n'est inventé ; le bouton « CP et Ville : » n'est pas repris.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte absent
 *   des documents ; la fiche change ou se ferme sans enregistrer.
 * - RADImprime : le modèle affiche Variables.sEnCoursDev, texte absent des documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

type Nom =
  | 'CODE_FOURNISSEUR'
  | 'RAISON_SOCIALE'
  | 'NOM'
  | 'PRENOM'
  | 'ADRESSE1'
  | 'ADRESSE2'
  | 'VILLE'
  | 'CODEPOSTAL'
  | 'TELEPHONE1'
  | 'TELEPHONE2'
  | 'TELEPHONEPORTABLEE'
  | 'TELECOPIEE'
  | 'ADRESSEEMAIL'
  | 'ADRESSESITE';

type Saisies = Record<Nom, string>;

/** Champs de la fiche, dans l'ordre d'origine, avec leur libellé. */
const CHAMPS: ReadonlyArray<{ nom: Nom; libelle: string }> = [
  { nom: 'CODE_FOURNISSEUR', libelle: '* Code :' },
  { nom: 'RAISON_SOCIALE', libelle: '* Raison sociale :' },
  { nom: 'NOM', libelle: 'Nom :' },
  { nom: 'PRENOM', libelle: 'Prénom :' },
  { nom: 'ADRESSE1', libelle: 'Adresse1 :' },
  { nom: 'ADRESSE2', libelle: 'Adresse 2' },
  { nom: 'VILLE', libelle: 'Ville' },
  { nom: 'CODEPOSTAL', libelle: 'Code postal' },
  { nom: 'TELEPHONE1', libelle: 'Téléphone 1 :' },
  { nom: 'TELEPHONE2', libelle: 'Téléphone 2 :' },
  { nom: 'TELEPHONEPORTABLEE', libelle: 'Téléphone Portable :' },
  { nom: 'TELECOPIEE', libelle: 'Télécopie :' },
  { nom: 'ADRESSEEMAIL', libelle: 'EMail :' },
  { nom: 'ADRESSESITE', libelle: 'Site internet :' },
];

const VIDE: Saisies = {
  CODE_FOURNISSEUR: '',
  RAISON_SOCIALE: '',
  NOM: '',
  PRENOM: '',
  ADRESSE1: '',
  ADRESSE2: '',
  VILLE: '',
  CODEPOSTAL: '',
  TELEPHONE1: '',
  TELEPHONE2: '',
  TELEPHONEPORTABLEE: '',
  TELECOPIEE: '',
  ADRESSEEMAIL: '',
  ADRESSESITE: '',
};

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: Fournisseurs | undefined): Saisies {
  const saisies = { ...VIDE };
  if (!fiche) return saisies;
  for (const nom of Object.keys(VIDE) as Nom[]) saisies[nom] = texte(fiche[nom]);
  return saisies;
}

function sousTitre(mode: ModeFournisseur, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeFournisseur;
  fiches: readonly Fournisseurs[];
}

function FicheFournisseur({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(fournisseursGateway);
  const [modeCourant, setModeCourant] = useState<ModeFournisseur>(mode);
  const [liste, setListe] = useState<readonly Fournisseurs[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? { ...VIDE } : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly Fournisseurs[] = liste) {
    const borne = rangPays(rang, parcourues.length);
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

  /** Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<Fournisseurs | undefined> {
    if (champsObligatoiresManquantsFournisseur(saisies).length > 0) {
      setAvis({ texte: MESSAGE_CHAMPS_OBLIGATOIRES_FOURNISSEUR, ton: 'erreur' });
      return undefined;
    }
    const corps: Record<string, string> = {};
    for (const nom of Object.keys(saisies) as Nom[]) corps[nom] = saisies[nom].trim();
    const id = courante ? idFournisseur(courante) : undefined;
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
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme.
      fermer();
      return;
    }
    // Origine (Validation, mode « Création ») : la fiche créée passe en modification.
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setModeCourant('Modif');
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies({ ...VIDE });
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Fournisseur ${texte(courante.CODE_FOURNISSEUR)} · ${texte(courante.RAISON_SOCIALE)}` : 'Nouveau fournisseur';

  return (
    <section className="stack" data-page="liste-des-fournisseurs-fiche" aria-labelledby="t-fiche-fournisseur">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-fournisseur">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-fournisseur">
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
          {CHAMPS.map(({ nom, libelle }) => (
            <Champ key={nom}>
              <Libelle>{libelle}</Libelle>
              <Saisie value={saisies[nom]} disabled={!enSaisie} onChange={(event) => changer(nom, event.target.value)} />
            </Champ>
          ))}
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDFOURNISSEURS)} readOnly />
          </Champ>
          <Champ>
            <Libelle>Dernière modification</Libelle>
            <Saisie value={texte(courante?.DATEHEURE_MODIFICATION)} readOnly />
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
          <Bouton onClick={() => fermer()}>
            <Icone nom="x" />
            Fermer
          </Bouton>
          <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void okF5()}>
            <Icone nom="check" />
            OK (F5)
          </Bouton>
        </Ligne>
      </Carte>
    </section>
  );
}

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesFournisseursFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(fournisseursGateway);
  const mode: ModeFournisseur = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<Fournisseurs[] | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const lecture = mode === 'Création' ? Promise.resolve<Fournisseurs[]>([]) : port.list();
    lecture
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idFournisseur(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is Fournisseurs => ligne !== undefined));
      })
      .catch((cause: unknown) => {
        setErreur(cause instanceof Error ? cause.message : String(cause));
        if (mode === 'Création') setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="Fiche fournisseur" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheFournisseur mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
