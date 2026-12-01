import { useEffect, useState } from 'react';
import { paysGateway, type Pays } from '../../../entities/pays';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message } from '../../../shared/ui';
import { idPays, rangPays, type ModePays } from '../model/liste-pays';

/**
 * Fiche PAYS (dialogue `pays-liste-et-fiche-fiche`, fenêtre d'origine Fiche PAYS sur le modèle Modele_Fiche_Mere),
 * lot L7 — Tiers et pays. Champs : « Code : », « Libelle : », « Code ISO : », identifiant et date de mise à jour
 * (FicheMere_DateMaj ; la table PAYS n'a pas de colonne de date : champ vide). Source : docs/origine/fiche_pays.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : mode d'ouverture et fiches sélectionnées, relues par le
 * port de l'entité. Fiche PAYS n'a pas de Controle_Fiche_Local : aucun champ obligatoire contrôlé par l'écran ; les
 * refus de l'API (libellé en double…) s'affichent dans `.message`.
 *
 * Contrôles du modèle sans effet ici :
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - Code de la classe du modèle de fiche (premier, precedent, suivant, dernier, Validation_Creation_Cascade,
 *   Annulation) : le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte absent
 *   des documents ; la fiche change ou se ferme sans enregistrer.
 * - RADImprime : le modèle affiche Variables.sEnCoursDev, texte absent des documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

interface Saisies {
  Code: string;
  Libelle: string;
  CodeISO: string;
}

const VIDE: Saisies = { Code: '', Libelle: '', CodeISO: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: Pays | undefined): Saisies {
  if (!fiche) return VIDE;
  return { Code: texte(fiche.Code), Libelle: texte(fiche.Libelle), CodeISO: texte(fiche.CodeISO) };
}

function sousTitre(mode: ModePays, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModePays;
  fiches: readonly Pays[];
}

function FichePays({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(paysGateway);
  const [modeCourant, setModeCourant] = useState<ModePays>(mode);
  const [liste, setListe] = useState<readonly Pays[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly Pays[] = liste) {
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

  function changer(nom: keyof Saisies, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /** Validation : écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<Pays | undefined> {
    const corps = { Code: saisies.Code.trim(), Libelle: saisies.Libelle.trim(), CodeISO: saisies.CodeISO.trim() };
    const id = courante ? idPays(courante) : undefined;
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
    setSaisies(VIDE);
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Pays ${texte(courante.Code)} · ${texte(courante.Libelle)}` : 'Nouveau pays';

  return (
    <section className="stack" data-page="pays-liste-et-fiche-fiche" aria-labelledby="t-fiche-pays">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-pays">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-pays">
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
            <Libelle>Code :</Libelle>
            <Saisie maxLength={3} value={saisies.Code} disabled={!enSaisie} onChange={(event) => changer('Code', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Libelle :</Libelle>
            <Saisie maxLength={32} value={saisies.Libelle} disabled={!enSaisie} onChange={(event) => changer('Libelle', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Code ISO :</Libelle>
            <Saisie maxLength={2} value={saisies.CodeISO} disabled={!enSaisie} onChange={(event) => changer('CodeISO', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDPAYS)} readOnly />
          </Champ>
          <Champ>
            <Libelle>Dernière modification</Libelle>
            <Saisie value="" readOnly />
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

export default function PaysListeEtFicheFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(paysGateway);
  const mode: ModePays = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<Pays[] | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    (mode === 'Création' ? Promise.resolve<Pays[]>([]) : port.list())
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idPays(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is Pays => ligne !== undefined));
      })
      .catch((cause: unknown) => {
        setErreur(cause instanceof Error ? cause.message : String(cause));
        if (mode === 'Création') setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="Fiche PAYS" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FichePays mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
