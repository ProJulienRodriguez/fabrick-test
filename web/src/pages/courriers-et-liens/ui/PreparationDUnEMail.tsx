import { useEffect, useId, useState, type KeyboardEvent, type MouseEvent, type SyntheticEvent } from 'react';
import { emailEditonGateway } from '../../../entities/email-editon';
import { useGateway } from '../../../shared/di';
import {
  Aide,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  Champ,
  GrilleFormulaire,
  Icone,
  Libelle,
  Saisie,
  Tableau,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { fermer, useDialogues, useValeursDialogue } from '../../../shared/router';
import { Dialogue, EnTetePage, FilArianePage, Message, MessagesEcran, type MessageDocumente } from '../../../shared/ui';
import {
  MESSAGE_TABULATIONS,
  SEPARATEUR_5_ESPACES,
  SEPARATEUR_ESPACE,
  estQuestionTabulations,
  filtrerMotsCles,
  insererMotCle,
  remplacerTabulations,
  type CibleInsertion,
  type MotCle,
} from '../model/redaction-email';

/**
 * Préparation d'un e-mail, lot L9 — Courriers et liens (docs/specs/fen_redactionemail.md,
 * maquette docs/maquettes/fen_redactionemail.html).
 *
 * Paramètres d'ouverture (origine : sNomTable, sObjet, sCorps, sReferenceEtat), lus par `useValeursDialogue` :
 * `ReferenceEtat`, `Objet`, `Corps`, `NomTable`. Vides quand la page est ouverte par son adresse.
 * À reprendre : aucun appelant n'est identifié dans les documents (spec : « Aucune ouverture trouvée »). Consigne de
 * l'équipe : la page reste dans L9 avec sa route ; son passage en dialogue (DIALOGUES, seul moyen de recevoir ces
 * valeurs) revient au lead front ; lot appelant et noms des clés à confirmer après observation (domaine
 * communication J9). Aucun contrôle sur une ReferenceEtat vide : il n'existe pas à l'origine.
 */

const PAGE = 'preparation-d-un-e-mail';

/** Messages d'origine de l'écran (repli « Messages de la validation »). */
const MESSAGES: MessageDocumente[] = [{ nature: 'Question', texte: MESSAGE_TABULATIONS, contexte: 'Valider' }];

/*
 * À reprendre : source des mots-clés absente. L'origine (Remplir_Table_Motscle) lit le tableau global
 * tabMotsCleMessageEdition, filtré sur la table « * », le nom de la société et la table reçue (NomTable) ; ce tableau
 * n'est rempli dans aucun document et aucune opération de l'API ne le fournit (openapi.json, CONTRAT-LOT.md).
 * Le libellé de table affiché (« Variables globales » pour « * », sinon libellé du fichier) en dépend aussi.
 */
const MOTS_CLES: readonly MotCle[] = [];

interface Selection {
  debut: number;
  fin: number;
}

function texte(valeur: unknown): string {
  return typeof valeur === 'string' ? valeur : '';
}

export default function PreparationDUnEMail() {
  const emailEditon = useGateway(emailEditonGateway);
  const valeurs = useValeursDialogue();
  const ouverteEnDialogue = useDialogues().some((ouvert) => ouvert.route === PAGE);
  const referenceEtat = texte(valeurs.ReferenceEtat);
  const idObjet = useId();
  const idCorps = useId();

  // Fin d'initialisation : objet et corps reçus de l'appelant.
  const [objet, setObjet] = useState(() => texte(valeurs.Objet));
  const [corps, setCorps] = useState(() => texte(valeurs.Corps));
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'erreur' | 'succes'>('erreur');
  const [questionTabulations, setQuestionTabulations] = useState(false);
  // Gere_Affichage_Mots_cle : liste affichée à l'ouverture.
  const [motsClesVisibles, setMotsClesVisibles] = useState(true);
  const [recherche, setRecherche] = useState('');
  const [filtre, setFiltre] = useState('');
  const [motCleChoisi, setMotCleChoisi] = useState<number | null>(null);
  // Entrée dans le champ : dernier champ cible de l'insertion (objet par défaut, comme à l'origine).
  const [cible, setCible] = useState<CibleInsertion>('objet');
  const [selections, setSelections] = useState<Record<CibleInsertion, Selection>>({
    objet: { debut: 0, fin: 0 },
    corps: { debut: 0, fin: 0 },
  });
  const [aSelectionner, setASelectionner] = useState<(Selection & { cible: CibleInsertion }) | null>(null);

  const lignes = filtrerMotsCles(MOTS_CLES, filtre);

  // InsererMotCle : focus et sélection rendus au champ après l'insertion.
  useEffect(() => {
    if (!aSelectionner) return;
    const champ = document.getElementById(aSelectionner.cible === 'corps' ? idCorps : idObjet);
    if (champ instanceof HTMLInputElement || champ instanceof HTMLTextAreaElement) {
      champ.focus();
      champ.setSelectionRange(aSelectionner.debut, aSelectionner.fin);
    }
    setASelectionner(null);
  }, [aSelectionner, idCorps, idObjet]);

  function retenirSelection(champ: CibleInsertion) {
    return (event: SyntheticEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const element = event.currentTarget;
      const debut = element.selectionStart ?? element.value.length;
      const fin = element.selectionEnd ?? debut;
      setSelections((courantes) => ({ ...courantes, [champ]: { debut, fin } }));
    };
  }

  function inserer(ligne: MotCle) {
    const { debut, fin } = selections[cible];
    const valeur = cible === 'corps' ? corps : objet;
    const resultat = insererMotCle(valeur, debut, fin, ligne.motCle);
    if (cible === 'corps') setCorps(resultat.valeur);
    else setObjet(resultat.valeur);
    setSelections((courantes) => ({ ...courantes, [cible]: { debut: resultat.debut, fin: resultat.fin } }));
    setASelectionner({ cible, debut: resultat.debut, fin: resultat.fin });
  }

  function surToucheLigne(event: KeyboardEvent<HTMLTableRowElement>, ligne: MotCle) {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    inserer(ligne);
  }

  function basculerMotsCles(event: MouseEvent<HTMLAnchorElement>) {
    // Le lien ne change pas l'adresse : il montre ou masque la liste (Gere_Affichage_Mots_cle).
    event.preventDefault();
    setMotsClesVisibles((visibles) => !visibles);
  }

  function annuler() {
    // Annuler : ferme(MaFenêtre, faux).
    fermer(false);
  }

  async function valider() {
    setMessage('');
    try {
      // Valider → ControleSaisie [COU-R6] puis Ecrit_EmailEdition (modification ou création, choisie par le serveur).
      await emailEditon.ecrire({ ReferenceEtat: referenceEtat, Objetemail: objet, CorpsEmail: corps });
      setTonMessage('succes');
      setMessage('Enregistré.');
      // Origine : ferme(MaFenêtre, vrai). Ouverte en dialogue, elle rend Vrai à son appelant ; ouverte par son
      // adresse, la page reste affichée pour que « Enregistré. » soit lu (convention de l'interface) : revenir à la
      // page précédente le ferait disparaître.
      if (ouverteEnDialogue) fermer(true);
    } catch (cause) {
      const erreur = cause instanceof Error ? cause.message : String(cause);
      // [COU-R6] corps contenant une tabulation : la question d'origine, à trois choix.
      if (estQuestionTabulations(erreur)) {
        setQuestionTabulations(true);
        return;
      }
      setTonMessage('erreur');
      setMessage(erreur);
    }
  }

  // [COU-R6] Choix « Par un espace » / « Par 5 espaces » : tabulations de l'objet et du corps remplacées, sans
  // enregistrer ; « Ne rien faire » revient à la saisie. Dans tous les cas, l'utilisateur valide à nouveau.
  function repondreTabulations(remplacement: string | null) {
    if (remplacement !== null) {
      setCorps((valeur) => remplacerTabulations(valeur, remplacement));
      setObjet((valeur) => remplacerTabulations(valeur, remplacement));
    }
    setQuestionTabulations(false);
  }

  return (
    <div data-page={PAGE}>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: "Préparation d'un e-mail" }]} />
      <EnTetePage
        titre="Préparation d'un e-mail"
        sousTitre="Objet et corps du courriel qui accompagne une édition envoyée par e-mail. Les mots-clés sont remplacés par les données de chaque destinataire à l'envoi."
      />
      <div className="grid-main">
        <Carte aria-labelledby="t-redaction">
          <CarteEnTete>
            <CarteTitre id="t-redaction">Rédaction du courriel</CarteTitre>
            <span className="spacer"></span>
            <a className="btn btn--ghost btn--small" href="#mots-cles" aria-describedby="t-mots-cles" aria-expanded={motsClesVisibles} onClick={basculerMotsCles}>
              <Icone nom="tag" />
              {motsClesVisibles ? 'Masquer les mots-clés' : 'Afficher les mots-clés'}
            </a>
          </CarteEnTete>
          <GrilleFormulaire>
            <Champ pleineLargeur>
              <Libelle htmlFor={idObjet}>{"Objet de l'e-mail"}</Libelle>
              <Saisie
                id={idObjet}
                value={objet}
                onChange={(event) => setObjet(event.target.value)}
                onFocus={() => setCible('objet')}
                onSelect={retenirSelection('objet')}
              />
            </Champ>
            <Champ pleineLargeur>
              <Libelle htmlFor={idCorps}>{"Corps de l'e-mail"}</Libelle>
              <ZoneTexte
                id={idCorps}
                rows={10}
                aria-describedby={`${idCorps}-aide`}
                value={corps}
                onChange={(event) => setCorps(event.target.value)}
                onFocus={() => setCible('corps')}
                onSelect={retenirSelection('corps')}
              />
              <Aide id={`${idCorps}-aide`}>
                Recopiez un mot-clé de la liste, crochets compris, à l&apos;endroit où la donnée doit apparaître.
              </Aide>
            </Champ>
          </GrilleFormulaire>
          <MessagesEcran titre="Messages de la validation" messages={MESSAGES} />
        </Carte>
        <Carte id="mots-cles" aria-labelledby="t-mots-cles" hidden={!motsClesVisibles}>
          <CarteEnTete>
            <CarteTitre id="t-mots-cles">Mots-clés disponibles</CarteTitre>
            <Badge>{`${lignes.length} mots-clés`}</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher un mot-clé">
            <Saisie
              className="search"
              type="search"
              aria-label="Rechercher un mot-clé par libellé ou table"
              placeholder="Libellé ou table"
              value={recherche}
              onChange={(event) => setRecherche(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') setFiltre(recherche);
              }}
            />
            <Bouton variante="fantome" taille="petit" onClick={() => setFiltre(recherche)}>
              <Icone nom="search" />
              Rechercher
            </Bouton>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>{"Mots-clés à insérer dans l'objet ou le corps"}</caption>
              <thead>
                <tr>
                  <th scope="col">
                    Libellé
                    <br />
                    <small>Mot-clé</small>
                  </th>
                  <th scope="col">
                    Table
                    <br />
                    <small>Subdivision</small>
                  </th>
                </tr>
              </thead>
              <tbody>
                {lignes.map((ligne, rang) => (
                  <tr
                    key={`${ligne.table}-${ligne.motCle}`}
                    className={motCleChoisi === rang ? 'is-selected' : undefined}
                    aria-selected={motCleChoisi === rang}
                    tabIndex={0}
                    onClick={() => setMotCleChoisi(rang)}
                    onDoubleClick={() => inserer(ligne)}
                    onKeyDown={(event) => surToucheLigne(event, ligne)}
                  >
                    <td>
                      <strong>{ligne.libelle}</strong>
                      <br />
                      <small className="muted">{ligne.motCle}</small>
                    </td>
                    <td>
                      <span>{ligne.table}</span>
                      <br />
                      <small className="muted">{ligne.subdivision}</small>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </Carte>
      </div>
      <CartePied>
        <span className="spacer"></span>
        <Bouton variante="principal" onClick={() => void valider()}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={annuler}>
          <Icone nom="x" />
          Annuler
        </Bouton>
      </CartePied>
      <Message texte={message} ton={tonMessage} />
      {questionTabulations && (
        <Dialogue
          titre={MESSAGE_TABULATIONS}
          icone="i-alert"
          ton="warning"
          onFermer={() => repondreTabulations(null)}
          actions={
            <>
              <Bouton variante="principal" onClick={() => repondreTabulations(SEPARATEUR_ESPACE)}>
                Par un espace
              </Bouton>
              <Bouton onClick={() => repondreTabulations(SEPARATEUR_5_ESPACES)}>Par 5 espaces</Bouton>
              <Bouton onClick={() => repondreTabulations(null)}>Ne rien faire</Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
