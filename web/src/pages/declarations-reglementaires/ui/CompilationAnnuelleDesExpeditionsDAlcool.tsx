// Écran construit sur sa maquette (docs/maquettes/fen_export_sorties.html) : mêmes blocs et classes, branché.
import { useEffect, useRef, useState } from 'react';
import { etatFragrimerEnteteGateway } from '../../../entities/etat-fragrimer-entete';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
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
  ElementListe,
  Espace,
  FilAriane,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  Liste,
  ListeElements,
  MenuDeroulant,
  Pile,
  Repli,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Message, Pagination, formatDate, formatNombre } from '../../../shared/ui';
import {
  MESSAGES_PARAMETRES,
  campagneSuivante,
  chargerExpeditions,
  lignesCsv,
  optionsSites,
  saisieComplete,
  type LigneExpedition,
  type OptionSite,
} from '../model/compilation-expeditions';
import { appliquerDeblocages, clesDeverrouillees, couleurFeux, pageDeLignes, type CouleurFeuDrm, type ElementFeuDrmEcran } from '../model/drm';

/**
 * Compilation annuelle des expéditions d'alcool FranceAgrimer (page `#/compilation-annuelle-des-expeditions-d-alcool`,
 * lot L3) : docs/origine/fen_export_sorties.md, docs/specs/fen_export_sorties.md.
 *
 * « Visualiser » (RAD_AFFICHE) appelle le port etat-fragrimer-entete (expeditionsAlcool), lecture demandée au lead
 * back : période du / au ; campagne si elle n'est pas vide ; site s'il est > 0 ; type vente et export de sortie
 * fixés par le serveur ; tri par DATE_MVT.
 *
 * À reprendre :
 * - Chemin et format de la lecture expeditionsAlcool à confirmer dans CONTRAT-LOT.md une fois livrée.
 * - Site présélectionné à l'ouverture (sFiltre_SITES_DISTILLERIES_Defaut, valeur inconnue).
 * - Table_Securise_Export_Table (sécurisation de l'export) : corps absent de docs/origine.
 * - Grisage de « Déverrouiller » selon Presence_Deverouillables (menu « Plus d'actions » toujours ouvert, DECISIONS.md).
 * - Contrôles de paramètres de l'ouverture : portés par le serveur (port « paramètres », DEC-13).
 * - RAD_VALIDE est vide à l'origine ; controles_champs (Actualiser_Feux) est vide à l'origine.
 */

type TonMessage = 'erreur' | 'succes' | 'avertissement';

/** Badges des feux (Gerer_Allumage_Feux) : le texte dit l'état, pas la couleur seule. */
function BadgesFeux({ couleur }: Readonly<{ couleur: CouleurFeuDrm }>) {
  return (
    <>
      {couleur === 'rouge' ? (
        <Badge ton="danger"><span className="dot"></span>Erreur bloquante</Badge>
      ) : (
        <Badge>Pas d'erreur bloquante</Badge>
      )}
      {couleur === 'orange' ? (
        <Badge ton="alerte"><span className="dot"></span>Alerte à vérifier</Badge>
      ) : (
        <Badge>Pas d'alerte</Badge>
      )}
      {couleur === 'vert' ? (
        <Badge ton="succes"><span className="dot"></span>Conforme</Badge>
      ) : (
        <Badge>Pas encore conforme</Badge>
      )}
    </>
  );
}

function LigneSortie({ ligne }: Readonly<{ ligne: LigneExpedition }>) {
  return (
    <tr>
      <td>
        <strong>{formatDate(ligne.DATE_MVT)}</strong>
        <br />
        <small className="muted">
          <span>{ligne.CAMPAGNE}</span> · <span>{campagneSuivante(ligne.CAMPAGNE)}</span>
        </small>
      </td>
      <td>{ligne.NUM_DAE}</td>
      <td>
        <span>{ligne.NOMSITES_DISTILLERIES}</span>
        <br />
        <small className="muted">{ligne.DIESITES_DISTILLERIES}</small>
      </td>
      <td>
        <span>{ligne.NOMSOUS_ENTREPOSITAIRE}</span>
        <br />
        <small className="muted">{ligne.DIESOUS_ENTREPOSITAIRE}</small>
      </td>
      <td>
        <strong>{ligne.CLIENT}</strong>
        <br />
        <small className="muted">{ligne.DESTINATAIRE}</small>
      </td>
      <td>{ligne.PRODUIT}</td>
      <td className="table__num">{formatNombre(ligne.VOLUME)} hl</td>
      <td className="table__num">{formatNombre(ligne.DEGRE)} % vol.</td>
      <td className="table__num">
        <strong>{formatNombre(ligne.VOLUMEAP)} hl AP</strong>
      </td>
    </tr>
  );
}

