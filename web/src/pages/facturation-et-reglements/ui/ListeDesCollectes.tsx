// Écran construit sur le modèle de la liste des banques (aucune maquette de la collecte) : mêmes blocs et classes, branché.
import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { basePaiementCollecteGateway, type LigneCollecteSaisie } from '../../../entities/base-paiement-collecte';
import { societeGateway } from '../../../entities/societe';
import {
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteTitre,
  Choix,
  Espace,
  FilAriane,
  Icone,
  MenuDeroulant,
  Montant,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { Message, MessagesEcran, Pagination, formatNombre } from '../../../shared/ui';
import { LIGNES_PAR_PAGE, MESSAGES_LISTE, messageErreur, useListe } from '../model/liste';
import QuestionsListe from './QuestionsListe';

/**
 * Liste des collectes (page `#/liste-des-collectes`, lot L8), fenêtre d'origine Liste des collectes sur le
 * modèle Modele_Table_Mere (docs/origine/table_base_paiement_collecte.md). Données : requête Req_Table_BASE_PAIEMENT_COLLECTE,
 * servie par `GET /base_paiement_collecte/saisie` (table BASE_PAIEMENT_COLLECTE du lot L10, DEC-31) dont on ne garde que
 * les collectes enregistrées. La « Somme » (Colonne1) est le nombre de collectes affichées. La fiche collecte s'ouvre en
 * dialogue au-dessus de la liste.
 *
 * Sel_Campagne (RAD_AFFICHE l. 168-170) : 1 → campagne en cours (SOCIETE.CampagneEnCours), sinon toutes ; relue à chaque
 * modification.
 *
 * Règle d'origine : [FR-R26] Nouveau : `BDD.Controle_Avant_Modifications(sNomFic, "", 1)` ne porte de règle pour aucune
 * table de collecte (docs/origine/procedures.md) : la fiche s'ouvre en « Création » (useListe.nouveau).
 * Règle d'origine : [FR-R27] Modifier / Consulter sans ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [FR-R28] 1 000 lignes choisies ou plus → « Vous avez demandé à passer en modification sur [n] fiche(s).
 * Cette opération peut être relativement longue. » (Passer / Ne pas passer).
 * Règle d'origine : [FR-R29] Supprimer sans ligne choisie → « Aucune ligne sélectionnée dans la liste en cours ».
 * Règle d'origine : [FR-R30] question « Confirmez vous la suppression des lignes sélectionnées ? », puis suppression ;
 * un refus du serveur s'affiche « La suppression a été refusé. Détail technique du refus : … ».
 *
 * À reprendre :
 * - Ordre de Req_Table_BASE_PAIEMENT_COLLECTE inconnu (requête absente de docs/origine) : tri par identifiant croissant,
 *   par déduction.
 * - [COM-R3], [COM-R4], [COM-R5], [COM-R7] : contrôles des paramètres d'affichage du socle, sans opération au contrat du lot.
 * - [COM-R9], [COM-R10] : blocage d'enregistrement du poste (Bloque_Enregistrement), sans équivalent web.
 * - Mode loupe de la table (EcrChargeModeLoupe) : procédure du socle absente de l'espace.
 */

const PAGE = 'liste-des-collectes';
const FICHE = 'liste-des-collectes-fiche';

function nombreCollectes(nombre: number): string {
  return `${formatNombre(nombre)} ${nombre > 1 ? 'collectes' : 'collecte'}`;
}


interface PropsLigne {
  collecte: LigneCollecteSaisie;
  choisie: boolean;
  onChoisir: (id: number, ajout: boolean) => void;
  onToutChoisir: () => void;
  onConsulter: (id: number) => void;
}

/** Une collecte : clic pour la choisir seule, Ctrl+clic pour l'ajouter, Ctrl+A pour tout choisir, double-clic pour la consulter. */
function LigneCollecte({ collecte: c, choisie, onChoisir, onToutChoisir, onConsulter }: Readonly<PropsLigne>) {
  const id = c.IDBASE_PAIEMENT_COLLECTE;

  function auClavier(event: KeyboardEvent<HTMLTableRowElement>) {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'a') {
      event.preventDefault();
      onToutChoisir();
      return;
    }
    if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      onChoisir(id, event.ctrlKey || event.metaKey);
    }
  }

  return (
    <tr
      className={choisie ? 'is-selected' : undefined}
      aria-selected={choisie}
      tabIndex={0}
      onClick={(event) => onChoisir(id, event.ctrlKey || event.metaKey)}
      onDoubleClick={() => onConsulter(id)}
      onKeyDown={auClavier}
    >
      <td className="table__num muted">{id}</td>
      <td className="table__num">{c.CAMPAGNE}</td>
      <td>{c.CODE_APPORTEUR}</td>
      <td>
        <strong>{c.RAISON_SOCIALE}</strong>
      </td>
      <td className="table__num">{formatNombre(c.ALCOOL)}</td>
      <td className="table__num">{formatNombre(c.TARIF)}</td>
      <td className="table__num">{formatNombre(c.MONTANT, 2)}</td>
      <td>{c.FACTURE}</td>
    </tr>
  );
}

