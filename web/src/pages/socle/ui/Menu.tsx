import { useEffect, useState } from 'react';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { navigate, ouvrir } from '../../../shared/router';

/**
 * Écran d'origine FEN_menu (« Fen_menu »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function Menu() {
  const [message, setMessage] = useState('');
  const societe = useGateway(societeGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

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
    <section className="screen" data-ecran={"FEN_menu"}>
      <h1>{"Fen_menu"}</h1>
      {Object.entries(lists)
        .filter(([, rows]) => rows.length > 0)
        .map(([path, rows]) => (
          <table key={path} className="table">
            <caption>{path}</caption>
            <thead>
              <tr>
                {Object.keys(rows[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  {Object.keys(rows[0]).map((key) => (
                    <td key={key}>{String(row[key] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      <div className="actions">
        <button type="button" data-testid={"BTN_Ouvre_liste_comptes"} onClick={() => void ouvreListeComptes()}>
          {"Ouvre liste comptes"}
        </button>
        <button type="button" data-testid={"BTN_Affiche_PF_Tiers"} onClick={() => void affichePfTiers()}>
          {"Affiche PF Tiers"}
        </button>
        <button type="button" data-testid={"BTN_Traitement_Facture_Achat"} onClick={() => void traitementFacturesDAchat()}>
          {"Traitement factures d'achat"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
