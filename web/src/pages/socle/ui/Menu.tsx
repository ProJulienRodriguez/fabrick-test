// Écran converti du prototype (page Menu de la facturation électronique) : balisage du prototype validé, à brancher.
import { useEffect, useState } from 'react';
import { societeGateway, type Societe } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { navigate, ouvrir } from '../../../shared/router';
import { Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Icone } from '../../../shared/ds';
import { EnTetePage, FilArianePage } from '../../../shared/ui';
import './menu.css';

/**
 * Écran d'origine Menu de la facturation électronique (« Fen_menu »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Menu() {
  const [message, setMessage] = useState('');
  const societe = useGateway(societeGateway);
  // Lignes lues à l'ouverture, par chemin d'API ; une lecture en échec affiche le message de l'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});
  // Société : lecture SOCIETE de l'initialisation du composant (docs/specs/fen_menu.md, « À l'ouverture »),
  // première ligne. Déduction : le nom affiché est la raison sociale, à défaut le nom de la société.
  const societeLue = (lists["/societe"] as Societe[] | undefined)?.[0];
  const nomSociete = societeLue?.Raison_sociale || societeLue?.Nom || '';
  // À reprendre : compte utilisé (DF_USER, DF_COMPTE_SOCIETE, DF_COMPTE), bannettes (DF_BANNETTE) et
  // factures d'achat reçues de la plateforme de facturation : ni ces tables ni la plateforme ne sont
  // exposées par l'API (openapi.json, CONTRAT-LOT.md) ; l'écran affiche un état vide, sans valeur inventée.

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/societe", () => societe.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function ouvreListeComptes() {
    navigate("liste-de-comptes");
  }

  async function affichePfTiers() {
    ouvrir("liste-adresse-electronique-de-facturation");
  }

  async function traitementFacturesDAchat() {
    // À reprendre : appel Menu_OuvreListeFactureAchat
    navigate("traitement-factures-d-achat");
  }

  return (
    <>
      {/* Fil d'Ariane, titre et introduction de la maquette (docs/maquettes/fen_menu.html). */}
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Facturation électronique' }]} />
      <EnTetePage titre="Menu de la facturation électronique" sousTitre="Factures d'achat reçues sur la plateforme et annuaire des tiers." />
      <div className="stack" data-page="menu">
        <Carte aria-labelledby="t-connexion">
          <CarteEnTete>
            <CarteTitre id="t-connexion">
              Connexion à la plateforme
            </CarteTitre>
          </CarteEnTete>
          <div className="grid-4">
            <div>
              <p className="label">
                Société
              </p>
              <p>
                {nomSociete || <span className="muted">Non renseignée</span>}
              </p>
            </div>
            <div>
              <p className="label">
                Compte utilisé
              </p>
              <p className="muted">
                Non disponible
              </p>
            </div>
            <div>
              <p className="label">
                Bannettes
              </p>
              <p className="muted">
                Non disponible
              </p>
            </div>
            <div>
              <p className="label">
                Factures reçues
              </p>
              <p className="muted">
                Non disponible
              </p>
            </div>
          </div>
        </Carte>
        <div className="grid-main">
          <Carte aria-labelledby="t-attente">
            <CarteEnTete>
              <CarteTitre id="t-attente">
                Factures d'achat en attente
              </CarteTitre>
              <Badge>
                Non disponible
              </Badge>
            </CarteEnTete>
            {/* Factures d'achat de la plateforme de facturation : aucune source dans l'API, liste vide. */}
            <ul className="list">
              <li className="list__item">
                <span className="bubble bubble--info">
                  <Icone nom="file" />
                </span>
                <span className="list__main">
                  <strong>
                    Aucune facture d'achat affichée
                  </strong>
                  <small>
                    La plateforme de facturation n'est pas reliée à l'application.
                  </small>
                </span>
              </li>
            </ul>
          </Carte>
          <aside className="stack" aria-label="Annuaire et messages">
            <Carte aria-labelledby="t-annuaire">
              <CarteEnTete>
                <CarteTitre id="t-annuaire">
                  Annuaire des tiers
                </CarteTitre>
              </CarteEnTete>
              <p>
                Adresses électroniques de facturation des fournisseurs et des clients, publiées sur la plateforme.
              </p>
              <div className="row">
                <a className="btn btn--small" href="#" onClick={(event) => { event.preventDefault(); void affichePfTiers(); }}>
                  <Icone nom="users" />
                  Affiche PF Tiers
                </a>
              </div>
            </Carte>
            <details className="fold">
              <summary>
                Messages à l'ouverture
              </summary>
              <div className="fold__body">
                <ul className="list">
                  <li className="list__item">
                    <Badge ton="info">
                      Question
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Vous n'avez pas de compte dans cette société [NomLogiciel]. Voulez-vous utiliser un compte existant de cette société ?
                      </strong>
                      <small>
                        Profil sans compte, plusieurs sociétés
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Veuillez associer votre profil à un compte de cette société [NomLogiciel].
                      </strong>
                      <small>
                        Réponse « Non » à la question précédente
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="alerte">
                      Contrôle
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Aucun compte n'a été créé pour cette société.
                      </strong>
                      <small>
                        Aucun compte pour la société
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="danger">
                      Erreur
                    </Badge>
                    <span className="list__main">
                      <strong>
                        401 · Connexion à Bee-Fact refusée
                      </strong>
                      <small>
                        Identification refusée par la plateforme
                      </small>
                    </span>
                  </li>
                  <li className="list__item">
                    <Badge ton="info">
                      Compte rendu
                    </Badge>
                    <span className="list__main">
                      <strong>
                        Jusqu'à dix lignes de compte rendu renvoyées par l'initialisation
                      </strong>
                      <small>
                        Sans mot de passe reçu, l'initialisation s'interrompt
                      </small>
                    </span>
                  </li>
                </ul>
              </div>
            </details>
          </aside>
        </div>
        {message && <p className="message">{message}</p>}
        {/* Socle de la maquette (docs/maquettes/fen_menu.html) : « Traitement factures d'achat » en lien
            principal. « Ouvre liste comptes », absent de la maquette, y est ajouté en bouton secondaire. */}
        <CartePied>
          <span className="spacer"></span>
          <Bouton onClick={() => void ouvreListeComptes()}>
            Ouvre liste comptes
          </Bouton>
          <a className="btn btn--primary" href="#/traitement-factures-d-achat" onClick={(event) => { event.preventDefault(); void traitementFacturesDAchat(); }}>
            <Icone nom="file" />
            Traitement factures d'achat
          </a>
        </CartePied>
      </div>
    </>
  );
}
