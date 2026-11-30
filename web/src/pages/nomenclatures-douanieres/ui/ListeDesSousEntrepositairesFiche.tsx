import { useEffect, useState } from 'react';
import { sitesDistilleriesGateway, type SitesDistilleries } from '../../../entities/sites-distilleries';
import { sousEntrepositairesGateway, type SousEntrepositaires } from '../../../entities/sous-entrepositaires';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Ligne, Liste, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_SOUS_ENTREPOSITAIRE,
  champsSousEntrepositaireManquants,
  idSousEntrepositaire,
  rangSousEntrepositaire,
  type ModeSousEntrepositaire,
} from '../model/liste-sous-entrepositaires';

/**
 * Fiche sous-entrepositaire (dialogue `liste-des-sous-entrepositaires-fiche`, fenêtre d'origine Fiche Sous Entrepositaire
 * sur le modèle Modele_Fiche_Mere), lot L6 — Nomenclatures douanières. Champs : « * Code : », « * Numéro d'accise : »,
 * « * Libellé : », « * Site distillerie : » (liste des sites, Charge_Combo_Sur_Table sur SITES_DISTILLERIES, libellé
 * affiché), « Code Fr. Agrimer : » (CodeFRAgrimer), identifiant et date de mise à jour en lecture seule ;
 * docs/specs/fiche_sous_entrepositaires.md, docs/origine/fiche_sous_entrepositaires.md.
 *
 * Ouverte par la liste des sous entrepositaires (Ouvre_Fiche) ou par la fiche site apporteur avec `{ mode, ids }` : le
 * mode d'ouverture et les fiches sélectionnées, relues par le port de l'entité. En création, la fiche site apporteur
 * transmet le site (`IDSITES_DISTILLERIES`, sInfoSup d'origine) : RADAffiche_Local le présélectionne s'il est > 0.
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, SYS_CompteurJDB, paramètres d'affichage [COM-R3] à
 *   [COM-R7]) : services du socle (DEC-13), pas faites par l'écran.
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * - Gestion_Granit.Ouvrir_Module / Fermer_Module (module Production) : gestion des modules du poste, sans équivalent.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation_Creation_Cascade,
 *   Annulation) : absent des documents ; le parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte de la
 *   question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires) est fait par l'écran : aucune opération de contrôle côté serveur n'est
 *   décrite pour SOUS_ENTREPOSITAIRES dans openapi.json ni dans CONTRAT-LOT.md.
 * - RADImprime : la fiche n'a pas d'impression propre ; le modèle affiche Variables.sEnCoursDev, texte absent des
 *   documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_SOUS_ENTREPOSITAIRE, contexte: "OK (F5), Nouveau (Ins.) · site, code, libellé ou numéro d'accise vide" },
];

interface Saisies {
  CODE_SOUS_ENTREPOSITAIRE: string;
  NUM_ACCISE: string;
  LIBELLE: string;
  IDSITES_DISTILLERIES: string;
  CodeFRAgrimer: string;
}

const VIDE: Saisies = { CODE_SOUS_ENTREPOSITAIRE: '', NUM_ACCISE: '', LIBELLE: '', IDSITES_DISTILLERIES: '', CodeFRAgrimer: '' };

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

/** Site lu : 0 ou vide vaut « aucun site » (combo sans valeur). */
function site(valeur: unknown): string {
  const nombre = Number(valeur);
  return valeur === undefined || valeur === null || valeur === '' || !Number.isFinite(nombre) || nombre <= 0 ? '' : String(nombre);
}

function saisiesDe(fiche: SousEntrepositaires | undefined): Saisies {
  if (!fiche) return VIDE;
  return {
    CODE_SOUS_ENTREPOSITAIRE: texte(fiche.CODE_SOUS_ENTREPOSITAIRE),
    NUM_ACCISE: texte(fiche.NUM_ACCISE),
    LIBELLE: texte(fiche.LIBELLE),
    IDSITES_DISTILLERIES: site(fiche.IDSITES_DISTILLERIES),
    CodeFRAgrimer: texte(fiche.CodeFRAgrimer),
  };
}

