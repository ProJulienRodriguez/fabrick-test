import { useEffect, useState } from 'react';
import { racineComptableGateway, type RacineComptable } from '../../../entities/racine-comptable';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, formatDateHeure } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, champsObligatoiresManquantsRacine } from '../model/fiche';

/**
 * Fiche racine comptable (dialogue `liste-des-racines-comptables-fiche`, fenêtre d'origine Fiche racine comptable sur le
 * modèle Modele_Fiche_Mere), lot L8. Champs : « * Code : », « * Libellé : », « * Racine comptable : », identifiant et
 * date de mise à jour. Ouverte par la liste avec `{ mode, ids }` : les fiches sélectionnées sont relues par le port.
 *
 * Controle_Fiche_Local (docs/origine/fiche_racine_comptable.md l. 745-749) : code, libellé et racine comptable
 * obligatoires, message « Saisie de la fiche incorrecte. Les champs * sont obligatoires. » (contrôle tenu ici, comme
 * les autres fiches du lot ; il relève du serveur, DEC-26).
 *
 * Contrôles du modèle sans effet ici :
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche est lue par l'API.
 * À reprendre :
 * - RADImprime : n'affiche que Variables.sEnCoursDev, texte absent des documents : rien n'est affiché.
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, précédent, suivant, dernier, Annulation) : absent des documents ;
 *   le parcours se fait dans les fiches sélectionnées.
 */

type Mode = 'Création' | 'Modif' | 'Visu';
type Ton = 'info' | 'succes' | 'erreur';

interface Saisies {
  CODE: string;
  LIBELLE: string;
  RACINE_COMPTABLE: string;
}

const VIDE: Saisies = { CODE: '', LIBELLE: '', RACINE_COMPTABLE: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: RacineComptable | undefined): Saisies {
  if (!fiche) return VIDE;
  return { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE), RACINE_COMPTABLE: texte(fiche.RACINE_COMPTABLE) };
}

function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

function sousTitre(mode: Mode, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: Mode;
  fiches: readonly RacineComptable[];
}

function FicheRacineComptable({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(racineComptableGateway);
  const [modeCourant, setModeCourant] = useState<Mode>(mode);
  const [liste, setListe] = useState<readonly RacineComptable[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly RacineComptable[] = liste) {
    if (parcourues.length === 0) return;
    const borne = Math.min(Math.max(rang, 0), parcourues.length - 1);
    setPosition(borne);
    setSaisies(saisiesDe(parcourues[borne]));
    setModifie(false);
  }

  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    afficherFiche(rang);
  }

  function changer(nom: keyof Saisies, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  async function enregistrer(): Promise<RacineComptable | undefined> {
    const corps: RacineComptable = { CODE: saisies.CODE, LIBELLE: saisies.LIBELLE, RACINE_COMPTABLE: saisies.RACINE_COMPTABLE };
    if (champsObligatoiresManquantsRacine(corps).length > 0) {
      setAvis({ texte: MESSAGE_CHAMPS_OBLIGATOIRES, ton: 'erreur' });
      return undefined;
    }
    const id = courante?.IDRACINE_COMPTABLE;
    try {
      return id === undefined ? await port.create({ ...corps }) : await port.update(String(id), { ...corps });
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
      fermer();
      return;
    }
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setModeCourant('Modif');
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  async function nouveauIns() {
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(VIDE);
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Racine comptable ${texte(courante.CODE)} · ${texte(courante.LIBELLE)}` : 'Nouvelle racine comptable';

  return (
    <section className="stack" data-page="liste-des-racines-comptables-fiche" aria-labelledby="t-fiche-racine">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-racine">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-racine">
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
            <Saisie maxLength={20} value={saisies.CODE} disabled={!enSaisie} onChange={(event) => changer('CODE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Libellé :</Libelle>
            <Saisie maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Racine comptable :</Libelle>
            <Saisie maxLength={8} value={saisies.RACINE_COMPTABLE} disabled={!enSaisie} onChange={(event) => changer('RACINE_COMPTABLE', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDRACINE_COMPTABLE)} readOnly />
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
          <Bouton variante="fantome" onClick={() => setAvis(null)}>
            <Icone nom="print" />
            Imprimer
          </Bouton>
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
    </section>
  );
}

export default function ListeDesRacinesComptablesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(racineComptableGateway);
  const mode: Mode = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<RacineComptable[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [ligne.IDRACINE_COMPTABLE, ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is RacineComptable => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche racine comptable" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheRacineComptable mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
