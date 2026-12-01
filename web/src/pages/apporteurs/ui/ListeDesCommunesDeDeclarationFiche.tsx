import { useEffect, useState } from 'react';
import { vitiCommunesGateway, type VitiCommunes } from '../../../entities/viti-communes';
import { vitiRecettesDouanesGateway } from '../../../entities/viti-recettes-douanes';
import { vitiServicesGateway } from '../../../entities/viti-services';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import { CHAMPS_OBLIGATOIRES_COMMUNE, champsCommuneManquants, idCommune, rangCommune, type ModeCommune } from '../model/liste-communes';

/**
 * fiche commune de déclaration (dialogue `liste-des-communes-de-declaration-fiche`, fenêtre d'origine
 * fiche commune de déclaration sur le modèle Modele_Fiche_Mere), lot L5 — Apporteurs. Champs : « * Code : », « * Nom : »,
 * « Zone : », « Viticulture : », « Recette des douanes (SACI): », « Recette douane : » (liste de VITI_RECETTES_DOUANES),
 * « Service viticulture : » (liste de VITI_SERVICES), « Observation : », identifiant et date de mise à jour
 * (FicheMere_DateMaj) ; docs/specs/fiche_viti_communes.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité. À la fermeture, la liste est relue (Rafraichit_table_Liee).
 *
 * Origine (Déclarations globales) : Combos.Charge_Combo_Sur_Table(IDVITI_RECETTES_DOUANES, …, LIBELLE, …, Vrai,
 * Variables.sAucun) et de même pour IDVITI_SERVICES : listes triées par libellé, avec une valeur « aucun » (libellé de
 * Variables.sAucun absent des documents : « — » affiché, liaison vide).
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
 * - Avant de changer de fiche ou de fermer, l'origine (_vVerifModification) demande s'il faut appliquer les
 *   modifications : texte de la question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran ; le service VITI_COMMUNES appartient au module
 *   imports-de-donnees, qui le reprendra côté serveur (la base refuse déjà un code en double ou trop long).
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_COMMUNE, contexte: 'OK (F5), Nouveau (Ins.) · code ou nom vide' },
];

interface Saisies {
  CODE: string;
  NOM: string;
  ZONE: string;
  VITICULTURE: string;
  SACI: string;
  IDVITI_RECETTES_DOUANES: string;
  IDVITI_SERVICES: string;
  OBSERVATION: string;
}

const VIDE: Saisies = { CODE: '', NOM: '', ZONE: '', VITICULTURE: '', SACI: '', IDVITI_RECETTES_DOUANES: '', IDVITI_SERVICES: '', OBSERVATION: '' };

interface Option {
  id: string;
  libelle: string;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: VitiCommunes | undefined): Saisies {
  if (!fiche) return VIDE;
  return {
    CODE: texte(fiche.CODE),
    NOM: texte(fiche.NOM),
    ZONE: texte(fiche.ZONE),
    VITICULTURE: texte(fiche.VITICULTURE),
    SACI: texte(fiche.SACI),
    IDVITI_RECETTES_DOUANES: texte(fiche.IDVITI_RECETTES_DOUANES),
    IDVITI_SERVICES: texte(fiche.IDVITI_SERVICES),
    OBSERVATION: texte(fiche.OBSERVATION),
  };
}

/** Corps écrit : textes tels que saisis (sans espaces de bord), liaison « aucun » écrite vide (NULL). */
function corpsDe(saisies: Saisies): Record<string, unknown> {
  return {
    CODE: saisies.CODE.trim(),
    NOM: saisies.NOM.trim(),
    ZONE: saisies.ZONE.trim(),
    VITICULTURE: saisies.VITICULTURE.trim(),
    SACI: saisies.SACI.trim(),
    OBSERVATION: saisies.OBSERVATION.trim(),
    IDVITI_RECETTES_DOUANES: saisies.IDVITI_RECETTES_DOUANES === '' ? null : Number(saisies.IDVITI_RECETTES_DOUANES),
    IDVITI_SERVICES: saisies.IDVITI_SERVICES === '' ? null : Number(saisies.IDVITI_SERVICES),
  };
}

