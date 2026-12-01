// Écran converti du prototype (page information) : balisage du prototype validé, branché.
import { useState } from 'react';
import { ouvrir } from '../../../shared/router';
import { Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Icone } from '../../../shared/ds';
import { EnTetePage, FilArianePage } from '../../../shared/ui';

/**
 * Écran d'origine information (« information »), lot L0 — Socle.
 * L'origine n'a qu'un libellé d'information (docs/origine/fen_information.md, champs) ; la spécification
 * (docs/specs/fen_information.md) ne donne aucune source au nom ni à la version affichés.
 *
 * À reprendre : nom de l'application — aucune opération de l'API (openapi.json, CONTRAT-LOT.md) ne le
 * fournit ; la raison sociale de SOCIETE (GET /api/societe) est le nom de la société, pas celui de
 * l'application : elle n'est pas reprise ici. L'écran affiche « Non disponible ».
 * À reprendre : version installée — aucune opération de l'API ne la fournit (DEC-11, comme la page
 * A propos) ; l'écran affiche « Non disponible », sans numéro inventé.
 */
export default function Information() {
  const [message] = useState('');

  function fichesDeVersion() {
    ouvrir("fiches-de-version-logiciel");
  }

  return (
    <>
      {/* Fil d'Ariane, titre et introduction de la maquette (docs/maquettes/fen_information.html). */}
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Information' }]} />
      <EnTetePage titre="Information" sousTitre="À propos de l'application : nom et version installée." />
      <div className="stack" data-page="information">
        <div className="card card--accent">
          <CarteEnTete>
            <CarteTitre id="t-info-cartouche">
              <span className="muted">Non disponible</span>
            </CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>
            Version installée : non disponible
          </CarteSousTitre>
        </div>
        <Carte aria-labelledby="t-info-appli">
          <CarteEnTete>
            <CarteTitre id="t-info-appli">
              Application
            </CarteTitre>
          </CarteEnTete>
          <div className="grid-2">
            <div>
              <p className="label">
                Application
              </p>
              <p className="muted">
                Non disponible
              </p>
            </div>
            <div>
              <p className="label">
                Version installée
              </p>
              <p>
                <span className="muted">Non disponible</span> ·
                {" "}
                <a href="#" onClick={(event) => { event.preventDefault(); fichesDeVersion(); }}>
                  voir les fiches de version
                </a>
              </p>
            </div>
          </div>
        </Carte>
        {message && <p className="message">{message}</p>}
        {/* Barre d'actions de la maquette : « Fiches de version logiciel », dans le repère de la page. */}
        <CartePied>
          <span className="spacer"></span>
          <a className="btn" href="#" onClick={(event) => { event.preventDefault(); fichesDeVersion(); }}>
            <Icone nom="file" />
            Fiches de version logiciel
          </a>
        </CartePied>
      </div>
    </>
  );
}
