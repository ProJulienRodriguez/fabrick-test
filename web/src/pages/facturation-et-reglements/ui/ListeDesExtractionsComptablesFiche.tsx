import { useEffect, useState, type MouseEvent } from 'react';
import { exportsComptablesGateway, type ExportsComptables } from '../../../entities/exports-comptables';
import { facturesEntetesGateway, type LigneComptable } from '../../../entities/factures-entetes';
import {
  Avis,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Choix,
  Espace,
  Etiquette,
  Grille,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  MenuDeroulant,
  Repli,
  Saisie,
  SectionFormulaire,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { ChampSaisie, Dialogue, MentionObligatoire, Message, QuestionOuiNon, formatDate, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, MESSAGE_GENERATION_A_COCHER, aucuneGenerationCochee, champsObligatoiresManquantsExport } from '../model/fiche';
import { ENREGISTRE, identifiant, messageErreur, type ModeFiche } from '../model/liste';

/**
 * Fiche extraction comptable (dialogue, lot L8), fenêtre d'origine Fiche extractions comptables sur le modèle
 * Modele_Fiche_Mere (docs/origine/fiche_exports_comptables.md), ouverte par la liste avec `mode` et `id`.
 *
 * - Lecture de l'extraction ; contrôles de Controle_Fiche_Local (l. 731-733).
 * - « Visualiser » (Affiche_Generation_Comptable) : écritures calculées par le serveur (`genererEcritures`,
 *   `enregistrer: false`, décision de l'équipe, option (a)) et affichées sous la fiche.
 * - Création (Validation_Local, RADApres_Enregistrement) : `genererEcritures` avec `enregistrer: true` ; contrôles du
 *   serveur (l. 734 « Aucune ligne comptable ne correspond à la sélection. », l. 735 débit ≠ crédit) affichés tels
 *   quels, questions d'origine (« Confirmez-vous la génération comptable pour une somme de %1 € », filtres) posées puis
 *   la demande renvoyée. Modification d'une extraction existante par `PUT /exports_comptables/{id}`.
 *
 * Sans équivalent ou sans source : « Sélection sur factures » (liste modale d'origine, lien vers la liste des
 * préfactures) ; répertoire d'export et « SEL » (dossier du poste) ; parcours Premier…Dernier.
 */

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function modeOuverture(valeur: unknown): ModeFiche {
  return valeur === 'Création' || valeur === 'Visu' ? valeur : 'Modif';
}

/** Sel_Type (EXPORTS_COMPTABLES.TYPE) : type de préfacture filtré (P_TYPE, l. 911-912) ; 0 : tous (déduit de `Sel_Type<>0`). */
const TYPES = [
  { valeur: 0, libelle: 'Tous les types' },
  { valeur: 1, libelle: 'Collecte' },
  { valeur: 2, libelle: 'Apport' },
  { valeur: 3, libelle: 'Manuel' },
];

type ChampInterrupteur = 'GENERATION_FACTURATION' | 'GENERATION_REGLEMENT' | 'FACTURE_DISTILLERIE' | 'FACTURE_GROUPEMENT';

const DRAPEAUX: Array<{ nom: ChampInterrupteur; id: string; libelle: string }> = [
  { nom: 'GENERATION_FACTURATION', id: 'fec-genfact', libelle: 'Génération facturation' },
  { nom: 'GENERATION_REGLEMENT', id: 'fec-genregl', libelle: 'Génération règlement' },
  { nom: 'FACTURE_DISTILLERIE', id: 'fec-distil', libelle: 'Facture au nom de la distillerie' },
  { nom: 'FACTURE_GROUPEMENT', id: 'fec-group', libelle: 'Facture au nom du groupement' },
];

export default function ListeDesExtractionsComptablesFiche() {
  const ouverture = useValeursDialogue();
  const idOuverture = identifiant(ouverture.id);
  const exportsPort = useGateway(exportsComptablesGateway);
  const [mode, setMode] = useState<ModeFiche>(() => modeOuverture(ouverture.mode));
  const [fiche, setFiche] = useState<ExportsComptables>({ TYPE: 0 });
  const [dansSelection, setDansSelection] = useState(true);
  const [editionXml, setEditionXml] = useState(true);
  const [extractionXml, setExtractionXml] = useState(true);
  const [repertoire, setRepertoire] = useState('');
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  const [lignes, setLignes] = useState<LigneComptable[]>([]);
  const [question, setQuestion] = useState<{ texte: string; confirmees: string[] } | null>(null);
  const facturesPort = useGateway(facturesEntetesGateway);
  const lectureSeule = mode === 'Visu';

  useEffect(() => {
    if (modeOuverture(ouverture.mode) === 'Création' || idOuverture === undefined) return;
    exportsPort
      .list()
      .then((lignes) => setFiche(lignes.find((ligne) => ligne.IDEXPORTS_COMPTABLES === idOuverture) ?? {}))
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
  }, []);

  const changer = <K extends keyof ExportsComptables>(nom: K, valeur: ExportsComptables[K]) => setFiche((courante) => ({ ...courante, [nom]: valeur }));

  const demande = (enregistrer: boolean, questionsConfirmees: string[]) => ({
    extraction: { ...fiche, editionXml, extractionXml },
    dansSelection,
    IDPREFACTURES_ENTETES: [],
    enregistrer,
    questionsConfirmees,
  });

  /** Création : extraction et écritures générées par le serveur, questions d'origine posées puis renvoi. */
  async function creer(questionsConfirmees: string[]): Promise<boolean> {
    try {
      const issue = await facturesPort.genererEcritures(demande(true, questionsConfirmees));
      if (issue.statut === 'confirmation_requise') {
        setQuestion({ texte: issue.question, confirmees: [...questionsConfirmees, issue.question] });
        return false;
      }
      setLignes(issue.resultat.lignes);
      if (issue.resultat.extraction) setFiche(issue.resultat.extraction as ExportsComptables);
      setMode('Modif');
      setEnregistre(ENREGISTRE);
      return true;
    } catch (cause) {
      setMessage(messageErreur(cause));
      return false;
    }
  }

  /** Visualiser : écritures calculées par le serveur, sans écriture en base. */
  async function visualiserEcritures() {
    setMessage('');
    setEnregistre('');
    try {
      const issue = await facturesPort.genererEcritures(demande(false, []));
      if (issue.statut === 'fait') setLignes(issue.resultat.lignes);
      else setMessage(issue.question);
      document.getElementById('ec-lignes')?.scrollIntoView();
    } catch (cause) {
      setMessage(messageErreur(cause));
    }
  }

  /** Validation : Controle_Fiche_Local (l. 731-733), puis création par le serveur ou modification. */
  async function enregistrer(questionsConfirmees: string[] = []): Promise<boolean> {
    setMessage('');
    setEnregistre('');
    if (champsObligatoiresManquantsExport(fiche).length > 0) {
      setMessage(MESSAGE_CHAMPS_OBLIGATOIRES);
      return false;
    }
    if (aucuneGenerationCochee(fiche)) {
      setMessage(MESSAGE_GENERATION_A_COCHER);
      return false;
    }
    if (mode === 'Création' || fiche.IDEXPORTS_COMPTABLES === undefined) return creer(questionsConfirmees);
    try {
      const corps: Record<string, unknown> = { ...fiche };
      delete corps.IDEXPORTS_COMPTABLES;
      delete corps.DATEHEURE_MODIFICATION;
      setFiche(await exportsPort.update(String(fiche.IDEXPORTS_COMPTABLES), corps));
      setEnregistre(ENREGISTRE);
      return true;
    } catch (cause) {
      setMessage(messageErreur(cause));
      return false;
    }
  }

  async function okF5() {
    if (lectureSeule) {
      fermer();
      return;
    }
    if (await enregistrer()) fermer(fiche);
  }

  async function nouveauIns() {
    if (!lectureSeule && !(await enregistrer())) return;
    setMode('Création');
    setFiche({ TYPE: 0 });
  }

  /** Visualiser (Visualiser) : calcule et montre les écritures de l'extraction, sous la fiche. */
  function visualiser(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    void visualiserEcritures();
  }

  /** « voir les écritures » : mène aux écritures déjà affichées. */
  function voirEcritures(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.getElementById('ec-lignes')?.scrollIntoView();
  }

  function parcourir() {
    // Premier, Précédent, Suivant, Dernier : la fiche reste sur l'extraction affichée (classe de fiche absente de l'espace).
  }

  const periode = fiche.DATE_DU || fiche.DATE_AU ? `${formatDate(fiche.DATE_DU)} au ${formatDate(fiche.DATE_AU)}` : '';
  const destinataires = [fiche.FACTURE_DISTILLERIE ? 'Distillerie' : '', fiche.FACTURE_GROUPEMENT ? 'Groupement' : ''].filter((part) => part !== '').join(', ');

  return (
    <Dialogue titre="Fiche extraction comptable" onFermer={() => fermer()} actions={null}>
      <section className="stack" data-page="liste-des-extractions-comptables-fiche" aria-labelledby="fec-titre">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="fec-titre">{fiche.IDEXPORTS_COMPTABLES ? `Extraction n° ${fiche.IDEXPORTS_COMPTABLES} · ${texte(fiche.CAMPAGNE)}` : 'Nouvelle extraction comptable'}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            {[texte(fiche.LIBELLE), fiche.DATE_EXPORT ? `export du ${formatDate(fiche.DATE_EXPORT)}` : '', periode ? `factures du ${periode}` : ''].filter((part) => part !== '').join(' · ')}
          </CarteSousTitre>
        </Carte>
        <Grille colonnes="principale">
          <Carte aria-labelledby="fec-t-saisie">
            <CarteEnTete>
              <h3 className="card__title" id="fec-t-saisie">
                Fiche extraction comptable
              </h3>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={parcourir}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <MentionObligatoire />
            <GrilleFormulaire>
              <SectionFormulaire>Extraction</SectionFormulaire>
              <ChampSaisie id="fec-libelle" libelle="Libellé" obligatoire readOnly={lectureSeule} value={texte(fiche.LIBELLE)} onChange={(event) => changer('LIBELLE', event.target.value)} />
              <ChampSaisie id="fec-libcpt" libelle="Libellé comptable" readOnly={lectureSeule} value={texte(fiche.LIBELLE_COMPTABLE)} onChange={(event) => changer('LIBELLE_COMPTABLE', event.target.value)} />
              <ChampSaisie id="fec-date" libelle="Date de l'export" obligatoire type="date" readOnly={lectureSeule} value={texte(fiche.DATE_EXPORT).slice(0, 10)} onChange={(event) => changer('DATE_EXPORT', event.target.value)} />
              <fieldset className="field">
                <legend className="label">Type</legend>
                {TYPES.map((option) => (
                  <label className="check" key={option.valeur}>
                    <Choix name="fec-type" disabled={lectureSeule} checked={(fiche.TYPE ?? 0) === option.valeur} onChange={() => changer('TYPE', option.valeur)} /> {option.libelle}
                  </label>
                ))}
              </fieldset>
              <SectionFormulaire>Contenu de l'extraction</SectionFormulaire>
              {DRAPEAUX.slice(0, 2).map((drapeau) => (
                <Champ key={drapeau.id}>
                  <Libelle className="check" htmlFor={drapeau.id}>
                    <Case
                      id={drapeau.id}
                      className={fiche[drapeau.nom] ? 'switch' : 'switch switch--off'}
                      checked={fiche[drapeau.nom] === true}
                      disabled={lectureSeule}
                      onChange={(event) => changer(drapeau.nom, event.target.checked)}
                    />{' '}
                    {drapeau.libelle}
                  </Libelle>
                </Champ>
              ))}
              <ChampSaisie id="fec-du" libelle="Date facture du" type="date" readOnly={lectureSeule} value={texte(fiche.DATE_DU).slice(0, 10)} onChange={(event) => changer('DATE_DU', event.target.value)} />
              <ChampSaisie id="fec-au" libelle="Au" type="date" readOnly={lectureSeule} value={texte(fiche.DATE_AU).slice(0, 10)} onChange={(event) => changer('DATE_AU', event.target.value)} />
              {DRAPEAUX.slice(2).map((drapeau) => (
                <Champ key={drapeau.id}>
                  <Libelle className="check" htmlFor={drapeau.id}>
                    <Case
                      id={drapeau.id}
                      className={fiche[drapeau.nom] ? 'switch' : 'switch switch--off'}
                      checked={fiche[drapeau.nom] === true}
                      disabled={lectureSeule}
                      onChange={(event) => changer(drapeau.nom, event.target.checked)}
                    />{' '}
                    {drapeau.libelle}
                  </Libelle>
                </Champ>
              ))}
              <SectionFormulaire>Factures retenues</SectionFormulaire>
              <fieldset className="field">
                <legend className="label">Factures choisies</legend>
                <label className="check">
                  <Choix name="fec-sel" disabled={lectureSeule} checked={dansSelection} onChange={() => setDansSelection(true)} /> Dans la sélection
                </label>
                <label className="check">
                  <Choix name="fec-sel" disabled={lectureSeule} checked={!dansSelection} onChange={() => setDansSelection(false)} /> Hors de la sélection
                </label>
              </fieldset>
              <Champ>
                <p className="label" id="fec-selfact">
                  Sélection
                </p>
                <Ligne>
                  <a className="btn btn--ghost btn--small" href="#/liste-des-prefactures" aria-describedby="fec-selfact">
                    <Icone nom="filter" />
                    Sélection sur factures
                  </a>
                </Ligne>
              </Champ>
              <SectionFormulaire>Fichier d'export</SectionFormulaire>
              <fieldset className="field">
                <legend className="label">Génération du fichier XML : édition</legend>
                <label className="check">
                  <Choix name="fec-edition" disabled={lectureSeule} checked={editionXml} onChange={() => setEditionXml(true)} /> Oui
                </label>
                <label className="check">
                  <Choix name="fec-edition" disabled={lectureSeule} checked={!editionXml} onChange={() => setEditionXml(false)} /> Non
                </label>
              </fieldset>
              <fieldset className="field">
                <legend className="label">Génération du fichier XML : extraction</legend>
                <label className="check">
                  <Choix name="fec-extraction" disabled={lectureSeule} checked={extractionXml} onChange={() => setExtractionXml(true)} /> Oui
                </label>
                <label className="check">
                  <Choix name="fec-extraction" disabled={lectureSeule} checked={!extractionXml} onChange={() => setExtractionXml(false)} /> Non
                </label>
              </fieldset>
              <Champ pleineLargeur>
                <Libelle obligatoire htmlFor="fec-rep">
                  Répertoire d'export
                </Libelle>
                <Ligne>
                  <Saisie id="fec-rep" aria-required="true" aria-describedby="fec-rep-aide" readOnly={lectureSeule} value={repertoire} onChange={(event) => setRepertoire(event.target.value)} />
                  {/* « SEL » (BTN_SEL) : aucun traitement à l'origine. */}
                  <Bouton variante="fantome" taille="petit" aria-describedby="fec-rep-aide">
                    SEL
                  </Bouton>
                </Ligne>
                <p className="hint" id="fec-rep-aide">
                  Dossier où le fichier d'export est déposé.
                </p>
              </Champ>
            </GrilleFormulaire>
            <CartePied>
              <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void okF5()}>
                <Icone nom="check" />
                OK (F5)
              </Bouton>
              <a className="btn" href="#/liste-des-extractions-comptables" onClick={visualiser}>
                <Icone nom="search" />
                Visualiser
              </a>
              <Bouton aria-keyshortcuts="Control+M" onClick={() => mode === 'Visu' && setMode('Modif')}>
                <Icone nom="edit" />
                Modifier (Ctrl+M)
              </Bouton>
              <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
                <Icone nom="plus" />
                Nouveau (Ins.)
              </Bouton>
              <Espace />
              <MenuDeroulant libelle="Plus d'actions" open>
                <Bouton onClick={() => window.print()}>
                  <Icone nom="print" />
                  Imprimer
                </Bouton>
              </MenuDeroulant>
              <Bouton onClick={() => fermer()}>
                <Icone nom="x" />
                Fermer
              </Bouton>
            </CartePied>
            <Message texte={message} ton="erreur" />
            <Message texte={message === '' ? enregistre : ''} ton="succes" />
          </Carte>
          <aside className="stack" aria-label="Informations sur l'extraction">
            <Grille colonnes={2}>
              <div>
                <Etiquette>Campagne</Etiquette>
                <p>{texte(fiche.CAMPAGNE)}</p>
              </div>
              <div>
                <Etiquette>Période facturée</Etiquette>
                <p>{periode}</p>
              </div>
              <div>
                <Etiquette>Destinataire des factures</Etiquette>
                <p>{destinataires}</p>
              </div>
              <div>
                <Etiquette>Écritures générées</Etiquette>
                <p>
                  <a href="#/liste-des-extractions-comptables" onClick={voirEcritures}>
                    voir les écritures
                  </a>
                </p>
              </div>
            </Grille>
            <Repli titre="Données techniques">
              <ChampSaisie id="fec-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
            </Repli>
          </aside>
        </Grille>
        <Carte id="ec-lignes" aria-labelledby="fec-t-lignes">
          <CarteEnTete>
            <h3 className="card__title" id="fec-t-lignes">
              Écritures de l'extraction
            </h3>
            <Badge>{`${formatNombre(lignes.length)} ${lignes.length > 1 ? 'lignes' : 'ligne'}`}</Badge>
          </CarteEnTete>
          <Avis role="note">
            <Icone nom="info" />
            <div>
              <strong>Information</strong>Les écritures s'affichent après « Visualiser » ; une nouvelle « Sélection sur factures » les efface jusqu'à la prochaine visualisation.
            </div>
          </Avis>
          <ZoneTableau>
            <Tableau>
              <caption>{fiche.IDEXPORTS_COMPTABLES ? `Lignes comptables générées pour l'extraction n° ${fiche.IDEXPORTS_COMPTABLES}` : 'Lignes comptables générées'}</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>N° pièce</span>
                    <br />
                    <small>
                      <span>Date pièce</span> · <span>Date</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Journal</span>
                    <br />
                    <small>Type montant</small>
                  </th>
                  <th scope="col">
                    <span>N° facture</span>
                    <br />
                    <small>
                      <span>Type facture</span> · <span>N° contrat</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Compte général</span>
                    <br />
                    <small>Compte tiers</small>
                  </th>
                  <th scope="col" className="table__num">
                    Débit
                  </th>
                  <th scope="col" className="table__num">
                    Crédit
                  </th>
                  <th scope="col">
                    <span>Mode de règlement</span>
                    <br />
                    <small>Section analytique</small>
                  </th>
                  <th scope="col" className="table__num">
                    Identifiants
                    <br />
                    <small>
                      <span>Ligne</span> · <span>Préfacture</span> · <span>Facture</span>
                    </small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((l, rang) => (
                  <tr key={rang}>
                    <td>
                      <strong>{texte(l.sNumPiece)}</strong>
                      <br />
                      <small className="muted">
                        <span>{formatDate(l.sDatePiece)}</span> · <span>{formatDate(l.sDate)}</span>
                      </small>
                    </td>
                    <td>
                      <span>{texte(l.sCodeJournal)}</span>
                      <br />
                      <small className="muted">{texte(l.sTypeMontant)}</small>
                    </td>
                    <td>
                      <span>{texte(l.sNumFact)}</span>
                      <br />
                      <small className="muted">
                        <span>{texte(l.sTypeFacture)}</span> · <span>{texte(l.sNUMC)}</span>
                      </small>
                    </td>
                    <td>
                      <span>{texte(l.sNUM_CPT_General)}</span>
                      <br />
                      <small className="muted">{texte(l.sNUM_CPT_Apporteur)}</small>
                    </td>
                    <td className="table__num">{formatMontant(l.mDebit ?? 0)}</td>
                    <td className="table__num">{formatMontant(l.mCredit ?? 0)}</td>
                    <td>
                      <span>{texte(l.sModeReglement)}</span>
                      <br />
                      <small className="muted">{texte(l.sSection_Analytique)}</small>
                    </td>
                    <td className="table__num muted">
                      <span>{texte(l.nIdLigne)}</span> · <span>{texte(l.nIDPREFACTURES_ENTETES)}</span> · <span>{texte(l.nIDFACTURES_ENTETES)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {lignes.length === 0 && <Vide>Aucune écriture à afficher.</Vide>}
        </Carte>
      </section>
      {question && (
        <QuestionOuiNon
          question={question.texte}
          onOui={() => {
            const confirmees = question.confirmees;
            setQuestion(null);
            void enregistrer(confirmees);
          }}
          onNon={() => setQuestion(null)}
        />
      )}
    </Dialogue>
  );
}
