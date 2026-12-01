// Écran converti du prototype (page Saisie de texte) : balisage du prototype validé, à brancher.
import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer, navigate, useValeursDialogue } from '../../../shared/router';
import { Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Champ, GrilleFormulaire, Icone, Libelle, ZoneTexte } from '../../../shared/ds';
import { EnTetePage, FilArianePage } from '../../../shared/ui';
import { couleurAAfficher, deverrouillerTous, lireGestionFeux, type GestionFeux } from '../model/feux';
import './saisie-de-texte.css';

/**
 * Écran d'origine Saisie de texte (« Saisie de texte »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function SaisieDeTexte() {
  // MaFenêtre(sNum_Texte) : "1" = texte d'entête, sinon texte de pied ; le texte de départ vient de
  // l'appelant (Gestion_Factures.sTexte_Entete / sTexte_Pied), transmis dans les valeurs d'ouverture.
  const valeursOuverture = useValeursDialogue();
  const numTexte = typeof valeursOuverture.sNum_Texte === 'string' ? valeursOuverture.sNum_Texte : '';
  const texteInitial = typeof valeursOuverture.texte === 'string' ? valeursOuverture.texte : '';
  const [values, setValues] = useState<Record<string, string>>({ Sai_Texte: texteInitial });
  const [message, setMessage] = useState('');
  // Objet des feux de l'écran (maGestionFeux, déclaré vide par le modèle de l'écran ; Importer_Gestion
  // reprend celui d'un appelant). Aucun appelant ne le transmet aujourd'hui : il part vide.
  const [gestionFeux, setGestionFeux] = useState<GestionFeux>(() => lireGestionFeux(valeursOuverture.gestionFeux));
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API ; une lecture en échec affiche le message de l'API.
  // À reprendre : exploitation des lignes lues (paramètres de l'écran), hors de la correction en cours.
  const [, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function valider() {
    // BtnOK.Clic : RAD_VALIDE() puis ferme(MaFenêtre). RAD_VALIDE recopie Champ de saisie dans
    // Gestion_Factures.sTexte_Entete (sNum_Texte = "1") ou sTexte_Pied (sinon) : ici, le texte et son
    // numéro sont rendus à l'appelant, qui les range (écran de sélection d'impression, autre lot).
    fermer({ sNum_Texte: numTexte, texte: values["Sai_Texte"] ?? '' });
  }

  async function fermerAction() {
    // Fermer.Clic : ferme(MaFenêtre, faux) — rien n'est rendu à l'appelant.
    fermer(false);
  }

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  function actualiser() {
    // Actualiser.Clic : Actualiser_Feux(vrai) → controles_champs(), dont le corps est vide pour
    // cet écran (docs/origine/fen_saisie_texte.md l. 124-125) : aucun contrôle, les feux restent inchangés.
    // L'origine ne rallume pas les feux ici (pas d'appel à Gerer_Allumage_Feux).
    setMessage('');
  }

  function deverrouillerLesErreursBloquantes() {
    // Déverrouiller les erreurs bloquantes.Clic (docs/origine/fen_saisie_texte.md l. 816-826) :
    // maGestionFeux:Debloquer_TousFeuxRouge() puis Gerer_Allumage_Feux() — les feux affichés sont
    // recalculés à partir de l'objet des feux (couleurAAfficher, au rendu).
    setGestionFeux((courante) => deverrouillerTous(courante));
    setMessage('');
  }

  // Gerer_Allumage_Feux (docs/origine/fen_saisie_texte.md l. 269-300) : un seul feu allumé, d'après
  // maGestionFeux:Donne_CouleurAAfficher() — 0 et 1000 vert, 1 orange, 2 rouge fixe, -2 rouge clignotant.
  // À reprendre : Grise_Degrise_Champ(Détail des messages, nCodeCouleur = 1000) et
  // Degrise_Grise_Champ(Déverrouiller les erreurs bloquantes, Presence_Deverouillables()) (l. 276 et 299) : l'écran ne reçoit
  // aucun message (controles_champs vide), les deux actions seraient donc toujours grisées, ce qui
  // empêcherait leurs scénarios « cas nominal » ; l'équipe décide. Animation du rouge clignotant et
  // maGestionFeux:GererEtatsChampsSelonCouleur() (l. 300) : code de l'objet des feux absent des documents.
  const couleur = couleurAAfficher(gestionFeux);
  const feuVert = couleur === 0 || couleur === 1000;
  const feuOrange = couleur === 1;
  const feuRouge = couleur === 2 || couleur === -2;

  return (
    <>
      {/* Fil d'Ariane, titre et introduction de la maquette (docs/maquettes/fen_saisie_texte.html). */}
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Saisie de texte' }]} />
      <EnTetePage titre="Saisie de texte" sousTitre="Saisir un texte libre, repris par l'écran qui l'a demandé une fois validé." />
      <div className="stack" id="ecran" data-page="saisie-de-texte">
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">
              État des contrôles
            </CarteTitre>
            <CarteSousTitre>
              Feux des règles métier de la saisie
            </CarteSousTitre>
          </CarteEnTete>
          <div className="row">
            {/* Feux Image_Rouge, Image_Orange, Image_Vert : un seul est allumé (Gerer_Allumage_Feux). */}
            {feuRouge ? (
              <Badge ton="danger">
                <span className="dot"></span>
                {""}
                Erreur bloquante
              </Badge>
            ) : (
              <Badge>
                Pas d'erreur bloquante
              </Badge>
            )}
            {feuOrange ? (
              <Badge ton="alerte">
                <span className="dot"></span>
                {""}
                Alerte à vérifier
              </Badge>
            ) : (
              <Badge>
                Pas d'alerte
              </Badge>
            )}
            {feuVert ? (
              <Badge ton="succes">
                <span className="dot"></span>
                {""}
                Conforme
              </Badge>
            ) : (
              <Badge>
                Pas encore conforme
              </Badge>
            )}
            <span className="spacer"></span>
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles" onClick={() => void btnDetail()}>
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            {/* « Plus d'actions » reste déplié : l'action de l'origine (bouton de la barre des feux) doit
                rester joignable sans ouvrir de menu ; la liste s'affiche dans la ligne (saisie-de-texte.css). */}
            <details className="menu" open>
              <summary className="btn btn--ghost btn--small" onClick={(event) => event.preventDefault()}>
                Plus d'actions
              </summary>
              <div className="menu__list">
                {/* Lien du prototype validé (docs/maquettes/fen_saisie_texte.html, `a.btn`) : il reste un lien,
                    rôle attendu par la recette ; l'action reste sur la page (pas de navigation). */}
                <a className="btn" href="#/saisie-de-texte" aria-describedby="t-controles" onClick={(event) => { event.preventDefault(); deverrouillerLesErreursBloquantes(); }}>
                  <Icone nom="lock" />
                  Déverrouiller les erreurs bloquantes
                </a>
              </div>
            </details>
          </div>
        </Carte>
        <Carte id="saisie" aria-labelledby="t-saisie">
          <CarteEnTete>
            <CarteTitre id="t-saisie">
              Texte
            </CarteTitre>
          </CarteEnTete>
          <GrilleFormulaire>
            <Champ pleineLargeur>
              <Libelle htmlFor="st-texte">
                Champ de saisie
              </Libelle>
              <ZoneTexte id="st-texte" rows={6} value={values["Sai_Texte"] ?? ''} onChange={(event) => change("Sai_Texte", event.target.value)} />
            </Champ>
          </GrilleFormulaire>
          <details className="fold">
            <summary>
              Messages des paramètres à l'ouverture
            </summary>
            <div className="fold__body">
              <ul className="list">
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      La famille doit être comprise entre 0 et 50 caractères
                    </strong>
                    <small>
                      Ouverture · famille du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      La clé doit être comprise entre 0 et 50 caractères
                    </strong>
                    <small>
                      Ouverture · clé du paramètre vide ou de plus de 50 caractères (le message peut être précédé de « Famille : [famille] Clé : [clé] »)
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide
                    </strong>
                    <small>
                      Ouverture · paramètre inconnu des définitions
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Famille : [famille] Clé : [clé] Valeur : [valeur] — La valeur doit être comprise entre 0 et 255 caractères
                    </strong>
                    <small>
                      Ouverture · valeur du paramètre de plus de 255 caractères
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] doit être un booléen (0,1)
                    </strong>
                    <small>
                      Ouverture · paramètre booléen d'une autre valeur que 0 ou 1
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] doit être numérique
                    </strong>
                    <small>
                      Ouverture · paramètre numérique non numérique
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]
                    </strong>
                    <small>
                      Ouverture · trop de décimales
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] a comme borne minimum : [borne minimum]
                    </strong>
                    <small>
                      Ouverture · valeur numérique ou date sous la borne minimum
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] a comme borne maximum : [borne maximum]
                    </strong>
                    <small>
                      Ouverture · valeur numérique ou date au-dessus de la borne maximum
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="danger">
                    Erreur
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Le paramètre [titre] doit être une date
                    </strong>
                    <small>
                      Ouverture · paramètre date dont la valeur n'est pas une date
                    </small>
                  </span>
                </li>
              </ul>
            </div>
          </details>
        </Carte>
        {message && <p className="message">{message}</p>}
        {/* Boutons du modèle Modele_Traitement_Mere (BtnOK, Btn_Fermer_Plan1), dans la zone de l'écran. */}
        <CartePied>
          <span className="spacer"></span>
          <Bouton variante="principal" onClick={() => void valider()}>
            <Icone nom="check" />
            Valider
          </Bouton>
          <Bouton onClick={() => void fermerAction()}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
      </div>
    </>
  );
}
