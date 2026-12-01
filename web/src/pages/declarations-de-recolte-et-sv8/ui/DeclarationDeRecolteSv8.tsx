// Écran construit sur sa maquette (docs/maquettes/table_declaration_recolte_sv8_saisie_masse.html) : mêmes blocs et classes, branché.
import { Avis, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Espace, FilAriane, Icone, Ligne, MenuDeroulant, Pile, Point } from '../../../shared/ds';
import { useState } from 'react';
import { fermer, ouvrir } from '../../../shared/router';
import { MessagesEcran, type MessageDocumente } from '../../../shared/ui';
import { couleurFeu, type ElementFeuEcran } from '../model/apurement';
import './declarations-de-recolte-et-sv8.css';

/**
 * Déclaration de récolte / SV8, saisie en masse (page `#/declaration-de-recolte-sv8`, lot L10), fenêtre d'origine sur
 * le modèle Modele_Traitement_Mere (docs/origine/table_declaration_recolte_sv8_saisie_masse.md).
 *
 * D'après l'origine : RAD_VALIDE (« Valider », l. 104) et controles_champs (appelé par Actualiser_Feux, l. 129) sont
 * vides : aucun feu ne s'allume, l'état des contrôles reste conforme ; « Actualiser » et « Déverrouiller les erreurs
 * bloquantes » recalculent ces feux sans effet visible, et « Valider la saisie » n'ajoute aucun traitement.
 * « Fermer » : ferme(MaFenêtre, faux) (l. 584).
 * Les feux sont branchés (Gerer_Allumage_Feux, l. 288-319) sur la liste d'éléments, vide faute de contrôle ; « Détail des
 * messages » ouvre le dialogue Détail des messages (maGestionFeux:AfficheDetail) et reprend les clés débloquées.
 *
 * À reprendre :
 * - Grisage de « Détail » (Grise_Degrise_Champ(Détail des messages, nCodeCouleur = 1000)) : sens non établi.
 * - Grisage de « Déverrouiller » (Presence_Deverouillables) : non grisé, d'après DECISIONS.md (menu « Plus d'actions » ouvert).
 * - Texte de l'avis sur feu rouge ou orange : maquette seulement, aucun contrôle à l'origine.
 * - La grille de saisie de l'écran d'origine est la fenêtre interne ZI_DR_SV8 (champ FI_DR, l. 520), chargée à
 *   l'ouverture par CHARGE_DR_SV8(0, campagne en cours, Faux) (l. 21) : c'est la page `#/zi-dr-sv8` d'un autre lot ;
 *   une page ne peut pas en importer une autre, son intégration ici relève du cadre.
 * - Contrôles des paramètres lus à l'ouverture ([COM-R3], [COM-R4], [COM-R5], [COM-R7]) : procédures du socle.
 */

