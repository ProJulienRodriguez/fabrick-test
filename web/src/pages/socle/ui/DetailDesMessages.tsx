// Écran converti du prototype (page Détail des messages) : balisage du prototype validé, branché sur l'objet des feux.
import { useState, type KeyboardEvent } from 'react';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Avis, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Icone, Libelle, PuceFiltre, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import './detail-des-messages.css';
import { EnTetePage, FilArianePage } from '../../../shared/ui';
import {
  controleFeuxSilencieux,
  couleurAAfficher,
  deverrouiller,
  deverrouillerTous as deverrouillerTousFeux,
  feuDeLigne,
  hierarchiser,
  lireGestionFeux,
  peutDeverrouiller,
  peutVerrouiller,
  verrouiller,
  verrouillerTous as verrouillerTousFeux,
  type ElementFeu,
  type Feu,
  type GestionFeux,
} from '../model/feux';

/** Clé de la ligne sélectionnée après remplissage : remplir_TableMessage sélectionne la dernière ligne (TableSelectPlus(TableMessages, nLigne)). */
function derniereCle(gestion: GestionFeux): string {
  const derniere = gestion.elements[gestion.elements.length - 1];
  return derniere ? derniere.cle : '';
}

function BadgeFeu({ feu }: Readonly<{ feu: Feu }>) {
  if (feu === 'rouge') {
    return (
      <Badge ton="danger">
        <span className="dot"></span>
        {""}
        Erreur bloquante
      </Badge>
    );
  }
  if (feu === 'orange') {
    return (
      <Badge ton="alerte">
        <span className="dot"></span>
        {""}
        Alerte
      </Badge>
    );
  }
  return (
    <Badge ton="succes">
      <span className="dot"></span>
      {""}
      Conforme
    </Badge>
  );
}

function BadgeVerrou({ element }: Readonly<{ element: ElementFeu }>) {
  if (peutDeverrouiller(element)) {
    return (
      <Badge>
        <Icone nom="lock" />
        Verrouillée
      </Badge>
    );
  }
  if (peutVerrouiller(element)) {
    return (
      <Badge>
        Déverrouillée
      </Badge>
    );
  }
  return (
    <Badge>
      Sans verrou
    </Badge>
  );
}

function Interrupteur({ actif, libelle }: Readonly<{ actif: boolean; libelle: string }>) {
  return (
    <Libelle className="check">
      <Case className={actif ? 'switch' : 'switch switch--off'} aria-label={libelle} checked={actif} readOnly />
      {actif ? 'Oui' : 'Non'}
    </Libelle>
  );
}

/**
 * Écran d'origine Détail des messages (« Détail des messages »), lot L0 — Socle.
 * Paramètres d'ouverture de l'origine (maGestionFeux, bValiderAnnule, sTitreFenetre) lus dans les valeurs
 * transmises par l'appelant ; page ouverte sans appelant : objet des feux vide.
 * Rien n'est enregistré : l'origine ne modifie que l'objet des feux en mémoire.
 */
