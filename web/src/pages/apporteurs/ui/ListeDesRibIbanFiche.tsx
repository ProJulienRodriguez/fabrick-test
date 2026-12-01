import { useEffect, useRef, useState } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { cccavet4Gateway, type Cccavet4 } from '../../../entities/cccavet4';
import { paysGateway, type Pays } from '../../../entities/pays';
import {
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
  Repli,
  Saisie,
  SectionFormulaire,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { ChampListe, ChampSaisie, Dialogue, MentionObligatoire, Message, QuestionOuiNon, formatDateHeure } from '../../../shared/ui';
import { optionsVilles, useCodesPostaux, villeUnique } from '../model/codes-postaux';
import { bbanEnCases, bbanSansEspace } from '../model/fiche-apporteur';
import './liste-des-apporteurs.css';

/**
 * Fiche RIB/IBAN (dialogue, lot L5 — Apporteurs), ouverte par la fiche apporteur et par la liste des
 * RIB/IBAN. Valeurs reçues de l'appelant (`ouvrir`) : `mode` (« Création », « Modif » ou « Visu »,
 * « Modif » par défaut comme à l'origine), `IDCCCAVET4` (fiche à afficher) et, en création,
 * `IDAPPORTEURS` (apporteur de la fiche appelante). À la fermeture après enregistrement, la ligne
 * enregistrée est rendue à l'appelant.
 * Ouverte par son adresse seule (#/liste-des-rib-iban-fiche, sans valeurs d'ouverture), elle n'a aucun RIB à lire :
 * la fiche est vide. À reprendre : l'adresse d'un dialogue ne transmet aucun identifiant (cadre `app/`).
 */

type Mode = 'Création' | 'Modif' | 'Visu';

interface QuestionEnCours {
  texte: string;
  repondre: (oui: boolean) => void;
}

/** Champs envoyés à l'API : ceux de la fiche, sans identifiant ni date de mise à jour. */
function corpsDeLaFiche(fiche: Cccavet4): Record<string, unknown> {
  const corps: Record<string, unknown> = { ...fiche };
  delete corps.IDCCCAVET4;
  delete corps.DATEHEURE_MODIFICATION;
  return corps;
}

function modeOuverture(valeur: unknown): Mode {
  return valeur === 'Création' || valeur === 'Visu' ? valeur : 'Modif';
}

function nombre(valeur: unknown): number | undefined {
  const n = Number(valeur);
  return Number.isFinite(n) && n > 0 ? n : undefined;
}

/** RADAffiche_Local : n° d'ordre « 01 » s'il est vide, BBAN sans espace. */
function ficheAffichee(ligne: Cccavet4): Cccavet4 {
  return { ...ligne, T4RIBNO: (ligne.T4RIBNO ?? '').trim() === '' ? '01' : ligne.T4RIBNO, T4IBANBBAN: bbanSansEspace(ligne.T4IBANBBAN ?? '') };
}

export default function ListeDesRibIbanFiche() {
  const ouverture = useValeursDialogue();
  // Fiche visée : `IDCCCAVET4`, sinon la première ligne du filtre reçu (`ids`, identifiants séparés par « | »).
  const idOuverture = nombre(ouverture.IDCCCAVET4) ?? nombre(String(ouverture.ids ?? '').split('|')[0]);
  const apporteurOuverture = nombre(ouverture.IDAPPORTEURS);
  const cccavet4 = useGateway(cccavet4Gateway);
  const apporteursPort = useGateway(apporteursGateway);
  const paysPort = useGateway(paysGateway);
  const [mode, setMode] = useState<Mode>(() => modeOuverture(ouverture.mode));
  const [fiche, setFiche] = useState<Cccavet4>(() => ficheAffichee({ IDAPPORTEURS: apporteurOuverture }));
  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [pays, setPays] = useState<Pays[]>([]);
  const [question, setQuestion] = useState<QuestionEnCours | null>(null);
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  /** Fiche modifiée depuis son affichage (GP_CHAMP..Modifié) : « Fermer » pose alors la question d'enregistrement. */
  const [modifiee, setModifiee] = useState(false);
  const [questionFermeture, setQuestionFermeture] = useState(false);
  const calculRib = useRef(0);
  const codesPostaux = useCodesPostaux(setMessage);
  const lectureSeule = mode === 'Visu';

  useEffect(() => {
    apporteursPort
      .list()
      .then((lignes) => {
        setApporteurs(lignes);
        // RADAffiche_Local : en création, le titulaire est le nom de l'apporteur reçu de l'appelant.
        if (modeOuverture(ouverture.mode) === 'Création' && apporteurOuverture !== undefined) {
          const apporteur = lignes.find((ligne) => ligne.IDAPPORTEURS === apporteurOuverture);
          setFiche((courante) => ({ ...courante, T4RIBTITU: apporteur?.RAISON_SOCIALE ?? courante.T4RIBTITU }));
        }
      })
      .catch((cause: Error) => setMessage(cause.message));
    paysPort
      .list()
      .then(setPays)
      .catch((cause: Error) => setMessage(cause.message));
    if (modeOuverture(ouverture.mode) !== 'Création' && idOuverture !== undefined) {
      cccavet4
        .get(String(idOuverture))
        .then((ligne) => setFiche(ficheAffichee(ligne)))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  const changer = <K extends keyof Cccavet4>(nom: K, valeur: Cccavet4[K]) => {
    setFiche((courante) => ({ ...courante, [nom]: valeur }));
    setModifiee(true);
  };

  /** MAJ_rib : le R.I.B. suit le code pays et le BBAN de l'IBAN (vidé hors IBAN français de 23 caractères). */
  function majRib(codePays: string, bban: string) {
    calculRib.current += 1;
    const appel = calculRib.current;
    cccavet4
      .ribDuBban(codePays, bban)
      .then((rib) => {
        if (appel === calculRib.current) setFiche((courante) => ({ ...courante, ...rib }));
      })
      .catch((cause: Error) => setMessage(cause.message));
  }

  function changerIban(champ: 'T4IBANCodePays' | 'T4IBANCle' | 'T4IBANBBAN', valeur: string) {
    const suivante = { ...fiche, [champ]: valeur };
    setFiche(suivante);
    setModifiee(true);
    majRib(suivante.T4IBANCodePays ?? '', suivante.T4IBANBBAN ?? '');
  }

  function changerCodePostal(valeur: string) {
    codesPostaux.charger();
    const seule = villeUnique(codesPostaux.codes, valeur);
    setFiche((courante) => ({ ...courante, CodePostal: valeur, Ville: seule?.CodePostal === valeur ? seule.Ville : '' }));
    setModifiee(true);
  }

  const demander = (texte: string) => new Promise<boolean>((repondre) => setQuestion({ texte, repondre }));
  const repondre = (oui: boolean) => {
    const enCours = question;
    setQuestion(null);
    enCours?.repondre(oui);
  };

  /**
   * Validation : contrôle de la fiche par le serveur (Controle_Fiche_Local), questions « Valider quand
   * même ? » posées une à une dans l'ordre d'origine, arrêt au premier Non, puis enregistrement.
   */
  async function enregistrer(): Promise<Cccavet4 | undefined> {
    setMessage('');
    const corps = corpsDeLaFiche(fiche);
    try {
      const questions = await cccavet4.controler(corps);
      for (const texte of questions) {
        if (!(await demander(texte))) return undefined;
      }
      const confirme = questions.length > 0;
      const ligne =
        mode === 'Création' || fiche.IDCCCAVET4 === undefined
          ? await cccavet4.creer(corps, confirme)
          : await cccavet4.modifier(String(fiche.IDCCCAVET4), corps, confirme);
      setEnregistre('Enregistré.');
      setModifiee(false);
      return ligne;
    } catch (cause) {
      setMessage((cause as Error).message);
      return undefined;
    }
  }

  async function okF5() {
    if (lectureSeule) {
      fermer();
      return;
    }
    const ligne = await enregistrer();
    if (ligne) fermer(ligne);
  }

  async function nouveauIns() {
    // Validation_Creation_Cascade : la fiche est enregistrée, puis une nouvelle fiche du même apporteur est ouverte en création.
    if (!lectureSeule && !(await enregistrer())) return;
    const apporteur = apporteurs.find((ligne) => ligne.IDAPPORTEURS === fiche.IDAPPORTEURS);
    setMode('Création');
    setFiche(ficheAffichee({ IDAPPORTEURS: fiche.IDAPPORTEURS, T4RIBTITU: apporteur?.RAISON_SOCIALE }));
  }

  /**
   * Fermer (Annulation → gclFiche:Annulation → Terminaison, décision de l'équipe « Fermer » des fiches
   * du modèle, lots L4 et L1) : sans modification ou en consultation, la fiche se ferme ; fiche modifiée,
   * la question d'enregistrement propose Valider, Ne pas valider ou Retourner sur la fiche.
   * À reprendre : textes MsgConfirmeModification1/2 absents de l'espace (texte provisoire de l'équipe).
   */
  function fermerAction() {
    if (!lectureSeule && modifiee) {
      setQuestionFermeture(true);
      return;
    }
    fermer();
  }

  /** Choix 1 « Valider » : Validation_Local, puis fermeture si l'enregistrement réussit. */
  async function fermetureValider() {
    setQuestionFermeture(false);
    const ligne = await enregistrer();
    if (ligne) fermer(ligne);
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
    // À reprendre : message d'information de la classe de fiche (code d'origine absent, DEC-11).
  }

  function parcourir() {
    // Premier, Précédent, Suivant, Dernier : la fiche est ouverte sur un filtre d'une seule ligne
    // (Menu_CCCAVET4_MDI, filtre = identifiant) : le parcours reste sur la fiche affichée.
    // À reprendre : parcours de la classe de fiche (code d'origine absent, DEC-11).
  }

  function imprimer() {
    // RADImprime : impression de la fiche ; équivalent web, l'impression du navigateur.
    // À reprendre : état d'origine de la fiche (port « produire un document », DEC-16).
    window.print();
  }

  const apporteur = apporteurs.find((ligne) => ligne.IDAPPORTEURS === fiche.IDAPPORTEURS);
  const paysCourant = pays.find((ligne) => ligne.IDPAYS === fiche.IDPAYS);
  const adresseGrisee = lectureSeule || !fiche.AdresseSpecifique;
  const texte = (nom: keyof Cccavet4) => String(fiche[nom] ?? '');
  const saisie = (nom: keyof Cccavet4) => ({
    value: texte(nom),
    readOnly: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(nom, event.target.value as never),
  });

  return (
    <Dialogue titre="Fiche RIB/IBAN" onFermer={fermerAction} actions={null}>
      <section className="stack" data-page="liste-des-rib-iban-fiche" aria-labelledby="fr-titre">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="fr-titre">{apporteur?.RAISON_SOCIALE ?? 'Fiche RIB/IBAN'}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>{[`RIB n° ${texte('T4RIBNO')}`, texte('T4RIBNOMBANQ'), texte('T4RIBADRBANQ')].filter((part) => part !== '').join(' · ')}</CarteSousTitre>
        </Carte>
        <Grille colonnes="principale">
          <Carte aria-labelledby="fr-t-saisie">
            <CarteEnTete>
              <h3 className="card__title" id="fr-t-saisie">
                Fiche RIB/IBAN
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
              <SectionFormulaire>Apporteur et titulaire</SectionFormulaire>
              <ChampListe
                id="fr-app"
                libelle="Apporteur"
                obligatoire
                disabled={lectureSeule}
                value={String(fiche.IDAPPORTEURS ?? '')}
                onChange={(event) => changer('IDAPPORTEURS', nombre(event.target.value))}
                optionVide=""
                options={apporteurs.map((ligne) => ({ valeur: String(ligne.IDAPPORTEURS), libelle: `${ligne.CODE_APPORTEUR ?? ''} · ${ligne.RAISON_SOCIALE ?? ''}` }))}
              />
              <ChampSaisie id="fr-no" libelle="N° ordre" inputMode="numeric" {...saisie('T4RIBNO')} />
              <ChampSaisie id="fr-titu" libelle="Titulaire du compte" pleineLargeur {...saisie('T4RIBTITU')} />
              <SectionFormulaire>Banque</SectionFormulaire>
              <ChampSaisie id="fr-nom" libelle="Nom banque" {...saisie('T4RIBNOMBANQ')} />
              <ChampSaisie id="fr-adr" libelle="Adresse banque" {...saisie('T4RIBADRBANQ')} />
              <Champ pleineLargeur>
                <Libelle className="check" htmlFor="fr-adrspe">
                  <Case
                    id="fr-adrspe"
                    className={fiche.AdresseSpecifique ? 'switch' : 'switch switch--off'}
                    checked={fiche.AdresseSpecifique === true}
                    disabled={lectureSeule}
                    onChange={(event) => changer('AdresseSpecifique', event.target.checked)}
                  />{' '}
                  Adresse spécifique
                </Libelle>
              </Champ>
              <Champ>
                <p className="label required" id="fr-cpville">
                  CP et ville
                </p>
                <Ligne>
                  {/* Libellé-bouton d'origine : aucun effet connu dans le code (BTN_Lien sans traitement). */}
                  <Bouton variante="fantome" taille="petit" aria-describedby="fr-cpville" disabled={adresseGrisee}>
                    <Icone nom="search" />
                    CP et ville
                  </Bouton>
                  <Saisie
                    inputMode="numeric"
                    aria-label="Code postal"
                    aria-required="true"
                    disabled={adresseGrisee}
                    value={texte('CodePostal')}
                    onFocus={codesPostaux.charger}
                    onChange={(event) => changerCodePostal(event.target.value)}
                  />
                  <Liste
                    aria-label="Ville"
                    aria-required="true"
                    disabled={adresseGrisee}
                    value={texte('Ville')}
                    onFocus={codesPostaux.charger}
                    onChange={(event) => changer('Ville', event.target.value)}
                  >
                    <option value=""></option>
                    {optionsVilles(codesPostaux.codes, texte('CodePostal'), texte('Ville')).map((option) => (
                      <option key={option.valeur} value={option.valeur}>
                        {option.libelle}
                      </option>
                    ))}
                  </Liste>
                </Ligne>
              </Champ>
              <ChampListe
                id="fr-pays"
                libelle="Pays"
                obligatoire
                disabled={adresseGrisee}
                value={String(fiche.IDPAYS ?? '')}
                onChange={(event) => changer('IDPAYS', nombre(event.target.value))}
                optionVide=""
                options={pays.map((ligne) => ({ valeur: String(ligne.IDPAYS), libelle: ligne.Libelle ?? ligne.Code ?? '' }))}
              />
              <SectionFormulaire>RIB</SectionFormulaire>
              <ChampSaisie id="fr-banq" libelle="Code banque" {...saisie('T4RIBBANQ')} />
              <ChampSaisie id="fr-gui" libelle="Code guichet" {...saisie('T4RIBGUI')} />
              <ChampSaisie id="fr-cpte" libelle="Numéro de compte" {...saisie('T4RIBCPTE')} />
              <ChampSaisie id="fr-cle" libelle="Clé RIB" {...saisie('T4RIBCLE')} />
              <SectionFormulaire>IBAN</SectionFormulaire>
              <ChampSaisie
                id="fr-ibpays"
                libelle="IBAN : code pays"
                readOnly={lectureSeule}
                value={texte('T4IBANCodePays')}
                onChange={(event) => changerIban('T4IBANCodePays', event.target.value)}
              />
              <ChampSaisie id="fr-ibcle" libelle="IBAN : clé" readOnly={lectureSeule} value={texte('T4IBANCle')} onChange={(event) => changerIban('T4IBANCle', event.target.value)} />
              <ChampSaisie
                id="fr-bban"
                libelle="IBAN : BBAN"
                readOnly={lectureSeule}
                value={bbanEnCases(texte('T4IBANBBAN'))}
                onChange={(event) => changerIban('T4IBANBBAN', bbanSansEspace(event.target.value).slice(0, 32))}
              />
              <ChampSaisie id="fr-bbanst" libelle="IBAN : BBAN enregistré" readOnly value={texte('T4IBANBBAN')} />
              <SectionFormulaire>BIC</SectionFormulaire>
              <ChampSaisie id="fr-bicb" libelle="BIC : code banque" {...saisie('T4BICCodeBANQ')} />
              <ChampSaisie id="fr-bicp" libelle="BIC : code pays" {...saisie('T4BICCodeIsoPays')} />
              <ChampSaisie id="fr-bicl" libelle="BIC : localisation" {...saisie('T4BICLocalisation')} />
              <ChampSaisie id="fr-bicbr" libelle="BIC : branch code" {...saisie('T4BICBranchCode')} />
              <SectionFormulaire>Mandat de prélèvement</SectionFormulaire>
              <ChampSaisie id="fr-rum" libelle="RUM" {...saisie('T4RUM')} />
              <ChampSaisie id="fr-rumdate" libelle="Date RUM" type="date" readOnly={lectureSeule} value={texte('T4RUMDATE').slice(0, 10)} onChange={(event) => changer('T4RUMDATE', event.target.value)} />
              <Champ>
                <Libelle className="check" htmlFor="fr-frst">
                  <Case
                    id="fr-frst"
                    className={fiche.T4FRST ? 'switch' : 'switch switch--off'}
                    checked={fiche.T4FRST === true}
                    disabled={lectureSeule}
                    onChange={(event) => changer('T4FRST', event.target.checked)}
                  />{' '}
                  Premier prélèvement (FIRST)
                </Libelle>
              </Champ>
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
          <aside className="stack" aria-label="Informations sur le RIB">
            <Grille colonnes={2}>
              <div>
                <Etiquette>Apporteur</Etiquette>
                <p>
                  {apporteur?.CODE_APPORTEUR ?? ''} · <a href="#/liste-des-apporteurs">voir les apporteurs</a>
                </p>
              </div>
              <div>
                <Etiquette>N° ordre</Etiquette>
                <p>{texte('T4RIBNO')}</p>
              </div>
              <div>
                <Etiquette>Pays</Etiquette>
                <p>{paysCourant?.Libelle ?? ''}</p>
              </div>
              <div>
                <Etiquette>Mandat</Etiquette>
                <p>
                  <Badge>{fiche.T4FRST ? 'Premier prélèvement' : 'Pas de premier prélèvement'}</Badge>
                </p>
              </div>
            </Grille>
            <Repli titre="Données techniques">
              <ChampSaisie
                id="fr-datemaj"
                libelle="Date de mise à jour"
                readOnly
                value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)}
                aide="Renseignée automatiquement à l'enregistrement."
              />
            </Repli>
          </aside>
        </Grille>
      </section>
      {question && <QuestionOuiNon question={question.texte} onOui={() => repondre(true)} onNon={() => repondre(false)} />}
      {questionFermeture && (
        <Dialogue
          titre="Voulez-vous enregistrer les modifications : Fiche RIB/IBAN ?"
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
