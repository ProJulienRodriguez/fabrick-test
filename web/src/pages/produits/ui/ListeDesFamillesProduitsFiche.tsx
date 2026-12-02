import { useEffect, useState } from 'react';
import { famillesProduitsGateway, type FamillesProduits } from '../../../entities/familles-produits';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT,
  champsFamilleProduitManquants,
  idFamilleProduit,
  rangFamilleProduit,
  type ModeFamilleProduit,
} from '../model/liste-familles-produits';

/**
 * Fiche Famille de produit (dialogue `liste-des-familles-produits-fiche`, fenêtre d'origine Fiche Famille de produit sur
 * le modèle Modele_Fiche_Mere), lot L14 — Produits. Champs : « * Code : », « * Libellé : », identifiant et date de
 * dernière modification (lecture seule).
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité. À la fermeture, la liste est relue.
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, paramètres d'affichage [COM-R3] à [COM-R7]) :
 *   services du socle (DEC-13), pas faites par l'écran.
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - Code de la classe de fiche (premier, precedent, suivant, dernier, Validation_Creation_Cascade, Annulation) :
 *   absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte de la
 *   question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - RADImprime : le modèle affiche Variables.sEnCoursDev, texte absent des documents : rien n'est imprimé ni affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
];

interface Saisies {
  CODE_FAMILLE: string;
  LIBELLE: string;
}

const VIDE: Saisies = { CODE_FAMILLE: '', LIBELLE: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: FamillesProduits | undefined): Saisies {
  if (!fiche) return VIDE;
  return { CODE_FAMILLE: texte(fiche.CODE_FAMILLE), LIBELLE: texte(fiche.LIBELLE) };
}

function sousTitre(mode: ModeFamilleProduit, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeFamilleProduit;
  fiches: readonly FamillesProduits[];
}

function FicheFamilleProduit({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(famillesProduitsGateway);
  const [modeCourant, setModeCourant] = useState<ModeFamilleProduit>(mode);
  const [liste, setListe] = useState<readonly FamillesProduits[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly FamillesProduits[] = liste) {
    const borne = rangFamilleProduit(rang, parcourues.length);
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
  async function enregistrer(): Promise<FamillesProduits | undefined> {
    // Règle d'origine (Fiche Famille de produit.Controle_Fiche_Local, l. 16 et 17) : code et libellé obligatoires.
    if (champsFamilleProduitManquants(saisies.CODE_FAMILLE, saisies.LIBELLE)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_FAMILLE_PRODUIT, ton: 'erreur' });
      return undefined;
    }
    const corps: Record<string, unknown> = { CODE_FAMILLE: saisies.CODE_FAMILLE.trim(), LIBELLE: saisies.LIBELLE.trim() };
    const id = courante ? idFamilleProduit(courante) : undefined;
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

  const titre = courante ? `Famille de produit ${texte(courante.CODE_FAMILLE)}` : 'Nouvelle famille de produit';

  return (
    <section className="stack" data-page="liste-des-familles-produits-fiche" aria-labelledby="t-fiche-famille-produit">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-famille-produit">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-famille-produit">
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
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDFAMILLES_PRODUITS)} readOnly />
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

export default function ListeDesFamillesProduitsFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(famillesProduitsGateway);
  const mode: ModeFamilleProduit = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<FamillesProduits[] | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idFamilleProduit(ligne), ligne]));
        setFiches(mode === 'Création' ? [] : ids.map((id) => parId.get(id)).filter((ligne): ligne is FamillesProduits => ligne !== undefined));
      })
      .catch((cause: unknown) => {
        setErreur(cause instanceof Error ? cause.message : String(cause));
        if (mode === 'Création') setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="Fiche Famille de produit" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheFamilleProduit mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
