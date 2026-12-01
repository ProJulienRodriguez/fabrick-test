import { useEffect, useState, type ReactNode } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { bonLivraisonGateway } from '../../../entities/bon-livraison';
import { typevinGateway, type Typevin } from '../../../entities/typevin';
import { useGateway } from '../../../shared/di';
import {
  Avatar,
  Badge,
  BarreOutils,
  Bouton,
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
  Icone,
  Libelle,
  Liste,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { DialogueMessage, EnTetePage, EtatOuiNon, FilArianePage, Message, QuestionOuiNon, formatDate, formatNombre } from '../../../shared/ui';

/**
 * Page « test » (écran d'essai), lot L1 — Transferts et livraisons : boutons d'essai des messages,
 * sélecteur, interrupteur, type de vin, liste des apporteurs et détail de la ligne sélectionnée,
 * création en série de bons de livraison. Écran hors périmètre (DEC-21), construit pour l'ouverture.
 */

type Ton = 'info' | 'succes' | 'avertissement' | 'erreur';
type Nature = 'texte' | 'oui-non' | 'date';
type Ouvert = 'aucun' | 'dialogue' | 'oui-non';

interface Valeur {
  libelle: string;
  cle: string;
  nature?: Nature;
  /** Code affiché sous le libellé (colonne jointe). */
  code?: string;
  pleineLargeur?: boolean;
}

interface Section {
  id: string;
  titre: string;
  ouvert?: boolean;
  valeurs: Valeur[];
}

/** Nombre de bons créés par « Réel : créer un bon de livraison » (boucle `pour i = 1 à 15000` d'origine). */
const NOMBRE_DE_BONS = 15000;

/*
 * À reprendre : colonnes jointes de la requête de la liste (codes et libellés de site, de type d'apporteur,
 * de distillerie apporteuse, de secteur, de racine comptable, de mode de règlement, de commune, de groupement,
 * transporteur, dépôt, courtier) : le SQL de la requête n'est pas dans l'espace et la ressource apporteurs
 * ne les porte pas. Elles s'affichent vides.
 */
const SECTIONS: Section[] = [
  {
    id: 't-d-ident',
    titre: 'Identification et statut',
    ouvert: true,
    valeurs: [
      { libelle: 'Code apporteur groupement', cle: 'CODE_APPORTEUR_GP' },
      { libelle: 'N° CVI / EVV', cle: 'NOCVI_EVV' },
      { libelle: 'Commune de déclaration', cle: 'CODE_VITI_COMMUNES' },
      { libelle: 'Registre du commerce', cle: 'REGISTRE_COMMERCE' },
      { libelle: 'Apporteur de marcs', cle: 'APPORTEUR_MARC', nature: 'oui-non' },
      { libelle: 'Apporteur partiel', cle: 'APPORTEUR_PARTIEL', nature: 'oui-non' },
      { libelle: 'Apporteur de lies', cle: 'APPORTEUR_LIES', nature: 'oui-non' },
      { libelle: 'Enrichissement', cle: 'ENRICHISSEMENT', nature: 'oui-non' },
      { libelle: 'Rente', cle: 'RENTE', nature: 'oui-non' },
      { libelle: 'Demi-tarif', cle: 'DEMITARIF', nature: 'oui-non' },
    ],
  },
  {
    id: 't-d-fisc',
    titre: 'Fiscalité et numéros réglementaires',
    valeurs: [
      { libelle: 'Assujetti à la TVA', cle: 'ASSUJETTITVA', nature: 'oui-non' },
      { libelle: 'N° de TVA', cle: 'NUM_TVA' },
      { libelle: "N° d'accise", cle: 'NUM_ACCISE' },
      { libelle: 'N° de bouilleur', cle: 'NUM_BOUILLEUR' },
      { libelle: 'N° SIRET', cle: 'NUM_SIRET' },
    ],
  },
  {
    id: 't-d-adresse',
    titre: 'Adresse et contact',
    valeurs: [
      { libelle: 'Adresse', cle: 'ADRESSE1' },
      { libelle: "Complément d'adresse", cle: 'ADRESSE2' },
      { libelle: 'Téléphone 1', cle: 'TELEPHONE1' },
      { libelle: 'Téléphone 2', cle: 'TELEPHONE2' },
      { libelle: 'Téléphone portable', cle: 'TELEPHONEPORTABLE' },
      { libelle: 'Télécopie', cle: 'TELECOPIE' },
      { libelle: 'Adresse e-mail', cle: 'ADRESSEEMAIL' },
      { libelle: 'Envoi par e-mailing', cle: 'ENVOI_EMAILING', nature: 'oui-non' },
      { libelle: 'Site internet', cle: 'ADRESSESITE' },
      { libelle: 'Date de naissance', cle: 'DATENAISSANCE', nature: 'date' },
      { libelle: 'Adresse de communication', cle: 'ADRESSE_COMMUNICATION', nature: 'oui-non' },
    ],
  },
  {
    id: 't-d-envoi',
    titre: "Adresse d'envoi",
    valeurs: [
      { libelle: 'Nom', cle: 'NOME' },
      { libelle: 'Adresse', cle: 'ADRESSE1E' },
      { libelle: "Complément d'adresse", cle: 'ADRESSE2E' },
      { libelle: 'Code postal', cle: 'CODEPOSTALE' },
      { libelle: 'Ville', cle: 'VILLEE' },
      { libelle: 'Téléphone 1', cle: 'TELEPHONE1E' },
      { libelle: 'Téléphone 2', cle: 'TELEPHONE2E' },
      { libelle: 'Téléphone portable', cle: 'TELEPHONEPORTABLEE' },
      { libelle: 'Télécopie', cle: 'TELECOPIEE' },
      { libelle: 'Adresse e-mail', cle: 'ADRESSEEMAILE' },
      { libelle: 'Envoi par e-mailing', cle: 'ENVOI_EMAILINGE', nature: 'oui-non' },
      { libelle: 'Site internet', cle: 'ADRESSESITEE' },
    ],
  },
  {
    id: 't-d-compta',
    titre: 'Comptabilité et règlement',
    valeurs: [
      { libelle: 'Racine comptable', cle: 'LIBELLE_RACINE_COMPTABLE', code: 'CODE_RACINE_COMPTABLE' },
      { libelle: 'N° de compte', cle: 'NUM_CPT' },
      { libelle: 'Mode de règlement', cle: 'LIBELLE_MODE_REGLEMENT', code: 'CODE_MODE_REGLEMENT' },
      { libelle: 'Mandat', cle: 'MANDAT', nature: 'oui-non' },
      { libelle: 'Date du mandat', cle: 'DATE_MANDAT', nature: 'date' },
      { libelle: 'N° de mandat', cle: 'NUM_MANDAT' },
    ],
  },
  {
    id: 't-d-adhesion',
    titre: 'Adhésion, transport et observations',
    valeurs: [
      { libelle: "Date d'adhésion", cle: 'DATE_ADHESION', nature: 'date' },
      { libelle: "Fin d'engagement", cle: 'DATE_FIN_ENGAGEMENT', nature: 'date' },
      { libelle: 'Transporteur', cle: 'Raison_sociale_TRANSPORTEURS' },
      { libelle: 'Transport adhérent', cle: 'TRANSPORT_ADHERENT', nature: 'oui-non' },
      { libelle: 'Dépôt', cle: 'LIBELLE_DEPOTS' },
      { libelle: 'Courtier', cle: 'Raison_sociale_COURTIER' },
      { libelle: 'Observations', cle: 'OBSERVATIONS', pleineLargeur: true },
    ],
  },
  {
    id: 't-d-ids',
    titre: 'Identifiants techniques',
    valeurs: [
      { libelle: 'Apporteur', cle: 'IDAPPORTEURS' },
      { libelle: 'Site distillerie', cle: 'IDSITES_DISTILLERIES' },
      { libelle: 'Distillerie apporteuse', cle: 'IDDISTILLERIE_APPORTEUSE' },
      { libelle: 'Apporteur groupement', cle: 'IDAPPORTEURS_GROUPEMENT' },
      { libelle: "Type d'apporteur", cle: 'IDTYPE_APPORTEUR' },
      { libelle: 'Commune de déclaration', cle: 'IDVITI_COMMUNES' },
      { libelle: 'Secteur', cle: 'IDSECTEUR' },
      { libelle: 'Racine comptable', cle: 'IDRACINE_COMPTABLE' },
      { libelle: 'Transporteur', cle: 'IDTRANSPORTEURS' },
      { libelle: 'Mode de règlement', cle: 'IDMODE_REGLEMENT' },
    ],
  },
];

/** Valeur d'une colonne de la ligne (colonnes jointes comprises, absentes du modèle). */
function lire(apporteur: Apporteurs | undefined, cle: string): unknown {
  return apporteur ? (apporteur as Record<string, unknown>)[cle] : undefined;
}

function texte(apporteur: Apporteurs | undefined, cle: string): string {
  const valeur = lire(apporteur, cle);
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

/** Initiales décoratives de la ligne (deux premiers mots de la raison sociale). */
function initiales(apporteur: Apporteurs): string {
  return (apporteur.RAISON_SOCIALE ?? '')
    .split(/\s+/)
    .filter((mot) => mot.length > 0)
    .slice(0, 2)
    .map((mot) => mot.charAt(0).toUpperCase())
    .join('');
}

function valeurDetail(apporteur: Apporteurs | undefined, valeur: Valeur): ReactNode {
  if (valeur.nature === 'oui-non') return <EtatOuiNon valeur={Boolean(lire(apporteur, valeur.cle))} />;
  if (valeur.nature === 'date') return formatDate(texte(apporteur, valeur.cle));
  return texte(apporteur, valeur.cle);
}

function correspond(apporteur: Apporteurs, filtre: string): boolean {
  if (!filtre) return true;
  const cherche = filtre.toLowerCase();
  return [apporteur.CODE_APPORTEUR, apporteur.RAISON_SOCIALE, apporteur.NOM, apporteur.PRENOM].some((champ) => (champ ?? '').toLowerCase().includes(cherche));
}

/** Copie de l'enregistrement lu, sans son identifiant ni sa date de modification (posés par le serveur). */
function copieSansIdentifiant(bon: Record<string, unknown> | undefined): Record<string, unknown> {
  return Object.fromEntries(Object.entries(bon ?? {}).filter(([cle]) => cle !== 'IDBON_LIVRAISON' && cle !== 'DATEHEURE_MODIFICATION'));
}

export default function Test() {
  const apporteursPort = useGateway(apporteursGateway);
  const bonLivraisonPort = useGateway(bonLivraisonGateway);
  const typevinPort = useGateway(typevinGateway);

  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [typesVin, setTypesVin] = useState<Typevin[]>([]);
  const [selection, setSelection] = useState<number | undefined>(undefined);
  const [recherche, setRecherche] = useState('');
  const [filtre, setFiltre] = useState('');
  const [selecteur, setSelecteur] = useState('1');
  const [interrupteur, setInterrupteur] = useState(false);
  const [typeVin, setTypeVin] = useState('');
  const [ouvert, setOuvert] = useState<Ouvert>('aucun');
  const [enCours, setEnCours] = useState(false);
  const [message, setMessage] = useState<{ texte: string; ton: Ton }>({ texte: '', ton: 'info' });

  const afficher = (texteMessage: string, ton: Ton) => setMessage({ texte: texteMessage, ton });

  useEffect(() => {
    // Initialisation de la table : requête des apporteurs avec le paramètre « inactif » à 0.
    // À reprendre : effet exact du paramètre « inactif » = 0 (SQL de la requête absent de l'espace) :
    // toutes les lignes de la ressource apporteurs sont affichées.
    apporteursPort
      .list()
      .then((lignes) => {
        setApporteurs(lignes);
        setSelection((courante) => courante ?? lignes[0]?.IDAPPORTEURS);
      })
      .catch((cause: Error) => afficher(cause.message, 'erreur'));
    // Déduction : la liste « Type de vin » est liée à la table TYPEVIN (nom du champ d'origine) ;
    // son contenu n'est pas décrit dans le code d'origine.
    typevinPort
      .list()
      .then(setTypesVin)
      .catch((cause: Error) => afficher(cause.message, 'erreur'));
  }, [apporteursPort, typevinPort]);

  const lignes = apporteurs.filter((apporteur) => correspond(apporteur, filtre));
  const choisi = apporteurs.find((apporteur) => apporteur.IDAPPORTEURS === selection);

  // « Dialogue » : question « test » à trois réponses (1 : oui, 2 : non, 3 : je sais pas) ; aucun traitement sur aucune réponse.
  const repondreDialogue = () => setOuvert('aucun');

  // « Oui / Non » : question « essai oui non » ; rien n'est fait sur Oui comme sur Non.
  const repondreOuiNon = () => setOuvert('aucun');

  function information() {
    // L'origine calcule une division entière par zéro (25/0) : seule l'erreur d'exécution du poste en résulte,
    // sans message de l'application. Aucun équivalent dans l'application web : rien n'est fait.
  }

  function erreur() {
    // Message d'erreur d'origine : « essai ».
    // À reprendre : lecture de SOCIETE faite par la procédure d'erreur appelée (code de la procédure absent de l'espace).
    afficher('essai', 'erreur');
  }

  function avertissement() {
    // Message d'avertissement d'origine : « essai ».
    afficher('essai', 'avertissement');
  }

  function zero() {
    // L'origine renvoie 1/0 : seule l'erreur d'exécution du poste en résulte. Rien n'est fait.
  }

  function reelTrace() {
    // L'origine liste les rubriques réelles de l'analyse du poste (fichier d'analyse local) et les trace dans
    // la fenêtre de débogage : outil de développement du poste, sans équivalent dans l'application web.
  }

  function deverrouiller() {
    // Le code d'origine du bouton est en commentaire : aucun traitement.
  }

  async function creerBonsDeLivraison() {
    // Origine : lecture du premier bon de livraison, puis 15 000 ajouts de cet enregistrement, quantité = 1 à 15 000.
    // Déduction : le « premier » est la première ligne rendue par la ressource.
    // À reprendre : lecture de SOCIETE et message d'erreur relevés par l'analyse sur ce bouton (procédures absentes de l'espace) ;
    // l'erreur de l'API est affichée telle quelle.
    setEnCours(true);
    afficher('', 'info');
    try {
      const bons = await bonLivraisonPort.list();
      const modele = copieSansIdentifiant(bons[0] as Record<string, unknown> | undefined);
      for (let quantite = 1; quantite <= NOMBRE_DE_BONS; quantite += 1) {
        await bonLivraisonPort.create({ ...modele, QUANTITE: quantite });
      }
      afficher('Enregistré.', 'succes');
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
    } finally {
      setEnCours(false);
    }
  }

  return (
    <div data-page="test">
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Test' }]} />
      <EnTetePage titre="Test" sousTitre="Écran d'essai : messages de l'application, champs de saisie et liste des apporteurs." />
      <Pile>
        <Carte aria-labelledby="t-essais">
          <CarteEnTete>
            <CarteTitre id="t-essais">Essais des messages et des saisies</CarteTitre>
          </CarteEnTete>
          {/* Espace sous la rangée de boutons : la grille des saisies (interrupteur compris) ne vient pas s'y coller. */}
          <BarreOutils role="group" aria-label="Boutons d'essai des messages" style={{ marginBottom: 20 }}>
            <Bouton taille="petit" onClick={() => setOuvert('dialogue')}>
              Dialogue
            </Bouton>
            <Bouton taille="petit" onClick={() => setOuvert('oui-non')}>
              Oui / Non
            </Bouton>
            <Bouton taille="petit" onClick={information}>
              <Icone nom="info" />
              Information
            </Bouton>
            <Bouton taille="petit" onClick={avertissement}>
              <Icone nom="alert" />
              Avertissement
            </Bouton>
            <Bouton taille="petit" onClick={erreur}>
              <Icone nom="alert" />
              Erreur
            </Bouton>
            <Bouton taille="petit" onClick={zero}>
              0
            </Bouton>
            <Bouton taille="petit" onClick={reelTrace}>
              Réel (trace)
            </Bouton>
            <Espace />
            <Bouton variante="fantome" taille="petit" onClick={deverrouiller}>
              <Icone nom="lock" />
              Déverrouiller les erreurs bloquantes
            </Bouton>
          </BarreOutils>
          <GrilleFormulaire>
            {/* À reprendre : libellés et valeurs des options du sélecteur (absents du code d'origine) ; ceux de la maquette sont gardés. */}
            <fieldset className="field">
              <legend className="label">Sélecteur</legend>
              {['1', '2', '3'].map((option) => (
                <label key={option} className="check">
                  <Choix name="test-sel" value={option} checked={selecteur === option} onChange={() => setSelecteur(option)} /> Choix {option}
                </label>
              ))}
            </fieldset>
            <Pile>
              <Champ>
                <label className="check" htmlFor="test-int">
                  <Case id="test-int" className="switch" checked={interrupteur} onChange={(event) => setInterrupteur(event.target.checked)} /> Interrupteur
                </label>
              </Champ>
              <Champ>
                <Libelle htmlFor="test-typevin">Type de vin</Libelle>
                <Liste id="test-typevin" value={typeVin} onChange={(event) => setTypeVin(event.target.value)}>
                  <option value="">—</option>
                  {typesVin.map((type) => (
                    <option key={type.IDTYPEVIN} value={String(type.IDTYPEVIN ?? '')}>
                      {type.LIBELLE ?? type.CODE ?? ''}
                    </option>
                  ))}
                </Liste>
              </Champ>
            </Pile>
          </GrilleFormulaire>
        </Carte>

        <Carte aria-labelledby="t-apporteurs">
          <CarteEnTete>
            <CarteTitre id="t-apporteurs">Apporteurs</CarteTitre>
            <Badge>{formatNombre(lignes.length)} apporteurs affichés</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher un apporteur">
            <Saisie
              className="search"
              type="search"
              id="test-recherche"
              aria-label="Rechercher un apporteur par nom ou code"
              placeholder="Nom ou code apporteur"
              value={recherche}
              onChange={(event) => setRecherche(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') setFiltre(recherche.trim());
              }}
            />
            <Bouton variante="fantome" taille="petit" onClick={() => setFiltre(recherche.trim())}>
              <Icone nom="search" />
              Rechercher
            </Bouton>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>Apporteurs (colonnes principales ; la ligne sélectionnée est détaillée dessous)</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>Code</span> · <span>Raison sociale</span>
                    <br />
                    <small>
                      <span>Nom</span> <span>Prénom</span>
                    </small>
                  </th>
                  <th scope="col">
                    <span>Site</span>
                    <br />
                    <small>Code site</small>
                  </th>
                  <th scope="col">
                    <span>Type d'apporteur</span>
                    <br />
                    <small>Code type</small>
                  </th>
                  <th scope="col">
                    <span>Distillerie apporteuse</span>
                    <br />
                    <small>Code</small>
                  </th>
                  <th scope="col">
                    <span>Ville</span>
                    <br />
                    <small>Code postal</small>
                  </th>
                  <th scope="col">
                    <span>Secteur</span>
                    <br />
                    <small>Code secteur</small>
                  </th>
                  <th scope="col">
                    <span>Adhérent</span>
                    <br />
                    <small>Inactif</small>
                  </th>
                  <th scope="col" className="table__actions">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((apporteur) => {
                  const choisie = apporteur.IDAPPORTEURS === selection;
                  const idLigne = `ap-${apporteur.IDAPPORTEURS ?? ''}`;
                  return (
                    <tr key={apporteur.IDAPPORTEURS} className={choisie ? 'is-selected' : undefined} aria-selected={choisie} onClick={() => setSelection(apporteur.IDAPPORTEURS)}>
                      <td>
                        <CelluleTitre>
                          <Avatar aria-hidden="true">{initiales(apporteur)}</Avatar>
                          <span>
                            <strong>
                              <span>{apporteur.CODE_APPORTEUR ?? ''}</span> ·{' '}
                              <span id={idLigne}>
                                {apporteur.RAISON_SOCIALE ?? ''}
                              </span>
                            </strong>
                            <small>
                              <span>{apporteur.NOM ?? ''}</span> <span>{apporteur.PRENOM ?? ''}</span>
                            </small>
                          </span>
                        </CelluleTitre>
                      </td>
                      <td>
                        <span>{texte(apporteur, 'LIBELLE_SITE')}</span>
                        <br />
                        <small className="muted">
                          {texte(apporteur, 'CODE_SITE')}
                        </small>
                      </td>
                      <td>
                        <span>{texte(apporteur, 'LIBELLE_TYPE_APPORTEUR')}</span>
                        <br />
                        <small className="muted">
                          {texte(apporteur, 'CODE_TYPE_APPORTEUR')}
                        </small>
                      </td>
                      <td>
                        <span>{texte(apporteur, 'LIBELLE_DISTILLERIE_APPORTEUSE')}</span>
                        <br />
                        <small className="muted">
                          {texte(apporteur, 'CODE_DISTILLERIE_APPORTEUSE')}
                        </small>
                      </td>
                      <td>
                        <span>{apporteur.VILLE ?? ''}</span>
                        <br />
                        <small className="muted">
                          {apporteur.CODEPOSTAL ?? ''}
                        </small>
                      </td>
                      <td>
                        <span>{texte(apporteur, 'LIBELLE_SECTEUR')}</span>
                        <br />
                        <small className="muted">
                          {texte(apporteur, 'CODE_SECTEUR')}
                        </small>
                      </td>
                      <td>
                        {apporteur.ADHERENT ? (
                          <Badge ton="info">
                            <Point />
                            Adhérent
                          </Badge>
                        ) : (
                          <Badge>Non adhérent</Badge>
                        )}
                        <br />
                        <small className="muted">
                          {apporteur.EST_INACTIF ? 'inactif' : 'actif'}
                        </small>
                      </td>
                      <td className="table__actions">
                        <a
                          className="btn btn--ghost btn--small"
                          href="#detail-apporteur"
                          aria-describedby={idLigne}
                          onClick={(event) => {
                            event.preventDefault();
                            setSelection(apporteur.IDAPPORTEURS);
                            document.getElementById('detail-apporteur')?.scrollIntoView();
                          }}
                        >
                          <Icone nom="info" />
                          Voir le détail
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </Carte>

        <section className="stack" id="detail-apporteur" aria-labelledby="t-detail">
          <Carte accent>
            <CarteEnTete>
              <CarteTitre id="t-detail">{choisi?.RAISON_SOCIALE ?? 'Aucun apporteur sélectionné'}</CarteTitre>
            </CarteEnTete>
            {choisi && (
              <CarteSousTitre>
                Apporteur {choisi.CODE_APPORTEUR ?? ''} · {choisi.VILLE ?? ''} · ligne sélectionnée
              </CarteSousTitre>
            )}
          </Carte>
          {SECTIONS.map((section) => (
            <Repli
              key={section.id}
              open={section.ouvert}
              titre={
                <h3 className="card__title" id={section.id}>
                  {section.titre}
                </h3>
              }
            >
              <Grille colonnes={4}>
                {section.valeurs.map((valeur) => (
                  <div key={valeur.cle} className={valeur.pleineLargeur ? 'field--full' : undefined}>
                    <Etiquette>{valeur.libelle}</Etiquette>
                    {valeur.code ? (
                      <p>
                        <span>{texte(choisi, valeur.cle)}</span>
                        <br />
                        <small className="muted">
                          {texte(choisi, valeur.code)}
                        </small>
                      </p>
                    ) : (
                      <p>{valeurDetail(choisi, valeur)}</p>
                    )}
                  </div>
                ))}
              </Grille>
            </Repli>
          ))}
        </section>
      </Pile>

      <CartePied>
        <span className="muted">Apporteurs affichés</span>
        <strong className="amount">{formatNombre(lignes.length)}</strong>
        <Espace />
        <Bouton variante="principal" disabled={enCours} onClick={() => void creerBonsDeLivraison()}>
          <Icone nom="check" />
          Réel : créer un bon de livraison
        </Bouton>
      </CartePied>

      <Message texte={message.texte} ton={message.ton} />

      {ouvert === 'dialogue' && (
        <DialogueMessage
          ecran="test-dialogue"
          titre="Test"
          texte="test"
          onFermer={repondreDialogue}
          actions={[
            { nom: 'oui', libelle: 'Oui', principal: true, onClick: repondreDialogue },
            { nom: 'non', libelle: 'Non', onClick: repondreDialogue },
            { nom: 'je-sais-pas', libelle: 'Je sais pas', onClick: repondreDialogue },
          ]}
        />
      )}
      {ouvert === 'oui-non' && <QuestionOuiNon question="essai oui non" onOui={repondreOuiNon} onNon={repondreOuiNon} />}
    </div>
  );
}