export default function DetailDesMessages() {
  const valeursOuverture = useValeursDialogue();
  const validerAnnule = valeursOuverture.bValiderAnnule === true;
  const titreFenetre = typeof valeursOuverture.sTitreFenetre === 'string' ? valeursOuverture.sTitreFenetre : '';
  // Fin d'initialisation : remplir_TableMessage() avec bTrier = vrai → HierarchiserElements, à l'ouverture seulement.
  const [gestionFeux, setGestionFeux] = useState<GestionFeux>(() => hierarchiser(lireGestionFeux(valeursOuverture.gestionFeux)));
  const [cleSelectionnee, setCleSelectionnee] = useState<string>(() => derniereCle(gestionFeux));
  const [message] = useState('');

  // Les quatre actions : maGestionFeux:<méthode>(…) puis remplir_TableMessage(sCle, faux) — sans nouveau tri,
  // sans question ni navigation (DECISIONS.md, « Verrouiller tous » / « Déverrouiller tous », option (a)).
  function appliquer(modifier: (courante: GestionFeux) => GestionFeux) {
    const suivante = modifier(gestionFeux);
    setGestionFeux(suivante);
    setCleSelectionnee(derniereCle(suivante));
  }

  function btnDeVerouiller() {
    // Déverrouiller.Clic : sCle = TableMessages.Col_Cle ; maGestionFeux:DeVerouiller(sCle) ; remplir_TableMessage(sCle, faux).
    const cle = cleSelectionnee;
    appliquer((courante) => deverrouiller(courante, cle));
  }

  function btnVerouiller() {
    // Verrouiller.Clic : sCle = TableMessages.Col_Cle ; maGestionFeux:Verouiller(sCle) ; remplir_TableMessage(sCle, faux).
    const cle = cleSelectionnee;
    appliquer((courante) => verrouiller(courante, cle));
  }

  function verrouillerTous() {
    // Verrouiller tous.Clic : maGestionFeux:VerouillerTous() ; remplir_TableMessage(sCle, faux).
    appliquer(verrouillerTousFeux);
  }

  function deverrouillerTous() {
    // Déverouiller_tous.Clic : maGestionFeux:Debloquer_TousFeuxRouge() ; remplir_TableMessage(sCle, faux).
    appliquer(deverrouillerTousFeux);
  }

  // Ferme(MaFenêtre, vrai | faux) : la valeur renvoyée et l'objet des feux (modifié par référence à l'origine)
  // sont rendus à l'appelant quand la page est ouverte en dialogue ; ouverte par navigation, rien n'est rendu.
  function valider() {
    fermer({ valide: true, gestionFeux });
  }

  function annuler() {
    fermer({ valide: false, gestionFeux });
  }

  function fermerAction() {
    // Fermer.Clic : ferme() — ValeurRenvoyée = faux (fin d'initialisation).
    fermer({ valide: false, gestionFeux });
  }

  function selectionnerAuClavier(event: KeyboardEvent<HTMLTableRowElement>, cle: string) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setCleSelectionnee(cle);
    }
  }

  const elements = gestionFeux.elements;
  const selection = elements.find((e) => e.cle === cleSelectionnee);
  // Boutons de ligne de l'origine (BTN_deVerouiller / Verrouiller, visibles selon la ligne) : ils agissent ici sur
  // la ligne sélectionnée et sont grisés quand elle ne les montrerait pas. Sans message, l'action reste sans effet,
  // comme à l'origine avec une clé vide.
  const deverrouillerGrise = selection !== undefined && !peutDeverrouiller(selection);
  const verrouillerGrise = selection !== undefined && !peutVerrouiller(selection);
  // remplir_TableMessage : si bValiderAnnule, Degrise_Grise_Champ(Valider, maGestionFeux:Controle_Feux(Vrai)).
  const validerGrise = validerAnnule && !controleFeuxSilencieux(gestionFeux);

  // Feux de l'ensemble : un seul allumé, d'après Donne_CouleurAAfficher (0 et 1000 vert, 1 orange, 2 et -2 rouge).
  const couleur = couleurAAfficher(gestionFeux);
  const feuRouge = couleur === 2 || couleur === -2;
  const feuOrange = couleur === 1;
  const feuVert = couleur === 0 || couleur === 1000;

  const feux = elements.map(feuDeLigne);
  const nbRouges = feux.filter((f) => f === 'rouge').length;
  const nbOranges = feux.filter((f) => f === 'orange').length;
  const nbVerts = feux.filter((f) => f === 'vert').length;
  const libelleNombre = elements.length > 1 ? `${elements.length} messages` : `${elements.length} message`;

  // À reprendre : visibilité de Valider / Annuler (bValiderAnnule) et de Fermer (pas bValiderAnnule), fin
  // d'initialisation de l'origine : hors de la correction demandée ; les trois boutons restent affichés.
  // À reprendre : « (cle : …) » ajouté au message en mode test (EnModeTest), sans équivalent dans l'application.

  return (
    <>
      {/* Fil d'Ariane, titre et introduction de la maquette (docs/maquettes/fen_detailfeux.html). */}
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Détail des messages' }]} />
      <EnTetePage titre={titreFenetre || 'Détail des messages'} sousTitre="Messages des règles métier de l'opération, avec leur niveau, et verrouillage ou déverrouillage des erreurs bloquantes." />
      <div className="stack" data-page="detail-des-messages">
        <Carte id="etat-controles" aria-labelledby="t-feux">
          <CarteEnTete>
            <CarteTitre id="t-feux">
              État des contrôles
            </CarteTitre>
            <CarteSousTitre>
              Feux des règles métier de l'opération
            </CarteSousTitre>
          </CarteEnTete>
          <div className="row">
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
          </div>
          {/* État vide : avis neutre (l'avis d'avertissement de la maquette est celui des alertes). */}
          {elements.length === 0 && (
            <Avis>
              <Icone nom="info" />
              <div>
                Aucun message
              </div>
            </Avis>
          )}
        </Carte>
        <Carte aria-labelledby="t-messages">
          <CarteEnTete>
            <CarteTitre id="t-messages">
              Messages
            </CarteTitre>
            <Badge>
              {libelleNombre}
            </Badge>
          </CarteEnTete>
          <div className="toolbar" role="search" aria-label="Rechercher et filtrer les messages">
            <Saisie className="search" type="search" id="msg-recherche" aria-label="Rechercher un message par clé ou texte" placeholder="Clé ou texte du message" />
            <div className="chips" role="group" aria-label="Filtrer par niveau">
              {/* À reprendre : recherche et filtre par niveau, absents de l'écran d'origine (prototype). */}
              <PuceFiltre actif>
                Tous
              </PuceFiltre>
              <PuceFiltre actif={false}>
                Erreurs bloquantes
              </PuceFiltre>
              <PuceFiltre actif={false}>
                Alertes
              </PuceFiltre>
              <PuceFiltre actif={false}>
                Conformes
              </PuceFiltre>
            </div>
            <Bouton variante="fantome" taille="petit">
              <Icone nom="search" />
              Rechercher
            </Bouton>
          </div>
          <div className="toolbar">
            <Bouton taille="petit" aria-describedby={selection ? 'msg-selection' : undefined} disabled={deverrouillerGrise} onClick={btnDeVerouiller}>
              <Icone nom="lock" />
              Déverrouiller
            </Bouton>
            <Bouton taille="petit" aria-describedby={selection ? 'msg-selection' : undefined} disabled={verrouillerGrise} onClick={btnVerouiller}>
              <Icone nom="lock" />
              Verrouiller
            </Bouton>
            <span className="spacer"></span>
            <details className="menu">
              <summary className="btn btn--ghost btn--small">
                Plus d'actions
              </summary>
              <div className="menu__list">
                <Bouton onClick={deverrouillerTous}>
                  <Icone nom="lock" />
                  Déverrouiller tous
                </Bouton>
                <Bouton onClick={verrouillerTous}>
                  <Icone nom="lock" />
                  Verrouiller tous
                </Bouton>
              </div>
            </details>
          </div>
          <ZoneTableau>
            <Tableau>
              <caption>
                Messages des contrôles de l'opération, par niveau
              </caption>
              <thead>
                <tr>
                  <th scope="col">
                    Feu
                  </th>
                  <th scope="col">
                    Clé
                    <br />
                    <small>
                      Niveau
                    </small>
                  </th>
                  <th scope="col">
                    Message
                  </th>
                  <th scope="col">
                    Débloquable
                  </th>
                  <th scope="col">
                    Débloquée
                  </th>
                  <th scope="col">
                    Verrou
                  </th>
                </tr>
              </thead>
              <tbody>
                {elements.length === 0 && (
                  <tr>
                    <td colSpan={6} className="muted">
                      Aucun message
                    </td>
                  </tr>
                )}
                {elements.map((element, index) => {
                  const selectionnee = element.cle === cleSelectionnee;
                  return (
                    <tr
                      key={`${element.cle}-${index}`}
                      className={selectionnee ? 'is-selected' : undefined}
                      aria-selected={selectionnee}
                      tabIndex={0}
                      onClick={() => setCleSelectionnee(element.cle)}
                      onKeyDown={(event) => selectionnerAuClavier(event, element.cle)}
                    >
                      <td>
                        <BadgeFeu feu={feux[index]} />
                      </td>
                      <td>
                        <strong id={selectionnee ? 'msg-selection' : undefined}>
                          {element.cle}
                        </strong>
                        <br />
                        <small className="muted">
                          niveau
                          {" "}
                          <span>
                            {element.niveau}
                          </span>
                        </small>
                      </td>
                      <td>
                        {element.message}
                      </td>
                      <td>
                        <Interrupteur actif={element.deblocable} libelle={`Débloquable : ${element.cle}`} />
                      </td>
                      <td>
                        <Interrupteur actif={element.debloquee} libelle={`Débloquée : ${element.cle}`} />
                      </td>
                      <td>
                        <BadgeVerrou element={element} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <details className="fold">
            <summary>
              Messages du verrouillage
            </summary>
            <div className="fold__body">
              <ul className="list">
                <li className="list__item">
                  <Badge ton="info">
                    Question
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Il y a des avertissements. Valider ?
                    </strong>
                    <small>
                      Ouverture de l'écran, Déverrouiller, Verrouiller, Verrouiller tous, Déverrouiller tous · au moins une alerte (feu orange) et l'écran n'est pas en mode silencieux
                    </small>
                  </span>
                </li>
                <li className="list__item">
                  <Badge ton="info">
                    Compte rendu
                  </Badge>
                  <span className="list__main">
                    <strong>
                      Information affichée après le verrouillage ou le déverrouillage, puis liste des messages rechargée.
                    </strong>
                    <small>
                      Déverrouiller, Verrouiller, Verrouiller tous, Déverrouiller tous
                    </small>
                  </span>
                </li>
              </ul>
            </div>
          </details>
        </Carte>
        {message && <p className="message">{message}</p>}
        {/* Pied d'actions dans le repère de la page (la recette y cherche les boutons) : il n'est plus collé
            au bas de la fenêtre et ne recouvre plus les lignes ni les interrupteurs du tableau. */}
        <CartePied>
          {/* Compteurs de la maquette, calculés sur les messages reçus (feu de chaque ligne). */}
          <span className="muted">Erreurs bloquantes</span>
          <strong className="amount">{nbRouges}</strong>
          <span className="muted">Alertes</span>
          <strong className="amount">{nbOranges}</strong>
          <span className="muted">Conformes</span>
          <strong className="amount">{nbVerts}</strong>
          <span className="spacer"></span>
          <Bouton variante="principal" disabled={validerGrise} onClick={valider}>
            <Icone nom="check" />
            Valider
          </Bouton>
          <Bouton onClick={annuler}>
            <Icone nom="x" />
            Annuler
          </Bouton>
          <Bouton onClick={fermerAction}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
      </div>
    </>
  );
}
