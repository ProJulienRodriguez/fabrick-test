// Écran construit sur sa maquette (docs/maquettes/table_parts_historique_mvt.html, section « fiche ») : mêmes blocs et classes, branché.
import { useEffect, useState, type MouseEvent } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { partsCodemvtGateway, type PartsCodemvt } from '../../../entities/parts-codemvt';
import { partsHistoriqueMvtGateway, type PartsHistoriqueMvt } from '../../../entities/parts-historique-mvt';
import { partsLibelleMvtGateway, type PartsLibelleMvt } from '../../../entities/parts-libelle-mvt';
import { partsTypesGateway, type PartsTypes } from '../../../entities/parts-types';
import { societeGateway } from '../../../entities/societe';
import {
  Aide,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Espace,
  Etiquette,
  GrilleFormulaire,
  Grille,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Point,
  Repli,
  Saisie,
  SectionFormulaire,
  ZoneTexte,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Dialogue, DialogueSaisie, DialogueSelection, Message, formatDateHeure, formatNombre } from '../../../shared/ui';
import {
  ENREGISTRE,
  champsSaisissables,
  devalidationVisible,
  libelleAutomatique,
  motifConsultationSeule,
  rangFiche,
  type ChampsSaisissables,
  type ModeFicheMouvement,
} from '../model/mouvements';

/**
 * Fiche mouvement part sociale (dialogue `liste-de-l-historique-des-parts-fiche`, lot L11), fenêtre d'origine sur le
 * modèle Modele_Fiche_Mere (docs/origine/fiche_parts_historique_mvt.md, docs/specs/fiche_parts_historique_mvt.md).
 * Ouverte par `ouvrir(…, { mode, ids })` (liste de l'historique), `{ mode, IDPARTS_HISTORIQUE }` ou
 * `{ mode: 'Création', IDAPPORTEURS }` (fiche apporteur : sInfoSup) ; refermée par `fermer(true)`.
 *
 * Écritures par les opérations du contrat (CONTRAT-LOT.md) : `creer`, `:id/modifier`, `:id/devalider`. Le serveur
 * applique Maj_champ, les champs obligatoires, le dernier arrêté, le solde de parts, le numéro d'ordre et la
 * contrepartie, et renvoie le message d'origine, affiché tel quel. L'interface grise les champs comme Maj_champ et
 * ouvre en consultation un mouvement de contrepartie ou validé (RADAffiche), avec le même message.
 *
 * À reprendre :
 * - Les lectures du modèle de fiche à l'ouverture (journal de bord, compteur SYS_CompteurJDB, paramètres) relèvent
 *   des services du socle (DEC-13) ; [COM-R9] [COM-R10] (blocage) : contrôle de version du serveur (DEC-26) ;
 *   [COM-R19] à [COM-R22] : sans objet, la fiche est lue par l'API.
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (Validation, Annulation, parcours) absent : après OK (F5), la fiche
 *   reste ouverte sur le mouvement enregistré ; « Fermer » ne demande pas s'il faut appliquer les modifications.
 * - « Imprimer » (RADImprime) : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, dont
 *   le texte n'est pas dans les documents.
 * - Libellé de la première ligne des listes d'apporteurs (Variables.sAucun) : absent des documents.
 */

const FICHE = 'liste-de-l-historique-des-parts-fiche';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function nombre(valeur: string): number {
  const lu = Number(valeur.replace(',', '.'));
  return Number.isFinite(lu) ? lu : 0;
}

/** Date du jour « AAAA-MM-JJ » (RADAffiche en création : date_mvt = gdate). */
function aujourdhui(): string {
  const jour = new Date();
  const deux = (n: number) => String(n).padStart(2, '0');
  return `${jour.getFullYear()}-${deux(jour.getMonth() + 1)}-${deux(jour.getDate())}`;
}

