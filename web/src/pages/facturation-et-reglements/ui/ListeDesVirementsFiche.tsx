import { useEffect, useState } from 'react';
import { banquesGateway, type Banques } from '../../../entities/banques';
import { cccavet4Gateway, type Cccavet4 } from '../../../entities/cccavet4';
import { facturesEntetesGateway, type FacturesEntetes } from '../../../entities/factures-entetes';
import { modeReglementGateway, type ModeReglement } from '../../../entities/mode-reglement';
import { prefacturesEntetesGateway, type PrefacturesEntetes } from '../../../entities/prefactures-entetes';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { virementsGateway, type Virements } from '../../../entities/virements';
import {
  Avatar,
  Badge,
  BarreOutils,
  Bouton,
  Bulle,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  CelluleTitre,
  Champ,
  Choix,
  Espace,
  Etiquette,
  Grille,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  MenuDeroulant,
  Repli,
  SectionFormulaire,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { ChampListe, ChampSaisie, Dialogue, MentionObligatoire, Message, QuestionOuiNon, formatDate, formatDateHeure, formatMontant, formatNombre } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, champsObligatoiresManquantsVirement } from '../model/fiche';
import { ENREGISTRE, identifiant, messageErreur, type ModeFiche } from '../model/liste';
import { nomFichierVirement, produireFichierVirement } from '../model/fichier-virement';
import { libelleTypePrefacture, lignesFacturesVirement, type LigneFactureVirement } from '../model/virement';

/**
 * Fiche virement (dialogue, lot L8), fenêtre d'origine Fiche virement sur le modèle Modele_Fiche_Mere
 * (docs/origine/fiche_virements.md), ouverte par la liste des virements avec `mode` et `id`.
 *
 * - Lecture du virement, des banques, modes de règlement, sites ; tableau des factures (Affiche_Facture).
 * - Champs obligatoires (Controle_Fiche_Local l. 763-766) ; « Aucune facture dans le virement. » (l. 786-788).
 * - Création (décision de l'équipe, option (a)) : `creerVirement` crée le virement et affecte les factures retenues côté
 *   serveur, avec ses contrôles (« Présence d'apporteur(s) sans RIB », l. 789-791 ; adresses SEPA) et ses questions ;
 *   modification de l'en-tête d'un virement existant par `PUT /virements/{id}`.
 *
 * Sans équivalent ou sans source : « Sélection sur factures » et « Choisir le RIB de la ligne » (listes modales
 * d'origine, liens vers ces listes) ; répertoire d'export (dossier du poste : le fichier SEPA est téléchargé) ; parcours Premier…Dernier.
 */

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function modeOuverture(valeur: unknown): ModeFiche {
  return valeur === 'Création' || valeur === 'Visu' ? valeur : 'Modif';
}

function initiales(nom: string): string {
  return nom
    .split(/\s+/)
    .filter((mot) => mot !== '')
    .slice(0, 2)
    .map((mot) => mot[0].toUpperCase())
    .join('');
}

const MESSAGE_AUCUNE_FACTURE = 'Aucune facture dans le virement.';

interface PropsLigne {
  ligne: LigneFactureVirement;
  retenue: boolean;
  modifiable: boolean;
  onRetenir: (id: number, retenue: boolean) => void;
}