function sousTitre(mode: ModeCommune, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** Charge_Combo_Sur_Table : options triées par libellé. */
function options<T>(lignes: readonly T[], id: (ligne: T) => unknown, libelle: (ligne: T) => unknown): Option[] {
  return lignes
    .map((ligne) => ({ id: texte(id(ligne)), libelle: texte(libelle(ligne)) }))
    .filter((option) => option.id !== '')
    .sort((a, b) => a.libelle.localeCompare(b.libelle, 'fr'));
}

interface PropsFiche {
  mode: ModeCommune;
  fiches: readonly VitiCommunes[];
  recettes: readonly Option[];
  services: readonly Option[];
}

function FicheCommune({ mode, fiches, recettes, services }: Readonly<PropsFiche>) {
  const port = useGateway(vitiCommunesGateway);
  const [modeCourant, setModeCourant] = useState<ModeCommune>(mode);
  const [liste, setListe] = useState<readonly VitiCommunes[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly VitiCommunes[] = liste) {
    const borne = rangCommune(rang, parcourues.length);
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
  async function enregistrer(): Promise<VitiCommunes | undefined> {
    // Règle d'origine (fiche commune de déclaration.Controle_Fiche_Local, l. 16 et 17) : code et nom obligatoires, reprise de saisie.
    if (champsCommuneManquants(saisies.CODE, saisies.NOM)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_COMMUNE, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idCommune(courante) : undefined;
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

  const titre = courante ? `Commune ${texte(courante.CODE)} · ${texte(courante.NOM)}` : 'Nouvelle commune de déclaration';

  return (
    <section className="stack" data-page="liste-des-communes-de-declaration-fiche" aria-labelledby="t-fiche-commune">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-commune">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-commune">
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
            <Saisie aria-required maxLength={5} value={saisies.CODE} disabled={!enSaisie} onChange={(event) => changer('CODE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Nom :</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.NOM} disabled={!enSaisie} onChange={(event) => changer('NOM', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Zone :</Libelle>
            <Saisie maxLength={6} value={saisies.ZONE} disabled={!enSaisie} onChange={(event) => changer('ZONE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Viticulture :</Libelle>
            <Saisie maxLength={30} value={saisies.VITICULTURE} disabled={!enSaisie} onChange={(event) => changer('VITICULTURE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Recette des douanes (SACI):</Libelle>
            <Saisie maxLength={50} value={saisies.SACI} disabled={!enSaisie} onChange={(event) => changer('SACI', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Recette douane :</Libelle>
            <Liste value={saisies.IDVITI_RECETTES_DOUANES} disabled={!enSaisie} onChange={(event) => changer('IDVITI_RECETTES_DOUANES', event.target.value)}>
              <option value="">—</option>
              {recettes.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.libelle}
                </option>
              ))}
            </Liste>
          </Champ>
          <Champ>
            <Libelle>Service viticulture :</Libelle>
            <Liste value={saisies.IDVITI_SERVICES} disabled={!enSaisie} onChange={(event) => changer('IDVITI_SERVICES', event.target.value)}>
              <option value="">—</option>
              {services.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.libelle}
                </option>
              ))}
            </Liste>
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Observation :</Libelle>
            <Saisie maxLength={150} value={saisies.OBSERVATION} disabled={!enSaisie} onChange={(event) => changer('OBSERVATION', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDVITI_COMMUNES)} readOnly />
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

/** Valeurs reçues de la liste : mode d'ouverture et identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesCommunesDeDeclarationFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(vitiCommunesGateway);
  const recettesDouanes = useGateway(vitiRecettesDouanesGateway);
  const services = useGateway(vitiServicesGateway);
  const mode: ModeCommune = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<VitiCommunes[] | null>(null);
  const [recettes, setRecettes] = useState<Option[]>([]);
  const [lesServices, setLesServices] = useState<Option[]>([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    Promise.all([mode === 'Création' ? Promise.resolve<VitiCommunes[]>([]) : port.list(), recettesDouanes.list(), services.list()])
      .then(([lignes, lesRecettes, servicesLus]) => {
        setRecettes(options(lesRecettes, (r) => r.IDVITI_RECETTES_DOUANES, (r) => r.LIBELLE));
        setLesServices(options(servicesLus, (s) => s.IDVITI_SERVICES, (s) => s.LIBELLE));
        const parId = new Map(lignes.map((ligne) => [idCommune(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is VitiCommunes => ligne !== undefined));
      })
      .catch((cause: unknown) => {
        setErreur(cause instanceof Error ? cause.message : String(cause));
        if (mode === 'Création') setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="fiche commune de déclaration" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheCommune mode={mode} fiches={fiches} recettes={recettes} services={lesServices} />}
    </Dialogue>
  );
}
