// Écran construit d'après sa maquette (docs/maquettes/fen_recalcul_stocks.html, page proposée par l'IA) et branché.
import { useEffect, useState, type MouseEvent } from 'react';
import { sysParamsValeursGateway, type InventaireRecalcul } from '../../../entities/sys-params-valeurs';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import {
  Aide,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Champ,
  Choix,
  ElementListe,
  Espace,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  Liste,
  ListeElements,
  Pile,
  Point,
  Repli,
} from '../../../shared/ds';
import { EnTetePage, FilArianePage, Message, QuestionOuiNon } from '../../../shared/ui';
import { FEUX_VIDES, deverrouillerTous, feuAllume, lireGestionFeux, type GestionFeux } from '../model/feux';

/**
 * Écran d'origine Recalcul des stocks (« Recalcul des stocks »), lot L16 — Stocks et cuverie.
 *
 * Choix du point de départ du recalcul (première opération ou inventaire), confirmation, puis fermeture en rendant
 * le point de départ retenu (`ferme(MaFenêtre, vrai)`, identifiant de l'inventaire ou 0). La validation passe par
 * le port de l'entité (`validerRecalcul`, CONTRAT-LOT.md, POST /api/recalcul_stocks/valider).
 *
 * À reprendre :
 * - le recalcul lui-même : l'écran qui ouvre cette page et l'usage qu'il fait du point de départ rendu ne sont pas
 *   dans les documents (« Aucune ouverture trouvée », docs/specs/fen_recalcul_stocks.md l. 18) ; le traitement
 *   `POST /api/stocks_produits/recalculer` attend une date, pas un inventaire (CONTRAT-LOT.md l. 64-66) ;
 * - contrôles des paramètres à l'ouverture : ils viennent de la lecture et de l'écriture d'un paramètre du socle
 *   ([COM-R127] et suivantes), appelées par la loupe d'affichage du poste (`EcrChargeModeLoupe`) ; le serveur les
 *   applique (CONTRAT-LOT.md l. 68-76), la page n'en garde que la documentation (repli de la carte des contrôles).
 */

type Periode = '1' | '2';

const LIBELLES_PERIODE: Record<Periode, string> = {
  // Libellés du prototype (maquette) : l'origine ne lit que les valeurs 1 et 2 du sélecteur.
  '1': "L'origine des stocks",
  '2': 'Un inventaire',
};

function texteErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Origine : `ComboOuvre(Inventaire de départ)` puis `RepriseSaisie(Inventaire de départ)` : le focus revient sur la liste. */
function reprendreSurInventaire(): void {
  document.getElementById('rec-inventaire')?.focus();
}

function FeuxControles({ gestionFeux }: Readonly<{ gestionFeux: GestionFeux }>) {
  // Gerer_Allumage_Feux : un seul feu allumé, d'après Donne_CouleurAAfficher (0 et 1000 vert, 1 orange, 2 et -2 rouge).
  const feu = feuAllume(gestionFeux);
  return (
    <>
      {feu === 'rouge' ? (
        <Badge ton="danger">
          <Point />
          Erreur bloquante
        </Badge>
      ) : (
        <Badge>
          Pas d'erreur bloquante
        </Badge>
      )}
      {feu === 'orange' ? (
        <Badge ton="alerte">
          <Point />
          Alerte à vérifier
        </Badge>
      ) : (
        <Badge>
          Pas d'alerte
        </Badge>
      )}
      {feu === 'vert' ? (
        <Badge ton="succes">
          <Point />
          Conforme
        </Badge>
      ) : (
        <Badge>
          Pas encore conforme
        </Badge>
      )}
    </>
  );
}

/** Une ligne de documentation des messages (repli de la maquette). */
function LigneMessage({ ton, nature, titre, detail }: Readonly<{ ton: 'danger' | 'info' | 'alerte'; nature: string; titre: string; detail: string }>) {
  return (
    <ElementListe>
      <Badge ton={ton}>
        {nature}
      </Badge>
      <span className="list__main">
        <strong>
          {titre}
        </strong>
        <small>
          {detail}
        </small>
      </span>
    </ElementListe>
  );
}