/** Valeurs saisies de la fiche (champs de PARTS_HISTORIQUE_MVT et codes des deux apporteurs). */
interface SaisieMouvement {
  NUM_ORDRE: string;
  CAMPAGNE: string;
  NUM_FOLIO: string;
  DATE_MVT: string;
  IDPARTS_TYPE: string;
  IDPARTS_CODEMVT: string;
  DEBIT: string;
  CREDIT: string;
  LIBELLE: string;
  OBSERVATION: string;
  IDAPPORTEURS: string;
  IDAPPORTEURS_CONTREPARTIE: string;
  MOUVEMENT_VALIDE: boolean;
  codeApporteur: string;
  codeContrepartie: string;
}

function idTexte(valeur: number | undefined): string {
  return valeur ? String(valeur) : '';
}

function saisieDepuis(m: PartsHistoriqueMvt, apporteurs: Apporteurs[]): SaisieMouvement {
  const code = (id: number | undefined) => texte(apporteurs.find((a) => a.IDAPPORTEURS === id)?.CODE_APPORTEUR);
  return {
    NUM_ORDRE: texte(m.NUM_ORDRE),
    CAMPAGNE: texte(m.CAMPAGNE),
    NUM_FOLIO: texte(m.NUM_FOLIO),
    DATE_MVT: texte(m.DATE_MVT).slice(0, 10),
    IDPARTS_TYPE: idTexte(m.IDPARTS_TYPE),
    IDPARTS_CODEMVT: idTexte(m.IDPARTS_CODEMVT),
    DEBIT: texte(m.DEBIT ?? 0),
    CREDIT: texte(m.CREDIT ?? 0),
    LIBELLE: texte(m.LIBELLE),
    OBSERVATION: texte(m.OBSERVATION),
    IDAPPORTEURS: idTexte(m.IDAPPORTEURS),
    IDAPPORTEURS_CONTREPARTIE: idTexte(m.IDAPPORTEURS_CONTREPARTIE),
    MOUVEMENT_VALIDE: m.MOUVEMENT_VALIDE === true,
    codeApporteur: code(m.IDAPPORTEURS),
    codeContrepartie: code(m.IDAPPORTEURS_CONTREPARTIE),
  };
}

/** RADAffiche en création : campagne en cours, date du jour, apporteur reçu de l'appelant (sInfoSup). */
function saisieNouvelle(campagne: number | undefined, idApporteur: number, apporteurs: Apporteurs[]): SaisieMouvement {
  return saisieDepuis({ CAMPAGNE: campagne, DATE_MVT: aujourdhui(), IDAPPORTEURS: idApporteur > 0 ? idApporteur : undefined, DEBIT: 0, CREDIT: 0 }, apporteurs);
}

function idOuAbsent(valeur: string): number | undefined {
  return valeur === '' ? undefined : Number(valeur);
}

/** Corps de `creer` / `:id/modifier` : colonnes de la table ; un champ non saisissable part à 0 (Maj_champ). */
function corpsMouvement(s: SaisieMouvement, champs: ChampsSaisissables): Record<string, unknown> {
  return {
    CAMPAGNE: idOuAbsent(s.CAMPAGNE.trim()),
    NUM_FOLIO: s.NUM_FOLIO,
    DATE_MVT: s.DATE_MVT || undefined,
    IDPARTS_TYPE: idOuAbsent(s.IDPARTS_TYPE),
    IDPARTS_CODEMVT: idOuAbsent(s.IDPARTS_CODEMVT),
    DEBIT: champs.debit ? nombre(s.DEBIT) : 0,
    CREDIT: champs.credit ? nombre(s.CREDIT) : 0,
    LIBELLE: s.LIBELLE,
    OBSERVATION: s.OBSERVATION,
    IDAPPORTEURS: idOuAbsent(s.IDAPPORTEURS),
    IDAPPORTEURS_CONTREPARTIE: champs.contrepartie ? idOuAbsent(s.IDAPPORTEURS_CONTREPARTIE) : 0,
    MOUVEMENT_VALIDE: s.MOUVEMENT_VALIDE,
  };
}

interface ReferentielsFiche {
  codes: PartsCodemvt[];
  types: PartsTypes[];
  apporteurs: Apporteurs[];
}

type AvisFiche = { texte: string; ton: 'info' | 'succes' | 'erreur' };

