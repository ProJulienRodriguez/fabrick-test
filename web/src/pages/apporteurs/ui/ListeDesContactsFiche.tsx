import { useEffect, useState } from 'react';
import { contactFonctionGateway, type ContactFonction } from '../../../entities/contact-fonction';
import { contactsGateway, type Contacts } from '../../../entities/contacts';
import { paysGateway, type Pays } from '../../../entities/pays';
import {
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
  Grille,
  GroupeBoutons,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Repli,
  Saisie,
  SectionFormulaire,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { ChampListe, ChampSaisie, ChampZoneTexte, Dialogue, MentionObligatoire, Message, formatDateHeure } from '../../../shared/ui';
import { optionsVilles, useCodesPostaux, villeUnique } from '../model/codes-postaux';
import { MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR } from '../model/fiche-apporteur';
import {
  champsObligatoiresManquantsContact,
  corpsFicheContact,
  ficheContactVierge,
  idsOuvertureContact,
  modeOuvertureContact,
  optionsFonctionsContact,
  optionsPaysContact,
  type ModeFicheContact,
} from '../model/fiche-contact';
import './liste-des-apporteurs.css';

/**
 * Fiche contact (dialogue, lot L5 — Apporteurs), ouverte par la fiche apporteur (« Modifier » des contacts :
 * `{ mode: 'Modif', IDCONTACTS }` ; « Création d'un contact » : `{ mode: 'Création' }`) et par la liste des contacts
 * (Nouveau, Modifier, Consulter : `mode`, `IDCONTACTS` et les identifiants choisis dans `ids`, séparés par « | »).
 * Le contact se lit par le port des contacts ; Premier, Précédent, Suivant et Dernier parcourent les fiches reçues
 * (filtre de la classe de fiche). À la fermeture après enregistrement, la ligne enregistrée est rendue à l'appelant,
 * qui relit sa liste.
 *
 * À reprendre :
 * - Lecture d'un seul contact : le port des contacts n'a pas de lecture par identifiant ; la fiche se lit dans la
 *   liste rendue par `list()` (opération demandée au propriétaire de CONTACTS).
 * - Contrôles des paramètres à l'ouverture ([COM-R3] à [COM-R5]) : socle (DEC-13).
 * - Ajout d'une ville absente de la table des villes (question « La ville '…' n'est pas référencée… ») : voir
 *   model/codes-postaux.ts.
 */

interface Resultat {
  ligne?: Contacts;
  erreur?: string;
}

const TITRE = 'Fiche contact';

function texteDe(valeur: unknown): string {
  return typeof valeur === 'string' || typeof valeur === 'number' ? String(valeur) : '';
}

function nombre(valeur: string): number | undefined {
  const n = Number(valeur);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

export default function ListeDesContactsFiche() {
  const ouverture = useValeursDialogue();
  const contactsPort = useGateway(contactsGateway);
  const fonctionsPort = useGateway(contactFonctionGateway);
  const paysPort = useGateway(paysGateway);
  const [mode, setMode] = useState<ModeFicheContact>(() => modeOuvertureContact(ouverture.mode));
  /** Fiches parcourues (filtre reçu) et rang de la fiche affichée. */
  const [ids] = useState<number[]>(() => (modeOuvertureContact(ouverture.mode) === 'Création' ? [] : idsOuvertureContact(ouverture)));
  const [rang, setRang] = useState(0);
  const [contacts, setContacts] = useState<Contacts[]>([]);
  const [fiche, setFiche] = useState<Contacts>(() => (modeOuvertureContact(ouverture.mode) === 'Création' ? ficheContactVierge() : {}));
  const [fonctions, setFonctions] = useState<ContactFonction[]>([]);
  const [pays, setPays] = useState<Pays[]>([]);
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  /** Fiche modifiée depuis son affichage (GP_CHAMP..Modifié) : « Fermer » pose alors la question d'enregistrement. */
  const [modifiee, setModifiee] = useState(false);
  const [questionFermeture, setQuestionFermeture] = useState(false);
  const codesPostaux = useCodesPostaux(setMessage);
  const lectureSeule = mode === 'Visu';
  const signaler = (cause: Error) => setMessage(cause.message);

  // Déclarations globales : valeurs de « Fonction » et de « Pays », puis lecture des contacts.
  useEffect(() => {
    fonctionsPort.list().then(setFonctions).catch(signaler);
    paysPort.list().then(setPays).catch(signaler);
    if (modeOuvertureContact(ouverture.mode) !== 'Création') contactsPort.list().then(setContacts).catch(signaler);
  }, []);

  // RADAffiche : la fiche affichée suit le contact parcouru.
  useEffect(() => {
    if (mode === 'Création') return;
    const courant = contacts.find((ligne) => ligne.IDCONTACTS === ids[rang]);
    if (!courant) return;
    setFiche({ ...courant });
    setModifiee(false);
  }, [contacts, ids, rang]);

  function changer<K extends keyof Contacts>(nom: K, valeur: Contacts[K]) {
    setFiche((courante) => ({ ...courante, [nom]: valeur }));
    setModifiee(true);
  }

  /** Code postal : la ville est vidée, ou prise d'office si elle est la seule du code postal. */
  function changerCodePostal(valeur: string) {
    codesPostaux.charger();
    const seule = villeUnique(codesPostaux.codes, valeur);
    setFiche((courante) => ({ ...courante, CODEPOSTAL: valeur, VILLE: seule?.CodePostal === valeur ? seule.Ville : '' }));
    setModifiee(true);
  }

  /**
   * Validation : contrôle de la fiche (Controle_Fiche_Local : nom obligatoire), puis création ou modification du
   * contact par le port.
   */
  async function enregistrer(): Promise<Resultat> {
    setMessage('');
    setEnregistre('');
    // Controle_Fiche_Local (l. 16) : NOM vide → refus (gclFiche:Controle_Champ_Obligatoire_Unitaire).
    // À reprendre : texte exact du message (code de la classe de fiche absent, DEC-11) ; repris de la fiche apporteur.
    if (champsObligatoiresManquantsContact(fiche).length > 0) {
      setMessage(MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR);
      return { erreur: MESSAGE_CHAMPS_OBLIGATOIRES_APPORTEUR };
    }
    try {
      const corps = corpsFicheContact(fiche);
      const ligne = mode === 'Création' || fiche.IDCONTACTS === undefined ? await contactsPort.create(corps) : await contactsPort.update(String(fiche.IDCONTACTS), corps);
      setContacts((tous) => (tous.some((c) => c.IDCONTACTS === ligne.IDCONTACTS) ? tous.map((c) => (c.IDCONTACTS === ligne.IDCONTACTS ? ligne : c)) : [...tous, ligne]));
      setFiche({ ...ligne });
      setEnregistre('Enregistré.');
      setModifiee(false);
      return { ligne };
    } catch (cause) {
      const texte = (cause as Error).message;
      setMessage(texte);
      return { erreur: texte };
    }
  }

  async function okF5() {
    if (lectureSeule) {
      fermer();
      return;
    }
    const { ligne } = await enregistrer();
    if (ligne) fermer(ligne);
  }

  async function nouveauIns() {
    // Validation_Creation_Cascade : la fiche est enregistrée, puis une fiche vierge s'ouvre en création.
    if (!lectureSeule && !(await enregistrer()).ligne) return;
    setMode('Création');
    setFiche(ficheContactVierge());
    setModifiee(false);
  }

  /** Premier, Précédent, Suivant, Dernier (gclFiche) : parcours des fiches reçues à l'ouverture. */
  function aller(suivant: number) {
    if (mode === 'Création' || ids.length === 0) return;
    setMessage('');
    setEnregistre('');
    setRang(Math.min(Math.max(suivant, 0), ids.length - 1));
  }

  /**
   * Fermer (Annulation → gclFiche:Annulation → Terminaison, décision de l'équipe « Fermer » des fiches du modèle) :
   * sans modification ou en consultation, la fiche se ferme ; fiche modifiée, la question d'enregistrement propose
   * Valider, Ne pas valider ou Retourner sur la fiche (texte provisoire, texte d'origine non fourni).
   */
  function fermerAction() {
    if (!lectureSeule && modifiee) {
      setQuestionFermeture(true);
      return;
    }
    fermer();
  }

  /** Choix 1 « Valider » : enregistrement, puis fermeture ; en cas d'échec, la saisie reprend. */
  async function fermetureValider() {
    setQuestionFermeture(false);
    const { ligne, erreur } = await enregistrer();
    if (ligne) {
      fermer(ligne);
      return;
    }
    // Texte provisoire, texte d'origine non fourni (MsgAbandonModification).
    setMessage(`Les modifications n'ont pas été enregistrées. ${erreur ?? ''}`.trim());
  }

  /** Choix 2 « Ne pas valider » : la fiche se ferme sans enregistrer. */
  function fermetureSansValider() {
    setQuestionFermeture(false);
    setModifiee(false);
    fermer();
  }

  function modifierCtrlM() {
    // Modifier (Passer_En_Modif) : la fiche consultée passe en modification.
    if (mode === 'Visu') setMode('Modif');
    // À reprendre : [COM-R9], [COM-R10] (Bloque_Enregistrement) et [COM-R19] à [COM-R22] (bLitEnrEnCours) : blocage
    // de l'enregistrement du poste, sans équivalent web (concurrence portée par le serveur, DEC-26) ; message
    // d'information de la classe de fiche absent (DEC-11).
  }

  function imprimer() {
    // RADImprime : équivalent web, l'impression du navigateur (comme la fiche apporteur).
    // À reprendre : sans RADImprime_Local, l'origine affiche l'information Variables.sEnCoursDev (texte absent).
    window.print();
  }

  const fonctionsProposees = optionsFonctionsContact(fonctions);
  const fonction = fonctionsProposees.find((option) => option.valeur === texteDe(fiche.IDCONTACT_FONCTION))?.libelle ?? '';
  const texte = (nom: keyof Contacts) => texteDe(fiche[nom]);
  const saisie = (nom: keyof Contacts) => ({
    value: texte(nom),
    readOnly: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(nom, event.target.value as never),
  });
  const nomComplet = [texte('NOM'), texte('PRENOM')].filter((part) => part !== '').join(' ');

  return (
    <Dialogue titre={TITRE} onFermer={fermerAction} actions={null}>
      <section className="stack" data-page="liste-des-contacts-fiche" aria-labelledby="fc-titre">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="fc-titre">{nomComplet === '' ? TITRE : nomComplet}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>{[fonction, texte('VILLE')].filter((part) => part !== '').join(' · ')}</CarteSousTitre>
        </Carte>
        <Grille colonnes="principale">
          <Carte aria-labelledby="fc-t-saisie">
            <CarteEnTete>
              <h3 className="card__title" id="fc-t-saisie">
                {TITRE}
              </h3>
              <Espace />
              <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                <Bouton variante="fantome" taille="petit" onClick={() => aller(0)}>
                  Premier
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => aller(rang - 1)}>
                  Précédent
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => aller(rang + 1)}>
                  Suivant
                </Bouton>
                <Bouton variante="fantome" taille="petit" onClick={() => aller(ids.length - 1)}>
                  Dernier
                </Bouton>
              </GroupeBoutons>
            </CarteEnTete>
            <MentionObligatoire />
            <GrilleFormulaire>
              <SectionFormulaire>Identité</SectionFormulaire>
              <ChampSaisie id="fc-nom" libelle="Nom" obligatoire {...saisie('NOM')} />
              <ChampSaisie id="fc-prenom" libelle="Prénom" {...saisie('PRENOM')} />
              {/* À reprendre : libellé de la valeur « aucune » de la liste (Variables.sAucun, texte absent). */}
              <ChampListe
                id="fc-fonction"
                libelle="Fonction"
                disabled={lectureSeule}
                value={texte('IDCONTACT_FONCTION')}
                onChange={(event) => changer('IDCONTACT_FONCTION', nombre(event.target.value))}
                optionVide=""
                options={fonctionsProposees}
              />
              <ChampSaisie id="fc-matricule" libelle="Matricule" {...saisie('NUM_MANDAT')} />
              <SectionFormulaire>Coordonnées</SectionFormulaire>
              <ChampSaisie id="fc-tel1" libelle="Téléphone 1" type="tel" {...saisie('TELEPHONE1')} />
              <ChampSaisie id="fc-tel2" libelle="Téléphone 2" type="tel" {...saisie('TELEPHONE2')} />
              <ChampSaisie id="fc-port" libelle="Téléphone Portable" type="tel" {...saisie('TELEPHONEPORTABLE')} />
              <ChampSaisie id="fc-mail" libelle="EMail" {...saisie('ADRESSEEMAIL')} />
              <Champ pleineLargeur>
                <Libelle className="check" htmlFor="fc-emailing">
                  <Case
                    id="fc-emailing"
                    className={fiche.ENVOI_EMAILING ? 'switch' : 'switch switch--off'}
                    checked={fiche.ENVOI_EMAILING === true}
                    disabled={lectureSeule}
                    onChange={(event) => changer('ENVOI_EMAILING', event.target.checked)}
                  />{' '}
                  Envoi par Emailing
                </Libelle>
              </Champ>
              <SectionFormulaire>Adresse</SectionFormulaire>
              <ChampSaisie id="fc-adr1" libelle="Adresse 1" {...saisie('ADRESSE1')} />
              <ChampSaisie id="fc-adr2" libelle="Adresse 2" {...saisie('ADRESSE2')} />
              <Champ pleineLargeur>
                <p className="label" id="fc-cpville">
                  CP et Ville
                </p>
                <Ligne>
                  {/* Libellé-bouton d'origine : aucun effet dans le code (BTN_Lien, traitement en commentaire). */}
                  <Bouton variante="fantome" taille="petit" aria-describedby="fc-cpville" disabled={lectureSeule}>
                    <Icone nom="search" />
                    CP et Ville :
                  </Bouton>
                  <Saisie
                    inputMode="numeric"
                    aria-label="Code postal"
                    readOnly={lectureSeule}
                    value={texte('CODEPOSTAL')}
                    onFocus={codesPostaux.charger}
                    onChange={(event) => changerCodePostal(event.target.value)}
                  />
                  <Liste aria-label="Ville" disabled={lectureSeule} value={texte('VILLE')} onFocus={codesPostaux.charger} onChange={(event) => changer('VILLE', event.target.value)}>
                    <option value=""></option>
                    {optionsVilles(codesPostaux.codes, texte('CODEPOSTAL'), texte('VILLE')).map((option) => (
                      <option key={option.valeur} value={option.valeur}>
                        {option.libelle}
                      </option>
                    ))}
                  </Liste>
                </Ligne>
              </Champ>
              <ChampListe
                id="fc-pays"
                libelle="Pays"
                disabled={lectureSeule}
                value={texte('PAYS')}
                onChange={(event) => changer('PAYS', event.target.value)}
                optionVide=""
                options={optionsPaysContact(pays, texte('PAYS'))}
              />
              <SectionFormulaire>Assemblée générale et observations</SectionFormulaire>
              <Champ pleineLargeur>
                <Libelle className="check" htmlFor="fc-ag">
                  <Case
                    id="fc-ag"
                    className={fiche.INVITATIONAG ? 'switch' : 'switch switch--off'}
                    checked={fiche.INVITATIONAG === true}
                    disabled={lectureSeule}
                    onChange={(event) => changer('INVITATIONAG', event.target.checked)}
                  />{' '}
                  Invitation AG
                </Libelle>
              </Champ>
              <ChampZoneTexte id="fc-obs" libelle="Observations" pleineLargeur readOnly={lectureSeule} value={texte('OBSERVATIONS')} onChange={(event) => changer('OBSERVATIONS', event.target.value)} />
            </GrilleFormulaire>
            <CartePied>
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
              <Espace />
              {/* « Plus d'actions » toujours ouvert, liste en position statique (décision de l'équipe). */}
              <MenuDeroulant className="ap-menu" libelle="Plus d'actions" open>
                <Bouton onClick={imprimer}>
                  <Icone nom="print" />
                  Imprimer
                </Bouton>
              </MenuDeroulant>
              <Bouton onClick={fermerAction}>
                <Icone nom="x" />
                Fermer
              </Bouton>
            </CartePied>
            <Message texte={message} ton="erreur" />
            <Message texte={message === '' ? enregistre : ''} ton="succes" />
          </Carte>
          <aside className="stack" aria-label="Informations sur le contact">
            <Repli titre="Données techniques">
              <ChampSaisie id="fc-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
            </Repli>
          </aside>
        </Grille>
      </section>
      {questionFermeture && (
        <Dialogue
          titre={`Voulez-vous enregistrer les modifications : ${TITRE} ?`}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestionFermeture(false)}
          actions={
            <>
              <Bouton variante="principal" onClick={() => void fermetureValider()}>
                Valider
              </Bouton>
              <Bouton onClick={fermetureSansValider}>Ne pas valider</Bouton>
              <Bouton onClick={() => setQuestionFermeture(false)}>Retourner sur la fiche</Bouton>
            </>
          }
        />
      )}
    </Dialogue>
  );
}