export default function CompilationAnnuelleDesExpeditionsDAlcool() {
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const etatsPort = useGateway(etatFragrimerEnteteGateway);

  const [campagne, setCampagne] = useState('');
  const [idSite, setIdSite] = useState('0');
  const [dateDu, setDateDu] = useState('');
  const [dateAu, setDateAu] = useState('');
  const [optionsDesSites, setOptionsDesSites] = useState<OptionSite[]>(() => optionsSites([]));
  const [lignes, setLignes] = useState<LigneExpedition[]>([]);
  const [visualise, setVisualise] = useState(false);
  const [periodeInvalide, setPeriodeInvalide] = useState(false);
  // Dernière demande : la réponse d'une demande plus ancienne n'écrase pas le tableau.
  const derniere = useRef(0);
  const [elements] = useState<ElementFeuDrmEcran[]>([]);
  const [clesDebloquees, setClesDebloquees] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<TonMessage>('erreur');

  const elementsAffiches = appliquerDeblocages(elements, clesDebloquees);
  const couleur = couleurFeux(elementsAffiches);
  const triees = lignes;
  const affichees = pageDeLignes(triees, page);

  /** Initialisation de IDSITES_DISTILLERIES : « Tous » puis les sites par libellé. */
  useEffect(() => {
    sitesPort
      .list()
      .then((sites) => setOptionsDesSites(optionsSites(sites)))
      .catch((cause: Error) => {
        setMessage(cause.message);
        setTon('erreur');
      });
  }, [sitesPort]);

  /**
   * « Visualiser » (Visualiser → RAD_AFFICHE) : si la saisie est invalide (SaisieInvalideDétecte), retour sans lecture ;
   * sinon lecture des expéditions par le port, tableau affiché trié par date, « Exporter » dégrisé.
   */
  async function visualiser() {
    const saisie = { campagne, idSite, dateDu, dateAu };
    if (!saisieComplete(saisie)) {
      // À reprendre : texte du message de SaisieInvalideDétecte (fonction du poste, absent de la spécification) ;
      // les deux dates obligatoires sont signalées comme invalides.
      setPeriodeInvalide(true);
      return;
    }
    setPeriodeInvalide(false);
    const demande = ++derniere.current;
    setMessage('');
    try {
      const lues = await chargerExpeditions(etatsPort, saisie);
      if (demande !== derniere.current) return;
      setLignes(lues);
      setPage(0);
      setVisualise(true);
    } catch (cause) {
      if (demande !== derniere.current) return;
      setMessage((cause as Error).message);
      setTon('erreur');
    }
  }

  /** « Exporter » (ExécuteFAA(faaTableVersExcel)) : équivalent web, téléchargement d'un CSV des colonnes affichées. */
  function exporter() {
    const contenu = lignesCsv(triees);
    if (contenu === '') return;
    const lien = document.createElement('a');
    const adresse = URL.createObjectURL(new Blob([String.fromCodePoint(0xfeff), contenu],{ type: 'text/csv;charset=utf-8' }));
    lien.href = adresse;
    lien.download = 'expeditions-alcool.csv';
    lien.click();
    URL.revokeObjectURL(adresse);
  }

  /** « Valider » (BtnOK → RAD_VALIDE) : RAD_VALIDE vide à l'origine, aucun effet. */
  function valider() {
    // RAD_VALIDE vide à l'origine.
  }

  /** « Actualiser » (Actualiser → Actualiser_Feux → controles_champs, corps vide à l'origine). */
  function actualiser() {
    setMessage('');
    setTon('erreur');
  }

  /** Détail des messages (maGestionFeux:AfficheDetail) : la page reçoit les éléments du feu et rend les clés débloquées. */
  function detailFeux() {
    ouvrir('detail-des-messages', { gestionFeux: { elements: elementsAffiches, clesDebloquees }, bValiderAnnule: false, sTitreFenetre: "Compilation annuelle des expéditions d'alcool FranceAgrimer" }, (resultat) => {
      const retour = resultat as { gestionFeux?: { clesDebloquees?: string[] } } | undefined;
      if (retour?.gestionFeux?.clesDebloquees) setClesDebloquees(retour.gestionFeux.clesDebloquees);
    });
  }

  return (
    <div data-page="compilation-annuelle-des-expeditions-d-alcool">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/etats-france-agrimer">Etats France Agrimer</a>
        <span aria-current="page">Compilation annuelle des expéditions d'alcool</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Compilation annuelle des expéditions d'alcool FranceAgrimer</h1>
          <p className="page-subtitle">Sorties d'alcool d'une campagne et d'une période, par site apporteur et sous-entrepositaire, à visualiser puis exporter pour la déclaration FranceAgriMer.</p>
        </div>
      </div>
      <Pile>
        <Carte id="criteres" aria-labelledby="t-criteres">
          <CarteEnTete>
            <CarteTitre id="t-criteres">Critères de la compilation</CarteTitre>
          </CarteEnTete>
          <Aide>Les champs marqués * sont obligatoires.</Aide>
          <GrilleFormulaire>
            <Champ>
              <Libelle htmlFor="exs-campagne">Campagne :</Libelle>
              <Saisie id="exs-campagne" aria-describedby="exs-campagne-aide" value={campagne} onChange={(event) => setCampagne(event.target.value)} />
              <Aide id="exs-campagne-aide">Campagne de la compilation ; sans valeur, toutes les campagnes de la période.</Aide>
            </Champ>
            <Champ>
              <Libelle htmlFor="exs-site">Site apporteur :</Libelle>
              <Liste id="exs-site" value={idSite} onChange={(event) => setIdSite(event.target.value)}>
                {optionsDesSites.map((option) => (
                  <option key={option.valeur} value={option.valeur}>{option.libelle}</option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="exs-du">Période du :</Libelle>
              <Saisie id="exs-du" type="date" aria-required="true" aria-invalid={periodeInvalide && dateDu === '' ? true : undefined} aria-describedby="exs-periode-aide" value={dateDu} onChange={(event) => setDateDu(event.target.value)} />
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="exs-au">au</Libelle>
              <Saisie id="exs-au" type="date" aria-required="true" aria-invalid={periodeInvalide && dateAu === '' ? true : undefined} aria-describedby="exs-periode-aide" value={dateAu} onChange={(event) => setDateAu(event.target.value)} />
            </Champ>
            <Aide className="field--full" id="exs-periode-aide">Format JJ/MM/AAAA ; dates de mouvement comprises entre ces deux dates.</Aide>
          </GrilleFormulaire>
          <Ligne>
            <Espace />
            <Bouton aria-describedby="t-criteres" onClick={() => void visualiser()}>
              <Icone nom="search" />
              Visualiser
            </Bouton>
          </Ligne>
        </Carte>

        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de la compilation</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            <BadgesFeux couleur={couleur} />
            <Espace />
            <a
              className="btn btn--ghost btn--small"
              href="#/detail-des-messages"
              aria-describedby="t-controles"
              onClick={(event) => {
                event.preventDefault();
                detailFeux();
              }}
            >
              <Icone nom="info" />
              Détail des messages
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => actualiser()}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" open>
              <a
                className="btn"
                href="#etat-controles"
                aria-describedby="t-controles"
                onClick={(event) => {
                  event.preventDefault();
                  setClesDebloquees(clesDeverrouillees(elements));
                }}
              >
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
        </Carte>

        <Carte id="expeditions" aria-labelledby="t-expeditions">
          <CarteEnTete>
            <CarteTitre id="t-expeditions">Expéditions d'alcool de la période</CarteTitre>
            <Badge>{`${formatNombre(lignes.length)} sorties affichées`}</Badge>
          </CarteEnTete>
          <ZoneTableau>
            <Tableau>
              <caption>{`Sorties d'alcool${campagne.trim() ? ` de la campagne ${campagne.trim()}` : ''}${dateDu && dateAu ? `, du ${formatDate(dateDu)} au ${formatDate(dateAu)}` : ''}`}</caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort="ascending"><span>Date</span><br /><small><span>Campagne</span> · <span>Campagne 1</span></small></th>
                  <th scope="col">Numéro DAE</th>
                  <th scope="col"><span>Distillerie</span><br /><small>N° DIE</small></th>
                  <th scope="col"><span>Distillerie sous-entrepositaire</span><br /><small>N° DIE sous-entrepositaire</small></th>
                  <th scope="col"><span>Sté com. ou acheteur</span><br /><small>Destinataire</small></th>
                  <th scope="col">Produit</th>
                  <th scope="col" className="table__num">Volume en hl à 20°</th>
                  <th scope="col" className="table__num">Degré</th>
                  <th scope="col" className="table__num">Volume en hl AP</th>
                </tr>
              </thead>
              <tbody>
                {affichees.lignes.length === 0 ? (
                  <tr>
                    <td colSpan={9}>Aucune sortie affichée</td>
                  </tr>
                ) : (
                  affichees.lignes.map((ligne, indice) => <LigneSortie key={`${ligne.NUM_DAE}-${ligne.DATE_MVT}-${indice}`} ligne={ligne} />)
                )}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {triees.length > affichees.lignes.length && (
            <Pagination debut={affichees.debut} fin={affichees.fin} total={triees.length} onPrecedent={() => setPage((p) => Math.max(0, p - 1))} onSuivant={() => setPage((p) => p + 1)} />
          )}
        </Carte>

        <Repli titre="Messages des paramètres à l'ouverture">
          <ListeElements>
            {MESSAGES_PARAMETRES.map((m) => (
              <ElementListe key={m.texte}>
                <Badge ton="danger">Erreur</Badge>
                <span className="list__main">
                  <strong>{m.texte}</strong>
                  <small>{m.contexte}</small>
                </span>
              </ElementListe>
            ))}
          </ListeElements>
        </Repli>
      </Pile>

      <Message texte={message} ton={ton} />

      <CartePied>
        <span className="muted">Sorties affichées</span>
        <strong className="amount">{formatNombre(lignes.length)}</strong>
        <Espace />
        <Bouton variante="principal" disabled={!visualise} onClick={() => exporter()}>
          <Icone nom="download" />
          Exporter
        </Bouton>
        <Bouton onClick={() => valider()}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