function LigneFacture({ ligne, retenue, modifiable, onRetenir }: Readonly<PropsLigne>) {
  const p = ligne.prefacture;
  const idLibelle = `fvi-l${ligne.idFacture}`;
  return (
    <tr>
      <td>
        <Case checked={retenue} disabled={!modifiable} aria-labelledby={idLibelle} onChange={(event) => onRetenir(ligne.idFacture, event.target.checked)} />
      </td>
      <td>
        <CelluleTitre>
          <Avatar>{initiales(texte(p?.RAISON_SOCIALE))}</Avatar>
          <span>
            <strong>
              <span>{texte(p?.CODE_APPORTEUR)}</span> · <span id={idLibelle}>{texte(p?.RAISON_SOCIALE)}</span>
            </strong>
            <small>apporteur n° {texte(p?.IDAPPORTEURS)}</small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{texte(p?.NUM_PREFACTURE)}</span>
        <br />
        <small className="muted">{formatDate(p?.DATE_PREFACTURE)}</small>
      </td>
      <td>
        <span>{texte(ligne.facture.NUM_FACTURE)}</span>
        <br />
        <small className="muted">
          <span>{formatDate(ligne.facture.DATE_FACTURE)}</span> · <span>{texte(p?.TITRE)}</span>
        </small>
      </td>
      <td>{libelleTypePrefacture(p?.TYPE)}</td>
      <td className="table__num">
        <strong>{formatMontant(p?.MONTANT_TTC)}</strong>
        <br />
        <small className="muted">
          <span>{formatNombre(p?.MONTANT_HT, 2)}</span> · <span>{formatNombre(p?.MONTANT_TVA, 2)}</span>
        </small>
      </td>
      <td>
        <span>{ligne.rib ? `${texte(ligne.rib.T4RIBNOMBANQ)} ${texte(ligne.rib.T4IBANBBAN)}` : ''}</span>
        <br />
        <small className="muted">n° {texte(ligne.rib?.IDCCCAVET4)}</small>
      </td>
      <td className="table__num muted">
        <span>{texte(p?.IDPREFACTURES_ENTETES)}</span>
        <br />
        <small>{ligne.idFacture}</small>
      </td>
    </tr>
  );
}

