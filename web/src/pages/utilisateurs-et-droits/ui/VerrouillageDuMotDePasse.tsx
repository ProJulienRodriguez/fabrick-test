// Écran converti du prototype (page Verrouillage du mot de passe) : balisage du prototype validé, branché.
import { useEffect, useState } from 'react';
import { sysCompteurJDBGateway, type ResultatVerrouillage } from '../../../entities/sys-compteurjdb';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CarteTitre, Choix, Icone, Libelle } from '../../../shared/ds';
import { DialogueSaisie, Message } from '../../../shared/ui';

/** Niveaux proposés par le sélecteur de l'écran d'origine. */
const NIVEAUX = [1, 2, 3];
/** Valeur du sélecteur à l'ouverture (origine : fin d'initialisation, `SEL_Niveau = 3`). */
const NIVEAU_INITIAL = 3;
/** Nombre de saisies du mot de passe permises (origine : Demande_Autorisation, `pour nNbreEssaiPossible = 1 a 3`). */
const ESSAIS_MAX = 3;
/** Pas du décompte (origine : `TimerSys(Timer_TempsRestant, 100)`, 100 centièmes de seconde). */
const PAS_MS = 1000;

/** Durée restante au format MM:SS du libellé « Terminer (MM:SS) » (origine : Gerer_LibelleTerminer). */
function minutesSecondes(dureeMs: number): string {
  const secondes = Math.max(0, Math.floor(dureeMs / 1000));
  const deux = (valeur: number) => String(valeur).padStart(2, '0');
  return `${deux(Math.floor(secondes / 60))}:${deux(secondes % 60)}`;
}

/** Demande de mot de passe en cours (409 `autorisation_requise`, CONTRAT-LOT.md) : niveau demandé, question, essais faits. */
interface DemandeMotDePasse {
  niveau: number;
  question: string;
  essais: number;
}

/**
 * Écran d'origine Verrouillage du mot de passe (« Verrouillage du mot de passe »), lot L12 — Utilisateurs et droits.
 * Plan 1 : choix du niveau ; plan 2 : verrouillage en cours, avec le décompte avant fermeture.
 */