interface PropsFormulaire {
  saisie: SaisieMouvement;
  enSaisie: boolean;
  champs: ChampsSaisissables;
  referentiels: ReferentielsFiche;
  onChange: (suite: Partial<SaisieMouvement>) => void;
  onCodeMouvement: (id: string) => void;
  onApporteur: (role: 'apporteur' | 'contrepartie', id: string) => void;
  onCodeApporteur: (role: 'apporteur' | 'contrepartie', code: string) => void;
  onChoisirLibelle: () => void;
}

/** Champs de la fiche, en quatre intertitres (maquette) : enregistrement, mouvement, apporteurs, libellé. */
function FormulaireMouvementPart({ saisie, enSaisie, champs, referentiels, onChange, onCodeMouvement, onApporteur, onCodeApporteur, onChoisirLibelle }: Readonly<PropsFormulaire>) {
  const lectureSeule = !enSaisie;
  const choisirLibelle = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (enSaisie) onChoisirLibelle();
  };
  return (
    <GrilleFormulaire>
      <SectionFormulaire>Enregistrement</SectionFormulaire>
      <Champ>
        <Libelle htmlFor="fph-ordre">* Numéro d'ordre :</Libelle>
        {/* Attribué par le serveur à la création, jamais modifié ensuite (CONTRAT-LOT.md). */}
        <Saisie id="fph-ordre" aria-required="true" value={saisie.NUM_ORDRE} readOnly />
      </Champ>
      <Champ>
        <Libelle htmlFor="fph-campagne">* Campagne :</Libelle>
        <Saisie id="fph-campagne" inputMode="numeric" aria-required="true" value={saisie.CAMPAGNE} disabled={lectureSeule} onChange={(event) => onChange({ CAMPAGNE: event.target.value })} />
      </Champ>
      <Champ>
        <Libelle htmlFor="fph-folio">Numéro de folio</Libelle>
        <Saisie id="fph-folio" inputMode="numeric" value={saisie.NUM_FOLIO} disabled={lectureSeule} onChange={(event) => onChange({ NUM_FOLIO: event.target.value })} />
      </Champ>
      <Champ>
        <Libelle htmlFor="fph-date">* Date mouvement :</Libelle>
        <Saisie id="fph-date" type="date" aria-required="true" value={saisie.DATE_MVT} disabled={lectureSeule} onChange={(event) => onChange({ DATE_MVT: event.target.value })} />
      </Champ>
      <Champ pleineLargeur>
        <Libelle className="check" htmlFor="fph-valide">
          <Case id="fph-valide" className={saisie.MOUVEMENT_VALIDE ? 'switch' : 'switch switch--off'} checked={saisie.MOUVEMENT_VALIDE} disabled={lectureSeule} aria-describedby="fph-valide-aide" onChange={(event) => onChange({ MOUVEMENT_VALIDE: event.target.checked })} /> Mouvement validé
        </Libelle>
        <Aide id="fph-valide-aide">Un mouvement validé se dévalide (bouton « Dévalider ») pour repasser en modification.</Aide>
      </Champ>
      <SectionFormulaire>Mouvement</SectionFormulaire>
      <Champ>
        <Libelle htmlFor="fph-part">* Part :</Libelle>
        <Liste id="fph-part" aria-required="true" value={saisie.IDPARTS_TYPE} disabled={lectureSeule} onChange={(event) => onChange({ IDPARTS_TYPE: event.target.value })}>
          <option value=""></option>
          {referentiels.types.map((t) => (
            <option key={t.IDPARTS_TYPE} value={String(t.IDPARTS_TYPE)}>
              {texte(t.LIBELLE)}
            </option>
          ))}
        </Liste>
      </Champ>
      <Champ>
        <Libelle htmlFor="fph-codemvt">* Mouvement :</Libelle>
        <Liste id="fph-codemvt" aria-required="true" value={saisie.IDPARTS_CODEMVT} disabled={lectureSeule} onChange={(event) => onCodeMouvement(event.target.value)}>
          <option value=""></option>
          {referentiels.codes.map((c) => (
            <option key={c.IDPARTS_CODEMVT} value={String(c.IDPARTS_CODEMVT)}>{`${texte(c.CODE)} · ${texte(c.LIBELLE)}`}</option>
          ))}
        </Liste>
      </Champ>
      <Champ>
        <Libelle htmlFor="fph-debit">* Débit :</Libelle>
        <Saisie id="fph-debit" inputMode="numeric" aria-required={champs.debit} value={saisie.DEBIT} disabled={lectureSeule || !champs.debit} onChange={(event) => onChange({ DEBIT: event.target.value })} />
      </Champ>
      <Champ>
        <Libelle htmlFor="fph-credit">* Crédit :</Libelle>
        <Saisie id="fph-credit" inputMode="numeric" aria-required={champs.credit} value={saisie.CREDIT} disabled={lectureSeule || !champs.credit} onChange={(event) => onChange({ CREDIT: event.target.value })} />
      </Champ>
      <SectionFormulaire>Apporteur et contrepartie</SectionFormulaire>
      <Champ pleineLargeur>
        <Libelle htmlFor="fph-appt">* Apporteur :</Libelle>
        <Ligne>
          <Saisie id="fph-appt" aria-required="true" value={saisie.codeApporteur} disabled={lectureSeule} onChange={(event) => onCodeApporteur('apporteur', event.target.value)} />
          <Liste aria-label="Apporteur" value={saisie.IDAPPORTEURS} disabled={lectureSeule} onChange={(event) => onApporteur('apporteur', event.target.value)}>
            <option value="">—</option>
            {referentiels.apporteurs.map((a) => (
              <option key={a.IDAPPORTEURS} value={String(a.IDAPPORTEURS)}>
                {texte(a.RAISON_SOCIALE)}
              </option>
            ))}
          </Liste>
        </Ligne>
      </Champ>
      <Champ pleineLargeur>
        <Libelle htmlFor="fph-contre">* Contrepartie :</Libelle>
        <Ligne>
          <Saisie id="fph-contre" aria-required={champs.contrepartie} value={saisie.codeContrepartie} disabled={lectureSeule || !champs.contrepartie} onChange={(event) => onCodeApporteur('contrepartie', event.target.value)} />
          <Liste aria-label="Apporteur en contrepartie" value={saisie.IDAPPORTEURS_CONTREPARTIE} disabled={lectureSeule || !champs.contrepartie} onChange={(event) => onApporteur('contrepartie', event.target.value)}>
            <option value="">—</option>
            {referentiels.apporteurs.map((a) => (
              <option key={a.IDAPPORTEURS} value={String(a.IDAPPORTEURS)}>
                {texte(a.RAISON_SOCIALE)}
              </option>
            ))}
          </Liste>
        </Ligne>
      </Champ>
      <SectionFormulaire>Libellé et observation</SectionFormulaire>
      <Champ pleineLargeur>
        <Libelle htmlFor="fph-libelle">Libellé</Libelle>
        <Ligne>
          <Saisie id="fph-libelle" value={saisie.LIBELLE} disabled={lectureSeule} onChange={(event) => onChange({ LIBELLE: event.target.value })} />
          <a className="btn btn--ghost btn--small" href="#/liste-des-libelles-des-mouvements" aria-disabled={lectureSeule} onClick={choisirLibelle}>
            <Icone nom="list" />
            Choisir un libellé de mouvement
          </a>
        </Ligne>
      </Champ>
      <Champ pleineLargeur>
        <Libelle htmlFor="fph-obs">Observation</Libelle>
        <ZoneTexte id="fph-obs" value={saisie.OBSERVATION} disabled={lectureSeule} onChange={(event) => onChange({ OBSERVATION: event.target.value })} />
      </Champ>
    </GrilleFormulaire>
  );
}

