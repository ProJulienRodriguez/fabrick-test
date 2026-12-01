import { useEffect, useState } from 'react';
import { apporteursGateway, type Apporteurs } from '../../../entities/apporteurs';
import { declarationRecolteGateway, type DeclarationRecolte } from '../../../entities/declaration-recolte';
import { societeGateway } from '../../../entities/societe';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import { Dialogue, Message, formatDateHeure, formatNombre } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES, campagneDeLaPremiereSociete, champsObligatoiresManquants, rangBorne, rendementHlHa, type ModeFiche } from '../model/liste-declarations';

/**
 * Écran d'origine Fiche déclaration de récolte (Fiche déclaration de récolte, modèle Modele_Fiche_Mere), lot L10.
 * Dialogue ouvert par la liste (Ouvre_Fiche) avec `{ mode, ids }` ; docs/origine/fiche_declaration_recolte.md.
 *
 * - RADAffiche_Local : en création, CAMPAGNE = Variables.nCampagneEnCours (première société) ; puis CALCUL_RENDEMENT.
 * - CALCUL_RENDEMENT (VOLUME, SURFACE, ALCOOL_EN_FRANCHISE, VOLUME_LIES, à chaque modification) :
 *   RENDEMENT = Division(VOLUME, SURFACE) ; « Rdt hl/ha : » n'est pas enregistré.
 * - À reprendre : CALCUL_RENDEMENT_KG_HL (sortie de VOLUME et VOLUME_LIES) appelle
 *   Gestion_DR.Renvoi_Rendement_Marcs_Kg_Hl, dont la requête (REQ_PoidsVolumeApport_Apporteurs) n'est pas dans les
 *   documents : « Rdt kg/hl : » reste saisi tel quel.
 * - Combo « * Apporteur : » : APPORTEURS (valeur IDAPPORTEURS, texte RAISON_SOCIALE), triée par raison sociale.
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, SYS_CompteurJDB, paramètres) : socle (DEC-13).
 * - À reprendre : code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier,
 *   Validation_Creation_Cascade, Annulation) absent des documents : le parcours se fait dans les fiches
 *   transmises, comme la fiche campagne (L4).
 */

type Ton = 'info' | 'succes' | 'erreur';

/** Rubriques numériques saisies de la fiche, avec leur libellé d'origine. */
const RUBRIQUES: ReadonlyArray<{ nom: keyof DeclarationRecolte; libelle: string; rendement: boolean }> = [
  { nom: 'VOLUME', libelle: 'Volume récolté :', rendement: true },
  { nom: 'SURFACE', libelle: 'Surface :', rendement: true },
  { nom: 'ALCOOL_EN_FRANCHISE', libelle: 'Alcool en franchise :', rendement: true },
  { nom: 'RENDEMENT_KG_HL', libelle: 'Rdt kg/hl :', rendement: false },
  { nom: 'VOLUME_LIES', libelle: 'Volume lies ligne 16 :', rendement: true },
  { nom: 'ALCOOL_APPORTE_AILLEURS', libelle: 'Alcool apporté ailleurs', rendement: false },
  { nom: 'DEGRE', libelle: 'Degré', rendement: false },
];

type Saisies = Record<string, string>;

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: DeclarationRecolte | undefined, campagneParDefaut: number | undefined): Saisies {
  const saisies: Saisies = {
    CAMPAGNE: fiche ? texte(fiche.CAMPAGNE) : texte(campagneParDefaut),
    IDAPPORTEURS: texte(fiche?.IDAPPORTEURS),
  };
  for (const rubrique of RUBRIQUES) saisies[rubrique.nom] = texte(fiche?.[rubrique.nom]);
  return saisies;
}

function corpsDe(saisies: Saisies): Record<string, unknown> {
  const corps: Record<string, unknown> = { CAMPAGNE: Number(saisies.CAMPAGNE), IDAPPORTEURS: Number(saisies.IDAPPORTEURS) };
  for (const rubrique of RUBRIQUES) corps[rubrique.nom] = Number(saisies[rubrique.nom] || 0);
  return corps;
}

