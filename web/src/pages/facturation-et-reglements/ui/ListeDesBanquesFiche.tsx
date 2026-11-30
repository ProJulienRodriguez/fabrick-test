import { useEffect, useState } from 'react';
import { banquesGateway, type Banques } from '../../../entities/banques';
import { paysGateway, type Pays } from '../../../entities/pays';
import { societeGateway } from '../../../entities/societe';
import { zcodespostauxGateway, type Zcodespostaux } from '../../../entities/zcodespostaux';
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
  Grille,
  GrilleFormulaire,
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
import { ChampListe, ChampSaisie, Dialogue, MentionObligatoire, Message, formatDateHeure } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, bbanEnCases, bbanSansEspace, champsObligatoiresManquantsBanque, ribSuitIban } from '../model/fiche';
import { ENREGISTRE, identifiant, messageErreur, type ModeFiche } from '../model/liste';

/**
 * Fiche banque (dialogue, lot L8), fenêtre d'origine Fiche banques sur le modèle Modele_Fiche_Mere
 * (docs/origine/fiche_banques.md), ouverte par la liste des banques avec `mode` (« Création », « Modif », « Visu ») et
 * `id` (banque affichée). Lecture `GET /banques/{id}`, écriture `POST /banques` ou `PUT /banques/{id}`.
 *
 * À reprendre :
 * - Questions de Controle_Fiche_Local ([l. 98] clé R.I.B. erronée, [l. 114] I.B.A.N. incomplet, [l. 127] clé de l'IBAN,
 *   [l. 146] B.I.C. incomplet) : calculs SEPA (Composant_SEPA.Donne_Cle_BBAN) absents de l'espace et sans opération au
 *   contrat du lot ; à porter par le serveur.
 * - MAJ_rib, cas d'un IBAN français (Composant_SEPA.BBAN_Vers_RIB) : même raison ; hors ce cas, le RIB est vidé.
 * - Premier, Précédent, Suivant, Dernier : la fiche est ouverte sur la ligne choisie ; parcours de la classe de fiche
 *   (gclFiche) absent de l'espace.
 * - « CP et Ville » (CP et ville) : aucun traitement à l'origine.
 */

interface EtatFermeture {
  ouverte: boolean;
}

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function modeOuverture(valeur: unknown): ModeFiche {
  return valeur === 'Création' || valeur === 'Visu' ? valeur : 'Modif';
}

/** Champs envoyés à l'API : ceux de la fiche, sans identifiant ni date de mise à jour. */
function corps(fiche: Banques): Record<string, unknown> {
  const envoi: Record<string, unknown> = { ...fiche };
  delete envoi.IDBANQUES;
  delete envoi.DATEHEURE_MODIFICATION;
  return envoi;
}

/** RADAffiche_Local : n° d'ordre « 01 » s'il est vide, BBAN sans espace. */
function ficheAffichee(ligne: Banques): Banques {
  return { ...ligne, T4RIBNO: texte(ligne.T4RIBNO).trim() === '' ? '01' : ligne.T4RIBNO, T4IBANBBAN: bbanSansEspace(texte(ligne.T4IBANBBAN)) };
}

/** MAJ_rib : hors IBAN français de 23 caractères, le RIB est vidé ; sinon il reste en attendant BBAN_Vers_RIB. */
function avecRib(fiche: Banques): Banques {
  if (ribSuitIban(texte(fiche.T4IBANCodePays), texte(fiche.T4IBANBBAN))) return fiche;
  return { ...fiche, T4RIBBANQ: '', T4RIBGUI: '', T4RIBCPTE: '', T4RIBCLE: '' };
}

