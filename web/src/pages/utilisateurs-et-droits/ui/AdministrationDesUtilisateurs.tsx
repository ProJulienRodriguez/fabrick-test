// Écran converti du prototype (page Administration des utilisateurs) : balisage du prototype validé, branché.
import { useEffect, useState } from 'react';
import type { CompteUtilisateur } from '../../../entities/sys-compteurjdb';
import { fermer, navigate } from '../../../shared/router';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Espace, Icone } from '../../../shared/ds';
import { compteConnecteProvisoire } from '../model/compte-connecte-provisoire';

/** Valeur affichée tant que le compte connecté n'est pas connu. */
const NON_RENSEIGNE = '—';

/**
 * Écran d'origine Administration des utilisateurs (« Administration des utilisateurs »), lot L12 — Utilisateurs et droits.
 * Aiguillage de trois actions (docs/origine/fen_superviseur.md) ; aucune opération d'API (CONTRAT-LOT.md).
 */
export default function AdministrationDesUtilisateurs() {
  // Compte de la session ouverte, lu par le port « compte connecté » (cartouche et bande ajoutés par la maquette).
  // À reprendre : adaptateur provisoire (aucun compte connu) jusqu'à la surface publique du lot L19 (consigne de l'équipe).
  const [compte, setCompte] = useState<CompteUtilisateur | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    compteConnecteProvisoire.lire().then(setCompte, (cause: unknown) => setMessage((cause as Error).message));
  }, []);

  const nomComplet = compte ? `${compte.Prenom} ${compte.Nom}`.trim() : '';
  let superviseur = NON_RENSEIGNE;
  if (compte) superviseur = compte.Superviseur ? 'Oui' : 'Non';

  // Paramétrer les utilisateurs : ouvre(Gestion des utilisateurs), page du lot.
  function parametrerLesUtilisateurs() {
    navigate('gestion-des-utilisateurs');
  }

  // Accéder au logiciel : ferme l'écran avec le résultat Vrai pour l'appelant (origine : ferme(…, vrai)).
  function accederAuLogiciel() {
    fermer(true);
  }

  // Quitter : ferme l'écran avec le résultat Faux pour l'appelant (origine : ferme(…, faux)).
  // À reprendre : l'appelant de l'écran est inconnu (« Aucune ouverture trouvée », docs/specs/fen_superviseur.md) :
  // ce qu'il fait de Vrai / Faux (entrer dans le logiciel ou le quitter) n'est pas connu.
  function quitter() {
    fermer(false);
  }

  return (
      <div className="stack" id="ecran" data-page="administration-des-utilisateurs">
        <div className="card card--accent">
          <CarteEnTete>
            <CarteTitre>
              Session superviseur
            </CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            En tant que superviseur, vous pouvez paramétrer les utilisateurs ayant accès au logiciel.
            Voulez-vous administrer les utilisateurs avant d'accéder au logiciel ?
          </CarteSousTitre>
        </div>
        <Carte aria-labelledby="t-session">
          <CarteEnTete>
            <h3 className="card__title" id="t-session">
              Compte connecté
            </h3>
          </CarteEnTete>
          <div className="grid-4">
            <div>
              <p className="label">
                Utilisateur
              </p>
              <p>
                {compte?.Login || NON_RENSEIGNE}
              </p>
            </div>
            <div>
              <p className="label">
                Nom
              </p>
              <p>
                {nomComplet || NON_RENSEIGNE}
              </p>
            </div>
            <div>
              <p className="label">
                Groupe d'utilisateurs
              </p>
              <p>
                {compte?.CodeGroupe || NON_RENSEIGNE}
              </p>
            </div>
            <div>
              <p className="label">
                Superviseur
              </p>
              <p>
                <Badge ton="info">
                  <span className="dot"></span>
                  {""}
                  {superviseur}
                </Badge>
              </p>
            </div>
          </div>
          <Aide>
            Les comptes et les groupes d'utilisateurs se paramètrent depuis le menu, rubrique « Gestion des utilisateurs ».
          </Aide>
        </Carte>
        <CartePied>
          {/* « Paramétrer les utilisateurs » gardé en bouton secondaire (retrait de la maquette non validé, DECISIONS.md). */}
          <Bouton onClick={parametrerLesUtilisateurs}>
            <Icone nom="users" />
            Paramétrer les utilisateurs
          </Bouton>
          <Espace />
          <Bouton variante="principal" onClick={accederAuLogiciel}>
            <Icone nom="check" />
            Accéder au logiciel
          </Bouton>
          <Bouton onClick={quitter}>
            <Icone nom="x" />
            Quitter
          </Bouton>
        </CartePied>
        {message && <p className="message">{message}</p>}
      </div>
  );
}
