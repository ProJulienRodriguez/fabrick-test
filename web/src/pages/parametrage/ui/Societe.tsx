import { useEffect, useState, type ChangeEvent } from 'react';
import { campagnesGateway } from '../../../entities/campagnes';
import { societeGateway, type Societe as LigneSociete } from '../../../entities/societe';
import { zcodespostauxGateway, type Zcodespostaux } from '../../../entities/zcodespostaux';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import {
  Cartouche,
  ChampListe,
  ChampSaisie,
  ChampZoneTexte,
  EnTetePage,
  FilArianePage,
  Message,
  MessagesEcran,
  MentionObligatoire,
  SoclePage,
  formatDate,
  type MessageDocumente,
} from '../../../shared/ui';
import {
  Aide,
  Avatar,
  Bouton,
  Carte,
  CarteEnTete,
  CarteTitre,
  Champ,
  Espace,
  Etiquette,
  GrilleFormulaire,
  GroupeBoutons,
  Grille,
  Icone,
  Libelle,
  Ligne,
  Liste,
  Pile,
  Repli,
  Saisie,
  SectionFormulaire,
} from '../../../shared/ds';
import {
  MESSAGE_CHAMPS_OBLIGATOIRES,
  MESSAGE_CREATION_OBLIGATOIRE,
  assurerCampagne,
  champsObligatoiresManquants,
  versEnregistrement,
  versValeurs,
  villesDuCodePostal,
  type ValeursSociete,
} from '../model/fiche-societe';

/**
 * Écran d'origine « Société » (fiche de la société), lot L4 — Paramétrage.
 * Présentation : maquette docs/maquettes/fiche_societe.html ; champs, règles et messages :
 * docs/specs/fiche_societe.md et docs/origine/fiche_societe.md (modèle de fiche inclus).
 *
 * Ouverture d'origine : mode « modif » par défaut (paramètre d'ouverture de la fiche), sur la ligne de
 * SOCIETE. Déduction : sans société enregistrée, la fiche s'ouvre en création (cas de la création imposée
 * au démarrage, règle de fermeture l. 2).
 * Les lectures du modèle de fiche à l'ouverture (journal de bord, paramètres) relèvent des services du
 * socle (DEC-13) : elles ne sont pas faites par l'écran. Les contrôles de paramètres listés dans les
 * messages de la fiche sont ceux du service « paramètres » (Composant_Parametres), appliqués par le serveur.
 */

type Mode = 'Modif' | 'Création';

/** Identifiant de la saisie de chaque champ obligatoire (reprise de saisie sur le premier en défaut). */
const SAISIE_DU_CHAMP: Record<string, string> = {
  Nom: 'fs-nom',
  Raison_sociale: 'fs-rs',
  CodePostal: 'fs-cp',
  NoTVAcommunautaire: 'fs-tva',
  RC_SIRET: 'fs-rc',
  CampagneEnCours: 'fs-campagne',
};

/** Messages d'origine de la fiche (docs/specs/fiche_societe.md, « Règles de gestion » ; docs/origine/fiche_societe.md). */
const MESSAGES_FICHE: MessageDocumente[] = [
  { nature: 'Erreur', texte: MESSAGE_CHAMPS_OBLIGATOIRES, contexte: 'OK · un champ marqué * est vide' },
  { nature: 'Erreur', texte: MESSAGE_CREATION_OBLIGATOIRE, contexte: 'Fermer · création sans aucune société' },
  { nature: 'Information', texte: 'Veuillez fermer toutes les fenêtres avant de modifier la campagne.', contexte: 'Campagne en cours · plusieurs fenêtres ouvertes' },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · paramètre mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · paramètre mal nommé' },
  { nature: 'Contrôle', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu' },
  { nature: 'Contrôle', texte: 'La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur de paramètre trop longue' },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] doit être un booléen (0,1) · doit être numérique · doit être une date', contexte: "Ouverture · valeur relue d'un type inattendu" },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] a comme nombre de décimale(s) · a comme borne minimum · a comme borne maximum', contexte: 'Ouverture · valeur relue hors des limites définies' },
];

