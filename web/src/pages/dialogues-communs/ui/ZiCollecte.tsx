import { useCallback, useEffect, useState } from 'react';
import { basePaiementCollecteGateway, type LigneCollecteSaisie } from '../../../entities/base-paiement-collecte';
import { campagnesGateway } from '../../../entities/campagnes';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { Bouton, Carte, Champ, Libelle, Liste, Saisie } from '../../../shared/ds';
import { useValeursDialogue } from '../../../shared/router';
import { EnTetePage, Message, QuestionOuiNon, TableauDonnees, type ColonneTableau } from '../../../shared/ui';

/**
 * Fenêtre interne ZI_COLLECTE (docs/origine/zi_collecte.md), lot L20 — Dialogues communs : saisie en masse de la
 * collecte, ouverte par Collecte (FI_COLLECTE). Contrat : CONTRAT.md « ZI_COLLECTE ».
 *
 * CHARGE_COLLECTE(nIDAPPORTEURS_Recu, nCampagneDefaut_Recue = 0, bsaisieMultiCampagne_Recue = Vrai) : valeurs
 * reçues de l'appelant (`IDAPPORTEURS`, `CAMPAGNE`, `SAISIE_MULTI_CAMPAGNE`) ; ouverte seule, valeurs par défaut.
 */

/** Ligne de la grille telle qu'on la saisit (décimaux en texte). */
type LigneSaisie = LigneCollecteSaisie & { modifiee?: boolean };

function entierRecu(valeur: unknown, defaut: number): number {
  const n = typeof valeur === 'string' ? Number(valeur) : valeur;
  return typeof n === 'number' && Number.isFinite(n) ? Math.trunc(n) : defaut;
}

