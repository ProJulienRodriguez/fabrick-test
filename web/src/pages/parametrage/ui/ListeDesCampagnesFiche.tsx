import { useEffect, useState } from 'react';
import { campagnesGateway, type Campagnes } from '../../../entities/campagnes';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, formatDateHeure } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, campagneManquante, rangBorne, type ModeFiche } from '../model/liste-campagnes';

/**
 * Écran d'origine Fiche campagne (`liste-des-campagnes-fiche`, modèle Modele_Fiche_Mere), lot L4 — Paramétrage.
 * Champs : « * Campagne : » (CAMPAGNES.CAMPAGNE), identifiant (FicheMere_LibelleIDAuto) et date de mise à jour
 * (FicheMere_DateMaj, CAMPAGNES.DATEHEURE_MODIFICATION) ; docs/specs/fiche_campagnes.md.
 *
 * Disposition (page type « liste + fiche », docs/maquettes/modeles/table_apports.html) : la fiche est affichée
 * dans la page de la liste, sous la table ; la liste l'ouvre par « Nouveau (Inser) », « Modifier (Ctrl+M) » et
 * « Consulter » (Ouvre_Fiche) avec les fiches sélectionnées (tTabSelection). Sans fiche ouverte, la fiche n'est
 * pas affichée ; « Fermer » (Annulation → Terminaison) la retire de la page.
 *
 * Les lectures du modèle de fiche à l'ouverture (journal de bord, compteur SYS_CompteurJDB, paramètres) relèvent
 * des services du socle (DEC-13) : elles ne sont pas faites par l'écran.
 * À reprendre : code de la classe WCP2_CWDFiche_Sur_Modele pour premier, precedent, suivant, dernier,
 * Validation_Creation_Cascade, Annulation et Maj_Fleches_Defilements : absent des documents ; le parcours se
 * fait dans les fiches sélectionnées, comme le laisse lire Passer_En_Modif (nPositionEnCours, tTabSelection).
 */

export interface FicheCampagneProps {
  /** Mode d'ouverture ; `null` : aucune fiche ouverte. */
  mode: ModeFiche | null;
  /** Fiches transmises par la liste (filtre des identifiants sélectionnés), dans l'ordre de la table. */
  fiches: readonly Campagnes[];
  /** Après une écriture : la liste liée est relue (Rafraichit_table_Liee). */
  onEnregistre: () => void;
  /** Fermeture de la fiche (Terminaison → Ferme). */
  onFerme: () => void;
}

type Ton = 'info' | 'succes' | 'erreur';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/** Mode de la fiche et rang de la fiche affichée dans la sélection parcourue. */
function sousTitreFiche(mode: ModeFiche | null, rang: { rang: number; total: number } | undefined): string | undefined {
  if (mode === null) return undefined;
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  if (!rang) return libelle;
  return `${libelle} · fiche ${rang.rang} sur ${rang.total}`;
}