export default function ListeDesVirementsFiche() {
  const ouverture = useValeursDialogue();
  const idOuverture = identifiant(ouverture.id);
  const virements = useGateway(virementsGateway);
  const banquesPort = useGateway(banquesGateway);
  const modesPort = useGateway(modeReglementGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const facturesPort = useGateway(facturesEntetesGateway);
  const prefacturesPort = useGateway(prefacturesEntetesGateway);
  const ribsPort = useGateway(cccavet4Gateway);
  const [mode, setMode] = useState<ModeFiche>(() => modeOuverture(ouverture.mode));
  const [fiche, setFiche] = useState<Virements>({ TYPE: 0 });
  const [banques, setBanques] = useState<Banques[]>([]);
  const [modes, setModes] = useState<ModeReglement[]>([]);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [factures, setFactures] = useState<FacturesEntetes[]>([]);
  const [prefactures, setPrefactures] = useState<PrefacturesEntetes[]>([]);
  const [ribs, setRibs] = useState<Cccavet4[]>([]);
  const [exclues, setExclues] = useState<ReadonlySet<number>>(new Set());
  const [repertoire, setRepertoire] = useState('');
  /** RADAffiche_Local : en création, génération XML et éditions cochées ; sinon décochées. */
  const creationOuverture = modeOuverture(ouverture.mode) === 'Création';
  const [genXml, setGenXml] = useState(creationOuverture);
  const [editionVirements, setEditionVirements] = useState(creationOuverture);
  const [editionPointage, setEditionPointage] = useState(creationOuverture);
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  const [question, setQuestion] = useState<{ texte: string; confirmees: string[] } | null>(null);
  const lectureSeule = mode === 'Visu';
  const creation = mode === 'Création';

  useEffect(() => {
    const signaler = (cause: unknown) => setMessage(messageErreur(cause));
    banquesPort.list().then(setBanques).catch(signaler);
    modesPort.list().then(setModes).catch(signaler);
    sitesPort.list().then(setSites).catch(signaler);
    facturesPort.list().then(setFactures).catch(signaler);
    prefacturesPort.list().then(setPrefactures).catch(signaler);
    ribsPort.list().then(setRibs).catch(signaler);
    if (!creationOuverture && idOuverture !== undefined) {
      virements
        .list()
        .then((lignes) => setFiche(lignes.find((ligne) => ligne.IDVIREMENTS === idOuverture) ?? {}))
        .catch(signaler);
    }
  }, []);

  const changer = <K extends keyof Virements>(nom: K, valeur: Virements[K]) => setFiche((courante) => ({ ...courante, [nom]: valeur }));

  const lignes = lignesFacturesVirement(factures, prefactures, ribs, {
    creation,
    idVirement: fiche.IDVIREMENTS,
    idModeReglement: fiche.IDMODE_REGLEMENT,
    du: fiche.DATE_DU?.slice(0, 10),
    au: fiche.DATE_AU?.slice(0, 10),
    type: fiche.TYPE ?? 0,
    idsPrefactures: [],
  });
  const estRetenue = (ligne: LigneFactureVirement) => ligne.retenue && !exclues.has(ligne.idFacture);
  const retenues = lignes.filter(estRetenue);

  function retenir(id: number, retenue: boolean) {
    setExclues((courant) => {
      const suivant = new Set(courant);
      if (retenue) suivant.delete(id);
      else suivant.add(id);
      return suivant;
    });
  }

  /**
   * Création (Validation_Local, RADApres_Enregistrement) : le serveur crée le virement, affecte les factures retenues
   * et rend le contenu du fichier SEPA ; ses questions d'origine (« Confirmez-vous la génération du virement de la
   * somme de %1 € », informations SEPA manquantes) sont posées puis la demande renvoyée.
   * Fichier SEPA (DEC-40) : le contenu rendu par le serveur est remis au poste par téléchargement
   * (model/fichier-virement.ts), en attendant le port du composant local que le lead front ajoutera au socle.
   */
  async function creerVirement(questionsConfirmees: string[]): Promise<boolean> {
    try {
      const issue = await facturesPort.creerVirement({
        virement: { ...fiche },
        factures: retenues.map((ligne) => ({ IDFACTURES_ENTETES: ligne.idFacture, IDCCCAVET4: ligne.rib?.IDCCCAVET4 })),
        genererFichier: genXml,
        questionsConfirmees,
      });
      if (issue.statut === 'confirmation_requise') {
        setQuestion({ texte: issue.question, confirmees: [...questionsConfirmees, issue.question] });
        return false;
      }
      setFiche(issue.resultat.virement);
      if (genXml && issue.resultat.fichier) {
        const cree = issue.resultat.virement;
        produireFichierVirement(nomFichierVirement(cree.IDVIREMENTS, typeof cree.DATE_VIREMENT === 'string' ? cree.DATE_VIREMENT : fiche.DATE_VIREMENT), issue.resultat.fichier);
      }
      setMode('Modif');
      setEnregistre(ENREGISTRE);
      return true;
    } catch (cause) {
      setMessage(messageErreur(cause));
      return false;
    }
  }

  /** Validation : Controle_Fiche_Local (l. 763-791), puis création par le serveur ou modification de l'en-tête. */
  async function enregistrer(questionsConfirmees: string[] = []): Promise<boolean> {
    setMessage('');
    setEnregistre('');
    if (champsObligatoiresManquantsVirement(fiche).length > 0) {
      setMessage(MESSAGE_CHAMPS_OBLIGATOIRES);
      return false;
    }
    if (retenues.length === 0) {
      setMessage(MESSAGE_AUCUNE_FACTURE);
      return false;
    }
    if (creation || fiche.IDVIREMENTS === undefined) return creerVirement(questionsConfirmees);
    try {
      const corps: Record<string, unknown> = { ...fiche };
      delete corps.IDVIREMENTS;
      delete corps.DATEHEURE_MODIFICATION;
      setFiche(await virements.update(String(fiche.IDVIREMENTS), corps));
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
    setExclues(new Set());
    setGenXml(true);
    setEditionVirements(true);
    setEditionPointage(true);
  }

  function parcourir() {
    // Premier, Précédent, Suivant, Dernier : la fiche reste sur le virement affiché (classe de fiche absente de l'espace).
  }

  const banque = banques.find((b) => b.IDBANQUES === fiche.IDBANQUES);
  const site = sites.find((s) => s.IDSITES_DISTILLERIES === fiche.IDSITES_DISTILLERIES);
  const total = retenues.reduce((somme, ligne) => somme + (ligne.prefacture?.MONTANT_TTC ?? 0), 0);
  const titre = fiche.IDVIREMENTS ? `Virement n° ${fiche.IDVIREMENTS} · ${formatDate(fiche.DATE_VIREMENT)}` : 'Nouveau virement';

  return (
    <Dialogue titre="Fiche virement" onFermer={() => fermer()} actions={null}>
      <section className="stack" data-page="liste-des-virements-fiche" aria-labelledby="fvi-titre">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="fvi-titre">{titre}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            {[texte(fiche.LIBELLE), texte(banque?.T4RIBNOMBANQ), site ? `site de ${texte(site.LIBELLE)}` : '', fiche.CAMPAGNE ? `campagne ${fiche.CAMPAGNE}` : '']
              .filter((part) => part !== '')
              .join(' · ')}
          </CarteSousTitre>
        </Carte>
        <Grille colonnes="principale">
          <Carte aria-labelledby="fvi-t-saisie">
            <CarteEnTete>
              <h3 className="card__title" id="fvi-t-saisie">
                Fiche virement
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
              <SectionFormulaire>Virement</SectionFormulaire>
              <ChampSaisie id="fvi-date" libelle="Date du virement" obligatoire type="date" readOnly={lectureSeule} value={texte(fiche.DATE_VIREMENT).slice(0, 10)} onChange={(event) => changer('DATE_VIREMENT', event.target.value)} />
              <ChampSaisie id="fvi-libelle" libelle="Libellé" obligatoire readOnly={lectureSeule} value={texte(fiche.LIBELLE)} onChange={(event) => changer('LIBELLE', event.target.value)} />
              <ChampListe
                id="fvi-banque"
                libelle="Banque"
                obligatoire
                disabled={lectureSeule}
                value={texte(fiche.IDBANQUES)}
                onChange={(event) => changer('IDBANQUES', identifiant(event.target.value))}
                optionVide=""
                options={banques.map((b) => ({ valeur: String(b.IDBANQUES), libelle: texte(b.T4RIBNOMBANQ) }))}
              />
              <ChampListe
                id="fvi-mode"
                libelle="Mode de règlement"
                obligatoire
                disabled={lectureSeule}
                value={texte(fiche.IDMODE_REGLEMENT)}
                onChange={(event) => changer('IDMODE_REGLEMENT', identifiant(event.target.value))}
                optionVide=""
                options={modes.map((m) => ({ valeur: String(m.IDMODE_REGLEMENT), libelle: texte(m.LIBELLE) }))}
              />
              <ChampListe
                id="fvi-site"
                libelle="Site d'apport"
                disabled={lectureSeule}
                value={texte(fiche.IDSITES_DISTILLERIES)}
                onChange={(event) => changer('IDSITES_DISTILLERIES', identifiant(event.target.value))}
                optionVide=""
                options={sites.map((s) => ({ valeur: String(s.IDSITES_DISTILLERIES), libelle: texte(s.LIBELLE) }))}
              />
              <fieldset className="field">
                <legend className="label">Type de virement</legend>
                {[
                  { valeur: 0, libelle: 'Tous les types' },
                  { valeur: 1, libelle: 'Collecte' },
                  { valeur: 2, libelle: 'Apport' },
                  { valeur: 3, libelle: 'Manuel' },
                ].map((option) => (
                  <label className="check" key={option.valeur}>
                    <Choix name="fvi-type" disabled={lectureSeule} checked={(fiche.TYPE ?? 0) === option.valeur} onChange={() => changer('TYPE', option.valeur)} /> {option.libelle}
                  </label>
                ))}
              </fieldset>
              <SectionFormulaire>Factures à régler</SectionFormulaire>
              <ChampSaisie id="fvi-du" libelle="Date facture du" type="date" readOnly={lectureSeule} value={texte(fiche.DATE_DU).slice(0, 10)} onChange={(event) => changer('DATE_DU', event.target.value)} />
              <ChampSaisie id="fvi-au" libelle="Au" type="date" readOnly={lectureSeule} value={texte(fiche.DATE_AU).slice(0, 10)} onChange={(event) => changer('DATE_AU', event.target.value)} />
              <SectionFormulaire>Fichier et éditions</SectionFormulaire>
              <ChampSaisie
                id="fvi-rep"
                libelle="Répertoire d'export"
                obligatoire={genXml}
                pleineLargeur
                readOnly={lectureSeule}
                value={repertoire}
                onChange={(event) => setRepertoire(event.target.value)}
                aide="Dossier où est déposé le fichier XML du virement."
              />
              {[
                { id: 'fvi-xml', valeur: genXml, changer: setGenXml, libelle: 'Génération du fichier XML' },
                { id: 'fvi-edvir', valeur: editionVirements, changer: setEditionVirements, libelle: 'Édition de la liste des virements' },
                { id: 'fvi-edpoint', valeur: editionPointage, changer: setEditionPointage, libelle: 'Édition de la liste de pointage' },
              ].map((option) => (
                <Champ key={option.id}>
                  <Libelle className="check" htmlFor={option.id}>
                    <Case
                      id={option.id}
                      className={option.valeur ? 'switch' : 'switch switch--off'}
                      checked={option.valeur}
                      disabled={lectureSeule}
                      onChange={(event) => option.changer(event.target.checked)}
                    />{' '}
                    {option.libelle}
                  </Libelle>
                </Champ>
              ))}
            </GrilleFormulaire>
            <CartePied>
              <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void okF5()}>
                <Icone nom="check" />
                OK (F5)
              </Bouton>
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
          <aside className="stack" aria-label="Informations sur le virement">
            <Grille colonnes={2}>
              <div>
                <Etiquette>Banque</Etiquette>
                <p>{texte(banque?.T4RIBNOMBANQ)}</p>
              </div>
              <div>
                <Etiquette>IBAN</Etiquette>
                <p>{texte(banque?.T4IBANBBAN)}</p>
              </div>
              <div>
                <Etiquette>Campagne</Etiquette>
                <p>{texte(fiche.CAMPAGNE)}</p>
              </div>
              <div>
                <Etiquette>Site d'apport</Etiquette>
                <p>{texte(site?.LIBELLE)}</p>
              </div>
            </Grille>
            <Repli titre="Données techniques">
              <ChampSaisie id="fvi-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
            </Repli>
          </aside>
        </Grille>
        <Carte aria-labelledby="fvi-t-factures">
          <CarteEnTete>
            <h3 className="card__title" id="fvi-t-factures">
              Factures du virement
            </h3>
            <Badge>{`${formatNombre(retenues.length)} ${retenues.length > 1 ? 'factures retenues' : 'facture retenue'} sur ${formatNombre(lignes.length)} · ${formatMontant(total)}`}</Badge>
          </CarteEnTete>
          <BarreOutils>
            <Bulle ton="info" icone="search" role="img" aria-label="Recherche dans les factures" />
            <a className="btn btn--small" href="#/liste-des-prefactures" aria-describedby="fvi-t-factures">
              <Icone nom="filter" />
              Sélection sur factures
            </a>
            {/* « SEL » (BTN_SEL) : aucun traitement à l'origine. */}
            <Bouton variante="fantome" taille="petit" aria-describedby="fvi-t-factures">
              <Icone nom="check" />
              Sélection (SEL)
            </Bouton>
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/liste-des-rib-iban" aria-describedby="fvi-t-factures">
              <Icone nom="bank" />
              Choisir le RIB de la ligne
            </a>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>{fiche.IDVIREMENTS ? `Factures et préfactures réglées par le virement n° ${fiche.IDVIREMENTS}` : 'Factures à régler par le virement'}</caption>
              <thead>
                <tr>
                  <th scope="col">Retenue</th>
                  <th scope="col">
                    <span>Code</span> · <span>Raison sociale</span>
                    <br />
                    <small>apporteur n°</small>
                  </th>
                  <th scope="col">
                    <span>Numéro préfacture</span>
                    <br />
                    <small>Date préfacture</small>
                  </th>
                  <th scope="col">
                    <span>Numéro facture</span>
                    <br />
                    <small>
                      <span>Date facture</span> · <span>Libellé</span>
                    </small>
                  </th>
                  <th scope="col">Type</th>
                  <th scope="col" className="table__num">
                    <span>Montant TTC</span>
                    <br />
                    <small>
                      <span>HT</span> · <span>TVA</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>RIB</span>
                    <br />
                    <small>RIB n°</small>
                  </th>
                  <th scope="col" className="table__num">
                    <span>Préfacture n°</span>
                    <br />
                    <small>Facture n°</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((ligne) => (
                  <LigneFacture key={ligne.idFacture} ligne={ligne} retenue={estRetenue(ligne)} modifiable={!lectureSeule && ligne.retenue} onRetenir={retenir} />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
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
