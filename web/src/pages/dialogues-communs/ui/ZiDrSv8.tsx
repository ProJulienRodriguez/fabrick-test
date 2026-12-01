import { useCallback, useEffect, useState } from 'react';
import { campagnesGateway } from '../../../entities/campagnes';
import { declarationRecolteGateway } from '../../../entities/declaration-recolte';
import { societeGateway } from '../../../entities/societe';
import { sv8ProduitGateway, type Sv8Produit } from '../../../entities/sv8-produit';
import { sv8VolumeGateway, type DetailSv8 } from '../../../entities/sv8-volume';
import { zoneViticoleGateway, type ZoneViticole } from '../../../entities/zone-viticole';
import { useGateway } from '../../../shared/di';
import { Bouton, Carte, Champ, Libelle, Liste } from '../../../shared/ds';
import { useValeursDialogue } from '../../../shared/router';
import { EnTetePage, Message, QuestionOuiNon } from '../../../shared/ui';
import ZiDrSv8Declarations from './ZiDrSv8Declarations';
import ZiDrSv8Detail, { type ChampSv8, type ChoixSv8 } from './ZiDrSv8Detail';
import {
  campagneDuDetail,
  entierRecu,
  entreeDansLaLigne,
  ligneEnregistree,
  ligneModifiee,
  lignesDuDetail,
  questionSuppressionDeclaration,
  questionSuppressionSv8,
  rangApresRetrait,
  rangRetenu,
  saisieDeLaLigne,
  saisieDeLaLigneSv8,
  texteDecimal,
  type ChampDr,
  type ContexteSaisie,
  type LigneDr,
  type LigneSv8Saisie,
  type RepereLigne,
} from './zi-dr-sv8.lignes';

/**
 * Fenêtre interne ZI_DR_SV8 (docs/origine/zi_dr_sv8.md), lot L20 — Dialogues communs : saisie en masse des
 * déclarations de récolte (plan 1) et détail SV8 d'un apporteur sur une campagne (plan 2), ouverte par
 * Déclaration de récolte / SV8 (FI_DR). Contrat : CONTRAT.md « ZI_DR_SV8 ».
 *
 * CHARGE_DR_SV8(nIDAPPORTEURS_Recu, nCampagneDefaut_Recue = 0, bsaisieMultiCampagne_Recue = Vrai) : valeurs reçues de
 * l'appelant (`IDAPPORTEURS`, `CAMPAGNE`, `SAISIE_MULTI_CAMPAGNE`) ; ouverte seule, valeurs par défaut.
 * Les plans d'origine (ZI_DR_SV8..Plan) deviennent deux vues de la même page.
 * Supp_DECLARATION et Supp_SV8 restent tous deux dans la barre d'actions, chacun actif sur le plan de sa grille ;
 * Retour1 est présent sur les deux plans (déduction : le plan de chaque bouton n'est pas dans les documents).
 */

type Question =
  | { nature: 'declaration'; texte: string; ligne: LigneDr }
  | { nature: 'sv8'; texte: string; rang: number }
  | { nature: 'zone'; texte: string; idZone: number };

type Ton = 'info' | 'succes' | 'erreur';

const texteErreur = (cause: unknown): string => (cause instanceof Error ? cause.message : String(cause));