/** Bande d'informations du mouvement (maquette) : apporteur, contrepartie, sens et quantité, état, date de mise à jour. */
function ResumeMouvementPart({ saisie, referentiels, dateMaj }: Readonly<{ saisie: SaisieMouvement; referentiels: ReferentielsFiche; dateMaj: string | undefined }>) {
  const nom = (id: string) => texte(referentiels.apporteurs.find((a) => String(a.IDAPPORTEURS) === id)?.RAISON_SOCIALE);
  const debit = nombre(saisie.DEBIT);
  const credit = nombre(saisie.CREDIT);
  let sens = '—';
  if (debit > 0) sens = `Débit de ${formatNombre(debit)} parts`;
  else if (credit > 0) sens = `Crédit de ${formatNombre(credit)} parts`;
  return (
    <aside className="stack" aria-label="Informations sur le mouvement">
      {/* Colonne latérale étroite (un tiers) : blocs empilés, pour que les libellés ne débordent pas. */}
      <div className="stack">
        <div>
          <Etiquette>Apporteur</Etiquette>
          <p>{[saisie.codeApporteur, nom(saisie.IDAPPORTEURS)].filter(Boolean).join(' · ') || '—'}</p>
        </div>
        <div>
          <Etiquette>Contrepartie</Etiquette>
          <p>{[saisie.codeContrepartie, nom(saisie.IDAPPORTEURS_CONTREPARTIE)].filter(Boolean).join(' · ') || 'sans contrepartie'}</p>
        </div>
        <div>
          <Etiquette>Sens</Etiquette>
          <p>{sens}</p>
        </div>
        <div>
          <Etiquette>État</Etiquette>
          <p>
            {saisie.MOUVEMENT_VALIDE ? (
              <Badge ton="succes">
                <Point />
                Validé
              </Badge>
            ) : (
              <Badge>Non validé</Badge>
            )}
          </p>
        </div>
      </div>
      <Repli titre="Données techniques">
        <Champ>
          <Libelle htmlFor="fph-datemaj">Date de mise à jour</Libelle>
          <Saisie id="fph-datemaj" value={formatDateHeure(dateMaj)} readOnly />
        </Champ>
      </Repli>
    </aside>
  );
}

