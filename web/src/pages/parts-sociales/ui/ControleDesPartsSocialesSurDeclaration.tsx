// Écran construit sur sa maquette (docs/maquettes/fen_parts_controle_sur_dr.html) : mêmes blocs et classes, branché.
import { useEffect, useState, type MouseEvent } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { partsHistoriqueMvtGateway, type LigneControleSurDr } from '../../../entities/parts-historique-mvt';
import {
  Aide,
  Avatar,
  Badge,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  CelluleTitre,
  Champ,
  Choix,
  Espace,
  FilAriane,
  GroupePuces,
  GrilleFormulaire,
  Icone,
  Libelle,
  Ligne,
  MenuDeroulant,
  Montant,
  Pile,
  Point,
  PuceFiltre,
  Saisie,
  Tableau,
  Vide,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { DialogueSelection, Message, MessagesEcran, formatNombre, type MessageDocumente } from '../../../shared/ui';

/**
 * Contrôle des parts sociales sur déclaration de récolte (page `#/controle-des-parts-sociales-sur-declaration`,
 * lot L11), fenêtre d'origine sur le modèle Modele_Traitement_Mere (docs/origine/fen_parts_controle_sur_dr.md).
 * « Visualiser » (RAD_AFFICHE, l. 308-403) : lecture calculée `GET /parts_historique_mvt/controle-sur-dr`
 * (CONTRAT-LOT.md), triée par raison sociale ; rien n'est enregistré.
 * Valeurs à l'ouverture (l. 21-22) : 4 campagnes, 1 part pour 10.
 * « Sélection sur apporteurs » (Sélection sur apporteurs, Menu_APPORTEURS_Modal) : choix des apporteurs dans un dialogue de
 * sélection ; Sel = 2 avec une sélection, 1 sinon (l. 752-789).
 * « Valider » (RAD_VALIDE) : procédure vide à l'origine, rien n'est fait.
 * Feux : controles_champs est vide à l'origine : aucun feu, « Actualiser » et « Déverrouiller les erreurs
 * bloquantes » n'ont rien à recalculer.
 * À reprendre : la sélection d'apporteurs déjà ouverte dans la liste des apporteurs (SC_Selection_Apporteurs,
 * Donne_Enregistrement_Selectionne_Composant_Table) n'est pas transmise entre pages.
 */

const PAGE = 'controle-des-parts-sociales-sur-declaration';

/** Messages du contrôle (docs/specs/fen_parts_controle_sur_dr.md, CONTRAT-LOT.md « controle-sur-dr »). */
const MESSAGES_CONTROLE: MessageDocumente[] = [
  {
    nature: 'Contrôle',
    texte: 'Nombre de campagne(s) à prendre en compte : la valeur doit être différente de 0.',
    contexte: 'Visualiser · nombre de campagnes à 0 (l\'origine reprend la saisie sans message ; message de l\'application)',
  },
  { nature: 'Contrôle', texte: '1 part pour : la valeur doit être différente de 0.', contexte: 'Visualiser · volume d\'une part à 0 (l\'origine reprend la saisie sans message ; message de l\'application)' },
];

type FiltrePartsDr = 'tous' | 'manquantes' | 'depassement';

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function hl(valeur: number | string | undefined): string {
  return `${formatNombre(valeur ?? 0, 2)} hl`;
}

function initiales(raison: string): string {
  return raison
    .split(/\s+/)
    .filter((mot) => mot.length > 2)
    .slice(-2)
    .map((mot) => mot.charAt(0).toUpperCase())
    .join('');
}

/** Valeur mise en gras quand elle n'est pas nulle (Événement 21 : ligne colorée ; ici sans la couleur seule). */
function ValeurControleDr({ valeur, contenu }: Readonly<{ valeur: number | string | undefined; contenu: string }>) {
  return Number(valeur ?? 0) === 0 ? <>{contenu}</> : <strong>{contenu}</strong>;
}

function LigneControlePartsDr({ ligne }: Readonly<{ ligne: LigneControleSurDr }>) {
  const raison = texte(ligne.sRAISON_SOCIALE);
  return (
    <tr>
      <td>
        <CelluleTitre>
          <Avatar aria-hidden="true">{initiales(raison)}</Avatar>
          <span>
            <strong>
              <span>{texte(ligne.sCodeApporteur)}</span> · <span>{raison}</span>
            </strong>
            <small>
              Identifiant <span>{texte(ligne.nIDAPPORTEURS)}</span>
            </small>
          </span>
        </CelluleTitre>
      </td>
      <td className="table__num">{formatNombre(ligne.nNbreParts ?? 0)}</td>
      <td className="table__num">{hl(ligne.mVolumeDR)}</td>
      <td className="table__num">
        <ValeurControleDr valeur={ligne.mVolumeDepassement} contenu={hl(ligne.mVolumeDepassement)} />
      </td>
      <td className="table__num">
        <ValeurControleDr valeur={ligne.mVolumeManquant} contenu={hl(ligne.mVolumeManquant)} />
      </td>
      <td className="table__num">
        <ValeurControleDr valeur={ligne.nNbrePartsDepassement} contenu={formatNombre(ligne.nNbrePartsDepassement ?? 0)} />
      </td>
      <td className="table__num">
        <ValeurControleDr valeur={ligne.nNbrePartsManquant} contenu={formatNombre(ligne.nNbrePartsManquant ?? 0)} />
      </td>
    </tr>
  );
}

function retenueControleDr(ligne: LigneControleSurDr, filtre: FiltrePartsDr, cherche: string): boolean {
  if (filtre === 'manquantes' && !ligne.nNbrePartsManquant) return false;
  if (filtre === 'depassement' && !ligne.nNbrePartsDepassement) return false;
  if (cherche === '') return true;
  return [ligne.sCodeApporteur, ligne.sRAISON_SOCIALE].some((v) => texte(v).toLowerCase().includes(cherche));
}

export default function ControleDesPartsSocialesSurDeclaration() {
  const mouvementsPort = useGateway(partsHistoriqueMvtGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const [nombreRecoltes, setNombreRecoltes] = useState('4');
  const [partPourVolume, setPartPourVolume] = useState('10');
  const [sel, setSel] = useState(1);
  const [selectionApporteurs, setSelectionApporteurs] = useState<number[]>([]);
  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [dialogueApporteurs, setDialogueApporteurs] = useState(false);
  const [rangsChoisis, setRangsChoisis] = useState<number[]>([]);
  const [lignes, setLignes] = useState<LigneControleSurDr[] | null>(null);
  const [message, setMessage] = useState('');
  const [filtre, setFiltre] = useState<FiltrePartsDr>('tous');
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');

  useEffect(() => {
    apporteursPort
      .list()
      .then(setApporteurs)
      .catch((cause: Error) => setMessage(cause.message));
  }, []);

  /** Sélection sur apporteurs : choix des apporteurs ; les rangs déjà retenus sont proposés cochés. */
  function ouvrirSelection() {
    setRangsChoisis(apporteurs.flatMap((a, rang) => (selectionApporteurs.includes(a.IDAPPORTEURS ?? 0) ? [rang] : [])));
    setDialogueApporteurs(true);
  }

  function retenirSelection() {
    const ids = rangsChoisis.map((rang) => apporteurs[rang]?.IDAPPORTEURS ?? 0).filter((id) => id > 0);
    setSelectionApporteurs(ids);
    setSel(ids.length > 0 ? 2 : 1);
    setDialogueApporteurs(false);
  }

  /** Sel (à chaque modification) : 2 ouvre la sélection, 1 l'oublie. */
  function changerSel(valeur: number) {
    if (valeur === 2) {
      ouvrirSelection();
      return;
    }
    setSel(1);
    setSelectionApporteurs([]);
  }

  /** Visualiser (RAD_AFFICHE) : le serveur calcule le contrôle ; [PS-R1] [PS-R2] refus à 0, message de l'API tel quel. */
  async function visualiser() {
    setMessage('');
    try {
      const resultat = await mouvementsPort.controleSurDr({
        nombreRecoltes: Number(nombreRecoltes.replace(',', '.')) || 0,
        partPourVolume: Number(partPourVolume.replace(',', '.')) || 0,
        apporteurs: sel === 2 ? selectionApporteurs : [],
      });
      setLignes(resultat);
    } catch (cause) {
      // Règle d'origine : [PS-R1] [PS-R2] RepriseSaisie sur le champ à 0.
      setMessage((cause as Error).message);
      document.getElementById(Number(nombreRecoltes) === 0 ? 'pc-campagnes' : 'pc-part')?.focus();
    }
  }

  const lien = (action: () => void) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    action();
  };

  const cherche = recherche.trim().toLowerCase();
  const affichees = (lignes ?? []).filter((l) => retenueControleDr(l, filtre, cherche));
  const nombreApporteurs = `${formatNombre(affichees.length)} ${affichees.length > 1 ? 'apporteurs affichés' : 'apporteur affiché'}`;

  return (
    <div data-page={PAGE}>
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/liste-de-l-historique-des-parts">Liste de l'historique des parts sociales</a>
        <span aria-current="page">Contrôle des parts sociales sur déclaration de récolte</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Contrôle des parts sociales sur déclaration de récolte</h1>
          <p className="page-subtitle">Parts détenues par chaque apporteur comparées au volume moyen de ses déclarations de récolte : volumes et parts en dépassement ou manquants.</p>
        </div>
      </div>
      <Message texte={message} ton="erreur" />
      <Pile>
        <Carte id="parametres" aria-labelledby="t-parametres">
          <CarteEnTete>
            <CarteTitre id="t-parametres">Paramètres du contrôle</CarteTitre>
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/liste-des-apporteurs" aria-describedby="t-parametres" onClick={lien(ouvrirSelection)}>
              <Icone nom="filter" />
              Sélection sur apporteurs
            </a>
          </CarteEnTete>
          <Aide>Les champs marqués * sont obligatoires.</Aide>
          <GrilleFormulaire>
            <Champ>
              <Libelle obligatoire htmlFor="pc-campagnes">
                Nombre de campagne(s) à prendre en compte :
              </Libelle>
              <Saisie
                id="pc-campagnes"
                type="number"
                inputMode="numeric"
                min="1"
                aria-required="true"
                aria-describedby="pc-campagnes-aide"
                value={nombreRecoltes}
                onChange={(event) => setNombreRecoltes(event.target.value)}
              />
              <Aide id="pc-campagnes-aide">Nombre entier supérieur à 0 : à 0, « Visualiser » ne lance pas le contrôle.</Aide>
            </Champ>
            <Champ>
              <Libelle obligatoire htmlFor="pc-part">
                1 part pour
              </Libelle>
              <Saisie id="pc-part" inputMode="decimal" aria-required="true" aria-describedby="pc-part-aide" value={partPourVolume} onChange={(event) => setPartPourVolume(event.target.value)} />
              <Aide id="pc-part-aide">Volume couvert par une part sociale, en hl, supérieur à 0 : à 0, « Visualiser » ne lance pas le contrôle.</Aide>
            </Champ>
            <fieldset className="field field--full">
              <legend className="label">Apporteurs</legend>
              <label className="check">
                <Choix name="pc-sel" checked={sel === 1} onChange={() => changerSel(1)} /> Tous les apporteurs
              </label>
              <label className="check">
                <Choix name="pc-sel" checked={sel === 2} onChange={() => changerSel(2)} /> Apporteurs de la sélection
                {sel === 2 ? ` (${formatNombre(selectionApporteurs.length)})` : ''}
              </label>
            </fieldset>
          </GrilleFormulaire>
          <Ligne>
            <Espace />
            <Bouton onClick={() => void visualiser()}>
              <Icone nom="search" />
              Visualiser
            </Bouton>
          </Ligne>
        </Carte>
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier du contrôle</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            <Badge>Pas d'erreur bloquante</Badge>
            <Badge>Pas d'alerte</Badge>
            <Badge ton="succes">
              <Point />
              Conforme
            </Badge>
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles">
              <Icone nom="info" />
              Détail des messages
            </a>
            {/* Actualiser_Feux → controles_champs, vide à l'origine : aucun feu à recalculer. */}
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={() => setMessage('')}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions" open>
              {/* Debloquer_TousFeuxRouge : aucun feu rouge sur cet écran. */}
              <a className="btn" href="#etat-controles" aria-describedby="t-controles" onClick={lien(() => setMessage(''))}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
        </Carte>
        <Carte id="resultat" aria-labelledby="t-resultat">
          <CarteEnTete>
            <CarteTitre id="t-resultat">Résultat du contrôle</CarteTitre>
            <Badge>{nombreApporteurs}</Badge>
          </CarteEnTete>
          <BarreOutils role="search" aria-label="Rechercher et filtrer les apporteurs contrôlés">
            <Saisie
              className="search"
              type="search"
              id="pc-recherche"
              aria-label="Rechercher un apporteur par code ou raison sociale"
              placeholder="Code ou raison sociale"
              value={saisieRecherche}
              onChange={(event) => setSaisieRecherche(event.target.value)}
            />
            <GroupePuces role="group" aria-label="Filtrer les apporteurs">
              <PuceFiltre actif={filtre === 'tous'} onClick={() => setFiltre('tous')}>
                Tous
              </PuceFiltre>
              <PuceFiltre actif={filtre === 'manquantes'} onClick={() => setFiltre('manquantes')}>
                Avec parts manquantes
              </PuceFiltre>
              <PuceFiltre actif={filtre === 'depassement'} onClick={() => setFiltre('depassement')}>
                Avec parts en dépassement
              </PuceFiltre>
            </GroupePuces>
            <Bouton variante="fantome" taille="petit" onClick={() => setRecherche(saisieRecherche)}>
              <Icone nom="search" />
              Rechercher
            </Bouton>
          </BarreOutils>
          <ZoneTableau>
            <Tableau>
              <caption>{`Parts sociales et volume DR moyen sur ${texte(nombreRecoltes)} campagne(s), à raison d'une part pour ${formatNombre(Number(partPourVolume.replace(',', '.')) || 0, 2)} hl`}</caption>
              <thead>
                <tr>
                  <th scope="col" aria-sort="ascending">
                    <span>Code apporteur</span> · <span>Raison sociale</span>
                    <br />
                    <small>Identifiant apporteur</small>
                  </th>
                  <th scope="col" className="table__num">
                    Parts
                  </th>
                  <th scope="col" className="table__num">
                    Volume DR moyen
                  </th>
                  <th scope="col" className="table__num">
                    Volume dépassement
                  </th>
                  <th scope="col" className="table__num">
                    Volume manquant
                  </th>
                  <th scope="col" className="table__num">
                    Parts dépassement
                  </th>
                  <th scope="col" className="table__num">
                    Parts manquantes
                  </th>
                </tr>
              </thead>
              <tbody>
                {affichees.map((ligne) => (
                  <LigneControlePartsDr key={ligne.nIDAPPORTEURS} ligne={ligne} />
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          {affichees.length === 0 && <Vide>{lignes === null ? 'Lancer « Visualiser » pour afficher le contrôle.' : 'Aucun apporteur à afficher.'}</Vide>}
          <MessagesEcran titre="Messages du contrôle et des paramètres" messages={MESSAGES_CONTROLE} />
        </Carte>
      </Pile>
      <CartePied>
        <span className="muted">Apporteurs contrôlés</span>
        <Montant>
          <strong>{formatNombre(lignes?.length ?? 0)}</strong>
        </Montant>
        <Espace />
        {/* RAD_VALIDE : procédure vide à l'origine. */}
        <Bouton variante="principal" onClick={() => setMessage('')}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
      {dialogueApporteurs && (
        <DialogueSelection
          ecran="liste-des-apporteurs"
          titre="Sélection sur apporteurs"
          multiple
          colonnes={[
            { nom: 'CODE_APPORTEUR', libelle: 'Code apporteur' },
            { nom: 'RAISON_SOCIALE', libelle: 'Raison sociale' },
          ]}
          lignes={apporteurs as unknown as Array<Record<string, unknown>>}
          selection={rangsChoisis}
          onSelection={setRangsChoisis}
          onFermer={() => setDialogueApporteurs(false)}
          actions={[
            { nom: 'selectionner', libelle: 'Sélectionner', principal: true, onClick: retenirSelection },
            { nom: 'fermer', libelle: 'Fermer', onClick: () => setDialogueApporteurs(false) },
          ]}
        />
      )}
    </div>
  );
}
