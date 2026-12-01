import { useEffect, useState } from 'react';
import { partsCodemvtGateway, type PartsCodemvt } from '../../../entities/parts-codemvt';
import { partsHistoriqueMvtGateway } from '../../../entities/parts-historique-mvt';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Case, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  MESSAGE_CHAMPS_OBLIGATOIRES,
  MESSAGE_MOUVEMENTE,
  controlerFicheCodeMouvement,
  estMouvemente,
  idCodeMouvement,
  type ModeCodeMouvement,
  type SaisieCodeMouvement,
} from '../model/codes-mouvements';
import { rangFiche } from '../model/mouvements';

/**
 * Fiche code mouvement (dialogue `liste-des-codes-mouvements-fiche`, fenêtre d'origine Fiche code mouvement sur le
 * modèle Modele_Fiche_Mere), lot L11 — Parts sociales. Champs : « * Code : » (CODE), « * Libellé : » (LIBELLE),
 * « * Sens : » (Sel_SENS → SENS, D ou C), « Contrepartie : » (CONTREPARTIE), identifiant et date de mise à jour
 * (FicheMere_DateMaj) ; docs/specs/fiche_parts_codemvt.md, docs/origine/fiche_parts_codemvt.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }`, refermée par `fermer(true)` : la liste est relue.
 * Écriture par le port de l'entité PARTS_CODEMVT (CRUD du module imports-de-donnees, lot L18) : Controle_Fiche_Local
 * est fait par l'écran avant `create` / `update` (décision L7 appliquée, hypothèse du référent) ; le message d'un refus
 * de l'API (code en double…) est affiché tel quel.
 *
 * À reprendre :
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] à [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche est lue par l'API.
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (Validation, Annulation, parcours) absent : après OK (F5), la fiche
 *   reste ouverte sur le code enregistré ; « Fermer » ne demande pas s'il faut appliquer les modifications.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 * - Le serveur (L18) n'applique encore ni Controle_Fiche_Local ni le refus « Mouvementé ».
 */

const FICHE = 'liste-des-codes-mouvements-fiche';

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_CHAMPS_OBLIGATOIRES, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide, sens autre que D ou C' },
  { nature: 'Information', texte: MESSAGE_MOUVEMENTE, contexte: 'Ouverture en modification d\'un code porté par un mouvement de parts' },
];

const VIDE: SaisieCodeMouvement = { CODE: '', LIBELLE: '', SENS: '', CONTREPARTIE: false };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function saisieDe(fiche: PartsCodemvt | undefined): SaisieCodeMouvement {
  return fiche ? { CODE: texte(fiche.CODE), LIBELLE: texte(fiche.LIBELLE), SENS: texte(fiche.SENS), CONTREPARTIE: fiche.CONTREPARTIE === true } : VIDE;
}