function donnerFocus(id: string): void {
  document.getElementById(id)?.focus();
}

/** Ville et code postal liés (super-champ d'origine « CP et ville ») : liste des villes filtrée par le code postal. */
function CpVille({
  codes,
  codePostal,
  ville,
  idCodePostal,
  libelleCodePostal,
  libelleVille,
  libelleBouton,
  obligatoire,
  invalide,
  etiquette,
  onChange,
}: Readonly<{
  codes: Zcodespostaux[];
  codePostal: string;
  ville: string;
  idCodePostal: string;
  libelleCodePostal: string;
  libelleVille: string;
  /** Nom accessible du bouton quand il diffère de son texte. */
  libelleBouton?: string;
  obligatoire: boolean;
  invalide: boolean;
  etiquette: string;
  onChange: (codePostal: string, ville: string) => void;
}>) {
  const idEtiquette = `${idCodePostal}-etiquette`;
  const proposees = villesDuCodePostal(codes, codePostal);
  const villeConnue = proposees.some((code) => code.Ville === ville);

  function changerCodePostal(saisie: string) {
    // Origine (Code postal, à chaque modification) : la ville est vidée.
    onChange(saisie, '');
  }

  function quitterCodePostal() {
    // Règle d'origine (Code postal, sortie, l. 10) : un code postal qui ne désigne qu'une ville la sélectionne.
    if (codePostal.trim() === '' || villeConnue) return;
    if (proposees.length === 1) onChange(proposees[0].CodePostal ?? codePostal, proposees[0].Ville ?? '');
  }

  function choisirVille(event: ChangeEvent<HTMLSelectElement>) {
    // Origine (Ville, sélection d'une ligne) : le code postal prend celui de la ville choisie.
    const choisie = proposees.find((code) => String(code.IDZCODESPOSTAUX) === event.target.value);
    if (choisie) onChange(choisie.CodePostal ?? codePostal, choisie.Ville ?? '');
    else onChange(codePostal, '');
  }

  const selection = proposees.find((code) => code.Ville === ville);
  return (
    <Champ pleineLargeur>
      <Etiquette id={idEtiquette}>{etiquette}</Etiquette>
      <Ligne>
        {/* Origine : le bouton « CP et Ville » n'a aucun effet (son code est en commentaire). */}
        <Bouton variante="fantome" taille="petit" aria-label={libelleBouton} aria-describedby={idEtiquette}>
          <Icone nom="search" />
          CP et ville
        </Bouton>
        <Saisie
          id={idCodePostal}
          inputMode="numeric"
          value={codePostal}
          aria-label={libelleCodePostal}
          aria-required={obligatoire || undefined}
          aria-invalid={invalide || undefined}
          onChange={(event) => changerCodePostal(event.target.value)}
          onBlur={quitterCodePostal}
        />
        <Liste value={selection ? String(selection.IDZCODESPOSTAUX) : ''} aria-label={libelleVille} aria-required={obligatoire || undefined} onChange={choisirVille}>
          <option value="">{villeConnue || ville === '' ? '' : ville}</option>
          {proposees.map((code) => (
            <option key={code.IDZCODESPOSTAUX} value={String(code.IDZCODESPOSTAUX)}>
              {code.Ville}
            </option>
          ))}
        </Liste>
      </Ligne>
      {/* À reprendre : saisie d'une ville absente de la table des villes, avec la question « La ville '%1' n'est pas
          référencée dans la table des villes existantes. Confirmez-vous votre saisie et son ajout dans la table des
          villes  ? » (COMBO_ZCODESPOSTAUX, sortie, l. 12 à 39) : l'option bAutoriseVilleSansCP n'est pas décrite et
          l'ajout dans ZCODESPOSTAUX appartient au lot propriétaire de la table (DEC-04). */}
    </Champ>
  );
}

