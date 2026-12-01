import { useEffect, useState, type MouseEvent } from 'react';
import { journalDeBordGateway, type JournalDeBord as LigneJournal } from '../../../entities/journal-de-bord';
import { useGateway } from '../../../shared/di';
import { Badge, BandeauPage, BarreOutils, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Espace, FilAriane, Icone, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import { navigate } from '../../../shared/router';
import { Message, formatDateHeure, formatNombre } from '../../../shared/ui';
import { filtrerJournal, trierJournal } from '../model/liste-journal-de-bord';

/**
 * Journal de bord, lot L4 — Paramétrage : lignes du journal, du plus récent au plus ancien, et saisie
 * d'une ligne (docs/specs/fen_listejournaldebord.md, docs/origine/fen_listejournaldebord.md).
 *
 * À reprendre : la modification d'une ligne (modifier_Ligne, sur l'événement de la table) ouvre la fiche
 * avec l'identifiant de la ligne ; la fiche est ici une page (#/ligne-de-journal-de-bord) qui ne reçoit
 * aucun identifiant : à brancher quand la fiche saura lire la ligne à modifier.
 * À reprendre : le style « violet » de la table pour le logiciel appelant ClientX (déclarations globales)
 * relève du thème de l'application, pas de l'écran.
 */
export default function JournalDeBord() {
  const journalDeBord = useGateway(journalDeBordGateway);
  const [lignes, setLignes] = useState<LigneJournal[]>([]);
  const [recherche, setRecherche] = useState('');
  const [filtre, setFiltre] = useState('');
  const [message, setMessage] = useState('');

  // Fin d'initialisation : Remplir_Liste (relu au retour de la fiche, la page étant remontée).
  useEffect(() => {
    journalDeBord
      .list()
      .then((trouvees) => setLignes(trierJournal(trouvees)))
      .catch((cause: Error) => setMessage(cause.message));
  }, [journalDeBord]);

  const affichees = filtrerJournal(lignes, filtre);

  // Ajouter_Ligne : ouvre la fiche en création.
  function saisirUneLigneDansLeJournalDeBord(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    navigate('ligne-de-journal-de-bord');
  }

  return (
    <div data-page="journal-de-bord">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Journal de bord</span>
      </FilAriane>
      <BandeauPage>
        <div>
          <h1 className="page-title">Journal de bord</h1>
          <p className="page-subtitle">Actions de maintenance et d'administration tracées sur la base, du plus récent au plus ancien.</p>
        </div>
      </BandeauPage>
      <Message texte={message} ton="erreur" />
      <Carte aria-labelledby="t-journal">
        <CarteEnTete>
          <CarteTitre id="t-journal">Lignes du journal</CarteTitre>
          <Badge>{`${affichees.length} ligne${affichees.length > 1 ? 's' : ''} affichée${affichees.length > 1 ? 's' : ''}`}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Rechercher dans le journal">
          <Saisie
            className="search"
            type="search"
            id="recherche"
            aria-label="Rechercher une action, un utilisateur ou un poste"
            placeholder="Action, utilisateur ou poste"
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') setFiltre(recherche);
            }}
          />
          <Bouton variante="fantome" taille="petit" onClick={() => setFiltre(recherche)}>
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>Journal de bord de la base</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="descending">
                  <span>N°</span>
                  <br />
                  <small>Identifiant</small>
                </th>
                <th scope="col">
                  <span>Date heure</span>
                  <br />
                  <small>Date serveur</small>
                </th>
                <th scope="col">
                  <span>Action</span>
                  <br />
                  <small>Étape</small>
                </th>
                <th scope="col">
                  <span>Divers 1</span>
                  <br />
                  <small>Divers 2</small>
                </th>
                <th scope="col">
                  <span>Chemin associé</span>
                  <br />
                  <small>Commentaire</small>
                </th>
                <th scope="col">
                  <span>Utilisateur</span>
                  <br />
                  <small>Nom machine</small>
                </th>
                <th scope="col">
                  N° version
                </th>
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne, index) => (
                <tr key={ligne.IDJOURNAL_DE_BORD ?? `ligne-${index}`}>
                  <td className="table__num">
                    <strong>{ligne.NumAction ?? ''}</strong>
                    <br />
                    <small className="muted">
                      {formatNombre(ligne.IDJOURNAL_DE_BORD)}
                    </small>
                  </td>
                  <td>
                    <span>{formatDateHeure(ligne.DateHeureLocale)}</span>
                    <br />
                    <small className="muted">
                      {formatDateHeure(ligne.DateHeureServeur)}
                    </small>
                  </td>
                  <td>
                    <strong>{ligne.Libelle_Action ?? ''}</strong>
                    <br />
                    <small className="muted">
                      {ligne.Etape ?? ''}
                    </small>
                  </td>
                  <td>
                    <span>{ligne.Divers1 ?? ''}</span>
                    <br />
                    <small className="muted">
                      {ligne.Divers2 ?? ''}
                    </small>
                  </td>
                  <td>
                    {ligne.CheminAssocie ? (
                      <span>{ligne.CheminAssocie}</span>
                    ) : (
                      <span className="muted">
                        Aucun chemin
                      </span>
                    )}
                    <br />
                    <small className="muted">
                      {ligne.Commentaire ?? ''}
                    </small>
                  </td>
                  <td>
                    <span>{ligne.Utilisateur ?? ''}</span>
                    <br />
                    <small className="muted">
                      {ligne.NomMachine ?? ''}
                    </small>
                  </td>
                  <td>{ligne.Version ?? ''}</td>
                </tr>
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
      </Carte>
      <CartePied>
        <span className="muted">Lignes</span>
        <strong className="amount">
          {affichees.length}
        </strong>
        <Espace />
        <a className="btn btn--primary" href="#/ligne-de-journal-de-bord" onClick={saisirUneLigneDansLeJournalDeBord}>
          <Icone nom="plus" />
          Saisir une ligne dans le journal de bord
        </a>
      </CartePied>
    </div>
  );
}
