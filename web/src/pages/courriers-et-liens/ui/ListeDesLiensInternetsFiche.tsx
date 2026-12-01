import { useEffect, useState } from 'react';
import { lienInternetGateway, type LienInternet } from '../../../entities/lien-internet';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import { CHAMPS_OBLIGATOIRES_LIEN, champsLienManquants, idLien, rangBorne, typesDeLien, type ModeLien, type TypeLien } from '../model/liste-liens-internet';

/**
 * Fiche lien internet (dialogue `liste-des-liens-internets-fiche`, fenêtre d'origine Lien Internet sur le modèle
 * Modele_Fiche_Mere), lot L9 — Courriers et liens. Champs : « * Famille : », « Type de lien » (SEL_type → IDTypeLien),
 * « * Désignation : », « * Adresse : », identifiant (FicheMere_LibelleIDAuto) et date de mise à jour
 * (FicheMere_DateMaj) ; docs/specs/fiche_lien_internet.md, docs/origine/fiche_lien_internet.md.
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
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran : le service LIEN_INTERNET appartient au module
 *   referentiel, qui le reprendra côté serveur (la base refuse déjà une désignation ou une adresse en double).
 * - Valeurs du sélecteur « Type de lien » : absentes des documents ; seuls les types déjà enregistrés sont proposés.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_LIEN, contexte: 'OK (F5), Nouveau (Ins.) · famille, désignation ou adresse vide' },
];

interface Saisies {
  Famille: string;
  IDTypeLien: string;
  Designation: string;
  Adresse: string;
}

const VIDE: Saisies = { Famille: '', IDTypeLien: '', Designation: '', Adresse: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: LienInternet | undefined): Saisies {
  if (!fiche) return VIDE;
  return {
    Famille: texte(fiche.Famille),
    IDTypeLien: texte(fiche.IDTypeLien),
    Designation: texte(fiche.Designation),
    Adresse: texte(fiche.Adresse),
  };
}

/** Corps écrit : textes sans espaces de bord ; type de lien et son libellé, s'il est choisi. */
function corpsDe(saisies: Saisies, types: readonly TypeLien[]): Record<string, unknown> {
  const corps: Record<string, unknown> = {
    Famille: saisies.Famille.trim(),
    Designation: saisies.Designation.trim(),
    Adresse: saisies.Adresse.trim(),
  };
  const type = types.find((candidat) => String(candidat.id) === saisies.IDTypeLien);
  if (type) {
    corps.IDTypeLien = type.id;
    corps.Libelle_TypeLien = type.libelle;
  }
  return corps;
}

function sousTitre(mode: ModeLien, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeLien;
  fiches: readonly LienInternet[];
  types: readonly TypeLien[];
}

function FicheLien({ mode, fiches, types }: Readonly<PropsFiche>) {
  const port = useGateway(lienInternetGateway);
  const [modeCourant, setModeCourant] = useState<ModeLien>(mode);
  const [liste, setListe] = useState<readonly LienInternet[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly LienInternet[] = liste) {
    const borne = rangBorne(rang, parcourues.length);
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
  async function enregistrer(): Promise<LienInternet | undefined> {
    // Règle d'origine (Lien Internet.Controle_Fiche_Local, l. 17 à 19) : famille, désignation et adresse
    // obligatoires ; message de Controle_Champ_Obligatoire (procedures-3.md), reprise de saisie.
    if (champsLienManquants(saisies.Famille, saisies.Designation, saisies.Adresse)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_LIEN, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies, types);
    const id = courante ? idLien(courante) : undefined;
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

  const titre = courante ? `Lien ${texte(courante.Designation)}` : 'Nouveau lien internet';

  return (
    <section className="stack" data-page="liste-des-liens-internets-fiche" aria-labelledby="t-fiche-lien-internet">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-lien-internet">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-lien-internet">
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
            <Libelle>* Famille :</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.Famille} disabled={!enSaisie} onChange={(event) => changer('Famille', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Type de lien</Libelle>
            <Liste value={saisies.IDTypeLien} disabled={!enSaisie} onChange={(event) => changer('IDTypeLien', event.target.value)}>
              <option value="">—</option>
              {types.map((type) => (
                <option key={type.id} value={String(type.id)}>
                  {type.libelle === '' ? String(type.id) : type.libelle}
                </option>
              ))}
            </Liste>
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>* Désignation :</Libelle>
            <Saisie aria-required maxLength={40} value={saisies.Designation} disabled={!enSaisie} onChange={(event) => changer('Designation', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Adresse :</Libelle>
            <Saisie aria-required maxLength={100} value={saisies.Adresse} disabled={!enSaisie} onChange={(event) => changer('Adresse', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDLIEN_INTERNET)} readOnly />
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

export default function ListeDesLiensInternetsFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(lienInternetGateway);
  const mode: ModeLien = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [lues, setLues] = useState<{ fiches: LienInternet[]; types: TypeLien[] } | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idLien(ligne), ligne]));
        const fiches = mode === 'Création' ? [] : ids.map((id) => parId.get(id)).filter((ligne): ligne is LienInternet => ligne !== undefined);
        setLues({ fiches, types: typesDeLien(lignes) });
      })
      .catch((cause: unknown) => {
        setErreur(cause instanceof Error ? cause.message : String(cause));
        setLues({ fiches: [], types: [] });
      });
  }, []);

  return (
    <Dialogue titre="Lien Internet" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {lues && <FicheLien mode={mode} fiches={lues.fiches} types={lues.types} />}
    </Dialogue>
  );
}
