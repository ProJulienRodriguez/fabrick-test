import { useEffect, useState } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { basePaiementCollecteGateway, type BasePaiementCollecte } from '../../../entities/base-paiement-collecte';
import { facturesEntetesGateway } from '../../../entities/factures-entetes';
import { societeGateway } from '../../../entities/societe';
import { Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, GrilleFormulaire, GroupeBoutons, Icone, MenuDeroulant, Repli, SectionFormulaire } from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { ChampListe, ChampSaisie, Dialogue, MentionObligatoire, Message, formatDateHeure } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, champsObligatoiresManquantsCollecte, montantCollecte } from '../model/fiche';
import { ENREGISTRE, identifiant, messageErreur, type ModeFiche } from '../model/liste';

/**
 * Fiche collecte (dialogue, lot L8), fenêtre d'origine Fiche Collecte sur le modèle Modele_Fiche_Mere
 * (docs/origine/fiche_base_paiement_collecte.md), ouverte par la liste des collectes avec `mode` (« Création », « Modif »,
 * « Visu ») et `id` (collecte affichée). Écriture `POST /base_paiement_collecte` ou `PUT /base_paiement_collecte/{id}`
 * (table du lot L10, DEC-31).
 *
 * RADAffiche_Local (l. 775-795) : en création, la campagne est la campagne en cours et seuls les apporteurs actifs sont
 * proposés (REQ_Apporteurs_Actifs) ; sinon, l'apporteur de la collecte est proposé en plus, et le numéro de facture est
 * celui de la facture de sa préfacture (FACTURES_ENTETES.NUM_FACTURE).
 * Maj_Champ (l. 821-823) : MONTANT = Arrondi(ALCOOL * TARIF, 2) à chaque modification de l'alcool ou du tarif.
 * Controle_Fiche_Local (l. 748-749) : campagne et apporteur obligatoires (« Saisie de la fiche incorrecte. Les champs *
 * sont obligatoires. »).
 * Combo_ApporteursCode / Combo_ApporteursRaisonSociale (sortie, « Code apporteur incorrect », « Apporteur incorrect ») :
 * les deux listes sont fermées, une valeur hors des apporteurs proposés ne peut pas être choisie ; elles se suivent
 * (Sélection d'une ligne, À chaque modification).
 *
 * À reprendre :
 * - Premier, Précédent, Suivant, Dernier : la fiche est ouverte sur la ligne choisie ; parcours de la classe de fiche
 *   (gclFiche) absent de l'espace.
 * - Imprimer (RADImprime) : sans RADImprime_Local, l'origine affiche `Variables.sEnCoursDev`, texte absent de l'espace ;
 *   rien n'est affiché.
 * - [COM-R9], [COM-R10], [COM-R19] à [COM-R22] (Modifier) : blocage et lecture d'enregistrement du poste, sans équivalent web.
 * - Libellés des deux listes d'apporteurs : « * Apporteur » deux fois à l'origine ; « Apporteur : code » et « Apporteur :
 *   raison sociale » proposés, à valider.
 */

interface FicheCollecte {
  IDBASE_PAIEMENT_COLLECTE?: number;
  IDAPPORTEURS?: number;
  CAMPAGNE: string;
  ALCOOL: string;
  TARIF: string;
  MONTANT: string;
  IDPREFACTURES_ENTETES?: number;
  DATEHEURE_MODIFICATION?: string;
}