export default function Societe() {
  const societe = useGateway(societeGateway);
  const campagnes = useGateway(campagnesGateway);
  const zcodespostaux = useGateway(zcodespostauxGateway);

  const [lignes, setLignes] = useState<LigneSociete[]>([]);
  const [position, setPosition] = useState(0);
  const [mode, setMode] = useState<Mode>('Modif');
  const [modeOuverture, setModeOuverture] = useState<Mode>('Modif');
  const [values, setValues] = useState<ValeursSociete>(() => versValeurs(undefined));
  const [modifie, setModifie] = useState(false);
  const [manquants, setManquants] = useState<string[]>([]);
  const [codes, setCodes] = useState<Zcodespostaux[]>([]);
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<'info' | 'succes' | 'erreur'>('info');

  const courante: LigneSociete | undefined = mode === 'Modif' ? lignes[position] : undefined;

  function afficher(texte: string, nature: 'info' | 'succes' | 'erreur') {
    setMessage(texte);
    setTon(nature);
  }

  function charger(liste: LigneSociete[], rang: number) {
    setLignes(liste);
    setPosition(rang);
    setMode(liste.length > 0 ? 'Modif' : 'Création');
    setValues(versValeurs(liste[rang]));
    setModifie(false);
    setManquants([]);
  }

  useEffect(() => {
    societe
      .list()
      .then((liste) => {
        charger(liste, 0);
        setModeOuverture(liste.length > 0 ? 'Modif' : 'Création');
      })
      .catch((cause: Error) => afficher(cause.message, 'erreur'));
    // Lecture sur données reprises (DEC-04) : villes et codes postaux des listes « CP et ville ».
    zcodespostaux
      .list()
      .then(setCodes)
      .catch((cause: Error) => afficher(cause.message, 'erreur'));
  }, []);

  const change = (name: string, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setModifie(true);
  };

  // --- Logo -------------------------------------------------------------------------------------------
  function ajouterImage() {
    // Origine (AjouterImage) : sélecteur d'image du poste, filtres JPEG, BMP et GIF ; équivalent web : choix
    // d'un fichier par le navigateur.
    donnerFocus('fs-logo-fichier');
    document.getElementById('fs-logo-fichier')?.click();
  }

  function imageChoisie(event: ChangeEvent<HTMLInputElement>) {
    const fichier = event.target.files?.[0];
    event.target.value = '';
    // Origine : sans fichier choisi, rien ne change.
    if (!fichier) return;
    const lecteur = new FileReader();
    // À reprendre : SOCIETE.Logo est une image à l'origine ; l'API la reçoit ici en texte (adresse de données),
    // forme et taille admises par le serveur à confirmer (openapi.json : chaîne).
    lecteur.onload = () => change('Logo', String(lecteur.result ?? ''));
    lecteur.readAsDataURL(fichier);
  }

  function enleverImage() {
    // Origine (EnleverImage) : le logo est vidé et la fiche est marquée modifiée.
    change('Logo', '');
  }

  // --- Courriel ---------------------------------------------------------------------------------------
  function ecrireCourriel() {
    // Origine (Envoyer_Mail) : ouverture de l'application associée à « mailto: » avec l'adresse saisie ;
    // équivalent web : le lien « mailto: » ouvre la messagerie du poste.
    window.location.href = `mailto:${values.AdresseEMail ?? ''}`;
  }

  // --- Parcours ---------------------------------------------------------------------------------------
  function allerA(rang: number) {
    // À reprendre : avant de changer de fiche, l'origine (_vVerifModification) demande s'il faut appliquer les
    // modifications en cours ; le texte de la question (MsgConfirmeModification1 et 2) n'est pas dans les documents.
    if (lignes.length === 0) return;
    const borne = Math.min(Math.max(rang, 0), lignes.length - 1);
    charger(lignes, borne);
    setMessage('');
    // Origine (Focus_PremierChamp) : le premier champ saisissable reçoit la saisie.
    donnerFocus('fs-nom');
  }

  const premier = () => allerA(0);
  const precedent = () => allerA(position - 1);
  const suivant = () => allerA(position + 1);
  const dernier = () => allerA(lignes.length - 1);

  // --- Enregistrement ---------------------------------------------------------------------------------
  async function enregistrer(): Promise<boolean> {
    // Règle d'origine (Controle_Fiche_Local, l. 17 à 38) : Nom, Raison sociale, code postal, N° TVA
    // intracommunautaire, RC ou SIRET et Campagne en cours sont obligatoires ; message de Controle_Champ_Obligatoire (l. 20),
    // puis reprise de saisie sur le premier champ en défaut.
    const absents = champsObligatoiresManquants(values);
    setManquants(absents);
    if (absents.length > 0) {
      afficher(MESSAGE_CHAMPS_OBLIGATOIRES, 'erreur');
      donnerFocus(SAISIE_DU_CHAMP[absents[0]]);
      return false;
    }
    // À reprendre : contrôle des longueurs de champs (« Saisie de la fiche incorrecte. Longueurs de champs non
    // respectées. », Controle_Champ_Obligatoire l. 30) : les longueurs relèvent du serveur (schéma de SOCIETE).
    // La date de dernière mise à jour est renseignée à l'enregistrement par le serveur.
    try {
      const corps = versEnregistrement(values);
      const ecrite = courante?.IdSocieteSoc === undefined ? await societe.create(corps) : await societe.update(String(courante.IdSocieteSoc), corps);
      // Origine (RADApres_Enregistrement) : la campagne en cours est ajoutée à CAMPAGNES si elle n'y est pas.
      await assurerCampagne(campagnes, Number(values.CampagneEnCours));
      // À reprendre : changement de la campagne en cours de l'application (Variables.Change_Societe_Campagne_En_Cours,
      // hors création) : il recharge les campagnes de l'écran principal et des composants (paramètres, champs
      // complémentaires), qui ne sont pas dans ce lot.
      const liste = await societe.list();
      const rang = Math.max(
        liste.findIndex((ligne) => ligne.IdSocieteSoc === ecrite.IdSocieteSoc),
        0,
      );
      charger(liste, rang);
      afficher('Enregistré.', 'succes');
      return true;
    } catch (cause) {
      afficher((cause as Error).message, 'erreur');
      return false;
    }
  }

  async function okF5() {
    // Origine (Validation) : en modification, la fiche se ferme après l'enregistrement ; en création, elle
    // reste ouverte et passe en modification. Écart : la fiche reste ouverte dans les deux cas pour afficher
    // « Enregistré. » (convention de l'application).
    await enregistrer();
  }

  async function nouveauIns() {
    // Origine (Validation_Creation_Cascade) : enregistre la fiche puis en ouvre une nouvelle en création.
    // Écart : la saisie en cascade est interdite sur cette fiche (bInterditSaisieCascade) et le bouton y est masqué
    // à l'origine ; la maquette le garde. À reprendre : le détail de Validation_Creation_Cascade (classe de fiche)
    // n'est pas dans les documents.
    if (modifie && !(await enregistrer())) return;
    setMode('Création');
    setValues(versValeurs(undefined));
    setModifie(false);
    setManquants([]);
    donnerFocus('fs-nom');
  }

  function modifierCtrlM() {
    // Règle d'origine : [COM-R9] si HNumEnr(sTable) > 0 ET HErreurBlocage() ET PAS (bBlocageObligatoire) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R10] si HNumEnr(sTable) > 0 ET PAS (HEtat() = hEtatActif) → `Bloque_Enregistrement` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R19] si :m_nNumEnr = 0 ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R20] si :m_nNumEnr = hNumEnrInvalide → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R21] si {:m_sNomFichier, indfichier}..Type = hFichierNormal ET :m_nNumEnr = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [COM-R22] si PAS ({:m_sNomFichier, indfichier}..Type = hFichierNormal) ET :m_nNumContexte = 0 → `:m_clFic:bLitEnrEnCours` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Origine (Passer_En_Modif) : sur une fiche existante, la fiche passe en modification. Le blocage de
    // l'enregistrement est remplacé par le contrôle de version du serveur (DEC-26) ; l'information affichée
    // quand le blocage échoue (Bloque_Enregistrement) n'est pas dans les documents (À reprendre).
    if (lignes.length === 0) return;
    charger(lignes, Math.min(position, lignes.length - 1));
    setMessage('');
  }

  function imprimer() {
    // Origine (RADImprime) : la fiche n'a pas d'impression propre ; le modèle affiche l'information
    // Variables.sEnCoursDev. À reprendre : le texte de cette information n'est pas dans les documents.
    setMessage('');
  }

  function fermerAction() {
    // Règle d'origine (fermeture, l. 2) : en création sans aucune société, la fermeture est refusée.
    if (modeOuverture === 'Création' && lignes.length === 0) {
      afficher(MESSAGE_CREATION_OBLIGATOIRE, 'erreur');
      donnerFocus('fs-nom');
      return;
    }
    // Origine (consigne de l'équipe) : Fermer → Annulation → gclFiche:Annulation (pas d'Annulation_Local)
    // → Terminaison de WCP2_CWDFiche_Sur_Modele : en consultation ou sans modification, la fiche se ferme et
    // revient à l'écran précédent (Ferme). La libération de l'enregistrement (LibereEnrEnCours) est sans objet
    // (contrôle de version du serveur, DEC-26).
    // À reprendre : avec des modifications, _vVerifModification demande s'il faut les appliquer (1 : enregistrer
    // puis fermer, MsgAbandonModification et reprise de saisie si l'enregistrement échoue ; 2 : fermer sans
    // enregistrer ; 3 : reprise de saisie) : textes MsgConfirmeModification1 et 2 et MsgAbandonModification
    // absents des documents. En attendant, la fiche se ferme sans enregistrer.
    fermer();
  }

  function entrerCampagne() {
    // Règle d'origine (CampagneEnCours, entrée, l. 3) : hors création, « Veuillez fermer toutes les fenêtres avant de
    // modifier la campagne. » si plusieurs fenêtres sont ouvertes : sans objet, un écran par route (DEC-30).
    // À reprendre (CampagneEnCours, entrée, l. 9) : hors création, demande d'autorisation de niveau 3 « Modification de
    // campagne » (mot de passe, Gestion_Niveau_Securite.Demande_Autorisation) : composant de sécurité dont les
    // sources sont absentes (DEC-11).
  }

  const invalide = (champ: string) => manquants.includes(champ) || undefined;
  const raison = values.Raison_sociale ?? '';
  const campagne = values.CampagneEnCours ?? '';
  const mentions = [values.Nom, values.Adresse2, `${values.CodePostal ?? ''} ${values.Ville ?? ''}`.trim(), campagne ? `campagne en cours ${campagne}` : '']
    .filter((mention) => mention)
    .join(' · ');
  const organisateur = values.DACORGANISATEURTRANSPORT ?? '';

  return (
    <div data-page={"societe"}>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Société' }]} />
      <EnTetePage
        titre={raison ? `Société · ${raison}` : 'Société'}
        sousTitre="Identité de la coopérative reprise sur les factures, les déclarations et les documents d'accompagnement."
        valeur={campagne ? `Campagne ${campagne}` : undefined}
      />
      <Pile>
        <Cartouche titre={raison || values.Nom || 'Société'} mentions={mentions ? [mentions] : []} />
        <Grille colonnes="principale">
          <Carte aria-labelledby="t-saisie">
            <CarteEnTete>
              <CarteTitre id="t-saisie">Fiche société</CarteTitre>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                <Bouton variante="fantome" taille="petit" onClick={premier}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={precedent}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={suivant}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={dernier}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <MentionObligatoire />
            <GrilleFormulaire>
              <SectionFormulaire>Identité</SectionFormulaire>
              <ChampSaisie id="fs-nom" libelle="Nom" obligatoire aria-invalid={invalide('Nom')} value={values.Nom} onChange={(event) => change('Nom', event.target.value)} />
              <ChampSaisie id="fs-rs" libelle="Raison sociale" obligatoire aria-invalid={invalide('Raison_sociale')} value={values.Raison_sociale} onChange={(event) => change('Raison_sociale', event.target.value)} />
              <ChampSaisie id="fs-president" libelle="Nom du président" value={values.President_Nom} onChange={(event) => change('President_Nom', event.target.value)} />
              <ChampSaisie
                id="fs-campagne"
                libelle="Campagne en cours"
                obligatoire
                inputMode="numeric"
                aria-invalid={invalide('CampagneEnCours')}
                value={campagne}
                onFocus={entrerCampagne}
                onChange={(event) => change('CampagneEnCours', event.target.value)}
              />

              <SectionFormulaire>Adresse et coordonnées</SectionFormulaire>
              <ChampSaisie id="fs-adr1" libelle="Adresse 1" value={values.Adresse1} onChange={(event) => change('Adresse1', event.target.value)} />
              <ChampSaisie id="fs-adr2" libelle="Adresse 2" value={values.Adresse2} onChange={(event) => change('Adresse2', event.target.value)} />
              <CpVille
                codes={codes}
                codePostal={values.CodePostal ?? ''}
                ville={values.Ville ?? ''}
                idCodePostal="fs-cp"
                libelleCodePostal="Code postal"
                libelleVille="Ville"
                etiquette="CP et ville *"
                obligatoire
                invalide={manquants.includes('CodePostal')}
                onChange={(cp, ville) => {
                  change('CodePostal', cp);
                  change('Ville', ville);
                }}
              />
              <ChampSaisie id="fs-tel1" type="tel" libelle="Téléphone 1" value={values.Telephone1} onChange={(event) => change('Telephone1', event.target.value)} />
              <ChampSaisie id="fs-tel2" type="tel" libelle="Téléphone 2" value={values.Telephone2} onChange={(event) => change('Telephone2', event.target.value)} />
              <ChampSaisie id="fs-tel3" type="tel" libelle="Téléphone 3" value={values.Telephone3} onChange={(event) => change('Telephone3', event.target.value)} />
              <ChampSaisie id="fs-fax" type="tel" libelle="Télécopie" value={values.Telecopie} onChange={(event) => change('Telecopie', event.target.value)} />
              <Champ pleineLargeur>
                <Libelle htmlFor="fs-mail">E-mail</Libelle>
                <Ligne>
                  <Saisie id="fs-mail" value={values.AdresseEMail} onChange={(event) => change('AdresseEMail', event.target.value)} />
                  <Bouton variante="fantome" taille="petit" aria-label="E-mail : écrire un courriel à l'adresse de la société" onClick={ecrireCourriel}>
                    <Icone nom="transfer" />
                    Écrire un e-mail
                  </Bouton>
                </Ligne>
              </Champ>

              <SectionFormulaire>Numéros réglementaires</SectionFormulaire>
              <ChampSaisie id="fs-rc" libelle="RC ou SIRET" obligatoire aria-invalid={invalide('RC_SIRET')} value={values.RC_SIRET} onChange={(event) => change('RC_SIRET', event.target.value)} />
              <ChampSaisie id="fs-siren" libelle="N° SIREN" value={values.NoSIREN} onChange={(event) => change('NoSIREN', event.target.value)} />
              <ChampSaisie id="fs-ape" libelle="Code APE" value={values.CodeAPE} onChange={(event) => change('CodeAPE', event.target.value)} />
              <ChampSaisie id="fs-cvi" libelle="N° CVI (EVV)" value={values.NoCVI_EVV} onChange={(event) => change('NoCVI_EVV', event.target.value)} />
              <ChampSaisie id="fs-fam" libelle="N° FranceAgriMer" value={values.NoONIVINS} onChange={(event) => change('NoONIVINS', event.target.value)} />
              <ChampSaisie id="fs-agrement" libelle="N° d'agrément" value={values.NoAgrement} onChange={(event) => change('NoAgrement', event.target.value)} />
              <ChampSaisie id="fs-msa" libelle="N° MSA" value={values.NoMSA} onChange={(event) => change('NoMSA', event.target.value)} />
              <ChampSaisie id="fs-embout" libelle="N° d'embouteilleur" value={values.NoEmbouteilleur} onChange={(event) => change('NoEmbouteilleur', event.target.value)} />
              <ChampSaisie id="fs-ccpma" libelle="N° CCPMA" value={values.NoCCPMA} onChange={(event) => change('NoCCPMA', event.target.value)} />
              <ChampSaisie
                id="fs-tva"
                libelle="N° TVA intracommunautaire"
                obligatoire
                aria-invalid={invalide('NoTVAcommunautaire')}
                value={values.NoTVAcommunautaire}
                onChange={(event) => change('NoTVAcommunautaire', event.target.value)}
              />
              <ChampSaisie id="fs-accise" libelle="N° d'accise" value={values.NoACCISE} onChange={(event) => change('NoACCISE', event.target.value)} />
              <ChampSaisie id="fs-sie" libelle="Lieu du service des impôts" value={values.LIEU_SERVICE_IMPOTS} onChange={(event) => change('LIEU_SERVICE_IMPOTS', event.target.value)} />

              <SectionFormulaire>Facturation</SectionFormulaire>
              <ChampZoneTexte id="fs-entete" libelle="Entête de facture" pleineLargeur value={values.FACTURE_ENTETE} onChange={(event) => change('FACTURE_ENTETE', event.target.value)} />
              <ChampZoneTexte id="fs-pied" libelle="Pieds de facture" pleineLargeur value={values.FACTURE_PIEDS} onChange={(event) => change('FACTURE_PIEDS', event.target.value)} />
              <Champ pleineLargeur>
                <Ligne>
                  <span className="muted" id="fs-demat-aide">
                    Comptes et adresses utilisés pour la facturation électronique de la société.
                  </span>
                  <Espace />
                  {/* Origine : ouvre la liste des comptes de facturation électronique de la société (identifiant et
                      raison sociale transmis). À reprendre : la page des comptes (lot L13) ne reçoit pas encore ces
                      valeurs ; l'enregistrement préalable des champs dans le tampon (ÉcranVersFichier) est sans objet. */}
                  <a className="btn btn--ghost btn--small" href="#/liste-de-comptes" aria-describedby="fs-demat-aide">
                    <Icone nom="settings" />
                    Paramétrage facturation électronique
                  </a>
                </Ligne>
              </Champ>

              <SectionFormulaire>Document d'accompagnement</SectionFormulaire>
              <ChampSaisie id="fs-dac-rs" libelle="Raison sociale" pleineLargeur value={values.DACAUTRAISON} onChange={(event) => change('DACAUTRAISON', event.target.value)} />
              <ChampSaisie id="fs-dac-adr1" libelle="Adresse 1" value={values.DACAUTAD1} onChange={(event) => change('DACAUTAD1', event.target.value)} />
              <ChampSaisie id="fs-dac-adr2" libelle="Adresse 2" value={values.DACAUTAD2} onChange={(event) => change('DACAUTAD2', event.target.value)} />
              <CpVille
                codes={codes}
                codePostal={values.DACAUTCP ?? ''}
                ville={values.DACAUTVILLE ?? ''}
                idCodePostal="fs-dac-cp"
                libelleCodePostal="Code postal du document d'accompagnement"
                libelleVille="Ville du document d'accompagnement"
                libelleBouton="CP et ville du document d'accompagnement"
                etiquette="CP et ville"
                obligatoire={false}
                invalide={false}
                onChange={(cp, ville) => {
                  change('DACAUTCP', cp);
                  change('DACAUTVILLE', ville);
                }}
              />
              {/* À reprendre : valeurs de la liste « Organisateur du transport » (table mémoire
                  tTab_DacOrganisateurTransport, avec une ligne « aucun ») absentes des documents : seule la valeur
                  enregistrée est proposée. */}
              <ChampListe
                id="fs-dac-orga"
                libelle="Organisateur du transport"
                value={organisateur}
                options={organisateur ? [{ valeur: organisateur, libelle: organisateur }] : []}
                optionVide=""
                onChange={(event) => change('DACORGANISATEURTRANSPORT', event.target.value)}
              />
              <ChampSaisie id="fs-dac-bureau" libelle="Référence du bureau douane du lieu d'expédition" value={values.DACREFBURDEPART} onChange={(event) => change('DACREFBURDEPART', event.target.value)} />

              <SectionFormulaire>Commentaires</SectionFormulaire>
              <ChampZoneTexte id="fs-comm" libelle="Commentaires" pleineLargeur value={values.Commentaires} onChange={(event) => change('Commentaires', event.target.value)} />
            </GrilleFormulaire>
          </Carte>

          <Pile aria-label="Logo et informations de la société">
            <Carte aria-labelledby="t-logo">
              <CarteEnTete>
                <CarteTitre id="t-logo">Logo</CarteTitre>
              </CarteEnTete>
              <Ligne>
                <Bouton variante="fantome" aria-label="Logo de la société : choisir une imageCX" onClick={ajouterImage}>
                  {/* Sans image enregistrée, le logo est figuré par des initiales (maquette). */}
                  <Avatar>{values.Logo ? <img src={values.Logo} alt="" width={32} height={32} /> : 'CX'}</Avatar>
                </Bouton>
                <span className="muted" id="fs-logo-aide">
                  Repris en tête des factures et des éditions.
                </span>
              </Ligne>
              <Ligne>
                <Bouton taille="petit" aria-describedby="fs-logo-aide" onClick={ajouterImage}>
                  <Icone nom="upload" />
                  Ajouter un logo
                </Bouton>
                <Bouton variante="fantome" taille="petit" aria-describedby="fs-logo-aide" onClick={enleverImage}>
                  <Icone nom="x" />
                  Enlever le logo
                </Bouton>
              </Ligne>
              <Saisie id="fs-logo-fichier" type="file" accept=".jpg,.jpeg,.bmp,.gif,image/jpeg,image/bmp,image/gif" hidden aria-label="Fichier du logo" onChange={imageChoisie} />
            </Carte>
            <Repli titre="Données techniques">
              <GrilleFormulaire>
                <ChampSaisie id="fs-datemaj" libelle="Date de dernière mise à jour" readOnly value={formatDate(courante?.DateDerniereMAJ)} />
                {/* À reprendre : l'heure de dernière mise à jour n'est liée à aucune rubrique dans la fiche d'origine ;
                    elle est renseignée par le modèle de fiche, dont le code n'est pas fourni. */}
                <ChampSaisie id="fs-heuremaj" libelle="Heure de dernière mise à jour" readOnly value="" aide="Format HH:MM." />
              </GrilleFormulaire>
              <Aide>Renseignées automatiquement à l&apos;enregistrement.</Aide>
            </Repli>
            <MessagesEcran titre="Messages de la fiche" messages={MESSAGES_FICHE} />
          </Pile>
        </Grille>
      </Pile>
      <Message texte={message} ton={ton} />
      <SoclePage>
        <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void okF5()}>
          <Icone nom="check" />
          OK (F5)
        </Bouton>
        <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
          <Icone nom="edit" />
          Modifier (Ctrl+M)
        </Bouton>
        <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
          <Icone nom="plus" />
          Nouveau (Ins.)
        </Bouton>
        {/* Écart : « Imprimer la fiche » est placé dans le socle et non dans le menu « Plus d'actions » de la
            maquette, pour rester accessible directement (un menu replié masque ses entrées). */}
        <Bouton onClick={imprimer}>
          <Icone nom="print" />
          Imprimer la fiche
        </Bouton>
        <Bouton onClick={fermerAction}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </SoclePage>
    </div>
  );
}