export default function ListeDesBanquesFiche() {
  const ouverture = useValeursDialogue();
  const idOuverture = identifiant(ouverture.id);
  const banques = useGateway(banquesGateway);
  const paysPort = useGateway(paysGateway);
  const societePort = useGateway(societeGateway);
  const codesPort = useGateway(zcodespostauxGateway);
  const [mode, setMode] = useState<ModeFiche>(() => modeOuverture(ouverture.mode));
  const [fiche, setFiche] = useState<Banques>(() => ficheAffichee({}));
  const [pays, setPays] = useState<Pays[]>([]);
  const [codes, setCodes] = useState<Zcodespostaux[] | null>(null);
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  const [modifiee, setModifiee] = useState(false);
  const [fermeture, setFermeture] = useState<EtatFermeture>({ ouverte: false });
  const lectureSeule = mode === 'Visu';

  useEffect(() => {
    paysPort
      .list()
      .then(setPays)
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
    if (modeOuverture(ouverture.mode) === 'Création') {
      // RADAffiche_Local : en création, le titulaire est la raison sociale de la société.
      societePort
        .list()
        .then((lignes) => setFiche((courante) => ({ ...courante, T4RIBTITU: lignes[0]?.Raison_sociale ?? courante.T4RIBTITU })))
        .catch((cause: unknown) => setMessage(messageErreur(cause)));
    } else if (idOuverture !== undefined) {
      banques
        .get(String(idOuverture))
        .then((ligne) => setFiche(ficheAffichee(ligne)))
        .catch((cause: unknown) => setMessage(messageErreur(cause)));
    }
  }, []);

  function chargerCodes() {
    if (codes !== null) return;
    setCodes([]);
    codesPort
      .list()
      .then(setCodes)
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
  }

  const changer = <K extends keyof Banques>(nom: K, valeur: Banques[K]) => {
    setFiche((courante) => ({ ...courante, [nom]: valeur }));
    setModifiee(true);
  };

  /** T4IBANCodePays, T4IBANCle, IBAN : BBAN (à chaque modification) : Donne_BBAN_complet puis MAJ_rib. */
  function changerIban(champ: 'T4IBANCodePays' | 'T4IBANCle' | 'T4IBANBBAN', valeur: string) {
    setFiche((courante) => avecRib({ ...courante, [champ]: valeur }));
    setModifiee(true);
  }

  /** Code postal saisi : la ville suit quand un seul code postal correspond (super-champ CP et ville). */
  function changerCodePostal(valeur: string) {
    chargerCodes();
    const villes = (codes ?? []).filter((code) => code.CodePostal === valeur);
    setFiche((courante) => ({ ...courante, CodePostal: valeur, Ville: villes.length === 1 ? villes[0].Ville : courante.Ville }));
    setModifiee(true);
  }

  /** Validation (gclFiche:Validation) : champs obligatoires, puis création ou modification par le port. */
  async function enregistrer(): Promise<Banques | undefined> {
    setMessage('');
    setEnregistre('');
    if (champsObligatoiresManquantsBanque(fiche).length > 0) {
      setMessage(MESSAGE_CHAMPS_OBLIGATOIRES);
      return undefined;
    }
    try {
      const ligne =
        mode === 'Création' || fiche.IDBANQUES === undefined ? await banques.create(corps(fiche)) : await banques.update(String(fiche.IDBANQUES), corps(fiche));
      setFiche(ficheAffichee(ligne));
      setEnregistre(ENREGISTRE);
      setModifiee(false);
      if (mode === 'Création') setMode('Modif');
      return ligne;
    } catch (cause) {
      setMessage(messageErreur(cause));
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

  /** Validation_Creation_Cascade : la fiche est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!lectureSeule && !(await enregistrer())) return;
    setMode('Création');
    setModifiee(false);
    setFiche(ficheAffichee({}));
    societePort
      .list()
      .then((lignes) => setFiche((courante) => ({ ...courante, T4RIBTITU: lignes[0]?.Raison_sociale ?? '' })))
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
  }

  /** Fermer (Annulation) : fiche modifiée, question d'enregistrement ; sinon la fiche se ferme. */
  function fermerAction() {
    if (!lectureSeule && modifiee) {
      setFermeture({ ouverte: true });
      return;
    }
    fermer();
  }

  async function fermetureValider() {
    setFermeture({ ouverte: false });
    const ligne = await enregistrer();
    if (ligne) fermer(ligne);
  }

  function parcourir() {
    // Premier, Précédent, Suivant, Dernier : la fiche reste sur la banque affichée (voir « À reprendre »).
  }

  const paysCourant = pays.find((ligne) => ligne.IDPAYS === fiche.IDPAYS);
  const villes = (codes ?? []).filter((code) => code.CodePostal === texte(fiche.CodePostal));
  const saisie = (nom: keyof Banques) => ({
    value: texte(fiche[nom]),
    readOnly: lectureSeule,
    onChange: (event: { target: { value: string } }) => changer(nom, event.target.value as never),
  });

  return (
    <Dialogue titre="Fiche banques" onFermer={fermerAction} actions={null}>
      <section className="stack" data-page="liste-des-banques-fiche" aria-labelledby="fb-titre">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="fb-titre">{texte(fiche.T4RIBNOMBANQ) || 'Fiche banques'}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            {[`Compte n° d'ordre ${texte(fiche.T4RIBNO)}`, fiche.NUM_CPT ? `compte comptable ${texte(fiche.NUM_CPT)}` : '', fiche.CODE_JOURNAL_CPT ? `journal ${texte(fiche.CODE_JOURNAL_CPT)}` : '']
              .filter((part) => part !== '')
              .join(' · ')}
          </CarteSousTitre>
        </Carte>
        <Grille colonnes="principale">
          <Carte aria-labelledby="fb-t-saisie">
            <CarteEnTete>
              <h3 className="card__title" id="fb-t-saisie">
                Fiche banque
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
              <SectionFormulaire>Compte et banque</SectionFormulaire>
              <ChampSaisie id="fb-titu" libelle="Titulaire du compte" {...saisie('T4RIBTITU')} />
              <ChampSaisie id="fb-no" libelle="N° ordre" inputMode="numeric" {...saisie('T4RIBNO')} />
              <ChampSaisie id="fb-nom" libelle="Nom banque" {...saisie('T4RIBNOMBANQ')} />
              <ChampSaisie id="fb-adr" libelle="Adresse banque" {...saisie('T4RIBADRBANQ')} />
              <Champ>
                <p className="label required" id="fb-cpville">
                  CP et ville
                </p>
                <Ligne>
                  <Bouton variante="fantome" taille="petit" aria-describedby="fb-cpville" disabled={lectureSeule}>
                    <Icone nom="search" />
                    CP et ville
                  </Bouton>
                  <Saisie
                    aria-label="Code postal"
                    aria-required="true"
                    readOnly={lectureSeule}
                    value={texte(fiche.CodePostal)}
                    onFocus={chargerCodes}
                    onChange={(event) => changerCodePostal(event.target.value)}
                  />
                  <Liste aria-label="Ville" aria-required="true" disabled={lectureSeule} value={texte(fiche.Ville)} onFocus={chargerCodes} onChange={(event) => changer('Ville', event.target.value)}>
                    <option value=""></option>
                    {fiche.Ville && !villes.some((code) => code.Ville === fiche.Ville) && <option value={fiche.Ville}>{fiche.Ville}</option>}
                    {villes.map((code) => (
                      <option key={code.IDZCODESPOSTAUX} value={code.Ville}>
                        {code.Ville}
                      </option>
                    ))}
                  </Liste>
                </Ligne>
              </Champ>
              <ChampListe
                id="fb-pays"
                libelle="Pays"
                obligatoire
                disabled={lectureSeule}
                value={texte(fiche.IDPAYS)}
                onChange={(event) => changer('IDPAYS', identifiant(event.target.value))}
                optionVide=""
                options={pays.map((ligne) => ({ valeur: String(ligne.IDPAYS), libelle: ligne.Libelle ?? ligne.Code ?? '' }))}
              />
              <SectionFormulaire>RIB</SectionFormulaire>
              <ChampSaisie id="fb-banq" libelle="Code banque" {...saisie('T4RIBBANQ')} />
              <ChampSaisie id="fb-gui" libelle="Code guichet" {...saisie('T4RIBGUI')} />
              <ChampSaisie id="fb-cpte" libelle="Numéro de compte" {...saisie('T4RIBCPTE')} />
              <ChampSaisie id="fb-cle" libelle="Clé RIB" {...saisie('T4RIBCLE')} />
              <SectionFormulaire>IBAN</SectionFormulaire>
              <ChampSaisie id="fb-ibpays" libelle="IBAN : code pays" readOnly={lectureSeule} value={texte(fiche.T4IBANCodePays)} onChange={(event) => changerIban('T4IBANCodePays', event.target.value)} />
              <ChampSaisie id="fb-ibcle" libelle="IBAN : clé" readOnly={lectureSeule} value={texte(fiche.T4IBANCle)} onChange={(event) => changerIban('T4IBANCle', event.target.value)} />
              <ChampSaisie
                id="fb-bban"
                libelle="IBAN : BBAN"
                readOnly={lectureSeule}
                value={bbanEnCases(texte(fiche.T4IBANBBAN))}
                onChange={(event) => changerIban('T4IBANBBAN', bbanSansEspace(event.target.value).slice(0, 32))}
              />
              <ChampSaisie id="fb-bbanst" libelle="IBAN : BBAN enregistré" readOnly value={texte(fiche.T4IBANBBAN)} />
              <SectionFormulaire>BIC</SectionFormulaire>
              <ChampSaisie id="fb-bicb" libelle="BIC : code banque" {...saisie('T4BICCodeBANQ')} />
              <ChampSaisie id="fb-bicp" libelle="BIC : code pays" {...saisie('T4BICCodeIsoPays')} />
              <ChampSaisie id="fb-bicl" libelle="BIC : localisation" {...saisie('T4BICLocalisation')} />
              <ChampSaisie id="fb-bicbr" libelle="BIC : branch code" {...saisie('T4BICBranchCode')} />
              <SectionFormulaire>Mandat de prélèvement</SectionFormulaire>
              <ChampSaisie id="fb-rum" libelle="RUM" {...saisie('T4RUM')} />
              <ChampSaisie id="fb-rumdate" libelle="Date RUM" type="date" readOnly={lectureSeule} value={texte(fiche.T4RUMDATE).slice(0, 10)} onChange={(event) => changer('T4RUMDATE', event.target.value)} />
              <Champ>
                <Libelle className="check" htmlFor="fb-frst">
                  <Case
                    id="fb-frst"
                    className={fiche.T4FRST ? 'switch' : 'switch switch--off'}
                    checked={fiche.T4FRST === true}
                    disabled={lectureSeule}
                    onChange={(event) => changer('T4FRST', event.target.checked)}
                  />{' '}
                  Premier prélèvement
                </Libelle>
              </Champ>
              <SectionFormulaire>Comptabilité</SectionFormulaire>
              <ChampSaisie id="fb-cpt" libelle="N° compte comptable" {...saisie('NUM_CPT')} />
              <ChampSaisie id="fb-jnl" libelle="Journal comptable" {...saisie('CODE_JOURNAL_CPT')} />
              <ChampSaisie id="fb-pref" libelle="Préfixe comptable" {...saisie('PREFIXE_CPT')} />
              <ChampSaisie
                id="fb-compteur"
                libelle="Compteur comptable"
                inputMode="numeric"
                readOnly={lectureSeule}
                value={texte(fiche.COMPTEUR_CPT)}
                onChange={(event) => changer('COMPTEUR_CPT', event.target.value === '' ? undefined : Number(event.target.value))}
                aide="Dernier numéro de pièce comptable attribué."
              />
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
                {/* RADImprime : impression de la fiche ; équivalent web, l'impression du navigateur. */}
                <Bouton onClick={() => window.print()}>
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
          <aside className="stack" aria-label="Informations sur le compte">
            <Grille colonnes={2}>
              <div>
                <Etiquette>N° ordre</Etiquette>
                <p>{texte(fiche.T4RIBNO)}</p>
              </div>
              <div>
                <Etiquette>Journal</Etiquette>
                <p>{texte(fiche.CODE_JOURNAL_CPT)}</p>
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
              <ChampSaisie id="fb-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
            </Repli>
          </aside>
        </Grille>
      </section>
      {fermeture.ouverte && (
        <Dialogue
          titre="Voulez-vous enregistrer les modifications : Fiche banques ?"
          icone="i-alert"
          ton="warning"
          onFermer={() => setFermeture({ ouverte: false })}
          actions={
            <>
              <Bouton variante="principal" onClick={() => void fermetureValider()}>
                Valider
              </Bouton>
              <Bouton
                onClick={() => {
                  setFermeture({ ouverte: false });
                  setModifiee(false);
                  fermer();
                }}
              >
                Ne pas valider
              </Bouton>
              <Bouton onClick={() => setFermeture({ ouverte: false })}>Retourner sur la fiche</Bouton>
            </>
          }
        />
      )}
    </Dialogue>
  );
}
