import { useEffect, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { sysChampsComplementsDefinitionGateway } from '../../../entities/sys-champs-complements-definition';
import { sysChampsComplementsValeursGateway } from '../../../entities/sys-champs-complements-valeurs';
import { useGateway } from '../../../shared/di';
import { ouvrir, useValeursDialogue } from '../../../shared/router';
import { Aide, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Case, Espace, Icone, Libelle, Montant, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import { Dialogue, FilArianePage, Message, formatDate, formatNombre } from '../../../shared/ui';
import {
  basculerLigne,
  colonnesDesDefinitions,
  enregistrementsSelectionnes,
  lignesCherchees,
  lignesDesValeurs,
  nombreAffiche,
  titreDeLaListe,
  valeurBooleenne,
  type ColonneComplement,
  type LigneComplement,
} from '../model/liste-complements';
import { MESSAGE_FICHE_DEJA_OUVERTE, libelleBoutonPrincipal, suiteModifier } from '../model/liste-complements-libre';

/**
 * Page « Compléments » (lot L4 — Paramétrage) : valeurs des champs complémentaires d'une table, fiche par
 * fiche, avec l'action « Modifier », d'après sa maquette (docs/maquettes/fen_liste_complements_libre.html),
 * sa spécification (docs/specs/fen_liste_complements_libre.md) et le code d'origine
 * (docs/origine/fen_liste_complements_libre.md).
 *
 * L'origine reçoit tout de son appelant : table (sTable), campagne (nCampagne), fiche à ouvrir
 * (sFenetreModif) et son mode (sModeAffichage), colonnes avant et après, filtres. Ouverte par son adresse,
 * la page n'en reçoit pas (useValeursDialogue vide) : la liste est alors vide, comme à l'origine sans table.
 *
 * À reprendre : colonnes de la table avant et après les champs complémentaires (tabColonneAvant,
 * tabColonneApres) et filtres de l'appelant (HFiltre de sfiltre et sfiltreChampsComple) : ils portent sur
 * une table quelconque, sans opération générique de lecture dans openapi.json ni CONTRAT-LOT.md.
 * À reprendre : grisage des boutons de la fenêtre principale (Plan = 0), barre des écrans ouverts
 * (Ajoute_Boutons_Barre, PriseFocus_Boutons_Barre, Supprime_Boutons_Barre) et style de table du logiciel
 * appelant : propres aux fenêtres MDI du poste (DEC-30), sans équivalent dans la page.
 */

interface Ouverture {
  table: string;
  campagne: number | undefined;
  ficheModif: string;
  modeAffichage: string;
}

function lireOuverture(valeurs: Readonly<Record<string, unknown>>): Ouverture {
  const texte = (cle: string) => (typeof valeurs[cle] === 'string' ? (valeurs[cle] as string) : '');
  const campagne = Number(valeurs.nCampagne);
  return {
    table: texte('sTable'),
    campagne: valeurs.nCampagne === undefined || Number.isNaN(campagne) ? undefined : campagne,
    ficheModif: texte('sFenetreModif'),
    modeAffichage: texte('sModeAffichage'),
  };
}

/** Cellule d'un champ complémentaire, selon la saisie de sa colonne (CreerColonne). */
function rendreCellule(ligne: LigneComplement, colonne: ColonneComplement) {
  const valeur = ligne.valeurs[colonne.cle];
  if (colonne.nature === 'booleen') {
    const active = valeurBooleenne(valeur);
    const idEtat = `l${ligne.id}-${colonne.cle}`;
    return (
      <td key={colonne.cle}>
        <Libelle className="check">
          <Case className={active ? 'switch' : 'switch switch--off'} checked={active} readOnly disabled aria-labelledby={`l${ligne.id} ${idEtat}`} />{' '}
          <span id={idEtat}>{active ? 'Oui' : 'Non'}</span>
        </Libelle>
      </td>
    );
  }
  if (colonne.nature === 'nombre') return <td key={colonne.cle} className="table__num">{formatNombre(nombreAffiche(valeur))}</td>;
  if (colonne.nature === 'date') return <td key={colonne.cle}>{formatDate(valeur) || valeur}</td>;
  return <td key={colonne.cle}>{valeur}</td>;
}

export default function Complements3() {
  const definitionsPort = useGateway(sysChampsComplementsDefinitionGateway);
  const valeursPort = useGateway(sysChampsComplementsValeursGateway);
  const ouverture = lireOuverture(useValeursDialogue());
  const [colonnes, setColonnes] = useState<ColonneComplement[]>([]);
  const [lignes, setLignes] = useState<LigneComplement[]>([]);
  const [saisieRecherche, setSaisieRecherche] = useState('');
  const [recherche, setRecherche] = useState('');
  const [selection, setSelection] = useState<number[]>([]);
  const [erreur, setErreur] = useState<string | null>(null);
  /** FenEtat(sFenetreModif) : la fiche ouverte par « Modifier » n'est pas encore refermée. */
  const [ficheOuverte, setFicheOuverte] = useState(false);
  const [questionDejaOuverte, setQuestionDejaOuverte] = useState(false);

  /**
   * ChargerTableauChampsComple, CreerTableChampsComple, AjouterValeurTable : colonnes par la lecture du contrat
   * du lot (GET /sys_champs_complements_definition/colonnes?table=…), valeurs par fiche par la ressource
   * SYS_CHAMPS_COMPLEMENTS_VALEURS (DEC-29). Sans table transmise, rien n'est lu (`table` exigée par l'API).
   * À reprendre : les fiches elles-mêmes (apporteurs de la maquette) sont celles de la table de l'appelant
   * (HFiltre(sTable, …)) : aucun appelant n'est connu dans les documents et aucune lecture générique d'une
   * table quelconque n'existe ; elles se liront par l'API de la ressource de l'appelant (son lot).
   */
  async function charger() {
    if (ouverture.table === '') return;
    try {
      const [lues, valeurs] = await Promise.all([definitionsPort.colonnes(ouverture.table), valeursPort.list()]);
      const retenues = lues.map((colonne) => colonne.definition);
      setColonnes(colonnesDesDefinitions(retenues));
      setLignes(lignesDesValeurs(valeurs, retenues, ouverture.campagne));
      setErreur(null);
    } catch (cause) {
      setErreur((cause as Error).message);
    }
  }

  useEffect(() => {
    void charger();
  }, [ouverture.table, ouverture.campagne]);

  const affichees = lignesCherchees(lignes, recherche);

  /**
   * Modifier : fiche de l'appelant (sFenetreModif) ouverte dans son mode (sModeAffichage) sur les
   * enregistrements sélectionnés (« id|id… ») ; rien sans sélection. Au retour, la liste est relue
   * (prise de focus d'origine : TableAffiche).
   * À reprendre : noms des valeurs d'ouverture de la fiche, à convenir avec le lot de chaque fiche appelée.
   */
  function modifier(choisies: readonly number[]) {
    const enregistrements = enregistrementsSelectionnes(affichees, choisies);
    const suite = suiteModifier(enregistrements, ficheOuverte);
    // [PAR-R6] fiche déjà ouverte : question d'origine (Réafficher / Annuler).
    if (suite === 'deja-ouverte') {
      setQuestionDejaOuverte(true);
      return;
    }
    if (suite === 'rien' || ouverture.ficheModif === '') return;
    setFicheOuverte(true);
    ouvrir(ouverture.ficheModif, { sModeAffichage: ouverture.modeAffichage, sEnregistrement_Selectionnes: enregistrements }, () => {
      setFicheOuverte(false);
      void charger();
    });
  }

  function choisir(event: MouseEvent<HTMLTableRowElement> | KeyboardEvent<HTMLTableRowElement>, id: number) {
    setSelection((courante) => basculerLigne(courante, id, event.ctrlKey || event.metaKey));
  }

  /** La ligne sous le pointeur ou le focus fait partie de la sélection, comme dans la table d'origine. */
  function selectionAvec(id: number): number[] {
    return selection.includes(id) ? selection : [id];
  }

  /** Touche Entrée sur la liste : Modifier (ToucheEnfoncée(VK_RETURN)) ; Espace choisit la ligne. */
  function auClavier(event: KeyboardEvent<HTMLTableRowElement>, id: number) {
    if (event.key === 'Enter') {
      event.preventDefault();
      setSelection(selectionAvec(id));
      modifier(selectionAvec(id));
    } else if (event.key === ' ') {
      event.preventDefault();
      choisir(event, id);
    }
  }

  function rechercher() {
    setRecherche(saisieRecherche);
    setSelection([]);
  }

  const titre = titreDeLaListe(ouverture.table).trim();
  const nombre = formatNombre(affichees.length);

  return (
    <div data-page={"complements-3"}>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: '' }, { libelle: 'Compléments' }]} />
      <div className="page-header">
        <div>
          <h1 className="page-title">Compléments</h1>
          <p className="page-subtitle">{ouverture.table === '' ? 'Valeurs des champs complémentaires, fiche par fiche' : `Valeurs des champs complémentaires, fiche par fiche · table ${ouverture.table}`}</p>
        </div>
      </div>
      <Message texte={erreur} ton="erreur" />
      <Carte data-page="complements-3" aria-labelledby="t-liste">
        <CarteEnTete>
          <CarteTitre id="t-liste">{titre}</CarteTitre>
          <Badge>{affichees.length > 1 ? `${nombre} apporteurs affichés` : `${nombre} apporteur affiché`}</Badge>
        </CarteEnTete>
        <div className="toolbar" role="search" aria-label="Rechercher un apporteur">
          <Saisie
            className="search"
            type="search"
            id="recherche"
            aria-label="Rechercher un apporteur par nom ou code"
            placeholder="Nom ou code apporteur"
            value={saisieRecherche}
            onChange={(event) => setSaisieRecherche(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') rechercher();
            }}
          />
          <Bouton variante="fantome" taille="petit" onClick={rechercher}>
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </div>
        <div className="toolbar">
          <Bouton taille="petit" aria-describedby="regle-modifier" onClick={() => modifier(selection)}>
            <Icone nom="edit" />
            {libelleBoutonPrincipal(ouverture.modeAffichage)}
          </Bouton>
          <Aide id="regle-modifier">{`Ouvre la fiche de l'apporteur sélectionné. Si une fiche de cette liste est déjà ouverte, l'application le signale : « ${MESSAGE_FICHE_DEJA_OUVERTE} »`}</Aide>
        </div>
        <ZoneTableau>
          <Tableau>
            <caption>{`Valeurs des champs complémentaires pour chaque apporteur${ouverture.table === '' ? '' : ` de la table ${ouverture.table}`}`}</caption>
            <thead>
              <tr>
                <th scope="col">
                  Apporteur
                </th>
                {colonnes.map((colonne) => (
                  <th key={colonne.cle} scope="col" className={colonne.nature === 'nombre' ? 'table__num' : undefined}>
                    {colonne.libelle}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {affichees.map((ligne) => {
                const choisie = selection.includes(ligne.id);
                return (
                  <tr
                    key={ligne.id}
                    className={choisie ? 'is-selected' : undefined}
                    aria-selected={choisie}
                    tabIndex={0}
                    onClick={(event) => choisir(event, ligne.id)}
                    onDoubleClick={() => modifier(selectionAvec(ligne.id))}
                    onKeyDown={(event) => auClavier(event, ligne.id)}
                  >
                    <td>
                      <div className="cell-main">
                        <span>
                          <strong id={`l${ligne.id}`}>{ligne.id}</strong>
                        </span>
                      </div>
                    </td>
                    {colonnes.map((colonne) => rendreCellule(ligne, colonne))}
                  </tr>
                );
              })}
            </tbody>
          </Tableau>
        </ZoneTableau>
      </Carte>
      <CartePied>
        <span className="muted">Apporteurs</span>
        <Montant>{nombre}</Montant>
        <Espace />
      </CartePied>
      {questionDejaOuverte && (
        <Dialogue
          titre={MESSAGE_FICHE_DEJA_OUVERTE}
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestionDejaOuverte(false)}
          actions={
            <>
              {/* 2 : Annuler → RETOUR */}
              <Bouton variante="fantome" autoFocus onClick={() => setQuestionDejaOuverte(false)}>
                Annuler
              </Bouton>
              {/* 1 : Réafficher → DonneFocus(sFenetreModif) : la fiche est le dialogue du dessus. */}
              <Bouton variante="principal" onClick={() => setQuestionDejaOuverte(false)}>
                Réafficher
              </Bouton>
            </>
          }
        />
      )}
    </div>
  );
}