/** Messages d'origine des paramètres lus à l'ouverture (docs/specs/table_declaration_recolte_sv8_saisie_masse.md). */
const MESSAGES_PARAMETRES: MessageDocumente[] = [
  { nature: 'Erreur', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · famille du paramètre vide ou de plus de 50 caractères' },
  { nature: 'Erreur', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · clé du paramètre vide ou de plus de 50 caractères' },
  { nature: 'Erreur', texte: 'La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur du paramètre de plus de 255 caractères' },
  { nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu des définitions' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être un booléen (0,1)', contexte: "Ouverture · paramètre booléen d'une autre valeur que 0 ou 1" },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être numérique', contexte: "Ouverture · paramètre numérique dont la valeur n'est pas un nombre" },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', contexte: 'Ouverture · trop de décimales' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', contexte: 'Ouverture · valeur sous la borne minimum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', contexte: 'Ouverture · valeur au-dessus de la borne maximum' },
  { nature: 'Erreur', texte: 'Le paramètre [titre] doit être une date', contexte: "Ouverture · paramètre date dont la valeur n'est pas une date" },
];

export default function DeclarationDeRecolteSv8() {
  // Aucun contrôle défini à l'origine (controles_champs vide, l. 129) : la liste reste vide.
  const [elements] = useState<ElementFeuEcran[]>([]);
  const [clesDebloquees, setClesDebloquees] = useState<string[]>([]);
  const couleur = couleurFeu(elements.map((element) => ({ ...element, debloquee: element.deblocable && clesDebloquees.includes(element.cle) })));

  /** Détail (maGestionFeux:AfficheDetail) : le dialogue rend les clés débloquées. */
  function detail() {
    ouvrir('detail-des-messages', { gestionFeux: { elements, clesDebloquees }, bValiderAnnule: false, sTitreFenetre: 'Déclaration de récolte / SV8' }, (resultat) => {
      const retour = resultat as { gestionFeux?: { clesDebloquees?: string[] } } | undefined;
      if (retour?.gestionFeux?.clesDebloquees) setClesDebloquees(retour.gestionFeux.clesDebloquees);
    });
  }

  /** Actualiser (Actualiser_Feux → controles_champs) : procédure vide à l'origine, aucun feu à recalculer. */
  function actualiser() {
    // Aucun contrôle défini à l'origine (controles_champs vide, l. 129) : l'état reste conforme.
  }

  /** Déverrouiller (Debloquer_TousFeuxRouge, Gerer_Allumage_Feux) : lève les éléments déblocables. */
  function deverrouiller() {
    setClesDebloquees(elements.filter((element) => element.deblocable).map((element) => element.cle));
  }

  /** Valider (RAD_VALIDE) : procédure vide à l'origine. */
  function valider() {
    // RAD_VALIDE ne contient aucun traitement (l. 104).
  }

  return (
    <div data-page="declaration-de-recolte-sv8">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/liste-des-declarations-de-recoltes">Liste des déclarations de récoltes</a>
        <span aria-current="page">Déclaration de récolte / SV8</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Déclaration de récolte / SV8 · saisie en masse</h1>
          <p className="page-subtitle">Déclarations de récolte et SV8 des apporteurs : contrôle des règles métier puis validation de la saisie en masse.</p>
        </div>
      </div>
      <Pile data-page="declaration-de-recolte-sv8">
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de la saisie en masse</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            {couleur === 'rouge' ? (
              <Badge ton="danger">
                <Point />
                Erreur bloquante
              </Badge>
            ) : (
              <Badge>Pas d'erreur bloquante</Badge>
            )}
            {couleur === 'orange' ? (
              <Badge ton="alerte">
                <Point />
                Alerte à vérifier
              </Badge>
            ) : (
              <Badge>Pas d'alerte</Badge>
            )}
            {couleur === 'vert' ? (
              <Badge ton="succes">
                <Point />
                Conforme
              </Badge>
            ) : (
              <Badge>Non validé</Badge>
            )}
            <Espace />
            <a
              className="btn btn--ghost btn--small"
              href="#/detail-des-messages"
              aria-describedby="t-controles"
              onClick={(event) => {
                event.preventDefault();
                detail();
              }}
            >
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" className="dr-menu" open>
              <a
                className="btn"
               
                href="#/declaration-de-recolte-sv8"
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
          {couleur === 'vert' && (
            <Avis ton="succes" role="status">
              <Icone nom="check" />
              <div>
                <strong>Conforme</strong>Aucune règle métier n'est en alerte sur la saisie.
              </div>
            </Avis>
          )}
          <MessagesEcran titre="Messages des paramètres à l'ouverture" messages={MESSAGES_PARAMETRES} />
        </Carte>
        <Carte id="validation" aria-labelledby="t-validation">
          <CarteEnTete>
            <CarteTitre id="t-validation">Validation de la saisie en masse</CarteTitre>
          </CarteEnTete>
          <p>
            « Valider la saisie » termine la saisie en masse des déclarations de récolte et SV8. Les feux ci-dessus se recalculent avec « Actualiser » ; « Déverrouiller les erreurs
            bloquantes » lève les feux rouges et recalcule l'état des contrôles.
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
