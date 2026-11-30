// Écran construit sur sa maquette (docs/maquettes/table_base_paiement_collecte_saisie_masse.html) : mêmes blocs et classes, branché.
import { Avis, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Espace, FilAriane, Icone, Ligne, MenuDeroulant, Pile, Point } from '../../../shared/ds';
import { fermer } from '../../../shared/router';
import { MessagesEcran, type MessageDocumente } from '../../../shared/ui';

/**
 * Collecte, saisie en masse (page `#/collecte`, lot L8), fenêtre d'origine Collecte sur
 * le modèle Modele_Traitement_Mere (docs/origine/table_base_paiement_collecte_saisie_masse.md).
 *
 * D'après l'origine : RAD_VALIDE (« Valider », l. 104) et controles_champs (appelé par Actualiser_Feux, l. 129) sont
 * vides : aucun feu ne s'allume, l'état des contrôles reste conforme ; « Actualiser » et « Déverrouiller les erreurs
 * bloquantes » recalculent ces feux sans effet visible, et « Valider la saisie » n'enregistre rien de plus que la grille.
 *
 * À reprendre :
 * - La grille de saisie de l'écran d'origine est la fenêtre interne ZI_COLLECTE (champ FI_COLLECTE, l. 520), page d'un
 *   autre lot (`#/zi-collecte`) : une page ne peut pas en importer une autre ; son intégration ici relève du cadre.
 * - Contrôles des paramètres d'affichage à l'ouverture ([COM-R3], [COM-R4], [COM-R5], [COM-R7]) : procédures du socle.
 */

/** Messages d'origine des paramètres lus à l'ouverture (docs/specs/table_base_paiement_collecte_saisie_masse.md). */
const MESSAGES_PARAMETRES: MessageDocumente[] = [
  { nature: 'Erreur', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · famille du paramètre vide ou de plus de 50 caractères' },
  { nature: 'Erreur', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · clé du paramètre vide ou de plus de 50 caractères' },
  { nature: 'Erreur', texte: 'La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur du paramètre de plus de 255 caractères' },
  { nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu des définitions' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être un booléen (0,1)', contexte: 'Ouverture · paramètre booléen d\'une autre valeur que 0 ou 1' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être numérique', contexte: 'Ouverture · paramètre numérique dont la valeur n\'est pas un nombre' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', contexte: 'Ouverture · trop de décimales' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', contexte: 'Ouverture · valeur sous la borne minimum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', contexte: 'Ouverture · valeur au-dessus de la borne maximum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être une date', contexte: 'Ouverture · paramètre date dont la valeur n\'est pas une date' },
];

export default function Collecte() {
  /** Actualiser (Actualiser_Feux → controles_champs) : procédure vide à l'origine, aucun feu à recalculer. */
  function actualiser() {
    // Aucun contrôle défini à l'origine (controles_champs vide) : l'état reste conforme.
  }

  /** Déverrouiller (Debloquer_TousFeuxRouge, Gerer_Allumage_Feux) : aucun feu rouge n'est allumé. */
  function deverrouiller() {
    // Aucun feu rouge à débloquer : l'état reste conforme.
  }

  /** Valider (RAD_VALIDE) : procédure vide à l'origine. */
  function valider() {
    // RAD_VALIDE ne contient aucun traitement (l. 104).
  }

  return (
    <div data-page="collecte">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/liste-des-collectes">Liste des collectes</a>
        <span aria-current="page">Collecte</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Collecte · saisie en masse</h1>
          <p className="page-subtitle">Base de paiement des collectes : contrôle des règles métier puis validation de la saisie en masse.</p>
        </div>
      </div>
      <Pile>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de la saisie en masse</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            <Badge>Pas d'erreur bloquante</Badge>
            <Badge>Pas d'alerte</Badge>
            <Badge ton="succes">
              <Point />
              Conforme
            </Badge>
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" open>
              <a
                className="btn"
                href="#/collecte"
                aria-describedby="t-controles"
                onClick={(event) => {
                  event.preventDefault();
                  deverrouiller();
                }}
              >
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
          <Avis ton="succes" role="status">
            <Icone nom="check" />
            <div>
              <strong>Conforme</strong>Aucune règle métier n'est en alerte sur la saisie.
            </div>
          </Avis>
          <MessagesEcran titre="Messages des paramètres à l'ouverture" messages={MESSAGES_PARAMETRES} />
        </Carte>
        <Carte id="validation" aria-labelledby="t-validation">
          <CarteEnTete>
            <CarteTitre id="t-validation">Validation de la saisie en masse</CarteTitre>
          </CarteEnTete>
          <p>
            « Valider la saisie » termine la saisie en masse des collectes. Les feux ci-dessus se recalculent avec « Actualiser » ; « Déverrouiller les erreurs bloquantes » lève les feux
            rouges et recalcule l'état des contrôles.
          </p>
        </Carte>
      </Pile>
      <CartePied>
        <Espace />
        <Bouton variante="principal" aria-describedby="t-validation" onClick={valider}>
          <Icone nom="check" />
          Valider la saisie
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
