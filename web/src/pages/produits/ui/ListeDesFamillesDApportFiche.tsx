import { useEffect, useState } from 'react';
import { apportFamilleGateway, type ApportFamille } from '../../../entities/apport-famille';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, CaseLibellee, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import { CHAMPS_OBLIGATOIRES_FAMILLE, champsFamilleManquants, idFamille, rangFamille, type ModeFamille } from '../model/liste-familles-apport';

/**
 * Fiche Famille d'apport (dialogue `liste-des-familles-d-apport-fiche`, fenêtre d'origine Fiche Famille d'apport sur le
 * modèle Modele_Fiche_Mere), lot L14 — Produits. Champs : « *Code », « *Libellé », « Apuration du contrat sur : »,
 * indicateurs de contrat et d'apport, identifiant et date de mise à jour (lecture seule).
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
 * - Valeurs du sélecteur d'apuration : absentes des documents ; seule la valeur par défaut 'V' du schéma est connue.
 *   Le sélecteur propose la valeur courante et celles déjà présentes dans les données, sans libellé inventé.
 * - Code de la classe de fiche (premier, precedent, suivant, dernier, Validation_Creation_Cascade, Annulation) :
 *   absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte de la
 *   question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - RADImprime : le modèle affiche Variables.sEnCoursDev, texte absent des documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_FAMILLE, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
];

type Indicateur = 'CVOL' | 'CDEG' | 'CALC' | 'ABRUT' | 'ATARE' | 'ANET' | 'AVOL' | 'ADEGRE' | 'AALC';

const INDICATEURS: ReadonlyArray<{ nom: Indicateur; libelle: string }> = [
  { nom: 'CVOL', libelle: 'Contrat- Volume' },
  { nom: 'CDEG', libelle: 'Contrat- Degré' },
  { nom: 'CALC', libelle: 'Contrat- Alcool' },
  { nom: 'ABRUT', libelle: 'Apport brut' },
  { nom: 'ATARE', libelle: 'Apport Tare' },
  { nom: 'ANET', libelle: 'Apport Net' },
  { nom: 'AVOL', libelle: 'Apport volume' },
  { nom: 'ADEGRE', libelle: 'Apport degré' },
  { nom: 'AALC', libelle: 'Apport alcool' },
];

interface Saisies {
  CODE: string;
  LIBELLE: string;
  APURATION: string;
  indicateurs: Record<Indicateur, boolean>;
}

const SANS_INDICATEUR: Record<Indicateur, boolean> = {
  CVOL: false,
  CDEG: false,
  CALC: false,
  ABRUT: false,
  ATARE: false,
  ANET: false,
  AVOL: false,
  ADEGRE: false,
  AALC: false,
};

const VIDE: Saisies = { CODE: '', LIBELLE: '', APURATION: '', indicateurs: SANS_INDICATEUR };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: ApportFamille | undefined): Saisies {
  if (!fiche) return VIDE;
  const indicateurs = { ...SANS_INDICATEUR };
  for (const { nom } of INDICATEURS) indicateurs[nom] = fiche[nom] === true;
  return { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE), APURATION: texte(fiche.APURATION), indicateurs };
}

function sousTitre(mode: ModeFamille, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeFamille;
  fiches: readonly ApportFamille[];
  apurations: readonly string[];
}

function FicheFamilleApport({ mode, fiches, apurations }: Readonly<PropsFiche>) {
  const port = useGateway(apportFamilleGateway);
  const [modeCourant, setModeCourant] = useState<ModeFamille>(mode);
  const [liste, setListe] = useState<readonly ApportFamille[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';
  const choixApuration = [...new Set([saisies.APURATION, ...apurations].filter((valeur) => valeur !== ''))];

  function afficherFiche(rang: number, parcourues: readonly ApportFamille[] = liste) {
    const borne = rangFamille(rang, parcourues.length);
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

  function changer(nom: 'CODE' | 'LIBELLE' | 'APURATION', valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  function cocher(nom: Indicateur, valeur: boolean) {
    setSaisies((actuelles) => ({ ...actuelles, indicateurs: { ...actuelles.indicateurs, [nom]: valeur } }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<ApportFamille | undefined> {
    // Règle d'origine (Fiche Famille d'apport.Controle_Fiche_Local, l. 16 et 17) : code et libellé obligatoires.
    if (champsFamilleManquants(saisies.CODE, saisies.LIBELLE)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_FAMILLE, ton: 'erreur' });
      return undefined;
    }
    const corps: Record<string, unknown> = { CODE: saisies.CODE.trim(), LIBELLE: saisies.LIBELLE.trim(), ...saisies.indicateurs };
    if (saisies.APURATION !== '') corps.APURATION = saisies.APURATION;
    const id = courante ? idFamille(courante) : undefined;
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

  const titre = courante ? `Famille d'apport ${texte(courante.CODE)}` : "Nouvelle famille d'apport";

  return (
    <section className="stack" data-page="liste-des-familles-d-apport-fiche" aria-labelledby="t-fiche-famille">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-famille">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-famille">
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
            <Libelle>*Code</Libelle>
            <Saisie aria-required maxLength={20} value={saisies.CODE} disabled={!enSaisie} onChange={(event) => changer('CODE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>*Libellé</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Apuration du contrat sur :</Libelle>
            <Liste value={saisies.APURATION} disabled={!enSaisie} onChange={(event) => changer('APURATION', event.target.value)}>
              <option value="">—</option>
              {choixApuration.map((valeur) => (
                <option key={valeur} value={valeur}>
                  {valeur}
                </option>
              ))}
            </Liste>
          </Champ>
        </Ligne>
        <Ligne>
          {INDICATEURS.map(({ nom, libelle }) => (
            <CaseLibellee key={nom} libelle={libelle} checked={saisies.indicateurs[nom]} disabled={!enSaisie} onChange={(event) => cocher(nom, event.target.checked)} />
          ))}
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDAPPORT_FAMILLE)} readOnly />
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

export default function ListeDesFamillesDApportFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(apportFamilleGateway);
  const mode: ModeFamille = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<ApportFamille[] | null>(null);
  const [apurations, setApurations] = useState<string[]>([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idFamille(ligne), ligne]));
        setApurations([...new Set(lignes.map((ligne) => texte(ligne.APURATION)).filter((valeur) => valeur !== ''))]);
        setFiches(mode === 'Création' ? [] : ids.map((id) => parId.get(id)).filter((ligne): ligne is ApportFamille => ligne !== undefined));
      })
      .catch((cause: unknown) => {
        setErreur(cause instanceof Error ? cause.message : String(cause));
        if (mode === 'Création') setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="Fiche Famille d'apport" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheFamilleApport mode={mode} fiches={fiches} apurations={apurations} />}
    </Dialogue>
  );
}
