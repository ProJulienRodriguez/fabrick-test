import { useEffect, useState } from 'react';
import { vitiServicesGateway, type VitiServices } from '../../../entities/viti-services';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import {
  Bouton,
  Carte,
  CarteEnTete,
  CarteSousTitre,
  CarteTitre,
  Champ,
  Espace,
  Etiquette,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Ligne,
  Liste,
  Saisie,
  SectionFormulaire,
} from '../../../shared/ds';
import { ChampSaisie, Dialogue, MentionObligatoire, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import { optionsVilles, useCodesPostaux, villeUnique } from '../model/codes-postaux';
import { CHAMPS_OBLIGATOIRES_SERVICE, champsServiceManquants, idService, rangService, type ModeServiceViti } from '../model/liste-services-viticulture';

/**
 * Fiche service de viticulture (dialogue `liste-des-services-de-viticulture-fiche`, fenêtre d'origine
 * Fiche service de viticulture sur le modèle Modele_Fiche_Mere), lot L5 — Apporteurs. Champs : « * Code : », « * Libellé : »,
 * « Adresse1 : », « Adresse2 : », code postal et ville (SC_CP_Ville), « Téléphone 1 : », « Téléphone 2 : »,
 * « Téléphone Portable : », « Télécopie : », « EMail : », identifiant (FicheMere_LibelleIDAuto) et date de mise à
 * jour (FicheMere_DateMaj) ; docs/specs/fiche_viti_services.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les fiches sélectionnées, relues
 * par le port de l'entité VITI_SERVICES. À la fermeture, la liste est relue (Rafraichit_table_Liee).
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, SYS_CompteurJDB, paramètres d'affichage [COM-R3] à
 *   [COM-R7]) : services du socle (DEC-13), pas faites par l'écran.
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * - « CP et Ville » (CP et ville) : traitement d'origine en commentaire (//Menu.Menu_CP()), aucun effet.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation_Creation_Cascade,
 *   Annulation) : absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine (_vVerifModification) demande s'il faut appliquer les
 *   modifications : texte de la question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran ; le service VITI_SERVICES appartient au module
 *   imports-de-donnees, qui le reprendra côté serveur (la base refuse déjà un code en double ou trop long).
 * - Ville absente de la table des villes (question « La ville '%1' n'est pas référencée… », ajout dans ZCODESPOSTAUX) :
 *   table d'un autre lot sans écriture pour cet écran (voir model/codes-postaux.ts).
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_SERVICE, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
];

const CHAMPS = [
  'CODE',
  'LIBELLE',
  'ADRESSE1',
  'ADRESSE2',
  'CODEPOSTAL',
  'VILLE',
  'TELEPHONE1',
  'TELEPHONE2',
  'TELEPHONEPORTABLE',
  'TELECOPIE',
  'ADRESSEEMAIL',
] as const;

type NomChamp = (typeof CHAMPS)[number];
type Saisies = Record<NomChamp, string>;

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

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: VitiServices | undefined): Saisies {
  if (!fiche) return VIDE;
  const saisies: Saisies = { ...VIDE };
  for (const nom of CHAMPS) saisies[nom] = texte(fiche[nom]);
  return saisies;
}

function corpsDe(saisies: Saisies): Record<string, string> {
  const corps: Record<string, string> = {};
  for (const nom of CHAMPS) corps[nom] = saisies[nom].trim();
  return corps;
}

function sousTitre(mode: ModeServiceViti, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeServiceViti;
  fiches: readonly VitiServices[];
}

function FicheServiceViti({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(vitiServicesGateway);
  const [modeCourant, setModeCourant] = useState<ModeServiceViti>(mode);
  const [liste, setListe] = useState<readonly VitiServices[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const codesPostaux = useCodesPostaux((texteErreur) => setAvis({ texte: texteErreur, ton: 'erreur' }));

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly VitiServices[] = liste) {
    const borne = rangService(rang, parcourues.length);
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

  function changer(nom: NomChamp, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /**
   * Origine (SC_CP_Ville, sortie du code postal) : la ville se cherche parmi celles dont le code postal commence par la
   * saisie ; une seule trouvée est prise d'office ; un code postal vidé vide la ville.
   */
  function changerCodePostal(valeur: string) {
    codesPostaux.charger();
    const seule = villeUnique(codesPostaux.codes, valeur);
    changer('CODEPOSTAL', valeur);
    changer('VILLE', seule?.CodePostal === valeur ? (seule.Ville ?? '') : '');
  }

  /** Origine (Ville, sélection d'une ligne) : la ville choisie donne son code postal. */
  function changerVille(ville: string) {
    changer('VILLE', ville);
    const trouvee = codesPostaux.codes.find((code) => code.Ville === ville && (code.CodePostal ?? '').startsWith(saisies.CODEPOSTAL.trim()));
    if (trouvee?.CodePostal) changer('CODEPOSTAL', trouvee.CodePostal);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<VitiServices | undefined> {
    // Règle d'origine (Fiche service de viticulture.Controle_Fiche_Local, l. 16 et 17) : code et libellé obligatoires.
    if (champsServiceManquants(saisies.CODE, saisies.LIBELLE)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_SERVICE, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idService(courante) : undefined;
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

  function saisie(nom: NomChamp, longueur: number) {
    return {
      value: saisies[nom],
      maxLength: longueur,
      disabled: !enSaisie,
      onChange: (event: { target: { value: string } }) => changer(nom, event.target.value),
    };
  }

  const titre = courante ? `Service de viticulture ${texte(courante.CODE)}` : 'Nouveau service de viticulture';

  return (
    <section className="stack" data-page="liste-des-services-de-viticulture-fiche" aria-labelledby="t-fiche-service-viti">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-service-viti">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-service-viti">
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
        <MentionObligatoire />
        <GrilleFormulaire>
          <SectionFormulaire>Identification</SectionFormulaire>
          <ChampSaisie id="fvs-code" libelle="Code" obligatoire aria-required {...saisie('CODE', 20)} />
          <ChampSaisie id="fvs-libelle" libelle="Libellé" obligatoire aria-required {...saisie('LIBELLE', 50)} />
          <SectionFormulaire>Adresse et contact</SectionFormulaire>
          <ChampSaisie id="fvs-adr1" libelle="Adresse1" {...saisie('ADRESSE1', 100)} />
          <ChampSaisie id="fvs-adr2" libelle="Adresse2" {...saisie('ADRESSE2', 100)} />
          <Champ pleineLargeur>
            <Etiquette id="fvs-cpville">CP et Ville</Etiquette>
            <Ligne>
              {/* Libellé-bouton d'origine (BTN_Lien) : aucun effet dans le code (traitement en commentaire, Menu.Menu_CP). */}
              <Bouton variante="fantome" taille="petit" aria-describedby="fvs-cpville">
                <Icone nom="search" />
                CP et Ville
              </Bouton>
              <Saisie
                aria-label="Code postal"
                maxLength={10}
                value={saisies.CODEPOSTAL}
                disabled={!enSaisie}
                onFocus={codesPostaux.charger}
                onChange={(event) => changerCodePostal(event.target.value)}
              />
              <Liste aria-label="Ville" value={saisies.VILLE} disabled={!enSaisie} onFocus={codesPostaux.charger} onChange={(event) => changerVille(event.target.value)}>
                <option value=""></option>
                {optionsVilles(codesPostaux.codes, saisies.CODEPOSTAL, saisies.VILLE).map((option) => (
                  <option key={option.valeur} value={option.valeur}>
                    {option.libelle}
                  </option>
                ))}
              </Liste>
            </Ligne>
          </Champ>
          <ChampSaisie id="fvs-tel1" type="tel" libelle="Téléphone 1" {...saisie('TELEPHONE1', 20)} />
          <ChampSaisie id="fvs-tel2" type="tel" libelle="Téléphone 2" {...saisie('TELEPHONE2', 20)} />
          <ChampSaisie id="fvs-port" type="tel" libelle="Téléphone Portable" {...saisie('TELEPHONEPORTABLE', 20)} />
          <ChampSaisie id="fvs-fax" type="tel" libelle="Télécopie" {...saisie('TELECOPIE', 20)} />
          <ChampSaisie id="fvs-mail" libelle="EMail" {...saisie('ADRESSEEMAIL', 80)} />
          <SectionFormulaire>Suivi</SectionFormulaire>
          <ChampSaisie id="fvs-id" libelle="Identifiant" value={texte(courante?.IDVITI_SERVICES)} readOnly />
          <ChampSaisie id="fvs-maj" libelle="Dernière modification" value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
        </GrilleFormulaire>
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

export default function ListeDesServicesDeViticultureFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(vitiServicesGateway);
  const mode: ModeServiceViti = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<VitiServices[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idService(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is VitiServices => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche service de viticulture" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheServiceViti mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