export default function ZiCollecte() {
  const collectes = useGateway(basePaiementCollecteGateway);
  const campagnesPort = useGateway(campagnesGateway);
  const societes = useGateway(societeGateway);
  const recues = useValeursDialogue();
  const idApporteur = entierRecu(recues.IDAPPORTEURS, 0);
  const campagneDefaut = entierRecu(recues.CAMPAGNE, 0);
  const saisieMultiCampagne = recues.SAISIE_MULTI_CAMPAGNE === undefined ? true : recues.SAISIE_MULTI_CAMPAGNE === true;

  const [campagnes, setCampagnes] = useState<number[]>([]);
  // Campagne d'affectation des parts sociales = nCampagne_Defaut
  const [campagne, setCampagne] = useState(campagneDefaut);
  const [campagneEnCours, setCampagneEnCours] = useState(0);
  const [lignes, setLignes] = useState<LigneSaisie[]>([]);
  // CHARGE_COLLECTE remplit la grille avant l'affichage de la fenêtre : l'écran attend sa première lecture.
  const [chargee, setChargee] = useState(false);
  const [selection, setSelection] = useState<number | null>(null);
  const [question, setQuestion] = useState<{ texte: string; ligne: LigneSaisie } | null>(null);
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<'info' | 'succes' | 'erreur'>('info');

  const signaler = (texte: string, nature: 'info' | 'succes' | 'erreur') => {
    setTon(nature);
    setMessage(texte);
  };

  // combos.Charge_Combo_Sur_Table(Campagne d'affectation des parts sociales, CAMPAGNES, …, CAMPAGNE desc, Vrai, variables.sToutes)
  useEffect(() => {
    campagnesPort
      .list()
      .then((lues) =>
        setCampagnes(
          [...new Set(lues.map((c) => c.CAMPAGNE).filter((n): n is number => typeof n === 'number'))].sort((a, b) => b - a),
        ),
      )
      .catch((cause: Error) => signaler(cause.message, 'erreur'));
    // variables.nCampagneEnCours : campagne en cours de la société (HLitPremier(SOCIETE)).
    societes
      .list()
      .then((lues) => {
        const enCours = lues[0]?.CampagneEnCours;
        setCampagneEnCours(typeof enCours === 'number' ? enCours : 0);
      })
      .catch(() => setCampagneEnCours(0));
  }, [campagnesPort, societes]);

  // AFFICHE_COLLECTE (à l'ouverture et à la sélection d'une campagne dans Campagne d'affectation des parts sociales).
  const afficher = useCallback(() => {
    collectes
      .lignesSaisie({ IDAPPORTEURS: idApporteur, CAMPAGNE: campagne })
      .then((lues) => {
        setLignes(lues);
        setSelection(null);
      })
      .catch((cause: Error) => signaler(cause.message, 'erreur'))
      .finally(() => setChargee(true));
  }, [collectes, idApporteur, campagne]);

  useEffect(() => afficher(), [afficher]);

  function modifier(rang: number, champ: 'CAMPAGNE' | 'ALCOOL' | 'TARIF' | 'MONTANT', valeur: string) {
    setLignes((actuelles) =>
      actuelles.map((ligne, i) => {
        if (i !== rang) return ligne;
        if (champ === 'CAMPAGNE') return { ...ligne, CAMPAGNE: entierRecu(valeur, 0), modifiee: true };
        return { ...ligne, [champ]: valeur, modifiee: true };
      }),
    );
  }

  // Événement 19 (entrée dans une ligne nouvelle) : apporteur reçu, campagne choisie, sinon la campagne en cours.
  function entrerDansLaLigne(rang: number) {
    setSelection(rang);
    setLignes((actuelles) =>
      actuelles.map((ligne, i) => {
        if (i !== rang || ligne.IDBASE_PAIEMENT_COLLECTE !== 0) return ligne;
        const apporteur = idApporteur !== 0 ? idApporteur : ligne.IDAPPORTEURS;
        if (ligne.CAMPAGNE !== 0) return { ...ligne, IDAPPORTEURS: apporteur };
        return { ...ligne, IDAPPORTEURS: apporteur, CAMPAGNE: campagne > 0 ? campagne : campagneEnCours };
      }),
    );
  }

  // Événement 20 (validation de la ligne) : HModifie si IDBASE_PAIEMENT_COLLECTE > 0, sinon HAjoute ;
  // MONTANT = Arrondi(ALCOOL × TARIF, 2) recalculé par le serveur (sortie d'ALCOOL / TARIF).
  async function enregistrer(rang: number) {
    const ligne = lignes[rang];
    if (!ligne?.modifiee) return;
    try {
      const collecte = await collectes.enregistrerSaisie({
        IDBASE_PAIEMENT_COLLECTE: ligne.IDBASE_PAIEMENT_COLLECTE,
        IDAPPORTEURS: ligne.IDAPPORTEURS,
        CAMPAGNE: ligne.CAMPAGNE,
        ALCOOL: ligne.ALCOOL,
        TARIF: ligne.TARIF,
        MONTANT: ligne.MONTANT,
      });
      signaler('Enregistré.', 'succes');
      if (collecte === null) {
        // CAMPAGNE = 0 : la ligne est retirée de la grille.
        afficher();
        return;
      }
      setLignes((actuelles) =>
        actuelles.map((l, i) =>
          i === rang
            ? {
                ...l,
                IDBASE_PAIEMENT_COLLECTE: collecte.IDBASE_PAIEMENT_COLLECTE ?? l.IDBASE_PAIEMENT_COLLECTE,
                MONTANT: collecte.MONTANT === undefined ? l.MONTANT : String(collecte.MONTANT),
                modifiee: false,
              }
            : l,
        ),
      );
    } catch (cause) {
      signaler(cause instanceof Error ? cause.message : String(cause), 'erreur');
    }
  }

  // Supp_COLLECTE : sans ligne sélectionnée, rien ; sinon ouinon(non, « Confirmez-vous la suppression … ? ») posée
  // d'après la ligne de la grille (rs, CAMPAGNE) AVANT toute lecture ou suppression (docs/origine/zi_collecte.md l. 415) ;
  // sur Oui seulement, la suppression part, confirmée. Une ligne vide : HLitRecherchePremier ne trouve rien.
  function supp() {
    if (selection === null) return;
    const ligne = lignes[selection];
    if (!ligne) return;
    setQuestion({
      texte: `Confirmez-vous la suppression de la ligne de collecte de ${ligne.RAISON_SOCIALE} campagne : ${ligne.CAMPAGNE} ?`,
      ligne,
    });
  }

  function retirer(ligne: LigneSaisie) {
    setLignes((actuelles) => actuelles.filter((l) => l !== ligne));
    setSelection(null);
    signaler('Enregistré.', 'succes');
  }

  async function repondreOui() {
    if (!question) return;
    const { ligne } = question;
    setQuestion(null);
    if (ligne.IDBASE_PAIEMENT_COLLECTE <= 0) return;
    try {
      const resultat = await collectes.supprimerSaisie(ligne.IDBASE_PAIEMENT_COLLECTE, true);
      if (resultat.statut === 'faite') retirer(ligne);
    } catch (cause) {
      signaler(cause instanceof Error ? cause.message : String(cause), 'erreur');
    }
  }

  const saisie = (rang: number, champ: 'ALCOOL' | 'TARIF' | 'MONTANT', libelle: string) => (ligne: LigneSaisie) => (
    <Saisie
      aria-label={`${libelle} — ${ligne.RAISON_SOCIALE}`}
      inputMode="decimal"
      value={ligne[champ]}
      onFocus={() => entrerDansLaLigne(rang)}
      onChange={(event) => modifier(rang, champ, event.target.value)}
      onBlur={() => void enregistrer(rang)}
    />
  );

  const colonnes: Array<ColonneTableau<LigneSaisie>> = [
    { cle: 'IDBASE_PAIEMENT_COLLECTE', libelle: 'Identifiant', numerique: true },
    // RS et CODEAPPORTEUR visibles si aucun apporteur n'est reçu (nIDAPPORTEURS = 0).
    ...(idApporteur === 0
      ? [
          { cle: 'CODE_APPORTEUR', libelle: 'Code' },
          { cle: 'RAISON_SOCIALE', libelle: 'Raison sociale' },
        ]
      : []),
    // CAMPAGNE visible en saisie multi-campagne ; non saisissable sur une ligne enregistrée (RepriseSaisie).
    ...(saisieMultiCampagne
      ? [
          {
            cle: 'CAMPAGNE',
            libelle: 'Campagne',
            numerique: true,
            rendu: (ligne: LigneSaisie, rang: number) => (
              <Saisie
                aria-label={`Campagne — ${ligne.RAISON_SOCIALE}`}
                inputMode="numeric"
                value={ligne.CAMPAGNE === 0 ? '' : String(ligne.CAMPAGNE)}
                readOnly={ligne.IDBASE_PAIEMENT_COLLECTE > 0}
                onFocus={() => entrerDansLaLigne(rang)}
                onChange={(event) => modifier(rang, 'CAMPAGNE', event.target.value)}
                onBlur={() => void enregistrer(rang)}
              />
            ),
          },
        ]
      : []),
    { cle: 'ALCOOL', libelle: 'Alcool', numerique: true, rendu: (l, rang) => saisie(rang, 'ALCOOL', 'Alcool')(l) },
    { cle: 'TARIF', libelle: 'Tarif', numerique: true, rendu: (l, rang) => saisie(rang, 'TARIF', 'Tarif')(l) },
    { cle: 'MONTANT', libelle: 'Montant', numerique: true, rendu: (l, rang) => saisie(rang, 'MONTANT', 'Montant')(l) },
    { cle: 'FACTURE', libelle: 'Facture' },
  ];

  if (!chargee) return <section className="screen" aria-busy="true" />;

  return (
    <section className="screen" data-page={"zi-collecte"}>
      <EnTetePage
        titre="Saisie de la collecte"
        actions={
          <Bouton variante="danger" onClick={() => supp()}>
            Supp
          </Bouton>
        }
      />
      <Carte>
        <Champ>
          <Libelle htmlFor="champ-Cmb_Campagne">Campagne :</Libelle>
          {/* Cmb_Campagne..grise = pas bSaisieMultiCampagne */}
          <Liste
            id="champ-Cmb_Campagne"
            value={String(campagne)}
            disabled={!saisieMultiCampagne}
            onChange={(event) => setCampagne(entierRecu(event.target.value, 0))}
          >
            {/* À reprendre : libellé de variables.sToutes (entrée « toutes les campagnes ») absent des documents. */}
            <option value="0">—</option>
            {campagnes.map((c) => (
              <option key={c} value={String(c)}>
                {c}
              </option>
            ))}
            {campagne > 0 && !campagnes.includes(campagne) && <option value={String(campagne)}>{campagne}</option>}
          </Liste>
        </Champ>
      </Carte>
      <TableauDonnees
        legende="Collecte par apporteur"
        colonnes={colonnes}
        lignes={lignes}
        cleLigne={(ligne, rang) => `${ligne.IDAPPORTEURS}-${ligne.IDBASE_PAIEMENT_COLLECTE}-${rang}`}
        selection={selection === null ? [] : [selection]}
        onSelection={(rang) => setSelection(rang)}
      />
      <Message texte={message} ton={ton} />
      {question && <QuestionOuiNon question={question.texte} danger onOui={() => void repondreOui()} onNon={() => setQuestion(null)} />}
    </section>
  );
}