const FICHE_VIDE: FicheCollecte = { CAMPAGNE: '', ALCOOL: '', TARIF: '', MONTANT: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function modeOuverture(valeur: unknown): ModeFiche {
  return valeur === 'Création' || valeur === 'Visu' ? valeur : 'Modif';
}

function ficheAffichee(ligne: BasePaiementCollecte): FicheCollecte {
  return {
    IDBASE_PAIEMENT_COLLECTE: ligne.IDBASE_PAIEMENT_COLLECTE,
    IDAPPORTEURS: identifiant(ligne.IDAPPORTEURS),
    CAMPAGNE: texte(ligne.CAMPAGNE),
    ALCOOL: texte(ligne.ALCOOL),
    TARIF: texte(ligne.TARIF),
    MONTANT: texte(ligne.MONTANT),
    IDPREFACTURES_ENTETES: identifiant(ligne.IDPREFACTURES_ENTETES),
    DATEHEURE_MODIFICATION: ligne.DATEHEURE_MODIFICATION,
  };
}

/** Champs envoyés à l'API : décimaux en texte (DEC-33), sans identifiant ni date de mise à jour. */
function corps(fiche: FicheCollecte): Record<string, unknown> {
  const envoi: Record<string, unknown> = {
    IDAPPORTEURS: fiche.IDAPPORTEURS,
    CAMPAGNE: fiche.CAMPAGNE.trim(),
    ALCOOL: fiche.ALCOOL.trim() === '' ? '0' : fiche.ALCOOL.trim().replace(',', '.'),
    TARIF: fiche.TARIF.trim() === '' ? '0' : fiche.TARIF.trim().replace(',', '.'),
    MONTANT: fiche.MONTANT.trim() === '' ? '0' : fiche.MONTANT.trim().replace(',', '.'),
  };
  if (fiche.IDPREFACTURES_ENTETES !== undefined) envoi.IDPREFACTURES_ENTETES = fiche.IDPREFACTURES_ENTETES;
  return envoi;
}

export default function ListeDesCollectesFiche() {
  const ouverture = useValeursDialogue();
  const idOuverture = identifiant(ouverture.id);
  const collectes = useGateway(basePaiementCollecteGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const facturesPort = useGateway(facturesEntetesGateway);
  const societePort = useGateway(societeGateway);
  const [mode, setMode] = useState<ModeFiche>(() => modeOuverture(ouverture.mode));
  const [fiche, setFiche] = useState<FicheCollecte>(FICHE_VIDE);
  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [facture, setFacture] = useState('');
  const [message, setMessage] = useState('');
  const [enregistre, setEnregistre] = useState('');
  const [modifiee, setModifiee] = useState(false);
  const [fermetureOuverte, setFermetureOuverte] = useState(false);
  const lectureSeule = mode === 'Visu';

  /** RADAffiche_Local, création : CAMPAGNE = Variables.nCampagneEnCours (sans marquer la fiche modifiée). */
  function campagneEnCours() {
    societePort
      .list()
      .then((lignes) => setFiche((courante) => ({ ...courante, CAMPAGNE: texte(lignes[0]?.CampagneEnCours) })))
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
  }

  /** RADAffiche_Local, hors création : FACTURE = FACTURES_ENTETES.NUM_FACTURE de la préfacture de la collecte. */
  function numeroFacture(idPrefacture: number | undefined) {
    setFacture('');
    if (idPrefacture === undefined) return;
    facturesPort
      .list()
      .then((factures) => setFacture(factures.find((f) => f.IDPREFACTURES_ENTETES === idPrefacture)?.NUM_FACTURE ?? ''))
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
  }

  useEffect(() => {
    apporteursPort
      .list()
      .then(setApporteurs)
      .catch((cause: unknown) => setMessage(messageErreur(cause)));
    if (modeOuverture(ouverture.mode) === 'Création') {
      campagneEnCours();
    } else if (idOuverture !== undefined) {
      collectes
        .list()
        .then((lignes) => {
          const ligne = lignes.find((l) => l.IDBASE_PAIEMENT_COLLECTE === idOuverture);
          if (!ligne) return;
          const affichee = ficheAffichee(ligne);
          setFiche(affichee);
          numeroFacture(affichee.IDPREFACTURES_ENTETES);
        })
        .catch((cause: unknown) => setMessage(messageErreur(cause)));
    }
  }, []);

  function changer(nom: 'CAMPAGNE' | 'MONTANT', valeur: string) {
    setFiche((courante) => ({ ...courante, [nom]: valeur }));
    setModifiee(true);
  }

  /** ALCOOL, TARIF — À chaque modification : Maj_Champ. */
  function changerCalcul(nom: 'ALCOOL' | 'TARIF', valeur: string) {
    setFiche((courante) => {
      const suivante = { ...courante, [nom]: valeur };
      return { ...suivante, MONTANT: montantCollecte(suivante.ALCOOL, suivante.TARIF) };
    });
    setModifiee(true);
  }

  /** Combo_ApporteursCode / Combo_ApporteursRaisonSociale : la même valeur dans les deux listes. */
  function changerApporteur(valeur: string) {
    setFiche((courante) => ({ ...courante, IDAPPORTEURS: identifiant(valeur) }));
    setModifiee(true);
  }

  /** Validation (gclFiche:Validation) : Controle_Fiche_Local, puis création ou modification par le port. */
  async function enregistrer(): Promise<BasePaiementCollecte | undefined> {
    setMessage('');
    setEnregistre('');
    if (champsObligatoiresManquantsCollecte(fiche).length > 0) {
      setMessage(MESSAGE_CHAMPS_OBLIGATOIRES);
      return undefined;
    }
    try {
      const id = fiche.IDBASE_PAIEMENT_COLLECTE;
      const ligne = mode === 'Création' || id === undefined ? await collectes.create(corps(fiche)) : await collectes.update(String(id), corps(fiche));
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
    setFiche(FICHE_VIDE);
    setFacture('');
    campagneEnCours();
  }

  /** Fermer (Annulation) : fiche modifiée, question d'enregistrement ; sinon la fiche se ferme. */
  function fermerAction() {
    if (!lectureSeule && modifiee) {
      setFermetureOuverte(true);
      return;
    }
    fermer();
  }

  async function fermetureValider() {
    setFermetureOuverte(false);
    const ligne = await enregistrer();
    if (ligne) fermer(ligne);
  }

  function parcourir() {
    // Premier, Précédent, Suivant, Dernier : la fiche reste sur la collecte affichée (voir « À reprendre »).
  }

  function imprimer() {
    // RADImprime : message d'origine (Variables.sEnCoursDev) absent de l'espace (voir « À reprendre »).
  }

  // REQ_Apporteurs_Actifs : actifs, plus l'apporteur de la collecte hors création (P_IDAPPORTEURS).
  const proposes = apporteurs.filter((a) => !a.EST_INACTIF || (mode !== 'Création' && a.IDAPPORTEURS === fiche.IDAPPORTEURS));
  const apporteurCourant = texte(fiche.IDAPPORTEURS);

  return (
    <Dialogue titre="Fiche Collecte" onFermer={fermerAction} actions={null}>
      <section className="stack" data-page="liste-des-collectes-fiche" aria-labelledby="fc-titre">
        <Carte aria-labelledby="fc-titre">
          <CarteEnTete>
            <CarteTitre id="fc-titre">Fiche Collecte</CarteTitre>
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
            <SectionFormulaire>Apporteur et campagne</SectionFormulaire>
            <ChampSaisie id="fc-campagne" libelle="Campagne" obligatoire inputMode="numeric" readOnly={lectureSeule} value={fiche.CAMPAGNE} onChange={(event) => changer('CAMPAGNE', event.target.value)} />
            <ChampListe
              id="fc-apporteur-code"
              libelle="Apporteur : code"
              obligatoire
              disabled={lectureSeule}
              value={apporteurCourant}
              onChange={(event) => changerApporteur(event.target.value)}
              optionVide=""
              options={proposes.map((a) => ({ valeur: String(a.IDAPPORTEURS), libelle: a.CODE_APPORTEUR ?? '' }))}
            />
            <ChampListe
              id="fc-apporteur-raison"
              libelle="Apporteur : raison sociale"
              obligatoire
              disabled={lectureSeule}
              value={apporteurCourant}
              onChange={(event) => changerApporteur(event.target.value)}
              optionVide=""
              options={proposes.map((a) => ({ valeur: String(a.IDAPPORTEURS), libelle: a.RAISON_SOCIALE ?? '' }))}
            />
            <SectionFormulaire>Base de paiement</SectionFormulaire>
            <ChampSaisie id="fc-alcool" libelle="Alcool" inputMode="decimal" readOnly={lectureSeule} value={fiche.ALCOOL} onChange={(event) => changerCalcul('ALCOOL', event.target.value)} />
            <ChampSaisie id="fc-tarif" libelle="Tarif" inputMode="decimal" readOnly={lectureSeule} value={fiche.TARIF} onChange={(event) => changerCalcul('TARIF', event.target.value)} />
            <ChampSaisie id="fc-montant" libelle="Montant" inputMode="decimal" readOnly={lectureSeule} value={fiche.MONTANT} onChange={(event) => changer('MONTANT', event.target.value)} aide="Alcool × tarif, arrondi au centime." />
            <ChampSaisie id="fc-facture" libelle="Numéro de facture" readOnly value={facture} />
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
          <Repli titre="Données techniques">
            <ChampSaisie id="fc-id" libelle="Identifiant" readOnly value={texte(fiche.IDBASE_PAIEMENT_COLLECTE)} />
            <ChampSaisie id="fc-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(fiche.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
          </Repli>
        </Carte>
      </section>
      {fermetureOuverte && (
        <Dialogue
          titre="Voulez-vous enregistrer les modifications : Fiche Collecte ?"
          icone="i-alert"
          ton="warning"
          onFermer={() => setFermetureOuverte(false)}
          actions={
            <>
              <Bouton variante="principal" onClick={() => void fermetureValider()}>
                Valider
              </Bouton>
              <Bouton
                onClick={() => {
                  setFermetureOuverte(false);
                  setModifiee(false);
                  fermer();
                }}
              >
                Ne pas valider
              </Bouton>
              <Bouton onClick={() => setFermetureOuverte(false)}>Retourner sur la fiche</Bouton>
            </>
          }
        />
      )}
    </Dialogue>
  );
}