function sousTitreFiche(mode: ModeFiche, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** RADAffiche_Local : la campagne en cours remplit « * Campagne : » si rien n'y est encore saisi. */
function avecCampagneParDefaut(enCours: number | undefined): (courantes: Saisies) => Saisies {
  return (courantes) => (courantes.CAMPAGNE === '' ? { ...courantes, CAMPAGNE: texte(enCours) } : courantes);
}

/** Fiches transmises par la liste (tTabSelection), dans l'ordre de la sélection. */
function fichesTransmises(lues: readonly DeclarationRecolte[], ids: readonly number[]): DeclarationRecolte[] {
  const parId = new Map(lues.map((ligne) => [Number(ligne.IDDECLARATION_RECOLTE), ligne]));
  return ids.map((id) => parId.get(id)).filter((ligne): ligne is DeclarationRecolte => ligne !== undefined);
}

function trierParRaisonSociale(apporteurs: readonly Apporteurs[]): Apporteurs[] {
  return [...apporteurs].sort((a, b) => texte(a.RAISON_SOCIALE).localeCompare(texte(b.RAISON_SOCIALE), 'fr'));
}

export default function ListeDesDeclarationsDeRecoltesFiche() {
  const valeurs = useValeursDialogue();
  const declarations = useGateway(declarationRecolteGateway);
  const apporteursPort = useGateway(apporteursGateway);
  const societe = useGateway(societeGateway);
  const modeInitial: ModeFiche = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = Array.isArray(valeurs.ids) ? valeurs.ids.map(Number) : [];

  const [mode, setMode] = useState<ModeFiche>(modeInitial);
  const [liste, setListe] = useState<DeclarationRecolte[]>([]);
  const [position, setPosition] = useState(0);
  const [apporteurs, setApporteurs] = useState<Apporteurs[]>([]);
  const [campagneEnCours, setCampagneEnCours] = useState<number | undefined>(undefined);
  const [saisies, setSaisies] = useState<Saisies>(() => saisiesDe(undefined, undefined));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = mode === 'Création' ? undefined : liste[position];
  const enSaisie = mode === 'Création' || mode === 'Modif';

  useEffect(() => {
    apporteursPort
      .list()
      .then((lus) => setApporteurs(trierParRaisonSociale(lus)))
      .catch((cause: Error) => setAvis({ texte: cause.message, ton: 'erreur' }));
    societe
      .list()
      .then((societes) => {
        const enCours = campagneDeLaPremiereSociete(societes);
        setCampagneEnCours(enCours);
        // RADAffiche_Local : en création, la campagne est celle en cours.
        if (modeInitial === 'Création') setSaisies(avecCampagneParDefaut(enCours));
      })
      .catch(() => setCampagneEnCours(undefined));
    if (modeInitial === 'Création') return;
    declarations
      .list()
      .then((lues) => {
        const fiches = fichesTransmises(lues, ids);
        setListe(fiches);
        setSaisies(saisiesDe(fiches[0], undefined));
      })
      .catch((cause: Error) => setAvis({ texte: cause.message, ton: 'erreur' }));
  }, []);

  function changer(nom: string, valeur: string) {
    setSaisies((courantes) => ({ ...courantes, [nom]: valeur }));
    setModifie(true);
  }

  function afficherFiche(rang: number, fiches: readonly DeclarationRecolte[] = liste) {
    const borne = rangBorne(rang, fiches.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesDe(fiches[borne], undefined));
    setModifie(false);
  }

  // Premier, Precedent, Suivant, Dernier : parcours des fiches transmises ; sans objet en création.
  // À reprendre : avant de changer de fiche, l'origine (_vVerifModification) demande s'il faut appliquer les
  // modifications ; le texte de la question n'est pas dans les documents.
  function parcourir(rang: number) {
    if (mode === 'Création') return;
    setAvis(null);
    afficherFiche(rang);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification). */
  async function enregistrer(): Promise<DeclarationRecolte | undefined> {
    // Controle_Fiche_Local (l. 16-17) : « * Campagne : » et « * Apporteur : » obligatoires.
    if (champsObligatoiresManquants(saisies.CAMPAGNE, saisies.IDAPPORTEURS)) {
      setAvis({ texte: MESSAGE_CHAMPS_OBLIGATOIRES, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    try {
      const id = courante?.IDDECLARATION_RECOLTE;
      return id === undefined ? await declarations.create(corps) : await declarations.update(String(id), corps);
    } catch (cause) {
      setAvis({ texte: (cause as Error).message, ton: 'erreur' });
      return undefined;
    }
  }

  async function okF5() {
    if (!enSaisie) return;
    const ecrite = await enregistrer();
    if (!ecrite) return;
    if (mode === 'Modif') {
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme (Terminaison) ; la liste est relue.
      fermer(ecrite.IDDECLARATION_RECOLTE);
      return;
    }
    // Origine (Validation, mode « Création ») : la fiche créée devient la sélection et passe en modification.
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setMode('Modif');
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  async function nouveauIns() {
    // Origine (Validation_Creation_Cascade) : la fiche en cours est enregistrée, puis une nouvelle fiche s'ouvre
    // en création. Sans saisie en cours, la fiche passe directement en création.
    if (modifie && enSaisie && !(await enregistrer())) return;
    setMode('Création');
    setSaisies(saisiesDe(undefined, campagneEnCours));
    setAvis(modifie && enSaisie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  function fermerFiche() {
    // Origine (Annulation → Terminaison) : la fiche se ferme.
    // À reprendre : avec des modifications, _vVerifModification demande s'il faut les appliquer : textes
    // MsgConfirmeModification1 et 2 absents des documents ; la fiche se ferme sans enregistrer.
    fermer();
  }

  function imprimer() {
    // Origine (RADImprime) : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev.
    // À reprendre : le texte de cette information n'est pas dans les documents.
    setAvis(null);
  }

  function modifierCtrlM() {
    // Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
    // Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche
    // affichée est lue par l'API.
    // Origine (Passer_En_Modif) : sur une fiche existante, la fiche passe en modification ; sinon, rien.
    if (!courante) return;
    setMode('Modif');
  }

  const titre = courante ? `Fiche déclaration de récolte ${texte(courante.IDDECLARATION_RECOLTE)}` : 'Fiche déclaration de récolte';

  return (
    <Dialogue titre="Fiche déclaration de récolte" onFermer={() => fermer()} actions={null}>
      <section className="stack" data-page={"liste-des-declarations-de-recoltes-fiche"} aria-labelledby="t-fiche-declaration">
        <Carte accent>
          <CarteEnTete>
            <CarteTitre id="t-fiche-declaration">{titre}</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>{sousTitreFiche(mode, position + 1, liste.length)}</CarteSousTitre>
        </Carte>
        <Carte aria-labelledby="t-fiche-declaration">
          <CarteEnTete>
            <Espace />
            <GroupeBoutons role="group" aria-label="Parcourir les fiches">
              <Bouton variante="fantome" taille="petit" aria-label="Premier" onClick={() => parcourir(0)}>
                <Icone nom="up" />
                Premier
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-label="Précédent" onClick={() => parcourir(position - 1)}>
                <Icone nom="up" />
                Précédent
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-label="Suivant" onClick={() => parcourir(position + 1)}>
                <Icone nom="down" />
                Suivant
              </Bouton>
              <Bouton variante="fantome" taille="petit" aria-label="Dernier" onClick={() => parcourir(liste.length - 1)}>
                <Icone nom="down" />
                Dernier
              </Bouton>
            </GroupeBoutons>
          </CarteEnTete>
          <Ligne>
            <Champ>
              <Libelle>* Campagne :</Libelle>
              <Saisie inputMode="numeric" aria-required value={saisies.CAMPAGNE} disabled={!enSaisie} onChange={(event) => changer('CAMPAGNE', event.target.value)} />
            </Champ>
            <Champ>
              <Libelle>* Apporteur :</Libelle>
              <Liste aria-required value={saisies.IDAPPORTEURS} disabled={!enSaisie} onChange={(event) => changer('IDAPPORTEURS', event.target.value)}>
                <option value="">—</option>
                {apporteurs.map((apporteur) => (
                  <option key={texte(apporteur.IDAPPORTEURS)} value={texte(apporteur.IDAPPORTEURS)}>
                    {texte(apporteur.RAISON_SOCIALE)}
                  </option>
                ))}
              </Liste>
            </Champ>
            <Champ>
              <Libelle>Identifiant</Libelle>
              <Saisie value={texte(courante?.IDDECLARATION_RECOLTE)} readOnly />
            </Champ>
          </Ligne>
          <Ligne>
            {RUBRIQUES.map((rubrique) => (
              <Champ key={rubrique.nom}>
                <Libelle>{rubrique.libelle}</Libelle>
                <Saisie inputMode="decimal" value={saisies[rubrique.nom]} disabled={!enSaisie} onChange={(event) => changer(rubrique.nom, event.target.value)} />
              </Champ>
            ))}
            <Champ>
              <Libelle>Rdt hl/ha :</Libelle>
              <Saisie value={formatNombre(rendementHlHa(saisies.VOLUME, saisies.SURFACE), 2)} readOnly />
            </Champ>
            <Champ>
              <Libelle>Dernière modification</Libelle>
              <Saisie value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} readOnly />
            </Champ>
          </Ligne>
          {avis && <Message texte={avis.texte} ton={avis.ton} />}
          <Ligne>
            <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
              <Icone nom="edit" />
              Modifier (Ctrl+M)
            </Bouton>
            <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
              <Icone nom="plus" />
              Nouveau (Ins.)
            </Bouton>
            <Espace />
            <Bouton variante="fantome" onClick={imprimer}>
              <Icone nom="print" />
              Imprimer
            </Bouton>
            <Bouton onClick={fermerFiche}>
              <Icone nom="x" />
              Fermer
            </Bouton>
            <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void okF5()}>
              <Icone nom="check" />
              OK (F5)
            </Bouton>
          </Ligne>
        </Carte>
      </section>
    </Dialogue>
  );
}