/** Origine (RADAffiche_Local) : en création, le site transmis (sInfoSup) est présélectionné s'il est > 0. */
function saisiesDeCreation(siteTransmis: string): Saisies {
  return { ...VIDE, IDSITES_DISTILLERIES: siteTransmis };
}

/** Corps écrit : textes tels que saisis (sans espaces de bord), site en nombre. */
function corpsDe(saisies: Saisies): Record<string, unknown> {
  return {
    CODE_SOUS_ENTREPOSITAIRE: saisies.CODE_SOUS_ENTREPOSITAIRE.trim(),
    NUM_ACCISE: saisies.NUM_ACCISE.trim(),
    LIBELLE: saisies.LIBELLE.trim(),
    IDSITES_DISTILLERIES: Number(saisies.IDSITES_DISTILLERIES),
    CodeFRAgrimer: saisies.CodeFRAgrimer.trim(),
  };
}

function sousTitre(mode: ModeSousEntrepositaire, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** Origine (Charge_Combo_Sur_Table) : sites affichés par libellé, triés par libellé. */
function sitesParLibelle(sites: readonly SitesDistilleries[]): SitesDistilleries[] {
  return [...sites]
    .filter((ligne) => site(ligne.IDSITES_DISTILLERIES) !== '')
    .sort((a, b) => texte(a.LIBELLE).localeCompare(texte(b.LIBELLE), 'fr'));
}

interface PropsFiche {
  mode: ModeSousEntrepositaire;
  fiches: readonly SousEntrepositaires[];
  sites: readonly SitesDistilleries[];
  siteTransmis: string;
}

function FicheSousEntrepositaire({ mode, fiches, sites, siteTransmis }: Readonly<PropsFiche>) {
  const port = useGateway(sousEntrepositairesGateway);
  const [modeCourant, setModeCourant] = useState<ModeSousEntrepositaire>(mode);
  const [liste, setListe] = useState<readonly SousEntrepositaires[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? saisiesDeCreation(siteTransmis) : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly SousEntrepositaires[] = liste) {
    const borne = rangSousEntrepositaire(rang, parcourues.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesDe(parcourues[borne]));
    setModifie(false);
  }

  /** Premier, Precedent, Suivant, Dernier (gclFiche:premier…) : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    afficherFiche(rang);
  }

  function changer(nom: keyof Saisies, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<SousEntrepositaires | undefined> {
    // Règle d'origine (Fiche Sous Entrepositaire.Controle_Fiche_Local, l. 16 à 19) : site, code, libellé et numéro
    // d'accise obligatoires ; message de Controle_Champ_Obligatoire (procedures-3.md, l. 20), reprise de saisie.
    if (champsSousEntrepositaireManquants(saisies)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_SOUS_ENTREPOSITAIRE, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idSousEntrepositaire(courante) : undefined;
    try {
      return id === undefined ? await port.create(corps) : await port.update(String(id), corps);
    } catch (cause) {
      setAvis({ texte: messageErreur(cause), ton: 'erreur' });
      return undefined;
    }
  }

  async function okF5() {
    if (!enSaisie) return;
    const ecrite = await enregistrer();
    if (!ecrite) return;
    if (modeCourant === 'Modif') {
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme (Terminaison).
      fermer();
      return;
    }
    // Origine (Validation, mode « Création ») : la fiche créée devient la sélection et passe en modification.
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setModeCourant('Modif');
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(saisiesDeCreation(siteTransmis));
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Modifier → gclFiche:Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante
    ? `Sous entrepositaire ${texte(courante.CODE_SOUS_ENTREPOSITAIRE)} · ${texte(courante.LIBELLE)}`
    : 'Nouveau sous entrepositaire';

  return (
    <section className="stack" data-page="liste-des-sous-entrepositaires-fiche" aria-labelledby="t-fiche-sous-entrepositaire">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-sous-entrepositaire">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-sous-entrepositaire">
        <CarteEnTete>
          <Espace />
          <GroupeBoutons role="group" aria-label="Parcourir les fiches">
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(0)}>
              <Icone nom="up" />
              Premier
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position - 1)}>
              <Icone nom="up" />
              Precedent
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position + 1)}>
              <Icone nom="down" />
              Suivant
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(liste.length - 1)}>
              <Icone nom="down" />
              Dernier
            </Bouton>
          </GroupeBoutons>
        </CarteEnTete>
        <Ligne>
          <Champ>
            <Libelle>* Code :</Libelle>
            <Saisie aria-required value={saisies.CODE_SOUS_ENTREPOSITAIRE} disabled={!enSaisie} onChange={(event) => changer('CODE_SOUS_ENTREPOSITAIRE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Numéro d'accise :</Libelle>
            <Saisie aria-required value={saisies.NUM_ACCISE} disabled={!enSaisie} onChange={(event) => changer('NUM_ACCISE', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>* Libellé :</Libelle>
            <Saisie aria-required value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Site distillerie :</Libelle>
            <Liste aria-required value={saisies.IDSITES_DISTILLERIES} disabled={!enSaisie} onChange={(event) => changer('IDSITES_DISTILLERIES', event.target.value)}>
              <option value="">—</option>
              {sitesParLibelle(sites).map((ligne) => (
                <option key={site(ligne.IDSITES_DISTILLERIES)} value={site(ligne.IDSITES_DISTILLERIES)}>
                  {texte(ligne.LIBELLE)}
                </option>
              ))}
            </Liste>
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Code Fr. Agrimer :</Libelle>
            <Saisie value={saisies.CodeFRAgrimer} disabled={!enSaisie} onChange={(event) => changer('CodeFRAgrimer', event.target.value)} />
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDSOUS_ENTREPOSITAIRES)} readOnly />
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
          {/* Origine (RADImprime) : voir l'en-tête, rien à imprimer pour cette fiche. */}
          <Bouton variante="fantome" onClick={() => setAvis(null)}>
            <Icone nom="print" />
            Imprimer
          </Bouton>
          {/* Origine (Annulation → Terminaison) : la fiche se ferme ; voir l'en-tête pour la question non reprise. */}
          <Bouton onClick={() => fermer()}>
            <Icone nom="x" />
            Fermer
          </Bouton>
          <Bouton variante="principal" aria-keyshortcuts="F5" disabled={!enSaisie} onClick={() => void okF5()}>
            <Icone nom="check" />
            OK (F5)
          </Bouton>
        </Ligne>
      </Carte>
      <MessagesEcran titre="Messages de la fiche" messages={MESSAGES} />
    </section>
  );
}