const PRECEDE = " (le message peut être précédé de « Famille : [famille] Clé : [clé] »)";

/** Messages des paramètres à l'ouverture (docs/specs/fen_recalcul_stocks.md l. 43-64), tels que la maquette les présente. */
const MESSAGES_PARAMETRES: Array<[string, string]> = [
  ['La famille doit être comprise entre 0 et 50 caractères', `Ouverture · famille du paramètre vide ou de plus de 50 caractères${PRECEDE}`],
  ['La clé doit être comprise entre 0 et 50 caractères', `Ouverture · clé du paramètre vide ou de plus de 50 caractères${PRECEDE}`],
  ['Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères', 'Ouverture · valeur du paramètre de plus de 255 caractères'],
  ["Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", 'Ouverture · paramètre inconnu des définitions'],
  ['Le paramètre [titre] doit être un booléen (0,1)', "Ouverture · paramètre booléen d'une autre valeur que 0 ou 1"],
  ['Le paramètre [titre] doit être numérique', "Ouverture · paramètre numérique dont la valeur n'est pas un nombre"],
  ['Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', 'Ouverture · paramètre numérique avec trop de décimales'],
  ['Le paramètre [titre] a comme borne minimum : [borne minimum]', 'Ouverture · valeur numérique ou date sous la borne minimum'],
  ['Le paramètre [titre] a comme borne maximum : [borne maximum]', 'Ouverture · valeur numérique ou date au-dessus de la borne maximum'],
  ['Le paramètre [titre] doit être une date', "Ouverture · paramètre date dont la valeur n'est pas une date"],
];