export default function VerrouillageDuMotDePasse() {
  const sysCompteurJDB = useGateway(sysCompteurJDBGateway);
  const [niveau, setNiveau] = useState(NIVEAU_INITIAL);
  const [message, setMessage] = useState('');
  const [plan, setPlan] = useState<1 | 2>(1);
  // Origine : nNiveauVerrouille (9999 tant que rien n'est verrouillé), dureeRestant (en millisecondes).
  const [niveauVerrouille, setNiveauVerrouille] = useState<number | null>(null);
  const [dureeRestant, setDureeRestant] = useState(0);
  const [demande, setDemande] = useState<DemandeMotDePasse | null>(null);
  // Clé du dialogue de saisie : un nouvel essai repart d'un champ vide (origine : `sMotDePasse = ""`).
  const [essaiSaisie, setEssaiSaisie] = useState(0);

  // Origine : Timer_TempsRestant, actif seulement si le niveau verrouillé est 1, 2 ou 3 ; la fermeture de
  // l'écran arrête le décompte (FinTimerSys).
  const decompteActif = plan === 2 && niveauVerrouille !== null && NIVEAUX.includes(niveauVerrouille);
  useEffect(() => {
    if (!decompteActif) return undefined;
    const minuterie = window.setInterval(() => setDureeRestant((reste) => reste - PAS_MS), PAS_MS);
    return () => window.clearInterval(minuterie);
  }, [decompteActif]);

  // Origine : `si dureeRestant..EnSecondes < 1 alors procedure_de_fermeture()`.
  useEffect(() => {
    if (decompteActif && dureeRestant < PAS_MS) terminer();
  }, [decompteActif, dureeRestant]);

  /** Résultat accordé par le serveur : plan 2, « Niveau N », durée selon le niveau (origine : renouveller_verrou). */
  function appliquer(resultat: ResultatVerrouillage, essais: number, niveauDemande: number) {
    if (resultat.statut === 'autorisation_requise') {
      setDemande({ niveau: niveauDemande, question: resultat.question, essais });
      setEssaiSaisie((cle) => cle + 1);
      return;
    }
    setDemande(null);
    // Origine : AUTRE CAS (niveau hors 1 à 3) : durée inchangée (`dureeMs` vaut `null`).
    if (resultat.dureeMs !== null) setDureeRestant(resultat.dureeMs);
    setNiveauVerrouille(resultat.niveau);
    setPlan(2);
  }

  /**
   * Origine : renouveller_verrou, appelée par « Verrouiller » et « Renouveler le verrouillage » :
   * le décompte s'arrête et le serveur demande le mot de passe du niveau choisi.
   */
  async function renouvelerVerrou() {
    setMessage('');
    setNiveauVerrouille(null);
    const niveauDemande = niveau;
    try {
      appliquer(await sysCompteurJDB.verrouiller({ niveau: niveauDemande }), 0, niveauDemande);
    } catch (cause) {
      setMessage(cause instanceof Error ? cause.message : String(cause));
    }
  }

  /** Mot de passe saisi : envoyé au serveur, qui accorde ou refuse le niveau ([COM-R6]). */
  async function validerMotDePasse(motDePasse: string) {
    if (!demande) return;
    // Décision « [COM-R6] » (DECISIONS.md) : mot de passe vide = fermeture sans message.
    if (motDePasse.trim() === '') {
      annulerMotDePasse();
      return;
    }
    const essais = demande.essais + 1;
    try {
      appliquer(await sysCompteurJDB.verrouiller({ niveau: demande.niveau, motDePasse }), essais, demande.niveau);
    } catch (cause) {
      // Règle d'origine : [COM-R6] si Saisie(…, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET
      // PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau
      // [nNiveauDemande] refusé. » est affiché (message de l'API, tel quel).
      setMessage(cause instanceof Error ? cause.message : String(cause));
      if (essais >= ESSAIS_MAX) {
        // Origine : après 3 refus, Demande_Autorisation rend faux et renouveller_verrou ferme l'écran.
        setDemande(null);
        fermer();
        return;
      }
      setDemande({ ...demande, essais });
      setEssaiSaisie((cle) => cle + 1);
    }
  }

  /** « Annuler » de la saisie : Demande_Autorisation rend faux, renouveller_verrou ferme l'écran (`SINON Ferme()`). */
  function annulerMotDePasse() {
    setDemande(null);
    fermer();
  }

  /** Origine : procedure_de_fermeture (nNiveauVerrouille = 0, puis fermeture de l'écran). */
  function terminer() {
    setNiveauVerrouille(0);
    fermer();
  }

  // Origine : Gerer_LibelleTerminer, « Terminer (MM:SS) » pendant le décompte.
  const decompte = decompteActif ? ` (${minutesSecondes(dureeRestant)})` : '';
  const niveauAffiche = plan === 2 && niveauVerrouille !== null ? niveauVerrouille : niveau;

  return (
      <div className="grid-2" id="ecran" data-page="verrouillage-du-mot-de-passe">
        <Carte id="plan-niveau" aria-labelledby="t-niveau">
          <CarteEnTete>
            <CarteTitre id="t-niveau">
              Niveau à verrouiller
            </CarteTitre>
          </CarteEnTete>
          <fieldset className="field" aria-describedby="niveau-aide">
            <legend className="label">
              Niveau d'accès protégé
            </legend>
            {NIVEAUX.map((valeur) => (
              <Libelle className="check" key={valeur}>
                <Choix name="niveau" value={String(valeur)} checked={niveau === valeur} onChange={() => setNiveau(valeur)} />
                {`Niveau ${valeur}`}
              </Libelle>
            ))}
          </fieldset>
          <Aide id="niveau-aide">
            Le mot de passe est demandé au verrouillage ; il doit accorder un niveau compris entre 1 et le niveau demandé.
          </Aide>
          <div className="row">
            <span className="spacer"></span>
            <Bouton variante="principal" aria-describedby="t-niveau" onClick={() => void renouvelerVerrou()}>
              <Icone nom="lock" />
              Verrouiller
            </Bouton>
          </div>
        </Carte>
        <Carte id="plan-verrou" aria-labelledby="t-verrou">
          <CarteEnTete>
            <CarteTitre id="t-verrou">
              Verrouillage en cours
            </CarteTitre>
            {plan === 2 && (
              <Badge ton="info">
                <span className="dot"></span>
                {`Niveau ${niveauAffiche} verrouillé`}
              </Badge>
            )}
          </CarteEnTete>
          <div>
            <p className="label">
              Niveau demandé
            </p>
            <p>
              {`Niveau ${niveauAffiche}`}
            </p>
          </div>
          <Aide>
            Renouvelez le verrouillage pour redemander le mot de passe, ou terminez pour fermer l'écran.
          </Aide>
          <div className="row">
            <span className="spacer"></span>
            <Bouton aria-describedby="t-verrou" onClick={() => void renouvelerVerrou()}>
              <Icone nom="refresh" />
              Renouveler le verrouillage
            </Bouton>
            <Bouton aria-describedby="t-verrou" onClick={terminer}>
              <Icone nom="check" />
              Terminer
              {decompte && <span aria-hidden="true">{decompte}</span>}
            </Bouton>
          </div>
        </Carte>
        <Message texte={message} ton="erreur" />
        {demande && (
          <DialogueSaisie
            key={essaiSaisie}
            titre={`Verrouillage Accès protégé niveau ${demande.niveau}`}
            texte={demande.question}
            etiquette="Mot de passe"
            masque
            onValider={(valeur) => void validerMotDePasse(valeur)}
            onAnnuler={annulerMotDePasse}
          />
        )}
      </div>
  );
}
