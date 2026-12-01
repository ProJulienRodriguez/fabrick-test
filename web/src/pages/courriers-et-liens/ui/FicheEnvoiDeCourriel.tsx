// Écran construit sur sa maquette (docs/maquettes/fiche_emailing_entete.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type ChangeEvent } from 'react';
import { apporteursGateway } from '../../../entities/apporteurs';
import { emailingDetailGateway } from '../../../entities/emailing-detail';
import { emailingEnteteGateway, type CorpsEnvoi, type EmailingEntete, type ModeEnvoi, type ResultatEnvoi } from '../../../entities/emailing-entete';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import {
  Aide,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Espace,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Pile,
  Point,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { EnTetePage, FilArianePage, Message, MessagesEcran, QuestionOuiNon, formatDate, formatDateHeure, formatNombre } from '../../../shared/ui';
import {
  LIBELLES_MODE,
  MESSAGES_FICHE,
  MODE_PAR_DEFAUT,
  SAISIE_VIERGE,
  cocherAdresse,
  cocherCourriers,
  contenuBase64,
  corpsEnvoi,
  echecsEnvoi,
  enteteSaisi,
  lignesCourriel,
  lignesCourrier,
  modeLu,
  rangVise,
  relireLignes,
  rienCocher,
  toutCocher,
  trierParId,
  valeursDepuis,
  type LigneCourriel,
  type LigneCourrier,
  type Parcours,
  type RangAdresse,
  type SaisieFiche,
} from '../model/fiche-envoi-courriel';
import './fiche-envoi-de-courriel.css';

/**
 * Écran d'origine « Fiche envoi de courriel », lot L9 — Courriers et liens.
 *
 * Ouverture : l'origine s'ouvre par défaut en modification, sans filtre (docs/origine/fiche_emailing_entete.md l. 19) ;
 * ouverte par la liste des envois (au-dessus d'elle), elle reçoit le mode (« Création » : fiche vierge) et les envois
 * choisis (le premier est affiché). Ouverte par son adresse, sans valeurs (déduction) : la fiche affiche le premier envoi (par numéro)
 * et « Premier », « Précédent », « Suivant », « Dernier » parcourent tous les envois ; sans envoi, elle est en création.
 * Le mode d'envoi proposé vient de `modeEnvoi()` (paramètre « EmailingModeEnvoi ») ; sans réponse, le mode 3
 * (branche « sinon » de l'origine) reste choisi et le message de l'API est affiché.
 *
 * Règles d'origine traduites :
 * - Date obligatoire (Controle_Fiche_Local) : contrôlée par le serveur, message affiché tel quel.
 * - [COU-R17] Joindre un fichier (HAttacheMémo, puis gclFiche.Validation) : le fichier choisi est enregistré avec la
 *   fiche ; un échec affiche le message de l'API (ou du navigateur pour un fichier illisible), comme HErreurInfo.
 * - Tous / Aucun et Okad2 / Okad3 : voir model/fiche-envoi-courriel.ts.
 * - [COU-R18] liste vide, [COU-R19] / [COU-R28] questions, [COU-R23] connexion, [COU-R26] / [COU-R27] échecs d'envoi :
 *   appliqués par le serveur (`POST /emailing_entete/envoyer`) ; question posée par `QuestionOuiNon`, messages tels quels.
 * - [COM-R3] à [COM-R5], [COM-R7] (paramètres lus) : appliqués par le serveur, messages tels quels.
 *
 * Hors périmètre (DECISIONS.md, périmètre du lot L9) : [COU-R20], [COU-R21], [COU-R22], [COU-R24], [COU-R25],
 * [COU-R29] à [COU-R34] (fichiers, répertoires, Outlook et blocages du poste).
 *
 * À reprendre :
 * - [COU-R18] sans fiche enregistrée (création), « Envoyer » ne fait rien : l'onglet des destinataires est vide et
 *   l'origine interrompt sans message ; aucune demande n'est envoyée au serveur.
 * - « Modifier (Ctrl+M) » : blocage de l'enregistrement du poste (Bloque_Enregistrement, [COM-R9], [COM-R10],
 *   [COM-R19] à [COM-R22]) sans équivalent web ; la fiche est déjà ouverte en modification. Le message d'information
 *   de l'origine n'a pas de texte dans les documents.
 * - « Imprimer la fiche » : la fiche n'a pas d'impression propre ; l'origine affiche `Variables.sEnCoursDev`, texte
 *   absent de l'espace.
 * - « Fermer » : la question d'enregistrement des modifications de gclFiche:Annulation est absente des documents ; la
 *   page se ferme sans enregistrer.
 * - Plafond de taille de la pièce jointe complémentaire : aucune limite décrite (openapi.json : chaîne base64).
 * - Lecteurs de documents des onglets (pièces jointes des lignes, lettres par courrier) : aucune lecture de pièce
 *   jointe au contrat.
 * - Raccourcis clavier F5, Ctrl+M et Insert des boutons d'origine.
 */

const PAGE = 'fiche-envoi-de-courriel';

type TonAvis = 'info' | 'succes' | 'erreur';

interface AvisEcran {
  texte: string;
  ton: TonAvis;
}

interface QuestionEnCours {
  texte: string;
  onOui: () => void;
}

function messageDe(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function nombreApporteurs(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'apporteurs' : 'apporteur'}`;
}

/** Ton du badge de statut d'une ligne : le texte dit l'état, la couleur l'accompagne. */
function tonStatut(statut: string): 'succes' | 'danger' | 'alerte' {
  if (statut === 'Envoi réussi') return 'succes';
  return statut.startsWith("Impossible d'envoyer") ? 'danger' : 'alerte';
}

interface CaseAdresseProps {
  ligne: LigneCourriel;
  rang: RangAdresse;
  onCocher: (ligne: LigneCourriel, rang: RangAdresse, coche: boolean) => void;
}

/** Cellule d'une adresse : case Okad1 / Okad2 / Okad3 et l'adresse (ou « non renseignée »). */
function EnvoiCaseAdresse({ ligne, rang, onCocher }: Readonly<CaseAdresseProps>) {
  const adresses = { 1: ligne.adresse1, 2: ligne.adresse2, 3: ligne.adresse3 };
  const coches = { 1: ligne.ok1, 2: ligne.ok2, 3: ligne.ok3 };
  const adresse = adresses[rang].trim();
  return (
    <td>
      <label className="check">
        <Case checked={coches[rang]} aria-describedby={`fe-d${ligne.id}`} onChange={(event) => onCocher(ligne, rang, event.target.checked)} />{' '}
        <span>{adresse === '' ? 'non renseignée' : adresse}</span>
      </label>
    </td>
  );
}

export default function FicheEnvoiDeCourriel() {
  const entetesPort = useGateway(emailingEnteteGateway);
  const detailsPort = useGateway(emailingDetailGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const [entetes, setEntetes] = useState<EmailingEntete[]>([]);
  const [courant, setCourant] = useState<EmailingEntete | null>(null);
  const [saisie, setSaisie] = useState<SaisieFiche>(SAISIE_VIERGE);
  const [modifie, setModifie] = useState(false);
  const [mode, setMode] = useState<ModeEnvoi>(MODE_PAR_DEFAUT);
  const [courriels, setCourriels] = useState<LigneCourriel[]>([]);
  const [courriers, setCourriers] = useState<LigneCourrier[]>([]);
  const [raisons, setRaisons] = useState<Record<number, string>>({});
  const [avis, setAvis] = useState<AvisEcran[]>([]);
  const [question, setQuestion] = useState<QuestionEnCours | null>(null);
  const idCourant = courant?.IDEMAILING_ENTETE;
  /** Valeurs d'ouverture transmises par la liste (Ouvre_Fiche : sModeOuverture, Genere_Filtre(Vrai)). */
  const valeurs = useValeursDialogue();
  const modeOuverture = typeof valeurs.mode === 'string' ? valeurs.mode : '';
  const idsOuverture = typeof valeurs.ids === 'string' ? valeurs.ids.split('|').filter((id) => id !== '').map(Number) : [];

  const ajouter = (texte: string, ton: TonAvis) => setAvis((courants) => [...courants, { texte, ton }]);
  const signaler = (cause: unknown) => ajouter(messageDe(cause), 'erreur');

  /** RADAffiche_Local : fiche affichée, puis onglets des destinataires relus (Maj_Onglet_P1_3, Maj_Onglet_P1_4). */
  function afficher(entete: EmailingEntete | null) {
    setCourant(entete);
    setSaisie(entete ? valeursDepuis(entete) : SAISIE_VIERGE);
    setModifie(false);
    setCourriels([]);
    setCourriers([]);
    const id = entete?.IDEMAILING_ENTETE;
    if (id === undefined) return;
    detailsPort.parEntete(id, false).then((lues) => setCourriels(lignesCourriel(lues))).catch(signaler);
    detailsPort.parEntete(id, true).then((lues) => setCourriers(lignesCourrier(lues))).catch(signaler);
  }

  useEffect(() => {
    entetesPort
      .list()
      .then((lus) => {
        const tries = trierParId(lus);
        setEntetes(tries);
        // Ouverte par la liste : « Création » → fiche vierge ; « Modif » / « Visu » → première ligne choisie.
        if (modeOuverture === 'Création') afficher(null);
        else afficher(tries.find((e) => idsOuverture.includes(Number(e.IDEMAILING_ENTETE))) ?? tries[0] ?? null);
      })
      .catch(signaler);
    entetesPort.modeEnvoi().then((lu) => setMode(modeLu(lu))).catch(signaler);
    apporteursPort
      .list()
      .then((lus) => setRaisons(Object.fromEntries(lus.map((apporteur) => [apporteur.IDAPPORTEURS ?? 0, apporteur.RAISON_SOCIALE ?? '']))))
      .catch(signaler);
  }, []);

  function changer<K extends keyof SaisieFiche>(champ: K, valeur: SaisieFiche[K]) {
    setSaisie((courante) => ({ ...courante, [champ]: valeur }));
    setModifie(true);
  }

  /** Validation de la fiche (gclFiche:Validation) : création ou modification, puis « Enregistré. ». */
  async function enregistrer(complement: Record<string, unknown> = {}): Promise<EmailingEntete | null> {
    const corps = { ...enteteSaisi(saisie), ...complement };
    try {
      const ecrit = idCourant === undefined ? await entetesPort.create(corps) : await entetesPort.update(String(idCourant), corps);
      const fiche: EmailingEntete = { ...courant, ...(corps as EmailingEntete), ...ecrit };
      setCourant(fiche);
      setSaisie(valeursDepuis(fiche));
      setModifie(false);
      setEntetes((liste) => trierParId([...liste.filter((e) => e.IDEMAILING_ENTETE !== fiche.IDEMAILING_ENTETE), fiche]));
      ajouter('Enregistré.', 'succes');
      return fiche;
    } catch (cause) {
      signaler(cause);
      return null;
    }
  }

  async function okF5() {
    setAvis([]);
    await enregistrer();
  }

  /** Validation_Creation_Cascade : la fiche est enregistrée, puis une fiche vierge est proposée. */
  async function nouveau() {
    setAvis([]);
    if (await enregistrer()) afficher(null);
  }

  function parcourir(parcours: Parcours) {
    setAvis([]);
    const rang = idCourant === undefined ? -1 : entetes.findIndex((e) => e.IDEMAILING_ENTETE === idCourant);
    const vise = rangVise(parcours, rang, entetes.length);
    if (vise >= 0) afficher(entetes[vise]);
  }

  function modifier() {
    // À reprendre : verrouillage du poste ([COM-R9], [COM-R10], [COM-R19] à [COM-R22]) sans équivalent web ;
    // la fiche est déjà en modification.
    setAvis([]);
  }

  function imprimer() {
    // À reprendre : `info(Variables.sEnCoursDev)` de l'origine, texte absent de l'espace.
    setAvis([]);
  }

  function cocher(ligne: LigneCourriel, rang: RangAdresse, coche: boolean) {
    const issue = cocherAdresse(ligne, rang, coche);
    setCourriels((lignes) => lignes.map((l) => (l.id === ligne.id ? issue.ligne : l)));
    if (issue.erreur) {
      setAvis([]);
      ajouter(issue.erreur, 'erreur');
    }
  }

  /** Case OK2 d'une ligne de l'onglet courrier. */
  function cocherCourrier(id: number, coche: boolean) {
    setCourriers((lignes) => lignes.map((c) => (c.id === id ? { ...c, ok: coche } : c)));
  }

  // [COU-R17] Joindre un fichier : sélecteur de fichiers du navigateur, puis enregistrement avec la fiche.
  function joindre() {
    document.getElementById('fe-pj-fichier')?.click();
  }

  function fichierLu(nom: string, contenu: string) {
    changer('PIECEJOINTE_COMPLEMENTAIRE_NOM', nom);
    void enregistrer({ PIECEJOINTE_COMPLEMENTAIRE: contenuBase64(contenu), PIECEJOINTE_COMPLEMENTAIRE_NOM: nom });
  }

  function fichierChoisi(event: ChangeEvent<HTMLInputElement>) {
    const fichier = event.target.files?.[0];
    event.target.value = '';
    // Origine : sans fichier choisi, rien n'est attaché.
    if (!fichier) return;
    setAvis([]);
    const lecteur = new FileReader();
    lecteur.onload = () => fichierLu(fichier.name, String(lecteur.result ?? ''));
    lecteur.onerror = () => ajouter(lecteur.error?.message ?? '', 'erreur');
    lecteur.readAsDataURL(fichier);
  }

  /** Fin d'ENVOYER : message d'information, échecs par ligne, statut de l'en-tête, lignes relues. */
  function terminerEnvoi(idEntete: number, resultat: ResultatEnvoi) {
    if (resultat.message) ajouter(resultat.message, 'info');
    echecsEnvoi(resultat).forEach((statut) => ajouter(statut, 'erreur'));
    const statut = resultat.STATUTENVOI;
    if (statut !== undefined) {
      setSaisie((courante) => ({ ...courante, STATUTENVOI: statut }));
      setCourant((fiche) => (fiche ? { ...fiche, STATUTENVOI: statut } : fiche));
    }
    detailsPort.parEntete(idEntete, false).then((lues) => setCourriels((avant) => relireLignes(avant, lues))).catch(signaler);
  }

  async function demanderEnvoi(corps: CorpsEnvoi, confirme: boolean) {
    try {
      const issue = await entetesPort.envoyer(corps, confirme);
      if (issue.statut === 'confirmation_requise') {
        // [COU-R19] / [COU-R28] : sur « Non », rien n'est lancé ; sur « Oui », la demande est renvoyée confirmée.
        setQuestion({ texte: issue.question, onOui: () => void confirmerEnvoi(corps) });
        return;
      }
      terminerEnvoi(corps.IDEMAILING_ENTETE, issue.resultat);
    } catch (cause) {
      signaler(cause);
    }
  }

  async function confirmerEnvoi(corps: CorpsEnvoi) {
    setQuestion(null);
    await demanderEnvoi(corps, true);
  }

  async function envoyer() {
    setAvis([]);
    // À reprendre : [COU-R18] sans fiche enregistrée, aucun destinataire : l'origine interrompt sans message.
    if (idCourant === undefined) return;
    // L'origine envoie les valeurs affichées : la fiche modifiée est d'abord enregistrée (CONTRAT-LOT.md).
    if (modifie && !(await enregistrer())) return;
    await demanderEnvoi(corpsEnvoi(idCourant, mode, courriels), false);
  }

  const libelleMode = LIBELLES_MODE.find((m) => m.valeur === mode)?.libelle ?? '';
  const numero = idCourant === undefined ? '' : `Envoi n° ${idCourant}`;
  const titre = numero ? [numero, saisie.LIBELLE].filter(Boolean).join(' · ') : 'Fiche envoi de courriel';
  const cartouche = [numero, [formatDate(saisie.DATE), saisie.HEURE.slice(0, 5)].filter(Boolean).join(' '), libelleMode && `par ${libelleMode.toLowerCase()}`, saisie.STATUTENVOI]
    .filter(Boolean)
    .join(' · ');

  return (
    <div data-page={PAGE}>
      <FilArianePage
        etapes={[
          { libelle: 'Accueil', route: 'ecran-principal' },
          { libelle: 'Liste des envois de courriels', route: 'liste-des-envois-de-courriels' },
          { libelle: numero || 'Fiche envoi de courriel' },
        ]}
      />
      <EnTetePage
        titre={titre}
        sousTitre="Courriel adressé aux apporteurs avec leur pièce jointe personnelle : contenu du message, mode d'envoi et destinataires à cocher."
      />
      {avis.map((a) => (
        <Message key={`${a.ton}-${a.texte}`} texte={a.texte} ton={a.ton} />
      ))}
      <Pile id="fiche">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre>{saisie.LIBELLE || 'Fiche envoi de courriel'}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>{cartouche}</CarteSousTitre>
        </Carte>
        <div className="grid-main">
          <Carte aria-labelledby="t-message">
            <CarteEnTete>
              <CarteTitre id="t-message">Message</CarteTitre>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les envois">
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('premier')}>Premier</Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('precedent')}>Précédent</Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('suivant')}>Suivant</Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => parcourir('dernier')}>Dernier</Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <Aide>Les champs marqués * sont obligatoires.</Aide>
            <GrilleFormulaire>
              <Champ>
                <Libelle obligatoire htmlFor="fe-date">Date</Libelle>
                <Saisie id="fe-date" type="date" aria-required="true" value={saisie.DATE} onChange={(event) => changer('DATE', event.target.value)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="fe-heure">Heure</Libelle>
                <Saisie id="fe-heure" type="time" value={saisie.HEURE} onChange={(event) => changer('HEURE', event.target.value)} />
              </Champ>
              <Champ pleineLargeur>
                <Libelle htmlFor="fe-libelle">Libellé</Libelle>
                <Saisie id="fe-libelle" maxLength={100} value={saisie.LIBELLE} onChange={(event) => changer('LIBELLE', event.target.value)} />
              </Champ>
              <Champ pleineLargeur>
                <Libelle htmlFor="fe-objet">Objet du mail</Libelle>
                <Saisie id="fe-objet" maxLength={100} value={saisie.OBJETDUMAIL} onChange={(event) => changer('OBJETDUMAIL', event.target.value)} />
              </Champ>
              <Champ pleineLargeur>
                <Libelle htmlFor="fe-corps">Corps du mail</Libelle>
                <ZoneTexte id="fe-corps" value={saisie.CORPSDUMAIL} onChange={(event) => changer('CORPSDUMAIL', event.target.value)} />
              </Champ>
              <Champ pleineLargeur>
                <Libelle htmlFor="fe-pj">Pièce jointe complémentaire</Libelle>
                <Ligne>
                  <Saisie
                    id="fe-pj"
                    maxLength={255}
                    aria-describedby="fe-pj-aide"
                    value={saisie.PIECEJOINTE_COMPLEMENTAIRE_NOM}
                    onChange={(event) => changer('PIECEJOINTE_COMPLEMENTAIRE_NOM', event.target.value)}
                  />
                  <Bouton variante="fantome" taille="petit" aria-describedby="fe-pj-aide" onClick={joindre}>
                    <Icone nom="upload" />Joindre un fichier
                  </Bouton>
                </Ligne>
                <Saisie id="fe-pj-fichier" type="file" hidden aria-label="Fichier de la pièce jointe complémentaire" onChange={fichierChoisi} />
                <Aide id="fe-pj-aide">{"Jointe à tous les courriels de l'envoi, en plus de la pièce personnelle de chaque apporteur."}</Aide>
              </Champ>
            </GrilleFormulaire>
          </Carte>
          <aside className="stack" aria-label="Paramètres de l'envoi">
            <Carte aria-labelledby="t-envoi">
              <CarteEnTete>
                <CarteTitre id="t-envoi">Envoi</CarteTitre>
              </CarteEnTete>
              <GrilleFormulaire>
                <Champ pleineLargeur>
                  <Libelle htmlFor="fe-mode">{"Mode d'envoi"}</Libelle>
                  <Liste id="fe-mode" aria-describedby="fe-mode-aide" value={String(mode)} onChange={(event) => setMode(modeLu(event.target.value))}>
                    {LIBELLES_MODE.map((m) => (
                      <option key={m.valeur} value={String(m.valeur)}>
                        {m.libelle}
                      </option>
                    ))}
                  </Liste>
                  <Aide id="fe-mode-aide">Outlook et SMTP envoient les courriels ; Jade génère les fichiers à déposer.</Aide>
                </Champ>
                <Champ pleineLargeur>
                  <Libelle htmlFor="fe-statut">Statut</Libelle>
                  <Saisie id="fe-statut" value={saisie.STATUTENVOI} onChange={(event) => changer('STATUTENVOI', event.target.value)} />
                </Champ>
                <Champ pleineLargeur>
                  <label className="check" htmlFor="fe-accuse">
                    <Case
                      id="fe-accuse"
                      className="switch"
                      checked={saisie.DEMANDEACCUSEDELECTURE}
                      onChange={(event) => changer('DEMANDEACCUSEDELECTURE', event.target.checked)}
                    />{' '}
                    Demander un accusé de lecture
                  </label>
                </Champ>
              </GrilleFormulaire>
            </Carte>
            <Repli titre="Données techniques">
              <Champ>
                <Libelle htmlFor="fe-datemaj">Date de mise à jour</Libelle>
                <Saisie id="fe-datemaj" readOnly aria-describedby="fe-datemaj-aide" value={formatDateHeure(saisie.DATEHEURE_MODIFICATION)} />
                <Aide id="fe-datemaj-aide">{"Renseignée automatiquement à l'enregistrement."}</Aide>
              </Champ>
            </Repli>
            <MessagesEcran titre="Messages de l'envoi" messages={MESSAGES_FICHE} />
          </aside>
        </div>
        <Carte id="fe-destinataires" aria-labelledby="t-dest">
          <CarteEnTete>
            <CarteTitre id="t-dest">Destinataires par courriel</CarteTitre>
            <Badge>{nombreApporteurs(courriels.length)}</Badge>
          </CarteEnTete>
          <BarreOutils>
            <GroupeBoutons role="group" aria-label="Adresse email : cocher ou décocher toutes les lignes">
              <span className="muted">Adresse 1</span>
              <Bouton variante="fantome" taille="petit" aria-label="Cocher l'adresse email de tous les destinataires" onClick={() => setCourriels((l) => toutCocher(l, 1))}>Tous</Bouton>
              <Bouton variante="fantome" taille="petit" aria-label="Décocher l'adresse email de tous les destinataires" onClick={() => setCourriels((l) => rienCocher(l, 1))}>Aucun</Bouton>
            </GroupeBoutons>
            <GroupeBoutons role="group" aria-label="Adresse email 2 : cocher ou décocher toutes les lignes">
              <span className="muted">Adresse 2</span>
              <Bouton variante="fantome" taille="petit" aria-label="Cocher l'adresse email 2 de tous les destinataires" onClick={() => setCourriels((l) => toutCocher(l, 2))}>Tous</Bouton>
              <Bouton variante="fantome" taille="petit" aria-label="Décocher l'adresse email 2 de tous les destinataires" onClick={() => setCourriels((l) => rienCocher(l, 2))}>Aucun</Bouton>
            </GroupeBoutons>
            <GroupeBoutons role="group" aria-label="Adresse email 3 : cocher ou décocher toutes les lignes">
              <span className="muted">Adresse 3</span>
              <Bouton variante="fantome" taille="petit" aria-label="Cocher l'adresse email 3 de tous les destinataires" onClick={() => setCourriels((l) => toutCocher(l, 3))}>Tous</Bouton>
              <Bouton variante="fantome" taille="petit" aria-label="Décocher l'adresse email 3 de tous les destinataires" onClick={() => setCourriels((l) => rienCocher(l, 3))}>Aucun</Bouton>
            </GroupeBoutons>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>{`Apporteurs destinataires de l'envoi${idCourant === undefined ? '' : ` n° ${idCourant}`} et adresses cochées`}</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <span>Apporteur</span>
                    <br />
                    <small>Identifiant</small>
                  </th>
                  <th scope="col">Ok · Adresse email</th>
                  <th scope="col">Ok · Adresse email 2</th>
                  <th scope="col">Ok · Adresse email 3</th>
                  <th scope="col">Statut</th>
                </tr>
              </thead>
              <tbody>
                {courriels.map((ligne) => (
                  <tr key={ligne.id}>
                    <td>
                      <strong id={`fe-d${ligne.id}`}>{raisons[ligne.idApporteur ?? 0] ?? ''}</strong>
                      <br />
                      <small className="muted">{ligne.id}</small>
                    </td>
                    <EnvoiCaseAdresse ligne={ligne} rang={1} onCocher={cocher} />
                    <EnvoiCaseAdresse ligne={ligne} rang={2} onCocher={cocher} />
                    <EnvoiCaseAdresse ligne={ligne} rang={3} onCocher={cocher} />
                    <td>
                      {ligne.statut && (
                        <Badge ton={tonStatut(ligne.statut)}>
                          <Point />
                          {ligne.statut}
                        </Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </Carte>
        <Carte id="fe-sans-email" aria-labelledby="t-sans-email">
          <CarteEnTete>
            <CarteTitre id="t-sans-email">Destinataires sans adresse électronique</CarteTitre>
            <Badge>{nombreApporteurs(courriers.length)}</Badge>
            <Espace />
            <GroupeBoutons role="group" aria-label="Cocher ou décocher toutes les lignes">
              <Bouton variante="fantome" taille="petit" aria-label="Cocher tous les destinataires sans adresse électronique" onClick={() => setCourriers((l) => cocherCourriers(l, true))}>Tous</Bouton>
              <Bouton variante="fantome" taille="petit" aria-label="Décocher tous les destinataires sans adresse électronique" onClick={() => setCourriers((l) => cocherCourriers(l, false))}>Aucun</Bouton>
            </GroupeBoutons>
          </CarteEnTete>
          <ZoneTableau>
            <Tableau>
              <caption>{`Apporteurs de l'envoi${idCourant === undefined ? '' : ` n° ${idCourant}`} sans adresse électronique`}</caption>
              <thead>
                <tr>
                  <th scope="col">OK</th>
                  <th scope="col">Apporteur</th>
                  <th scope="col" className="table__num">
                    Identifiant
                  </th>
                </tr>
              </thead>
              <tbody>
                {courriers.map((ligne) => (
                  <tr key={ligne.id}>
                    <td>
                      <Case
                        checked={ligne.ok}
                        aria-labelledby={`fe-s${ligne.id}`}
                        onChange={(event) => cocherCourrier(ligne.id, event.target.checked)}
                      />
                    </td>
                    <td>
                      <strong id={`fe-s${ligne.id}`}>{raisons[ligne.idApporteur ?? 0] ?? ''}</strong>
                    </td>
                    <td className="table__num muted">{ligne.id}</td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </Carte>
      </Pile>
      <CartePied>
        <span className="muted">Destinataires</span>
        <strong className="amount">{formatNombre(courriels.length + courriers.length)}</strong>
        <Espace />
        <Bouton variante="principal" onClick={() => void envoyer()}>
          <Icone nom="transfer" />Envoyer
        </Bouton>
        <Bouton aria-keyshortcuts="F5" onClick={() => void okF5()}>
          <Icone nom="check" />OK (F5)
        </Bouton>
        <Bouton aria-keyshortcuts="Control+M" onClick={modifier}>
          <Icone nom="edit" />Modifier (Ctrl+M)
        </Bouton>
        <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveau()}>
          <Icone nom="plus" />Nouveau (Ins.)
        </Bouton>
        <MenuDeroulant libelle="Plus d'actions" open>
          <Bouton onClick={imprimer}>
            <Icone nom="print" />Imprimer la fiche
          </Bouton>
        </MenuDeroulant>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />Fermer
        </Bouton>
      </CartePied>
      {question && <QuestionOuiNon question={question.texte} onOui={question.onOui} onNon={() => setQuestion(null)} />}
    </div>
  );
}
