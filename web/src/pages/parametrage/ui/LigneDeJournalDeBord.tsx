import { useEffect, useState } from 'react';
import { journalDeBordGateway } from '../../../entities/journal-de-bord';
import { useGateway } from '../../../shared/di';
import {
  BandeauPage,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Champ,
  Espace,
  GrilleFormulaire,
  GroupeBoutons,
  Grille,
  Icone,
  Pile,
  SectionFormulaire,
  Aide,
} from '../../../shared/ds';
import { fermer, useValeursDialogue } from '../../../shared/router';
import {
  ChampSaisie,
  ChampZoneTexte,
  DialogueMessage,
  FilArianePage,
  Message,
  MentionObligatoire,
  MessagesEcran,
  formatDateHeure,
  type MessageDocumente,
} from '../../../shared/ui';
import {
  actionManquante,
  ligneCreation,
  ligneModification,
  saisieActive,
  valeursCreation,
  valeursDepuisLigne,
  type ValeursLigneJournal,
} from '../model/ligne-journal-de-bord';

/**
 * Ligne de journal de bord, lot L4 — Paramétrage : saisie à la main d'une ligne du journal (création)
 * ou modification d'une ligne (docs/specs/fiche_journaldebord.md, docs/origine/fiche_journaldebord.md).
 * Paramètres d'ouverture d'origine : bCreation et nIdJDB ; la page s'ouvre en création, et en
 * modification quand l'appelant transmet `nIdJDB` (valeurs d'ouverture du dialogue).
 *
 * Écartés (comportements du poste, sans équivalent dans le navigateur) : « Voir le fichier ou le
 * répertoire » (explorateur du poste sur le chemin), « Parcourir et affecter un dossier » et
 * « Parcourir et affecter un fichier » (sélecteurs du poste, qui rendent un chemin complet que le
 * navigateur ne donne pas) : boutons présents, inactifs ; le chemin se saisit en entier.
 */

const MESSAGES: MessageDocumente[] = [
  { nature: 'Contrôle', texte: 'Action obligatoire', contexte: "Valider · création d'une ligne sans action" },
  {
    nature: 'Erreur',
    texte: "SQLInterface : source de données [alias] ouverte en lecture seule ! Modification d'enregistrement annulée !",
    contexte: 'Valider · source de données en lecture seule',
  },
];

const QUESTION_FERMETURE = 'La ligne du journal a bord a été modifiée. Valider ces modifications?';