export function FicheCampagne({ mode, fiches, onEnregistre, onFerme }: Readonly<FicheCampagneProps>) {
  const campagnes = useGateway(campagnesGateway);
  const [modeCourant, setModeCourant] = useState<ModeFiche | null>(mode);
  const [liste, setListe] = useState<readonly Campagnes[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisie, setSaisie] = useState(() => (mode === 'Création' ? '' : texte(fiches[0]?.CAMPAGNE)));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant === 'Création' || modeCourant === 'Modif';

  function afficherFiche(rang: number, fichesParcourues: readonly Campagnes[] = liste) {
    const borne = rangBorne(rang, fichesParcourues.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisie(texte(fichesParcourues[borne]?.CAMPAGNE));
    setModifie(false);
  }

  // Premier, Precedent, Suivant, Dernier (gclFiche:premier…) : parcours des fiches transmises ; sans objet en création.
  // À reprendre : avant de changer de fiche, l'origine (_vVerifModification) demande s'il faut appliquer les
  // modifications ; le texte de la question n'est pas dans les documents.
  function parcourir(rang: number) {
    if (modeCourant === 'Création' || modeCourant === null) return;
    setAvis(null);
    afficherFiche(rang);
  }

  /** Validation : contrôle de la saisie puis écriture (création ou modification) ; vrai si l'écriture a réussi. */
  async function enregistrer(): Promise<Campagnes | undefined> {
    // Règle d'origine (Controle_Fiche_Local, l. 16) : « * Campagne : » est obligatoire, message de
    // Controle_Champ_Obligatoire (l. 20) et reprise de saisie ; le serveur fait le même contrôle.
    if (campagneManquante(saisie)) {
      setAvis({ texte: MESSAGE_CHAMPS_OBLIGATOIRES, ton: 'erreur' });
      return undefined;
    }
    const corps = { CAMPAGNE: Number(saisie.trim()) };
    try {
      const ecrite = courante?.IDCAMPAGNES === undefined ? await campagnes.create(corps) : await campagnes.update(String(courante.IDCAMPAGNES), corps);
      onEnregistre();
      return ecrite;
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
      return undefined;
    }
  }

  async function okF5() {
    if (!enSaisie) return;
    const ecrite = await enregistrer();
    if (!ecrite) return;
    if (modeCourant === 'Modif') {
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme (Terminaison).
      onFerme();
      return;
    }
    // Origine (Validation, mode « Création ») : la fiche créée devient la sélection et passe en modification.
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setModeCourant('Modif');
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  async function nouveauIns() {
    // Origine (Validation_Creation_Cascade) : la fiche en cours est enregistrée, puis une nouvelle fiche
    // s'ouvre en création. Sans saisie en cours, la fiche passe directement en création.
    if (modeCourant === null) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisie('');
    setModifie(false);
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
  }

  function fermerFiche() {
    // Origine (Annulation → gclFiche:Annulation → Terminaison) : la fiche se ferme (décision « Fermer » de la
    // fiche Société, DECISIONS.md, même modèle de fiche).
    // À reprendre : avec des modifications, _vVerifModification demande s'il faut les appliquer : textes
    // MsgConfirmeModification1 et 2 absents des documents ; en attendant, la fiche se ferme sans enregistrer.
    setAvis(null);
    onFerme();
  }

  function imprimer() {
    // Origine (RADImprime) : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev.
    // À reprendre : le texte de cette information n'est pas dans les documents (même choix que la fiche Société).
    setAvis(null);
  }

  function modifierCtrlM() {
    // Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
    // Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche
    // affichée est lue par l'API.
    // Origine (Passer_En_Modif) : sur une fiche existante (nPositionEnCours > 0), la fiche passe en modification ;
    // en création ou sans fiche, rien.
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Fiche campagne ${texte(courante.CAMPAGNE)}` : 'Fiche campagne';
  const sousTitre = sousTitreFiche(modeCourant, courante ? { rang: position + 1, total: liste.length } : undefined);

  return (
    <section className="stack" data-page={"liste-des-campagnes-fiche"} aria-labelledby="t-fiche-campagne">
      {/* Page type « liste + fiche » (table_apports.html) : la carte d'accent ne porte que le titre ; champs et
          actions sont dans une carte claire, lisible (texte sombre sur fond clair). */}
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-campagne">{titre}</CarteTitre>
        </CarteEnTete>
        {sousTitre && <CarteSousTitre>{sousTitre}</CarteSousTitre>}
      </Carte>
      <Carte aria-labelledby="t-fiche-campagne">
        <CarteEnTete>
          <Espace />
          <GroupeBoutons role="group" aria-label="Parcourir les fiches">
            <Bouton variante="fantome" taille="petit" aria-label="Premier" onClick={() => parcourir(0)}>
              <Icone nom="up" />
              Premier
            </Bouton>
            <Bouton variante="fantome" taille="petit" aria-label="Précédent" onClick={() => parcourir(position - 1)}>
              <Icone nom="up" />
              Précédent
            </Bouton>
            <Bouton variante="fantome" taille="petit" aria-label="Suivant" onClick={() => parcourir(position + 1)}>
              <Icone nom="down" />
              Suivant
            </Bouton>
            <Bouton variante="fantome" taille="petit" aria-label="Dernier" onClick={() => parcourir(liste.length - 1)}>
              <Icone nom="down" />
              Dernier
            </Bouton>
          </GroupeBoutons>
        </CarteEnTete>
        <Ligne>
          <Champ>
            <Libelle>* Campagne :</Libelle>
            <Saisie
              inputMode="numeric"
              aria-required
              value={saisie}
              disabled={!enSaisie}
              onChange={(event) => {
                setSaisie(event.target.value);
                setModifie(true);
              }}
            />
          </Champ>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDCAMPAGNES)} readOnly />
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
          <Bouton variante="fantome" onClick={imprimer}>
            <Icone nom="print" />
            Imprimer
          </Bouton>
          <Bouton onClick={fermerFiche}>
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

/**
 * Fiche ouverte seule (adresse #/liste-des-campagnes-fiche, ou `ouvrir` avec `{ mode, ids }`) : les fiches
 * transmises sont relues par l'API.
 */
export default function ListeDesCampagnesFiche() {
  const valeurs = useValeursDialogue();
  const campagnes = useGateway(campagnesGateway);
  const mode: ModeFiche = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = Array.isArray(valeurs.ids) ? valeurs.ids.map(Number) : [];
  const [fiches, setFiches] = useState<Campagnes[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    campagnes
      .list()
      .then((lignes) => setFiches(lignes.filter((ligne) => ids.includes(Number(ligne.IDCAMPAGNES)))))
      .catch((cause: Error) => setErreur(cause.message));
  }, []);

  return (
    <Dialogue titre="Fiche campagne" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheCampagne mode={mode} fiches={fiches} onEnregistre={() => undefined} onFerme={() => fermer()} />}
    </Dialogue>
  );
}
