import { useEffect, useState } from 'react';
import { partsTypesGateway, type PartsTypes } from '../../../entities/parts-types';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, controlerFicheTypePart, idTypePart, prixSaisi, type ModeTypePart, type SaisieTypePart } from '../model/types-parts';
import { rangFiche } from '../model/mouvements';

/**
 * Fiche type part sociale (dialogue `liste-des-types-de-parts-sociales-fiche`, fenêtre d'origine Fiche type part sociale sur le
 * modèle Modele_Fiche_Mere), lot L11 — Parts sociales. Champs : « * Code : » (CODE), « * Libellé : » (LIBELLE),
 * « Prix unitaire : » (PU, facultatif), identifiant et date de mise à jour (FicheMere_DateMaj) ;
 * docs/specs/fiche_parts_types.md, docs/origine/fiche_parts_types.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }`, refermée par `fermer(true)` : la liste est relue.
 * Écriture par le port de l'entité PARTS_TYPES (CRUD du module imports-de-donnees) : Controle_Fiche_Local est fait par
 * l'écran avant `create` / `update` ; le message d'un refus de l'API (code en double…) est affiché tel quel.
 *
 * À reprendre :
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] à [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche est lue par l'API.
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (Validation, Annulation, parcours) absent : après OK (F5), la fiche
 *   reste ouverte sur le type enregistré ; « Fermer » ne demande pas s'il faut appliquer les modifications.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

const FICHE = 'liste-des-types-de-parts-sociales-fiche';

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_CHAMPS_OBLIGATOIRES, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' },
];

const VIDE: SaisieTypePart = { CODE: '', LIBELLE: '', PU: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function saisieDe(fiche: PartsTypes | undefined): SaisieTypePart {
  return fiche ? { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE), PU: texte(fiche.PU) } : VIDE;
}

function sousTitre(mode: ModeTypePart, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFormulaire {
  saisie: SaisieTypePart;
  enSaisie: boolean;
  courante: PartsTypes | undefined;
  onChange: (suite: Partial<SaisieTypePart>) => void;
}

function FormulaireTypePart({ saisie, enSaisie, courante, onChange }: Readonly<PropsFormulaire>) {
  return (
    <>
      <Ligne>
        <Champ>
          <Libelle htmlFor="ftp-code">* Code :</Libelle>
          <Saisie id="ftp-code" aria-required maxLength={20} value={saisie.CODE} disabled={!enSaisie} onChange={(event) => onChange({ CODE: event.target.value })} />
        </Champ>
        <Champ>
          <Libelle htmlFor="ftp-libelle">* Libellé :</Libelle>
          <Saisie id="ftp-libelle" aria-required maxLength={50} value={saisie.LIBELLE} disabled={!enSaisie} onChange={(event) => onChange({ LIBELLE: event.target.value })} />
        </Champ>
      </Ligne>
      <Ligne>
        <Champ>
          <Libelle htmlFor="ftp-pu">Prix unitaire :</Libelle>
          <Saisie id="ftp-pu" type="number" step="any" value={saisie.PU} disabled={!enSaisie} onChange={(event) => onChange({ PU: event.target.value })} />
        </Champ>
      </Ligne>
      <Ligne>
        <Champ>
          <Libelle htmlFor="ftp-id">Identifiant</Libelle>
          <Saisie id="ftp-id" value={texte(courante?.IDPARTS_TYPE)} readOnly />
        </Champ>
        <Champ>
          <Libelle htmlFor="ftp-datemaj">Dernière modification</Libelle>
          <Saisie id="ftp-datemaj" value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
        </Champ>
      </Ligne>
    </>
  );
}

interface PropsFiche {
  mode: ModeTypePart;
  fiches: readonly PartsTypes[];
}

function FicheTypePart({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(partsTypesGateway);
  const [liste, setListe] = useState<readonly PartsTypes[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [modeCourant, setModeCourant] = useState<ModeTypePart>(mode);
  const [saisie, setSaisie] = useState<SaisieTypePart>(VIDE);
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  /** RADAffiche : affiche une fiche dans le mode voulu. */
  function afficher(fiche: PartsTypes | undefined, modeVoulu: ModeTypePart) {
    if (!fiche) return;
    setSaisie(saisieDe(fiche));
    setModifie(false);
    setModeCourant(modeVoulu);
    setAvis(null);
  }

  useEffect(() => {
    if (mode !== 'Création') afficher(fiches[0], mode);
  }, []);

  /** Premier, Précédent, Suivant, Dernier (gclFiche:premier…) : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    const borne = rangFiche(rang, liste.length);
    if (borne < 0) return;
    setPosition(borne);
    afficher(liste[borne], modeCourant);
  }

  function changer(suite: Partial<SaisieTypePart>) {
    setSaisie((avant) => ({ ...avant, ...suite }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<PartsTypes | undefined> {
    // Règle d'origine (Fiche type part sociale.Controle_Fiche_Local, l. 744-747) : code et libellé obligatoires.
    const refus = controlerFicheTypePart(saisie);
    if (refus) {
      setAvis({ texte: refus, ton: 'erreur' });
      return undefined;
    }
    const prix = prixSaisi(saisie.PU);
    if (prix === undefined) {
      setAvis({ texte: 'Le prix unitaire doit être un nombre.', ton: 'erreur' });
      return undefined;
    }
    const corps = { CODE: saisie.CODE.trim(), LIBELLE: saisie.LIBELLE.trim(), PU: prix };
    const id = courante ? idTypePart(courante) : undefined;
    try {
      return id === undefined ? await port.create(corps) : await port.update(String(id), corps);
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
      return undefined;
    }
  }

  function retenir(ecrite: PartsTypes) {
    const existe = liste.some((f) => idTypePart(f) === idTypePart(ecrite));
    const suite = existe ? liste.map((f) => (idTypePart(f) === idTypePart(ecrite) ? ecrite : f)) : [...liste, ecrite];
    setListe(suite);
    setPosition(Math.max(0, suite.findIndex((f) => idTypePart(f) === idTypePart(ecrite))));
    setSaisie(saisieDe(ecrite));
    setModifie(false);
    setModeCourant('Modif');
  }

  async function okF5() {
    if (!enSaisie) return;
    setAvis(null);
    const ecrite = await enregistrer();
    if (!ecrite) return;
    retenir(ecrite);
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    setAvis(null);
    let enregistree = false;
    if (enSaisie && modifie) {
      const ecrite = await enregistrer();
      if (!ecrite) return;
      retenir(ecrite);
      enregistree = true;
    }
    setModeCourant('Création');
    setSaisie(VIDE);
    setModifie(false);
    if (enregistree) setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Modifier → Passer_En_Modif). */
  function modifierCtrlM() {
    // Règle d'origine : [COM-R9] [COM-R10] [COM-R19] [COM-R20] [COM-R21] [COM-R22] : voir l'en-tête (À reprendre).
    if (!courante) return;
    afficher(courante, 'Modif');
  }

  const titre = courante ? `Type de part sociale ${texte(courante.CODE)}` : 'Nouveau type de part sociale';

  return (
    <section className="stack" data-page={FICHE} aria-labelledby="t-fiche-type">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-type">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-type">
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
        <FormulaireTypePart saisie={saisie} enSaisie={enSaisie} courante={courante} onChange={changer} />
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
          <Bouton onClick={() => fermer(true)}>
            <Icone nom="x" />
            Fermer
          </Bouton>
          <Bouton variante="principal" aria-keyshortcuts="F5" disabled={!enSaisie} onClick={() => void okF5()}>
            <Icone nom="check" />
            OK (F5)
          </Bouton>
        </Ligne>
      </Carte>
      <MessagesEcran titre="Messages de la fiche type de part sociale" messages={MESSAGES} />
    </section>
  );
}

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesTypesDePartsSocialesFiche() {
  const valeurs = useValeursDialogue();
  const typesPort = useGateway(partsTypesGateway);
  const mode: ModeTypePart = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<PartsTypes[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    typesPort
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idTypePart(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is PartsTypes => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche type part sociale" onFermer={() => fermer(true)} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheTypePart mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