export default function ZiDrSv8() {
  const declarations = useGateway(declarationRecolteGateway);
  const sv8 = useGateway(sv8VolumeGateway);
  const campagnesPort = useGateway(campagnesGateway);
  const societes = useGateway(societeGateway);
  const zonesPort = useGateway(zoneViticoleGateway);
  const produitsPort = useGateway(sv8ProduitGateway);
  const recues = useValeursDialogue();
  const idApporteur = entierRecu(recues.IDAPPORTEURS, 0);
  const campagneDefaut = entierRecu(recues.CAMPAGNE, 0);
  const saisieMultiCampagne = recues.SAISIE_MULTI_CAMPAGNE === undefined ? true : recues.SAISIE_MULTI_CAMPAGNE === true;

  const [plan, setPlan] = useState<1 | 2>(1);
  const [produitDefaut, setProduitDefaut] = useState(0);
  const [campagnes, setCampagnes] = useState<number[]>([]);
  const [zones, setZones] = useState<ZoneViticole[]>([]);
  const [produits, setProduits] = useState<Sv8Produit[]>([]);
  // Campagne d'affectation des parts sociales = nCampagne_Defaut
  const [campagne, setCampagne] = useState(campagneDefaut);
  const [campagneEnCours, setCampagneEnCours] = useState(0);
  const [lignes, setLignes] = useState<LigneDr[]>([]);
  // CHARGE_DR_SV8 remplit la grille avant l'affichage de la fenêtre : l'écran attend sa première lecture.
  const [chargee, setChargee] = useState(false);
  const [selection, setSelection] = useState<number | null>(null);
  const [detail, setDetail] = useState<DetailSv8 | null>(null);
  const [lignesSv8, setLignesSv8] = useState<LigneSv8Saisie[]>([]);
  const [selectionSv8, setSelectionSv8] = useState<number | null>(null);
  const [question, setQuestion] = useState<Question | null>(null);
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<Ton>('info');
  const contexte: ContexteSaisie = { idApporteur, campagne, campagneEnCours };

  const signaler = useCallback((texte: string, nature: Ton) => {
    setTon(nature);
    setMessage(texte);
  }, []);

  // Déclarations globales : Parametre_Lit("Apporteurs[DRSV8]", …) ([COM-R3], [COM-R4], [COM-R5] au serveur) ;
  // SI nIDSV8_PRODUIT_Defaut > 0, VOLUME_SV8 et ALCOOL_SV8 sont saisissables, sinon en affichage seul.
  useEffect(() => {
    declarations
      .reglagesSaisie()
      .then((reglages) => setProduitDefaut(reglages.IDSV8_PRODUIT_Defaut))
      .catch((cause: unknown) => signaler(texteErreur(cause), 'erreur'));
  }, [declarations, signaler]);

  // Combos.Charge_Combo_Sur_Table : produits SV8, zones viticoles, campagnes (CAMPAGNE desc) ; campagne en cours.
  useEffect(() => {
    produitsPort
      .list()
      .then(setProduits)
      .catch((cause: unknown) => signaler(texteErreur(cause), 'erreur'));
    zonesPort
      .list()
      .then(setZones)
      .catch((cause: unknown) => signaler(texteErreur(cause), 'erreur'));
    campagnesPort
      .list()
      .then((lues) =>
        setCampagnes([...new Set(lues.map((c) => c.CAMPAGNE).filter((n): n is number => typeof n === 'number'))].sort((a, b) => b - a)),
      )
      .catch((cause: unknown) => signaler(texteErreur(cause), 'erreur'));
    // variables.nCampagneEnCours : campagne en cours de la société (HLitPremier(SOCIETE)).
    societes
      .list()
      .then((lues) => {
        const enCours = lues[0]?.CampagneEnCours;
        setCampagneEnCours(typeof enCours === 'number' ? enCours : 0);
      })
      .catch(() => setCampagneEnCours(0));
  }, [produitsPort, zonesPort, campagnesPort, societes, signaler]);

  // AFFICHE_DR (à l'ouverture, au choix d'une campagne dans Campagne d'affectation des parts sociales et par « Retour »).
  const afficher = useCallback(
    (repere?: RepereLigne) => {
      declarations
        .lignesSaisie({ IDAPPORTEURS: idApporteur, CAMPAGNE: campagne })
        .then((lues) => {
          setLignes(lues);
          setSelection(rangRetenu(lues, repere));
        })
        .catch((cause: unknown) => signaler(texteErreur(cause), 'erreur'))
        .finally(() => setChargee(true));
    },
    [declarations, idApporteur, campagne, signaler],
  );

  useEffect(() => afficher(), [afficher]);

  function entrer(rang: number) {
    setSelection(rang);
    setLignes((actuelles) => actuelles.map((ligne, i) => (i === rang ? entreeDansLaLigne(ligne, contexte) : ligne)));
  }

  function modifier(rang: number, champ: ChampDr, valeur: string) {
    setLignes((actuelles) => actuelles.map((ligne, i) => (i === rang ? ligneModifiee(ligne, champ, valeur) : ligne)));
  }

  /** VALIDE_SAISIE_DR : la ligne enregistrée, ou null si elle est retirée (campagne 0). */
  async function valider(ligne: LigneDr): Promise<LigneDr | null> {
    const reponse = await declarations.enregistrerSaisie(saisieDeLaLigne(ligne));
    signaler('Enregistré.', 'succes');
    return reponse.declaration ? ligneEnregistree(ligne, reponse) : null;
  }

  // Événement 20 (validation de la ligne) ; la grille est relue pour le Rdt hl/ha et le poids estimé (CALCUL_RENDEMENT).
  async function enregistrer(rang: number) {
    const ligne = lignes[rang];
    if (!ligne?.modifiee) return;
    try {
      const ecrite = await valider(ligne);
      afficher(ecrite ? { IDAPPORTEURS: ecrite.IDAPPORTEURS, CAMPAGNE: ecrite.CAMPAGNE } : undefined);
    } catch (cause) {
      signaler(texteErreur(cause), 'erreur');
    }
  }

  function montrerDetail(lu: DetailSv8) {
    setDetail(lu);
    setLignesSv8(lignesDuDetail(lu));
    setSelectionSv8(lu.lignes.length > 0 ? 0 : null);
  }

  // DETAIL_SV8 › Clic : VALIDE_SAISIE_DR, puis AFFICHE_DETAIL_SV8(apporteur, campagne, Vrai) et le plan 2.
  async function voir() {
    const courante = selection === null ? undefined : lignes[selection];
    if (!courante) return;
    const ligne = entreeDansLaLigne(courante, contexte);
    try {
      const ecrite = await valider(ligne);
      setLignes((actuelles) => actuelles.map((l, i) => (i === selection ? (ecrite ?? ligne) : l)));
    } catch (cause) {
      signaler(texteErreur(cause), 'erreur');
    }
    try {
      montrerDetail(await sv8.voir(ligne.IDAPPORTEURS, campagneDuDetail(ligne, contexte)));
      setPlan(2);
    } catch (cause) {
      signaler(texteErreur(cause), 'erreur');
    }
  }

  // Retour1 › Clic : AFFICHE_DR, puis la ligne de l'apporteur et de la campagne détaillés est resélectionnée ; plan 1.
  function retour() {
    const courante = selection === null ? undefined : lignes[selection];
    afficher(courante ? { IDAPPORTEURS: courante.IDAPPORTEURS, CAMPAGNE: courante.CAMPAGNE } : undefined);
    setPlan(1);
  }

  // Supp_DECLARATION › Clic : sans ligne sélectionnée, rien ; sinon ouinon(non, « Confirmez-vous la suppression … ? »).
  function suppDeclaration() {
    const ligne = selection === null ? undefined : lignes[selection];
    if (!ligne) return;
    setQuestion({ nature: 'declaration', texte: questionSuppressionDeclaration(ligne), ligne });
  }

  async function supprimerDeclaration(ligne: LigneDr) {
    // Ligne vide : HLitRecherchePremier ne trouve rien, rien n'est supprimé.
    if (ligne.IDDECLARATION_RECOLTE <= 0) return;
    try {
      await declarations.supprimerSaisie(ligne.IDDECLARATION_RECOLTE);
      const restantes = lignes.filter((l) => l !== ligne);
      setLignes(restantes);
      setSelection((rang) => rangApresRetrait(rang, restantes.length));
      signaler('Enregistré.', 'succes');
    } catch (cause) {
      signaler(texteErreur(cause), 'erreur');
    }
  }

  // Supp_SV8 › Clic : ouinon(non, « Confirmez-vous la suppression de la ligne : <produit> ? ») ; sur Oui, la ligne
  // est retirée de la grille seulement (l'écriture en base est en commentaire à l'origine).
  function suppSv8() {
    const ligne = selectionSv8 === null ? undefined : lignesSv8[selectionSv8];
    if (!ligne || selectionSv8 === null) return;
    const libelle = produits.find((p) => entierRecu(p.IDSV8_PRODUIT, 0) === ligne.IDSV8_PRODUIT)?.LIBELLE ?? '';
    setQuestion({ nature: 'sv8', texte: questionSuppressionSv8(libelle), rang: selectionSv8 });
  }

  function retirerSv8(rang: number) {
    const restantes = lignesSv8.filter((_, i) => i !== rang);
    setLignesSv8(restantes);
    setSelectionSv8((actuel) => rangApresRetrait(actuel, restantes.length));
  }

  // CMB_ZONE_VITICOLE › Sélection : SI zone > 0, zone de l'apporteur modifiée, puis RAZ_SV8_APPORTEUR après la question.
  async function choisirZone(idZone: number, confirme: boolean) {
    if (!detail || idZone <= 0) return;
    try {
      const resultat = await sv8.changerZone(detail.IDAPPORTEURS, detail.CAMPAGNE, idZone, confirme);
      if (resultat.statut === 'confirmation_requise') {
        setDetail({ ...detail, IDZONE_VITICOLE: idZone });
        setQuestion({ nature: 'zone', texte: resultat.question, idZone });
        return;
      }
      montrerDetail(resultat.detail);
      signaler('Enregistré.', 'succes');
    } catch (cause) {
      signaler(texteErreur(cause), 'erreur');
    }
  }

  async function repondreOui() {
    const posee = question;
    setQuestion(null);
    if (!posee) return;
    if (posee.nature === 'zone') await choisirZone(posee.idZone, true);
    else if (posee.nature === 'sv8') retirerSv8(posee.rang);
    else await supprimerDeclaration(posee.ligne);
  }

  function modifierSv8(rang: number, champ: ChampSv8, valeur: string) {
    setLignesSv8((actuelles) => actuelles.map((l, i) => (i === rang ? { ...l, [champ]: valeur, modifiee: true } : l)));
  }

  // Événement 20 de la grille SV8 : HEnregistre ; l'alcool à livrer est recalculé par le serveur si le taux n'est pas nul.
  async function enregistrerSv8(rang: number, forcee?: LigneSv8Saisie) {
    const ligne = forcee ?? lignesSv8[rang];
    if (!detail || !ligne?.modifiee) return;
    try {
      const ecrite = await sv8.enregistrerSaisie(saisieDeLaLigneSv8(ligne, detail));
      setLignesSv8((actuelles) =>
        actuelles.map((l, i) =>
          i === rang ? { ...l, IDSV8_VOLUME: entierRecu(ecrite.IDSV8_VOLUME, l.IDSV8_VOLUME), ALCLIV: texteDecimal(ecrite.ALCLIV ?? l.ALCLIV), modifiee: false } : l,
        ),
      );
      signaler('Enregistré.', 'succes');
    } catch (cause) {
      signaler(texteErreur(cause), 'erreur');
    }
  }

  // IDSV8_PRODUIT / IDZONE_VITICOLE › Sélection : MAJ_TAUX_SV8 (taux de la zone et du produit), puis la ligne est enregistrée.
  async function choisirSurLaLigne(rang: number, champ: ChoixSv8, valeur: number) {
    const courante = lignesSv8[rang];
    if (!courante || !detail) return;
    let ligne: LigneSv8Saisie = champ === 'IDSV8_PRODUIT' ? { ...courante, IDSV8_PRODUIT: valeur, modifiee: true } : { ...courante, IDZONE_VITICOLE: valeur, modifiee: true };
    // IDSV8_PRODUIT › Sélection : SI IDZONE_VITICOLE < 1 ET CMB_ZONE_VITICOLE > 0 → la zone de CMB_ZONE_VITICOLE.
    if (champ === 'IDSV8_PRODUIT' && ligne.IDZONE_VITICOLE < 1 && detail.IDZONE_VITICOLE > 0) ligne = { ...ligne, IDZONE_VITICOLE: detail.IDZONE_VITICOLE };
    try {
      if (ligne.IDSV8_PRODUIT > 0 && ligne.IDZONE_VITICOLE > 0) {
        const taux = await sv8.taux({ IDZONE_VITICOLE: ligne.IDZONE_VITICOLE, IDSV8_PRODUIT: ligne.IDSV8_PRODUIT, HLPRO: ligne.HLPRO, TAUX: ligne.TAUX, ALCLIV: ligne.ALCLIV });
        ligne = { ...ligne, TAUX: texteDecimal(taux.TAUX), ALCLIV: texteDecimal(taux.ALCLIV) };
      }
    } catch (cause) {
      signaler(texteErreur(cause), 'erreur');
    }
    const retenue = ligne;
    setLignesSv8((actuelles) => actuelles.map((l, i) => (i === rang ? retenue : l)));
    await enregistrerSv8(rang, retenue);
  }

  if (!chargee) return <section className="screen" aria-busy="true" />;

  const actions = (
    <>
      {/* « Voir » : colonne DETAIL_SV8 de la grille, ici pour la ligne sélectionnée (plan 1). */}
      {plan === 1 && (
        <Bouton variante="principal" onClick={() => void voir()}>
          Voir
        </Bouton>
      )}
      {/* Retour1 : AFFICHE_DR puis plan 1 ; sur le plan 1, la grille est relue. */}
      <Bouton onClick={retour}>Retour</Bouton>
      <Bouton variante="danger" title="Supprimer la ligne de déclaration" disabled={plan !== 1} onClick={suppDeclaration}>
        Supp
      </Bouton>
      <Bouton variante="danger" title="Supprimer la ligne SV8" disabled={plan !== 2} onClick={suppSv8}>
        Supp
      </Bouton>
    </>
  );

  return (
    <section className="screen" data-page={"zi-dr-sv8"}>
      {plan === 1 || !detail ? (
        <>
          <EnTetePage titre="Saisie des déclarations de récolte et du SV8" actions={actions} />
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
          <ZiDrSv8Declarations
            lignes={lignes}
            idApporteur={idApporteur}
            saisieMultiCampagne={saisieMultiCampagne}
            sv8Saisissable={produitDefaut > 0}
            selection={selection}
            onEntree={entrer}
            onModifier={modifier}
            onValider={(rang) => void enregistrer(rang)}
          />
        </>
      ) : (
        <>
          <EnTetePage titre="Détail SV8" sousTitre={`${detail.CODE_APPORTEUR} — ${detail.RAISON_SOCIALE} — campagne ${detail.CAMPAGNE}`} actions={actions} />
          {/* CMB_ZONE_VITICOLE..Visible = (nIDAPPORTEURS = 0) */}
          {idApporteur === 0 && (
            <Carte>
              <Champ>
                <Libelle htmlFor="champ-CMB_ZONE_VITICOLE">Zone Viticole :</Libelle>
                <Liste
                  id="champ-CMB_ZONE_VITICOLE"
                  value={String(detail.IDZONE_VITICOLE)}
                  onChange={(event) => void choisirZone(entierRecu(event.target.value, 0), false)}
                >
                  {/* À reprendre : libellé de variables.sAucun (entrée « aucune zone ») absent des documents. */}
                  <option value="0">—</option>
                  {zones.map((z) => (
                    <option key={z.IDZONE_VITICOLE} value={String(z.IDZONE_VITICOLE)}>
                      {z.LIBELLE}
                    </option>
                  ))}
                </Liste>
              </Champ>
            </Carte>
          )}
          {/* À reprendre : ajout d'une ligne SV8 (Événement 19, IDSV8_VOLUME = 0) : la grille n'a pas de ligne vide à saisir. */}
          <ZiDrSv8Detail
            detail={detail}
            lignes={lignesSv8}
            produits={produits}
            zones={zones}
            idApporteur={idApporteur}
            selection={selectionSv8}
            onSelection={setSelectionSv8}
            onModifier={modifierSv8}
            onChoisir={(rang, champ, valeur) => void choisirSurLaLigne(rang, champ, valeur)}
            onValider={(rang) => void enregistrerSv8(rang)}
          />
        </>
      )}
      <Message texte={message} ton={ton} />
      {question && <QuestionOuiNon question={question.texte} danger onOui={() => void repondreOui()} onNon={() => setQuestion(null)} />}
    </section>
  );
}