function titreModeFiche(mode: ModeFicheMouvement): string {
  if (mode === 'Visu') return 'consultation';
  return mode === 'Modif' ? 'modification' : 'création';
}

export default function ListeDeLHistoriqueDesPartsFiche() {
  const valeurs = useValeursDialogue();
  const modeInitial: ModeFicheMouvement = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const idsListe = Array.isArray(valeurs.ids) ? valeurs.ids.map(Number) : [];
  const idsRecus = valeurs.IDPARTS_HISTORIQUE === undefined ? idsListe : [...idsListe, Number(valeurs.IDPARTS_HISTORIQUE)];
  const idApporteurRecu = Number(valeurs.IDAPPORTEURS ?? 0);

  const mouvementsPort = useGateway(partsHistoriqueMvtGateway);
  const codesPort = useGateway(partsCodemvtGateway);
  const typesPort = useGateway(partsTypesGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const libellesPort = useGateway(partsLibelleMvtGateway);
  const societePort = useGateway(societeGateway);

  const [referentiels, setReferentiels] = useState<ReferentielsFiche>({ codes: [], types: [], apporteurs: [] });
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [fiches, setFiches] = useState<PartsHistoriqueMvt[]>([]);
  const [position, setPosition] = useState(0);
  const [mode, setMode] = useState<ModeFicheMouvement>(modeInitial);
  const [saisie, setSaisie] = useState<SaisieMouvement>(() => saisieNouvelle(undefined, idApporteurRecu, []));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<AvisFiche | null>(null);
  const [motDePasse, setMotDePasse] = useState<string | null>(null);
  const [libelles, setLibelles] = useState<PartsLibelleMvt[] | null>(null);
  const [libelleChoisi, setLibelleChoisi] = useState<number[]>([]);

  const courante = mode === 'Création' ? undefined : fiches[position];
  const enSaisie = mode !== 'Visu';
  const codeMouvement = referentiels.codes.find((c) => String(c.IDPARTS_CODEMVT) === saisie.IDPARTS_CODEMVT);
  const champs = champsSaisissables(codeMouvement);

  /** RADAffiche : affiche une fiche ; en modification, un mouvement de contrepartie ou validé passe en consultation. */
  function afficher(m: PartsHistoriqueMvt | undefined, modeVoulu: ModeFicheMouvement, apporteurs: Apporteurs[] = referentiels.apporteurs) {
    if (!m) return;
    setSaisie(saisieDepuis(m, apporteurs));
    setModifie(false);
    const motif = modeVoulu === 'Modif' ? motifConsultationSeule(m) : undefined;
    setMode(motif ? 'Visu' : modeVoulu);
    setAvis(motif ? { texte: motif, ton: 'info' } : null);
  }

  async function charger() {
    try {
      const [codes, types, apporteurs, societe, mouvements] = await Promise.all([
        codesPort.list(),
        typesPort.list(),
        apporteursPort.list(),
        societePort.list(),
        modeInitial === 'Création' ? Promise.resolve([] as PartsHistoriqueMvt[]) : mouvementsPort.list(),
      ]);
      setReferentiels({ codes, types, apporteurs });
      const campagne = societe[0]?.CampagneEnCours;
      setCampagneEnCours(campagne);
      if (modeInitial === 'Création') {
        setSaisie(saisieNouvelle(campagne, idApporteurRecu, apporteurs));
        return;
      }
      const choisies = idsRecus.map((id) => mouvements.find((m) => m.IDPARTS_HISTORIQUE === id)).filter((m): m is PartsHistoriqueMvt => m !== undefined);
      setFiches(choisies);
      setPosition(0);
      afficher(choisies[0], modeInitial, apporteurs);
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  function changer(suite: Partial<SaisieMouvement>) {
    setSaisie((avant) => ({ ...avant, ...suite }));
    setModifie(true);
  }

  /** Generation_Libelle_Auto, appelée après le choix d'un apporteur ou d'une contrepartie. */
  function avecLibelleAuto(s: SaisieMouvement): SaisieMouvement {
    const code = referentiels.codes.find((c) => String(c.IDPARTS_CODEMVT) === s.IDPARTS_CODEMVT);
    const libelle = libelleAutomatique({
      contrepartieSaisissable: champsSaisissables(code).contrepartie,
      idApporteur: Number(s.IDAPPORTEURS || 0),
      idContrepartie: Number(s.IDAPPORTEURS_CONTREPARTIE || 0),
      libelleMouvement: texte(code?.LIBELLE),
      codeApporteur: s.codeApporteur,
      codeContrepartie: s.codeContrepartie,
    });
    return libelle === undefined ? s : { ...s, LIBELLE: libelle };
  }

  /** IDPARTS_CODEMVT (sélection d'une ligne) → Maj_champ : les champs non saisissables passent à 0. */
  function choisirCodeMouvement(id: string) {
    const code = referentiels.codes.find((c) => String(c.IDPARTS_CODEMVT) === id);
    const suite = champsSaisissables(code);
    changer({
      IDPARTS_CODEMVT: id,
      ...(suite.debit ? {} : { DEBIT: '0' }),
      ...(suite.credit ? {} : { CREDIT: '0' }),
      ...(suite.contrepartie ? {} : { IDAPPORTEURS_CONTREPARTIE: '', codeContrepartie: '' }),
    });
  }

  function choisirApporteur(role: 'apporteur' | 'contrepartie', id: string) {
    const code = texte(referentiels.apporteurs.find((a) => String(a.IDAPPORTEURS) === id)?.CODE_APPORTEUR);
    const suite = role === 'apporteur' ? { IDAPPORTEURS: id, codeApporteur: code } : { IDAPPORTEURS_CONTREPARTIE: id, codeContrepartie: code };
    setSaisie((avant) => avecLibelleAuto({ ...avant, ...suite }));
    setModifie(true);
  }

  /** Saisie_MC : le code saisi positionne la liste (Positionne_Code). */
  function saisirCodeApporteur(role: 'apporteur' | 'contrepartie', code: string) {
    const trouve = referentiels.apporteurs.find((a) => texte(a.CODE_APPORTEUR).toLowerCase() === code.trim().toLowerCase());
    const id = idTexte(trouve?.IDAPPORTEURS);
    const suite = role === 'apporteur' ? { IDAPPORTEURS: id, codeApporteur: code } : { IDAPPORTEURS_CONTREPARTIE: id, codeContrepartie: code };
    setSaisie((avant) => avecLibelleAuto({ ...avant, ...suite }));
    setModifie(true);
  }

  /** Validation : création (`creer`) ou modification (`:id/modifier`) ; message de l'API tel quel. */
  async function enregistrer(): Promise<PartsHistoriqueMvt | undefined> {
    const corps = corpsMouvement(saisie, champs);
    try {
      const id = courante?.IDPARTS_HISTORIQUE;
      return id === undefined ? await mouvementsPort.creer(corps) : await mouvementsPort.modifier(String(id), corps);
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
      return undefined;
    }
  }

  function remplacerFiche(ecrite: PartsHistoriqueMvt) {
    const autres = fiches.filter((f) => f.IDPARTS_HISTORIQUE !== ecrite.IDPARTS_HISTORIQUE);
    const suite = courante ? fiches.map((f) => (f.IDPARTS_HISTORIQUE === ecrite.IDPARTS_HISTORIQUE ? ecrite : f)) : [...autres, ecrite];
    setFiches(suite);
    setPosition(Math.max(0, suite.findIndex((f) => f.IDPARTS_HISTORIQUE === ecrite.IDPARTS_HISTORIQUE)));
  }

  async function okF5() {
    if (!enSaisie) return;
    setAvis(null);
    const ecrite = await enregistrer();
    if (!ecrite) return;
    remplacerFiche(ecrite);
    afficher(ecrite, 'Modif');
    setAvis({ texte: ENREGISTRE, ton: 'succes' });
  }

  /** Nouveau (Ins.) : Validation_Creation_Cascade, la fiche en cours est enregistrée puis une fiche vierge s'ouvre. */
  async function nouveauIns() {
    setAvis(null);
    let enregistree = false;
    if (enSaisie && modifie) {
      const ecrite = await enregistrer();
      if (!ecrite) return;
      remplacerFiche(ecrite);
      enregistree = true;
    }
    setMode('Création');
    setSaisie(saisieNouvelle(campagneEnCours, idApporteurRecu, referentiels.apporteurs));
    setModifie(false);
    if (enregistree) setAvis({ texte: ENREGISTRE, ton: 'succes' });
  }

  /** Modifier (Ctrl+M) : Passer_En_Modif, puis RADAffiche (contrepartie ou mouvement validé : consultation). */
  function modifierCtrlM() {
    // Règle d'origine : [COM-R9] [COM-R10] [COM-R19] [COM-R20] [COM-R21] [COM-R22] : voir l'en-tête (À reprendre).
    if (!courante) return;
    afficher(courante, 'Modif');
  }

  function parcourir(rang: number) {
    if (mode === 'Création') return;
    const borne = rangFiche(rang, fiches.length);
    if (borne < 0) return;
    setPosition(borne);
    afficher(fiches[borne], modeInitial === 'Visu' ? 'Visu' : mode);
  }

  /** Dévalider (Dévalider) : mot de passe de niveau 3, puis la fiche repasse en modification. */
  async function devalider(mdp: string) {
    if (!courante?.IDPARTS_HISTORIQUE) return;
    setAvis(null);
    // Règle d'origine : [COM-R6] niveau refusé → « Accès protégé niveau 3 refusé. » (message du serveur, tel quel).
    try {
      const issue = await mouvementsPort.devalider(String(courante.IDPARTS_HISTORIQUE), mdp);
      if (issue.statut === 'autorisation_requise') {
        setMotDePasse(issue.question);
        return;
      }
      remplacerFiche(issue.mouvement);
      setSaisie(saisieDepuis(issue.mouvement, referentiels.apporteurs));
      setMode('Modif');
      setAvis({ texte: ENREGISTRE, ton: 'succes' });
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  /** Bouton « Choisir un libellé de mouvement » (Menu_PARTS_LIBELLE_MVT_Modal) : liste des libellés types. */
  async function ouvrirLibelles() {
    try {
      setLibelleChoisi([]);
      setLibelles(await libellesPort.list());
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
    }
  }

  function retenirLibelle() {
    const choisi = libelles?.[libelleChoisi[0] ?? -1];
    setLibelles(null);
    if (choisi) changer({ LIBELLE: texte(choisi.LIBELLE) });
  }

  const libelleMouvement = texte(codeMouvement?.LIBELLE);
  const titre = courante ? `${libelleMouvement || 'Mouvement de parts'} n° ${texte(courante.NUM_ORDRE)}` : 'Nouveau mouvement de parts sociales';
  const sousTitre = [
    `campagne ${saisie.CAMPAGNE || '—'}`,
    saisie.NUM_FOLIO ? `folio ${saisie.NUM_FOLIO}` : '',
    saisie.MOUVEMENT_VALIDE ? 'mouvement validé' : 'mouvement non validé',
    courante ? `fiche ${position + 1} sur ${fiches.length}` : '',
    titreModeFiche(mode),
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <Dialogue titre="Fiche mouvement part sociale" onFermer={() => fermer(true)} actions={null}>
      <section className="stack" data-page={FICHE} aria-labelledby="t-fiche-mvt">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="t-fiche-mvt">{titre}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>{sousTitre}</CarteSousTitre>
        </Carte>
        {avis && <Message texte={avis.texte} ton={avis.ton} />}
        <Grille colonnes="principale">
          <Carte aria-labelledby="t-saisie-mvt">
            <CarteEnTete>
              <h3 className="card__title" id="t-saisie-mvt">
                Fiche mouvement part sociale
              </h3>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir(0)}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position - 1)}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position + 1)}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir(fiches.length - 1)}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <Aide>Les champs marqués * sont obligatoires.</Aide>
            <FormulaireMouvementPart
              saisie={saisie}
              enSaisie={enSaisie}
              champs={champs}
              referentiels={referentiels}
              onChange={changer}
              onCodeMouvement={choisirCodeMouvement}
              onApporteur={choisirApporteur}
              onCodeApporteur={saisirCodeApporteur}
              onChoisirLibelle={() => void ouvrirLibelles()}
            />
            <CartePied>
              <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void okF5()}>
                <Icone nom="check" />
                OK (F5)
              </Bouton>
              <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
                <Icone nom="edit" />
                Modifier (Ctrl+M)
              </Bouton>
              {devalidationVisible(courante, modeInitial) && (
                <Bouton onClick={() => void devalider('')}>
                  <Icone nom="lock" />
                  Dévalider
                </Bouton>
              )}
              <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
                <Icone nom="plus" />
                Nouveau (Ins.)
              </Bouton>
              <Espace />
              <MenuDeroulant libelle="Plus d'actions" open>
                {/* À reprendre : RADImprime affiche Variables.sEnCoursDev (texte absent des documents) ; aucune impression propre à la fiche. */}
                <Bouton onClick={() => setAvis(null)}>
                  <Icone nom="print" />
                  Imprimer
                </Bouton>
              </MenuDeroulant>
              <Bouton onClick={() => fermer(true)}>
                <Icone nom="x" />
                Fermer
              </Bouton>
            </CartePied>
          </Carte>
          <ResumeMouvementPart saisie={saisie} referentiels={referentiels} dateMaj={courante?.DATEHEURE_MODIFICATION} />
        </Grille>
      </section>
      {motDePasse !== null && (
        <DialogueSaisie
          titre="Dévalider"
          texte={motDePasse}
          etiquette="Mot de passe"
          masque
          onValider={(valeur) => {
            setMotDePasse(null);
            void devalider(valeur);
          }}
          onAnnuler={() => setMotDePasse(null)}
        />
      )}
      {libelles && (
        <DialogueSelection
          ecran="liste-des-libelles-des-mouvements"
          titre="Liste des libellés des mouvements"
          colonnes={[
            { nom: 'CODE', libelle: 'Code' },
            { nom: 'LIBELLE', libelle: 'Libellé' },
          ]}
          lignes={libelles as unknown as Array<Record<string, unknown>>}
          selection={libelleChoisi}
          onSelection={setLibelleChoisi}
          onFermer={() => setLibelles(null)}
          actions={[
            { nom: 'selectionner', libelle: 'Sélectionner', principal: true, onClick: retenirLibelle },
            { nom: 'fermer', libelle: 'Fermer', onClick: () => setLibelles(null) },
          ]}
        />
      )}
    </Dialogue>
  );
}
