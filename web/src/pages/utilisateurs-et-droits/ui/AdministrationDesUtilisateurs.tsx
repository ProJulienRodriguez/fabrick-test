import { useState } from 'react';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine FEN_Superviseur (« Administration des utilisateurs »), lot L12 — Utilisateurs et droits.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function AdministrationDesUtilisateurs() {
  const [message] = useState('');

  async function parametrerLesUtilisateurs() {
    navigate("gestion-des-utilisateurs");
  }

  async function accederAuLogiciel() {
    // À reprendre : appel ferme
    fermer();
  }

  async function quitter() {
    // À reprendre : appel ferme
    fermer();
  }

  return (
    <section className="screen" data-ecran={"FEN_Superviseur"}>
      <h1>{"Administration des utilisateurs"}</h1>
      <div className="actions">
        <button type="button" data-testid={"BTN_GererUtilisateur"} onClick={() => void parametrerLesUtilisateurs()}>
          {"Paramétrer les utilisateurs"}
        </button>
        <button type="button" data-testid={"BTN_AccederLogiciel"} onClick={() => void accederAuLogiciel()}>
          {"Accéder au logiciel"}
        </button>
        <button type="button" data-testid={"BTN_Quitter"} onClick={() => void quitter()}>
          {"Quitter"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