export default function LigneDeJournalDeBord() {
  const journalDeBord = useGateway(journalDeBordGateway);
  const ouverture = useValeursDialogue();
  const nIdJDB = Number(ouverture.nIdJDB ?? 0) || 0;
  const creation = nIdJDB === 0;
  const [valeurs, setValeurs] = useState<ValeursLigneJournal>(() => valeursCreation(new Date()));
  const [modifie, setModifie] = useState(false);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'succes' | 'erreur'>('info');
  const [actionEnErreur, setActionEnErreur] = useState(false);
  const [questionFermeture, setQuestionFermeture] = useState(false);

  // Fin d'initialisation, en modification : HLitRecherche(JOURNAL_DE_BORD, IDJOURNAL_DE_BORD, nIdJDB) puis FichierVersEcran.
  useEffect(() => {
    if (creation) return;
    journalDeBord
      .list()
      .then((lignes) => {
        const ligne = lignes.find((trouvee) => trouvee.IDJOURNAL_DE_BORD === nIdJDB);
        if (ligne) setValeurs(valeursDepuisLigne(ligne));
      })
      .catch((cause: Error) => afficher(cause.message, 'erreur'));
  }, [journalDeBord, creation, nIdJDB]);

  const actif = saisieActive(creation, valeurs);

  function afficher(texte: string, ton: 'info' | 'succes' | 'erreur') {
    setMessage(texte);
    setTonMessage(ton);
  }

  function change(nom: keyof ValeursLigneJournal, valeur: string) {
    setValeurs((courantes) => ({ ...courantes, [nom]: valeur }));
    setModifie(true);
  }

  const saisie = (nom: keyof ValeursLigneJournal) => ({
    value: valeurs[nom],
    onChange: (event: { target: { value: string } }) => change(nom, event.target.value),
  });

  /** Procédure Valider : rend vrai si la fiche s'est fermée après l'écriture. */
  async function valider(): Promise<boolean> {
    if (creation) {
      // [PAR-R7] si bCreation ET Libelle_Action = "" → « Action obligatoire » (libellé de l'action en rouge, retour)
      if (actionManquante(creation, valeurs)) {
        setActionEnErreur(true);
        afficher('Action obligatoire', 'info');
        return false;
      }
      setActionEnErreur(false);
      try {
        await journalDeBord.create(ligneCreation(valeurs));
      } catch (cause) {
        afficher((cause as Error).message, 'erreur');
        return false;
      }
    } else {
      // [COM-R278] si :nModeSourceDeDonnees <> hModifieFichier → « SQLInterface Source de données [:sAlias]
      // ouverte en lecture seule ! Modification d'enregistrement annulée ! » : contrôle de la source de
      // données, fait par le serveur ; son message s'affiche tel quel.
      try {
        await journalDeBord.update(String(nIdJDB), ligneModification(valeurs));
      } catch (cause) {
        afficher((cause as Error).message, 'erreur');
        return false;
      }
    }
    afficher('Enregistré.', 'succes');
    setModifie(false);
    fermer(true);
    return true;
  }

  // Annuler : ferme(MaFenêtre), qui passe par la fermeture de la fenêtre.
  function annuler() {
    if (modifie) {
      setQuestionFermeture(true);
      return;
    }
    fermer();
  }

  // Fermeture de la fenêtre, réponse 1 : valider() ; la fenêtre se ferme ensuite dans tous les cas.
  async function fermetureValider() {
    setQuestionFermeture(false);
    if (!(await valider())) fermer();
  }

  // Réponse 2 : GP_champ..Modifié = faux, puis la fenêtre se ferme.
  function fermetureNePasValider() {
    setQuestionFermeture(false);
    setModifie(false);
    fermer();
  }

  // Réponse 3 : RepriseSaisie.
  function reprendreLaSaisie() {
    setQuestionFermeture(false);
  }

  // Effacer le chemin saisi : Chemin_associe = "".
  function effacerLeCheminSaisi() {
    change('Chemin_associe', '');
  }

  const titre = creation ? 'Ligne de journal de bord' : `Ligne de journal de bord n° ${valeurs.NumAction}`;
  const cartouche = [
    valeurs.NumAction && `Action n° ${valeurs.NumAction}`,
    formatDateHeure(valeurs.DateHeureLocale),
    valeurs.Utilisateur,
    valeurs.Poste,
  ].filter(Boolean);

  return (
    <div data-page="ligne-de-journal-de-bord">
      <FilArianePage
        etapes={[
          { libelle: 'Accueil', route: 'ecran-principal' },
          { libelle: 'Journal de bord', route: 'journal-de-bord' },
          { libelle: creation ? 'Nouvelle ligne' : `Ligne n° ${valeurs.NumAction}` },
        ]}
      />
      <BandeauPage>
        <div>
          <h1 className="page-title">{titre}</h1>
          <p className="page-subtitle">
            {creation ? 'Nouvelle ligne saisie à la main dans le journal de bord de la base.' : 'Ligne du journal de bord de la base.'}
          </p>
        </div>
      </BandeauPage>
      <Message texte={message} ton={tonMessage} />
      <Pile>
        <Carte accent aria-labelledby="ljb-titre">
          <CarteEnTete>
            <CarteTitre id="ljb-titre">{valeurs.Libelle_Action || 'Nouvelle ligne'}</CarteTitre>
          </CarteEnTete>
          {cartouche.length > 0 && <CarteSousTitre>{cartouche.join(' · ')}</CarteSousTitre>}
        </Carte>
        <Grille colonnes="principale">
          <Carte aria-labelledby="ljb-action">
            <CarteEnTete>
              <CarteTitre id="ljb-action">Action tracée</CarteTitre>
            </CarteEnTete>
            <MentionObligatoire />
            <GrilleFormulaire>
              <SectionFormulaire>Action</SectionFormulaire>
              <ChampSaisie
                id="ljb-libelle-action"
                libelle="Action"
                aria-label="Action"
                obligatoire
                pleineLargeur
                aide="Vide, l'enregistrement s'arrête sur « Action obligatoire »."
                aria-invalid={actionEnErreur || undefined}
                maxLength={50}
                disabled={!actif}
                {...saisie('Libelle_Action')}
              />
              <ChampSaisie id="ljb-etape" libelle="Étape" maxLength={1} disabled={!actif} {...saisie('Etape')} />
              <ChampSaisie id="ljb-divers-1" libelle="Divers 1" maxLength={50} disabled={!actif} {...saisie('Divers_1')} />
              <ChampSaisie id="ljb-divers-2" libelle="Divers 2" maxLength={50} pleineLargeur disabled={!actif} {...saisie('Divers_2')} />
              <SectionFormulaire>Fichier ou dossier associé</SectionFormulaire>
              <ChampSaisie
                id="ljb-chemin"
                libelle="Chemin associé"
                pleineLargeur
                aide="Chemin complet d'un fichier ou d'un dossier."
                disabled={!actif}
                {...saisie('Chemin_associe')}
              />
              <Champ pleineLargeur>
                <GroupeBoutons role="group" aria-label="Actions sur le chemin associé">
                  <Bouton variante="fantome" taille="petit" disabled>
                    <Icone nom="file" />
                    Parcourir et affecter un fichier
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" disabled>
                    <Icone nom="folder" />
                    Parcourir et affecter un dossier
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" disabled>
                    <Icone nom="search" />
                    Voir le fichier ou le répertoire
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" disabled={!actif} onClick={effacerLeCheminSaisi}>
                    <Icone nom="x" />
                    Effacer le chemin saisi
                  </Bouton>
                </GroupeBoutons>
                <Aide>Le navigateur ne donne pas accès aux fichiers du poste : saisissez le chemin complet.</Aide>
              </Champ>
              <SectionFormulaire>Commentaire</SectionFormulaire>
              <ChampZoneTexte id="ljb-commentaire" libelle="Commentaire" pleineLargeur {...saisie('Commentaire')} />
            </GrilleFormulaire>
          </Carte>
          <Pile>
            <Carte aria-labelledby="ljb-origine">
              <CarteEnTete>
                <CarteTitre id="ljb-origine">Origine de la ligne</CarteTitre>
              </CarteEnTete>
              <GrilleFormulaire>
                <ChampSaisie
                  id="ljb-num-action"
                  libelle="N° d'action"
                  inputMode="numeric"
                  pleineLargeur
                  aide="Attribué à l'enregistrement."
                  disabled={!actif}
                  {...saisie('NumAction')}
                />
                <ChampSaisie id="ljb-version" libelle="N° version" maxLength={10} disabled={!actif} {...saisie('Version')} />
                <ChampSaisie id="ljb-utilisateur" libelle="Utilisateur" maxLength={16} disabled={!actif} {...saisie('Utilisateur')} />
                <ChampSaisie id="ljb-poste" libelle="Poste" maxLength={32} disabled={!actif} {...saisie('Poste')} />
                <ChampSaisie id="ljb-date-poste" libelle="Date sur le poste" pleineLargeur aide="Format AAAA-MM-JJTHH:MM:SS." disabled={!actif} {...saisie('DateHeureLocale')} />
                <ChampSaisie id="ljb-date-serveur" libelle="Date sur le serveur" pleineLargeur aide="Format AAAA-MM-JJTHH:MM:SS." disabled={!actif} {...saisie('DateHeureServeur')} />
              </GrilleFormulaire>
            </Carte>
            <MessagesEcran titre="Messages de la fiche" messages={MESSAGES} />
          </Pile>
        </Grille>
      </Pile>
      <CartePied>
        <Espace />
        <Bouton variante="principal" onClick={() => void valider()}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={annuler}>
          <Icone nom="x" />
          Annuler
        </Bouton>
      </CartePied>
      {questionFermeture && (
        <DialogueMessage
          ecran="ligne-de-journal-de-bord-fermeture"
          titre="Ligne de journal de bord"
          texte={QUESTION_FERMETURE}
          onFermer={reprendreLaSaisie}
          actions={[
            { nom: 'valider', libelle: 'Valider', principal: true, onClick: () => void fermetureValider() },
            { nom: 'ne-pas-valider', libelle: 'Ne pas valider', onClick: fermetureNePasValider },
            { nom: 'reprendre', libelle: 'Reprendre la saisie', onClick: reprendreLaSaisie },
          ]}
        />
      )}
    </div>
  );
}
