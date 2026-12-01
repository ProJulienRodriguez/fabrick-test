// Écran construit sur sa maquette (docs/maquettes/fen_parts_export_ag.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type MouseEvent } from 'react';
import { partsHistoriqueMvtGateway, type LigneExportAg } from '../../../entities/parts-historique-mvt';
import {
  Aide,
  Avatar,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  CelluleTitre,
  Champ,
  Espace,
  Etiquette,
  FilAriane,
  Grille,
  GrilleFormulaire,
  GroupePuces,
  Icone,
  Libelle,
  Ligne,
  MenuDeroulant,
  Montant,
  Pile,
  Point,
  PuceFiltre,
  Repli,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Message, MessagesEcran, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';

/**
 * Exportation des parts sociales Invitation AG (page `#/exportation-des-parts-sociales-invitation-ag`, lot L11),
 * fenêtre d'origine sur le modèle Modele_Traitement_Mere (docs/origine/fen_parts_export_ag.md).
 * Lecture calculée `GET /parts_historique_mvt/export-ag` (décision de l'équipe, option (a)), sans écriture :
 * - à l'ouverture (l. 74-77), sans campagne : Campagne = campagne en cours, Date de clôture des parts = campagne suivie des
 *   4 derniers caractères de Dossier[Préférences] / DateCloturePart, calculées par le serveur ;
 * - « Visualiser » (RAD_AFFICHE, l. 326-443) avec la campagne saisie : apporteurs au solde de parts non nul, apports de
 *   la campagne du type Apports[ApurementSV8] / TypeApport, trois contacts « invitation AG », tri par raison sociale.
 *   La date de clôture n'est pas transmise : RAD_AFFICHE ne s'en sert pas. Les erreurs de l'API sont affichées telles quelles.
 * « Valider » (RAD_VALIDE) : procédure vide à l'origine, rien n'est fait. Feux : controles_champs est vide.
 * [COM-R3] [COM-R4] : hors périmètre (DECISIONS.md, périmètre du lot L11).
 * À reprendre : `GET /export-ag` figure encore dans « Non couvert » de CONTRAT-LOT.md et n'est pas dans la liste des routes ;
 * tant que le back ne l'expose pas, l'écran affiche l'erreur de l'API (rien n'est simulé dans le navigateur).
 * À reprendre : les noms des champs des contacts 2 et 3 (`…contact2`, `…contact3`, « c » minuscule dans la structure d'origine)
 * sont à confirmer avec la réponse réelle du back.
 */

const PAGE = 'exportation-des-parts-sociales-invitation-ag';

/** Messages de l'écran (docs/specs/fen_parts_export_ag.md) : contrôles des paramètres lus à l'ouverture. */
const MESSAGES_EXPORT: MessageDocumente[] = [
  { nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture, Visualiser · paramètre inconnu des définitions' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être une date', contexte: 'Ouverture · paramètre date dont la valeur n\'est pas une date' },
];

type FiltreActiviteAg = 'tous' | 'actifs' | 'inactifs';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/** AAAAMMJJ ou AAAA-MM-JJ → AAAA-MM-JJ (champ date) ; vide sinon. */
function versChampDate(valeur: string): string {
  const chiffres = valeur.replace(/-/g, '');
  return /^\d{8}$/.test(chiffres) ? `${chiffres.slice(0, 4)}-${chiffres.slice(4, 6)}-${chiffres.slice(6, 8)}` : '';
}

function initialesAg(raison: string): string {
  return raison
    .split(/\s+/)
    .filter((mot) => mot.length > 2)
    .slice(-2)
    .map((mot) => mot.charAt(0).toUpperCase())
    .join('');
}

function LigneExportPartsAg({ ligne, choisie, onDetail }: Readonly<{ ligne: LigneExportAg; choisie: boolean; onDetail: () => void }>) {
  const idRaison = `ag-ap-${texte(ligne.nIDAPPORTEURS)}`;
  return (
    <tr className={choisie ? 'is-selected' : undefined} aria-selected={choisie}>
      <td>
        <CelluleTitre>
          <Avatar aria-hidden="true">{initialesAg(texte(ligne.sRAISON_SOCIALE))}</Avatar>
          <span>
            <strong>
              <span>{texte(ligne.sCodeApporteur)}</span> · <span id={idRaison}>{texte(ligne.sRAISON_SOCIALE)}</span>
            </strong>
            <small>
              <span>{texte(ligne.sNUM_MANDAT)}</span> · <span>{texte(ligne.nIDAPPORTEURS)}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td>
        <span>{texte(ligne.sNom)}</span> <span>{texte(ligne.sPRENOM)}</span>
      </td>
      <td>
        <span>{texte(ligne.sVille)}</span>
        <br />
        <small className="muted">{texte(ligne.sCodePostal)}</small>
      </td>
      <td className="table__num">
        <strong>{formatNombre(ligne.nNbreParts ?? 0)}</strong>
      </td>
      <td className="table__num">
        <span>{`${formatNombre(ligne.mVolumevins ?? 0, 2)} hl`}</span>
        <br />
        <small className="muted">{`lies ${formatNombre(ligne.mVolumelies ?? 0, 2)} hl`}</small>
      </td>
      <td className="table__num">{`${formatNombre(ligne.nPoidMarc ?? 0)} kg`}</td>
      <td>{ligne.bInActif ? <Badge>Inactif</Badge> : <Badge ton="succes">Actif</Badge>}</td>
      <td className="table__actions">
        <a
          className="btn btn--ghost btn--small"
          href="#detail-apporteur"
          aria-describedby={idRaison}
          onClick={(event: MouseEvent<HTMLAnchorElement>) => {
            event.preventDefault();
            onDetail();
          }}
        >
          <Icone nom="info" />
          Voir le détail
        </a>
      </td>
    </tr>
  );
}

/** Une bande de libellés du détail (adresse ou contact). */
function BandeDetailAg({ titre, valeurs }: Readonly<{ titre: string; valeurs: Array<[string, unknown]> }>) {
  return (
    <Repli open titre={<h3 className="card__title">{titre}</h3>}>
      <Grille colonnes={4}>
        {valeurs.map(([libelle, valeur]) => (
          <div key={libelle}>
            <Etiquette>{libelle}</Etiquette>
            <p>{texte(valeur)}</p>
          </div>
        ))}
      </Grille>
    </Repli>
  );
}

function DetailExportAg({ ligne }: Readonly<{ ligne: LigneExportAg }>) {
  const contact = (suffixe: string) =>
    [
      ['Fonction', ligne[`sFonction${suffixe}`]],
      ['Nom', ligne[`sNom${suffixe}`]],
      ['Prénom', ligne[`sPRENOM${suffixe}`]],
      ['Tel', ligne[`sTel${suffixe}`]],
      ['Adresse1', ligne[`sAdresse1${suffixe}`]],
      ['Adresse2', ligne[`sAdresse2${suffixe}`]],
      ['Code Postal', ligne[`sCodePostal${suffixe}`]],
      ['Ville', ligne[`sVille${suffixe}`]],
      ['Adresse EMail', ligne[`sAdresseEMail${suffixe}`]],
    ] as Array<[string, unknown]>;
  return (
    <section className="stack" id="detail-apporteur" aria-labelledby="t-detail">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-detail">{texte(ligne.sRAISON_SOCIALE)}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{`Apporteur ${texte(ligne.sCodeApporteur)} · matricule ${texte(ligne.sNUM_MANDAT)} · ${formatNombre(ligne.nNbreParts ?? 0)} parts n-1 · ligne sélectionnée`}</CarteSousTitre>
      </Carte>
      <BandeDetailAg
        titre="Adresse de l'apporteur"
        valeurs={[
          ['Adresse1', ligne.sAdresse1],
          ['Adresse2', ligne.sAdresse2],
          ['Code Postal · Ville', `${texte(ligne.sCodePostal)} ${texte(ligne.sVille)}`],
          ['Adresse EMail', ligne.sAdresseEMail],
        ]}
      />
      <BandeDetailAg titre="Contact 1" valeurs={contact('Contact1')} />
      <BandeDetailAg titre="Contact 2" valeurs={contact('contact2')} />
      <BandeDetailAg titre="Contact 3" valeurs={contact('contact3')} />
    </section>
  );
}

export default function ExportationDesPartsSocialesInvitationAg() {
  const mouvementsPort = useGateway(partsHistoriqueMvtGateway);
  const [campagne, setCampagne] = useState('');
  const [dateCloture, setDateCloture] = useState('');
  const [message, setMessage] = useState('');
  // Lignes de :tTabAnalyseCoop : affichées après « Visualiser » (Table_tTabAnalyseCoop vide à l'ouverture).
  const [lignes, setLignes] = useState<LigneExportAg[]>([]);
  const [detail, setDetail] = useState<number | null>(null);
  const [filtre, setFiltre] = useState<FiltreActiviteAg>('tous');
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');

  /** Ouverture (l. 75-77) : campagne en cours et date de clôture d'ouverture, données par le serveur.
   * [COM-R5] paramètre non défini : message de l'API affiché tel quel. */
  async function initialiser() {
    try {
      const reponse = await mouvementsPort.exportAg();
      setCampagne(texte(reponse.campagne));
      setDateCloture(versChampDate(texte(reponse.dateCloture)));
    } catch (cause) {
      setMessage((cause as Error).message);
    }
  }

  useEffect(() => {
    void initialiser();
  }, []);

  /** Visualiser (RAD_AFFICHE) : lecture calculée pour la campagne saisie ; message de l'API tel quel.
   * [COM-R5] paramètre non défini : erreur de l'API affichée dans `.message`. */
  async function visualiser() {
    setMessage('');
    setDetail(null);
    try {
      const saisie = Number(campagne.trim());
      const reponse = await mouvementsPort.exportAg(Number.isFinite(saisie) && saisie > 0 ? saisie : undefined);
      setLignes(reponse.lignes);
    } catch (cause) {
      setLignes([]);
      setMessage((cause as Error).message);
    }
  }

  const cherche = recherche.trim().toLowerCase();
  const affichees = lignes
    .filter((l) => filtre === 'tous' || (filtre === 'inactifs') === (l.bInActif === true))
    .filter((l) => cherche === '' || [l.sCodeApporteur, l.sRAISON_SOCIALE, l.sNom].some((v) => texte(v).toLowerCase().includes(cherche)));
  const ligneDetail = affichees.find((l) => l.nIDAPPORTEURS === detail);
  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/liste-de-l-historique-des-parts">Liste de l'historique des parts sociales</a>
        <span aria-current="page">Exportation des parts sociales Invitation AG</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Exportation des parts sociales Invitation AG</h1>
          <p className="page-subtitle">Apporteurs, parts sociales à la date de clôture, volumes de la campagne et contacts, pour préparer l'invitation à l'assemblée générale.</p>
        </div>
      </div>
      <Message texte={message} ton="erreur" />
      <Pile>
        <Carte id="parametres" aria-labelledby="t-parametres">
          <CarteEnTete>
            <CarteTitre id="t-parametres">Paramètres de l'exportation</CarteTitre>
          </CarteEnTete>
          <Aide>Les champs marqués * sont obligatoires.</Aide>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="ag-cloture">
                Date de clôture des parts :
              </Libelle>
              <Saisie id="ag-cloture" type="date" aria-required="true" aria-describedby="ag-cloture-aide" value={dateCloture} onChange={(event) => setDateCloture(event.target.value)} />
              <Aide id="ag-cloture-aide">{dateCloture ? `Les parts sont soldées au ${formatDate(dateCloture)}.` : 'Les parts sont soldées à cette date.'}</Aide>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="ag-campagne">
                Campagne :
              </Libelle>
              <Saisie id="ag-campagne" inputMode="numeric" aria-required="true" aria-describedby="ag-campagne-aide" value={campagne} onChange={(event) => setCampagne(event.target.value)} />
              <Aide id="ag-campagne-aide">Proposée à l'ouverture : campagne en cours.</Aide>
            </Champ>
          </GrilleFormulaire>
          <Ligne>
            <Espace />
            <Bouton onClick={() => void visualiser()}>
              <Icone nom="search" />
              Visualiser
            </Bouton>
          </Ligne>
        </Carte>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de l'exportation</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            <Badge>Pas d'erreur bloquante</Badge>
            <Badge>Pas d'alerte</Badge>
            <Badge ton="succes">
              <Point />
              Conforme
            </Badge>
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
              <Icone nom="info" />
              Détail des messages
            </a>
            {/* Actualiser_Feux → controles_champs, vide à l'origine : aucun feu à recalculer. */}
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => setMessage('')}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" open>
              {/* Debloquer_TousFeuxRouge : aucun feu rouge sur cet écran. */}
              <a className="btn" href="#etat-controles" aria-describedby="t-controles" onClick={lien(() => setMessage(''))}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
        </Carte>
        <Carte id="apporteurs" aria-labelledby="t-apporteurs">
          <CarteEnTete>
            <CarteTitre id="t-apporteurs">Apporteurs à inviter</CarteTitre>
            <Badge>{`${formatNombre(affichees.length)} ${affichees.length > 1 ? 'apporteurs affichés' : 'apporteur affiché'}`}</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher et filtrer les apporteurs">
            <Saisie
              className="search"
              type="search"
              id="ag-recherche"
              aria-label="Rechercher un apporteur par code, raison sociale ou nom"
              placeholder="Code, raison sociale ou nom"
              value={saisieRecherche}
              onChange={(event) => setSaisieRecherche(event.target.value)}
            />
            <GroupePuces role="group" aria-label="Filtrer par activité">
              <PuceFiltre actif={filtre === 'tous'} onClick={() => setFiltre('tous')}>
                Tous
              </PuceFiltre>
              <PuceFiltre actif={filtre === 'actifs'} onClick={() => setFiltre('actifs')}>
                Actifs
              </PuceFiltre>
              <PuceFiltre actif={filtre === 'inactifs'} onClick={() => setFiltre('inactifs')}>
                Inactifs
              </PuceFiltre>
            </GroupePuces>
            <Bouton variante="fantome" taille="petit" onClick={() => setRecherche(saisieRecherche)}>
              <Icone nom="search" />
              Rechercher
            </Bouton>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>{`Parts sociales clôturées au ${formatDate(dateCloture) || '—'} et volumes de la campagne ${campagne || '—'} (colonnes principales ; la ligne sélectionnée est détaillée dessous)`}</caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort="ascending">
                    <span>Code apporteur</span> · <span>Raison sociale</span>
                    <br />
                    <small>
                      <span>Matricule</span> · <span>Identifiant</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Nom</span> <span>Prénom</span>
                  </th>
                  <th scope="col">
                    <span>Ville</span>
                    <br />
                    <small>Code Postal</small>
                  </th>
                  <th scope="col" className="table__num">
                    Parts n-1
                  </th>
                  <th scope="col" className="table__num">
                    <span>Volume vin</span>
                    <br />
                    <small>Volume lies</small>
                  </th>
                  <th scope="col" className="table__num">
                    Poids marc
                  </th>
                  <th scope="col">Inactif</th>
                  <th scope="col" className="table__actions">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {affichees.map((ligne) => (
                  <LigneExportPartsAg key={texte(ligne.nIDAPPORTEURS)} ligne={ligne} choisie={ligne.nIDAPPORTEURS === detail} onDetail={() => setDetail(ligne.nIDAPPORTEURS ?? null)} />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {affichees.length === 0 && <Vide>Aucun apporteur à afficher.</Vide>}
        </Carte>
        {ligneDetail && <DetailExportAg ligne={ligneDetail} />}
        <MessagesEcran titre="Messages de l'exportation et des paramètres" messages={MESSAGES_EXPORT} />
      </Pile>
      <CartePied>
        <span className="muted">Apporteurs affichés</span>
        <Montant>
          <strong>{formatNombre(affichees.length)}</strong>
        </Montant>
        <Espace />
        {/* RAD_VALIDE : procédure vide à l'origine. */}
        <Bouton variante="principal" onClick={() => setMessage('')}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