export default function ListeDesCollectes() {
  const collectes = useGateway(basePaiementCollecteGateway);
  const societe = useGateway(societeGateway);
  const [selCampagne, setSelCampagne] = useState<1 | 2>(1);
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [erreurSociete, setErreurSociete] = useState('');

  useEffect(() => {
    societe
      .list()
      .then((lignes) => setCampagneEnCours(lignes[0]?.CampagneEnCours ?? 0))
      .catch((cause: unknown) => {
        setErreurSociete(messageErreur(cause));
        setCampagneEnCours(0);
      });
  }, []);

  // RAD_AFFICHE : Variables.nCampagneEnCours est lue une fois (SOCIETE) ; la liste attend cette valeur.
  const campagneLue = async (): Promise<number> => {
    if (campagneEnCours !== undefined) return campagneEnCours;
    const lignes = await societe.list();
    return lignes[0]?.CampagneEnCours ?? 0;
  };

  const liste = useListe<LigneCollecteSaisie>({
    fiche: FICHE,
    charger: async () => {
      const campagne = selCampagne === 1 ? await campagneLue() : 0;
      const lignes = await collectes.lignesSaisie({ IDAPPORTEURS: 0, CAMPAGNE: campagne });
      // Les apporteurs sans collecte (identifiant 0) ne sont pas des lignes de BASE_PAIEMENT_COLLECTE.
      return [...lignes.filter((l) => l.IDBASE_PAIEMENT_COLLECTE > 0)].sort((a, b) => a.IDBASE_PAIEMENT_COLLECTE - b.IDBASE_PAIEMENT_COLLECTE);
    },
    idDe: (l) => l.IDBASE_PAIEMENT_COLLECTE,
    supprimerLigne: (id) => collectes.remove(String(id)),
    nombre: formatNombre,
  });

  // Sel_Campagne — À chaque modification : RAD_AFFICHE.
  useEffect(() => {
    if (liste.chargee) void liste.relire();
  }, [selCampagne]);

  const [page, setPage] = useState(0);
  const affichees = liste.visibles;
  // Ctrl+A choisit toutes les lignes affichées, toutes pages comprises (table d'origine).
  const ids = affichees.map((c) => c.IDBASE_PAIEMENT_COLLECTE);
  const nombrePages = Math.max(1, Math.ceil(affichees.length / LIGNES_PAR_PAGE));
  const pageCourante = Math.min(page, nombrePages - 1);
  const lignesPage = affichees.slice(pageCourante * LIGNES_PAR_PAGE, (pageCourante + 1) * LIGNES_PAR_PAGE);
  const debut = affichees.length === 0 ? 0 : pageCourante * LIGNES_PAR_PAGE + 1;
  const fin = pageCourante * LIGNES_PAR_PAGE + lignesPage.length;
  const prete = liste.chargee && campagneEnCours !== undefined;

  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  return (
    // La page n'est annoncée (data-page) qu'une fois la table remplie, comme la fenêtre d'origine (RAD_AFFICHE à l'ouverture).
    <div data-page={prete ? PAGE : undefined} aria-busy={!prete}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liste des collectes</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des collectes</h1>
          <p className="page-subtitle">Base de paiement de la collecte : alcool, tarif et montant par apporteur et par campagne.</p>
        </div>
      </div>
      {erreurSociete && <Message texte={erreurSociete} ton="erreur" />}
      {liste.avis && <Message texte={liste.avis.texte} ton={liste.avis.ton} />}
      <Carte aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">Collectes</CarteTitre>
          <Badge>{nombreCollectes(affichees.length)}</Badge>
        </CarteEnTete>
        <BarreOutils role="search" aria-label="Filtrer les collectes">
          {/* Sel_Campagne : libellés des options déduits de RAD_AFFICHE (1 = campagne en cours, sinon toutes). */}
          <fieldset className="chips">
            <legend className="label">Campagne</legend>
            <label className="check">
              <Choix name="collectes-campagne" checked={selCampagne === 1} onChange={() => setSelCampagne(1)} /> Campagne en cours
            </label>
            <label className="check">
              <Choix name="collectes-campagne" checked={selCampagne === 2} onChange={() => setSelCampagne(2)} /> Toutes
            </label>
          </fieldset>
        </BarreOutils>
        <BarreOutils>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Insert" onClick={lien(liste.nouveau)}>
            <Icone nom="plus" />
            Nouveau (Inser)
          </a>
          <a className="btn btn--small" href={`#/${PAGE}`} aria-keyshortcuts="Control+M" onClick={lien(liste.modifier)}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </a>
          <a className="btn btn--ghost btn--small" href={`#/${PAGE}`} onClick={lien(liste.consulter)}>
            <Icone nom="file" />
            Consulter
          </a>
          <Bouton variante="fantome" taille="petit" onClick={liste.toutVoir}>
            <Icone nom="refresh" />
            Tout Voir
          </Bouton>
          <Espace />
          <MenuDeroulant libelle="Plus d'actions" open>
            {/* Imprimer (FAAExécute(faaImprimeEtatSurTable)) : impression de la page par le navigateur. */}
            <Bouton aria-keyshortcuts="Control+P" onClick={() => window.print()}>
              <Icone nom="print" />
              Imprimer (Ctrl+P)
            </Bouton>
            <Bouton aria-keyshortcuts="Control+G" onClick={liste.garder}>
              <Icone nom="filter" />
              Garder (Ctrl+G)
            </Bouton>
          </MenuDeroulant>
          <Bouton variante="danger" taille="petit" aria-keyshortcuts="Delete" onClick={liste.supprimer}>
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
        </BarreOutils>
        <ZoneTableau>
          <Tableau>
            <caption>Collectes de la base de paiement</caption>
            <thead>
              <tr>
                <th scope="col" className="table__num" aria-sort="ascending">
                  Identifiant
                </th>
                <th scope="col" className="table__num">
                  Campagne
                </th>
                <th scope="col">Code apporteur</th>
                <th scope="col">Raison sociale</th>
                <th scope="col" className="table__num">
                  Alcool
                </th>
                <th scope="col" className="table__num">
                  Tarif
                </th>
                <th scope="col" className="table__num">
                  Montant
                </th>
                <th scope="col">Numéro de facture</th>
              </tr>
            </thead>
            <tbody>
              {lignesPage.map((collecte) => (
                <LigneCollecte
                  key={collecte.IDBASE_PAIEMENT_COLLECTE}
                  collecte={collecte}
                  choisie={liste.choisies.has(collecte.IDBASE_PAIEMENT_COLLECTE)}
                  onChoisir={liste.choisir}
                  onToutChoisir={() => liste.toutChoisir(ids)}
                  onConsulter={liste.consulterLigne}
                />
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        {affichees.length === 0 && <Vide>Aucune collecte à afficher.</Vide>}
        {affichees.length > LIGNES_PAR_PAGE && (
          <Pagination debut={debut} fin={fin} total={affichees.length} onPrecedent={() => setPage(pageCourante - 1)} onSuivant={() => setPage(pageCourante + 1)} />
        )}
      </Carte>
      <MessagesEcran titre="Messages de la liste et de la fiche" messages={MESSAGES_LISTE} />
      <CartePied>
        <span className="muted">Somme</span>
        <Montant>
          <strong>{nombreCollectes(affichees.length)}</strong>
        </Montant>
        <Espace />
        {/* Sélectionner (BtnOK) n'est visible qu'en ouverture modale (bOuvertureModale) : jamais pour une page (DEC-30). */}
        <Bouton variante="principal" hidden onClick={liste.selectionner}>
          <Icone nom="check" />
          Sélectionner
        </Bouton>
        <Bouton onClick={liste.fermerListe}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      <QuestionsListe
        longue={liste.longue}
        onFermerLongue={liste.fermerLongue}
        aSupprimer={liste.aSupprimer}
        onSupprimer={() => void liste.confirmerSuppression()}
        onNePasSupprimer={liste.annulerSuppression}
      />
    </div>
  );
}