function sousTitre(mode: ModeCodeMouvement, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFormulaire {
  saisie: SaisieCodeMouvement;
  enSaisie: boolean;
  courante: PartsCodemvt | undefined;
  onChange: (suite: Partial<SaisieCodeMouvement>) => void;
}

function FormulaireCodeMouvement({ saisie, enSaisie, courante, onChange }: Readonly<PropsFormulaire>) {
  return (
    <>
      <Ligne>
        <Champ>
          <Libelle htmlFor="fcm-code">* Code :</Libelle>
          <Saisie id="fcm-code" aria-required maxLength={20} value={saisie.CODE} disabled={!enSaisie} onChange={(event) => onChange({ CODE: event.target.value })} />
        </Champ>
        <Champ>
          <Libelle htmlFor="fcm-libelle">* Libellé :</Libelle>
          <Saisie id="fcm-libelle" aria-required value={saisie.LIBELLE} disabled={!enSaisie} onChange={(event) => onChange({ LIBELLE: event.target.value })} />
        </Champ>
      </Ligne>
      <Ligne>
        <Champ>
          <Libelle htmlFor="fcm-sens">* Sens :</Libelle>
          <Liste id="fcm-sens" aria-required value={saisie.SENS} disabled={!enSaisie} onChange={(event) => onChange({ SENS: event.target.value })}>
            <option value=""></option>
            <option value="D">D</option>
            <option value="C">C</option>
          </Liste>
        </Champ>
        <Champ>
          <Libelle className="check" htmlFor="fcm-contrepartie">
            <Case id="fcm-contrepartie" checked={saisie.CONTREPARTIE} disabled={!enSaisie} onChange={(event) => onChange({ CONTREPARTIE: event.target.checked })} /> Contrepartie :
          </Libelle>
        </Champ>
      </Ligne>
      <Ligne>
        <Champ>
          <Libelle htmlFor="fcm-id">Identifiant</Libelle>
          <Saisie id="fcm-id" value={texte(courante?.IDPARTS_CODEMVT)} readOnly />
        </Champ>
        <Champ>
          <Libelle htmlFor="fcm-datemaj">Dernière modification</Libelle>
          <Saisie id="fcm-datemaj" value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
        </Champ>
      </Ligne>
    </>
  );
}

interface PropsFiche {
  mode: ModeCodeMouvement;
  fiches: readonly PartsCodemvt[];
  mouvements: ReadonlyArray<{ IDPARTS_CODEMVT?: number }>;
}

function FicheCodeMouvement({ mode, fiches, mouvements }: Readonly<PropsFiche>) {
  const port = useGateway(partsCodemvtGateway);
  const [liste, setListe] = useState<readonly PartsCodemvt[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [modeCourant, setModeCourant] = useState<ModeCodeMouvement>(mode);
  const [saisie, setSaisie] = useState<SaisieCodeMouvement>(VIDE);
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  /**
   * RADAffiche → RADAffiche_Local : affiche une fiche ; un code mouvementé ouvert en modification passe en
   * consultation avec « Mouvementé (modification impossible) » (fiche_parts_codemvt.md l. 782-787).
   */
  function afficher(fiche: PartsCodemvt | undefined, modeVoulu: ModeCodeMouvement) {
    if (!fiche) return;
    setSaisie(saisieDe(fiche));
    setModifie(false);
    const mouvemente = estMouvemente(idCodeMouvement(fiche), modeVoulu, mouvements);
    setModeCourant(mouvemente ? 'Visu' : modeVoulu);
    setAvis(mouvemente ? { texte: MESSAGE_MOUVEMENTE, ton: 'info' } : null);
  }

  useEffect(() => {
    if (mode !== 'Création') afficher(fiches[0], mode);
  }, []);

  /** Premier, Precedent, Suivant, Dernier (gclFiche:premier…) : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    const borne = rangFiche(rang, liste.length);
    if (borne < 0) return;
    setPosition(borne);
    afficher(liste[borne], mode === 'Visu' ? 'Visu' : modeCourant);
  }

  function changer(suite: Partial<SaisieCodeMouvement>) {
    setSaisie((avant) => ({ ...avant, ...suite }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<PartsCodemvt | undefined> {
    // Règle d'origine (Fiche code mouvement.Controle_Fiche_Local, l. 744-755) : code, libellé obligatoires, sens D ou C.
    const refus = controlerFicheCodeMouvement(saisie);
    if (refus) {
      setAvis({ texte: refus, ton: 'erreur' });
      return undefined;
    }
    const corps = { CODE: saisie.CODE.trim(), LIBELLE: saisie.LIBELLE.trim(), SENS: saisie.SENS, CONTREPARTIE: saisie.CONTREPARTIE };
    const id = courante ? idCodeMouvement(courante) : undefined;
    try {
      return id === undefined ? await port.create(corps) : await port.update(String(id), corps);
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
      return undefined;
    }
  }

  function retenir(ecrite: PartsCodemvt) {
    const existe = liste.some((f) => idCodeMouvement(f) === idCodeMouvement(ecrite));
    const suite = existe ? liste.map((f) => (idCodeMouvement(f) === idCodeMouvement(ecrite) ? ecrite : f)) : [...liste, ecrite];
    setListe(suite);
    setPosition(Math.max(0, suite.findIndex((f) => idCodeMouvement(f) === idCodeMouvement(ecrite))));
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

  /** Origine (Modifier → Passer_En_Modif), puis RADAffiche (déduction) : un code mouvementé reste en consultation. */
  function modifierCtrlM() {
    // Règle d'origine : [COM-R9] [COM-R10] [COM-R19] [COM-R20] [COM-R21] [COM-R22] : voir l'en-tête (À reprendre).
    if (!courante) return;
    afficher(courante, 'Modif');
  }

  const titre = courante ? `Code mouvement ${texte(courante.CODE)}` : 'Nouveau code mouvement';

  return (
    <section className="stack" data-page={FICHE} aria-labelledby="t-fiche-codemvt">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-codemvt">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-codemvt">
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
        <FormulaireCodeMouvement saisie={saisie} enSaisie={enSaisie} courante={courante} onChange={changer} />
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
      <MessagesEcran titre="Messages de la fiche code mouvement" messages={MESSAGES} />
    </section>
  );
}

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

interface Chargement {
  fiches: PartsCodemvt[];
  mouvements: ReadonlyArray<{ IDPARTS_CODEMVT?: number }>;
}

export default function ListeDesCodesMouvementsFiche() {
  const valeurs = useValeursDialogue();
  const codesPort = useGateway(partsCodemvtGateway);
  const mouvementsPort = useGateway(partsHistoriqueMvtGateway);
  const mode: ModeCodeMouvement = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [charge, setCharge] = useState<Chargement | null>(mode === 'Création' ? { fiches: [], mouvements: [] } : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    Promise.all([codesPort.list(), mouvementsPort.list()])
      .then(([lignes, mouvements]) => {
        const parId = new Map(lignes.map((ligne) => [idCodeMouvement(ligne), ligne]));
        setCharge({ fiches: ids.map((id) => parId.get(id)).filter((ligne): ligne is PartsCodemvt => ligne !== undefined), mouvements });
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche code mouvement" onFermer={() => fermer(true)} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {charge && <FicheCodeMouvement mode={mode} fiches={charge.fiches} mouvements={charge.mouvements} />}
    </Dialogue>
  );
}