/** Valeurs reçues de l'appelant : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesSousEntrepositairesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(sousEntrepositairesGateway);
  const sitesPort = useGateway(sitesDistilleriesGateway);
  const mode: ModeSousEntrepositaire = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const siteTransmis = site(valeurs.IDSITES_DISTILLERIES);
  const [fiches, setFiches] = useState<SousEntrepositaires[] | null>(null);
  const [sites, setSites] = useState<SitesDistilleries[]>([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    // Origine (déclarations de la fenêtre) : Charge_Combo_Sur_Table(IDSITES_DISTILLERIES, SITES_DISTILLERIES…).
    const lectureSites = sitesPort.list();
    const lectureFiches = mode === 'Création' ? Promise.resolve<SousEntrepositaires[]>([]) : port.list();
    Promise.all([lectureSites, lectureFiches])
      .then(([sitesLus, lignes]) => {
        setSites(sitesLus);
        const parId = new Map(lignes.map((ligne) => [idSousEntrepositaire(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is SousEntrepositaires => ligne !== undefined));
      })
      .catch((cause: unknown) => {
        setErreur(messageErreur(cause));
        setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="Fiche Sous Entrepositaire" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheSousEntrepositaire mode={mode} fiches={fiches} sites={sites} siteTransmis={siteTransmis} />}
    </Dialogue>
  );
}