export default function RecalculDesStocks() {
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  // Origine (déclarations globales) : Sel_Periode = 1 à l'ouverture.
  const [periode, setPeriode] = useState<Periode>('1');
  // Inventaire de départ..ValeurMémorisée : identifiant de l'inventaire choisi ('' : aucun).
  const [inventaire, setInventaire] = useState('');
  const [inventaires, setInventaires] = useState<InventaireRecalcul[]>([]);
  // maGestionFeux : objet des feux de la page ; controles_champs est vide à l'origine, il part donc vide.
  const [gestionFeux, setGestionFeux] = useState<GestionFeux>(FEUX_VIDES);
  const [message, setMessage] = useState('');
  const [tonMessage, setTonMessage] = useState<'info' | 'erreur'>('info');
  const [question, setQuestion] = useState<string | null>(null);

  useEffect(() => {
    // Origine : combos.Charge_Combo_Sur_Table(Inventaire de départ, OPERATIONS_ENTETES…) filtré sur les inventaires.
    sysParamsValeurs
      .inventairesRecalcul()
      .then(setInventaires)
      .catch((cause: unknown) => {
        setTonMessage('erreur');
        setMessage(texteErreur(cause));
      });
  }, []);

  function choisirPeriode(valeur: Periode) {
    // Sel_Periode « À chaque modification » : la liste des inventaires n'est visible que pour la valeur 2 ; si aucun
    // inventaire n'est choisi, le focus va sur la liste (autoFocus de la liste à son affichage).
    setPeriode(valeur);
  }

  async function demander(confirme: boolean) {
    try {
      const resultat = await sysParamsValeurs.validerRecalcul({
        periode: periode === '2' ? 2 : 1,
        idInventaire: periode === '2' && inventaire ? Number(inventaire) : undefined,
        confirme,
      });
      if (resultat.statut === 'confirmation_requise') {
        // [STO-R17] question posée (« Oui » : recalculer les stocks ; « Non » : rien), rappelée dans le message.
        setQuestion(resultat.question);
        setTonMessage('info');
        setMessage(resultat.question);
        return;
      }
      // Origine : ferme(MaFenêtre, vrai), nIDOPERATIONS_ENTETES = 0 (première opération) ou l'inventaire choisi.
      fermer({ valide: true, IDOPERATIONS_ENTETES: resultat.IDOPERATIONS_ENTETES });
    } catch (cause) {
      setTonMessage('erreur');
      setMessage(texteErreur(cause));
      if (periode === '2') reprendreSurInventaire();
    }
  }

  async function valider() {
    setMessage('');
    // [STO-R16] si « Un inventaire » est choisi sans inventaire (valeur mémorisée < 1), le traitement est interrompu :
    // contrôle du serveur (400, message affiché tel quel), puis reprise de la saisie sur la liste des inventaires.
    // [STO-R17] « Confirmez-vous le recalcul des stocks depuis : [période] » : question rendue par le serveur (409).
    await demander(false);
  }

  function confirmer() {
    setQuestion(null);
    setMessage('');
    void demander(true);
  }

  function abandonner() {
    // [STO-R17] « Annuler » : CAS 2 → retour, rien n'est fait.
    setQuestion(null);
    setMessage('');
  }

  function fermerAction() {
    // Fermer : ferme(MaFenêtre, faux) — rien n'est appelé ni rendu.
    fermer(false);
  }

  function detailDesMessages(event: MouseEvent<HTMLAnchorElement>) {
    // maGestionFeux:AfficheDetail ouvre le détail des messages avec l'objet des feux, puis Gerer_Allumage_Feux
    // (feux recalculés au rendu d'après l'objet rendu). Déduction : sans validation/annulation (bValiderAnnule faux),
    // titre de la page appelante.
    event.preventDefault();
    ouvrir('detail-des-messages', { gestionFeux, bValiderAnnule: false, sTitreFenetre: 'Recalcul des stocks' }, (retour) => {
      if (typeof retour === 'object' && retour !== null && 'gestionFeux' in retour) {
        setGestionFeux(lireGestionFeux((retour as { gestionFeux: unknown }).gestionFeux));
      }
    });
  }

  function actualiser() {
    // Actualiser_Feux → controles_champs(), vide à l'origine (docs/origine/fen_recalcul_stocks.md l. 154) :
    // aucun contrôle, les feux restent inchangés.
    setMessage('');
  }

  function deverrouillerLesErreursBloquantes(event: MouseEvent<HTMLAnchorElement>) {
    // maGestionFeux:Debloquer_TousFeuxRouge() puis Gerer_Allumage_Feux() (feux recalculés au rendu).
    event.preventDefault();
    setGestionFeux((courante) => deverrouillerTous(courante));
    setMessage('');
  }

  // À reprendre : Grise_Degrise_Champ(Détail des messages, couleur = 1000) et Degrise_Grise_Champ(Déverrouiller les
  // erreurs bloquantes, Presence_Deverouillables) (Gerer_Allumage_Feux, l. 320 et 343) : la page n'a aucun message
  // (controles_champs vide), les deux actions seraient toujours grisées ; même choix que les pages du socle
  // (DECISIONS.md, « Plus d'actions » toujours ouvert). Rouge clignotant et GererEtatsChampsSelonCouleur : code de
  // l'objet des feux absent des documents.

  return (
    <div data-page="recalcul-des-stocks">
      <FilArianePage
        etapes={[
          { libelle: 'Accueil', route: 'ecran-principal' },
          { libelle: 'Liste des stocks de produit', route: 'liste-des-stocks-de-produit' },
          { libelle: 'Recalcul des stocks' },
        ]}
      />
      <EnTetePage
        titre="Recalcul des stocks"
        sousTitre="Recalculer les stocks de produit à partir des opérations de cave, depuis l'origine ou depuis un inventaire."
      />
      <Pile>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">
              État des contrôles
            </CarteTitre>
            <CarteSousTitre>
              Feux des règles métier avant le recalcul
            </CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            <FeuxControles gestionFeux={gestionFeux} />
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/recalcul-des-stocks" aria-describedby="t-controles" onClick={detailDesMessages}>
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            {/* « Plus d'actions » reste ouvert (DECISIONS.md, décisions du socle sur ce menu) : l'action de l'origine,
                bouton direct de la barre des feux, reste joignable sans ouvrir le menu. */}
            <details className="menu" open>
              <summary className="btn btn--ghost btn--small" onClick={(event) => event.preventDefault()}>
                Plus d'actions
              </summary>
              <div className="menu__list">
                <a className="btn" href="#/recalcul-des-stocks" aria-describedby="t-controles" onClick={deverrouillerLesErreursBloquantes}>
                  <Icone nom="lock" />
                  Déverrouiller les erreurs bloquantes
                </a>
              </div>
            </details>
          </Ligne>
          <Repli titre="Messages des paramètres à l'ouverture">
            <ListeElements>
              {MESSAGES_PARAMETRES.map(([titre, detail]) => (
                <LigneMessage key={titre} ton="danger" nature="Erreur" titre={titre} detail={detail} />
              ))}
            </ListeElements>
          </Repli>
        </Carte>
        <Carte id="periode" aria-labelledby="t-periode">
          <CarteEnTete>
            <CarteTitre id="t-periode">
              Période du recalcul
            </CarteTitre>
          </CarteEnTete>
          <Aide>
            Les champs marqués * sont obligatoires.
          </Aide>
          <GrilleFormulaire>
            <fieldset className="field">
              <legend className="label required">
                Recalculer les stocks depuis
              </legend>
              {(['1', '2'] as const).map((valeur) => (
                <Libelle className="check" key={valeur}>
                  <Choix name="rec-periode" value={valeur} checked={periode === valeur} onChange={() => choisirPeriode(valeur)} />
                  {" "}
                  {LIBELLES_PERIODE[valeur]}
                </Libelle>
              ))}
            </fieldset>
            {periode === '2' && (
              <Champ>
                <Libelle htmlFor="rec-inventaire">
                  Inventaire de départ
                </Libelle>
                {/* autoFocus : à l'origine, la liste s'ouvre et prend la saisie quand « Un inventaire » est choisi. */}
                <Liste id="rec-inventaire" autoFocus aria-describedby="rec-inventaire-aide" value={inventaire} onChange={(event) => setInventaire(event.target.value)}>
                  <option value="">
                    Choisir un inventaire
                  </option>
                  {inventaires.map((ligne) => (
                    <option key={ligne.IDOPERATIONS_ENTETES} value={String(ligne.IDOPERATIONS_ENTETES)}>
                      {ligne.LIBELLE_OPERATION}
                    </option>
                  ))}
                </Liste>
                <Aide id="rec-inventaire-aide">
                  Obligatoire pour un recalcul depuis un inventaire : sans inventaire choisi, le recalcul ne se lance pas.
                </Aide>
              </Champ>
            )}
          </GrilleFormulaire>
          <Repli titre="Messages du recalcul">
            <ListeElements>
              <LigneMessage
                ton="info"
                nature="Question"
                titre="Confirmez-vous le recalcul des stocks depuis : [période choisie] ?"
                detail="Valider le recalcul · avant de lancer le recalcul ; « Non » l'abandonne"
              />
              <LigneMessage
                ton="alerte"
                nature="Contrôle"
                titre="Pas de message : le recalcul n'est pas lancé"
                detail="Valider le recalcul · période « Un inventaire » sans inventaire choisi"
              />
            </ListeElements>
          </Repli>
        </Carte>
      </Pile>
      <CartePied>
        <Espace />
        <Bouton variante="principal" aria-describedby="t-periode" onClick={() => void valider()}>
          <Icone nom="check" />
          Valider le recalcul
        </Bouton>
        <Bouton onClick={fermerAction}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      <Message texte={message} ton={tonMessage} />
      {question && <QuestionOuiNon question={question} onOui={confirmer} onNon={abandonner} />}
    </div>
  );
}
