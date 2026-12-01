import { useEffect, useState, type ChangeEvent } from 'react';
import { compteursAlcoolGateway, type CompteursAlcool } from '../../../entities/compteurs-alcool';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Espace, GroupeBoutons, GrilleFormulaire, Icone, MenuDeroulant } from '../../../shared/ds';
import { ChampListe, ChampSaisie, Dialogue, MentionObligatoire, Message, MessagesEcran, formatDateHeure, type MessageDocumente, type OptionListe } from '../../../shared/ui';
import {
  CHAMPS_OBLIGATOIRES_COMPTEUR,
  champsCompteurManquants,
  corpsCompteur,
  idCompteur,
  rangCompteur,
  saisiesCompteur,
  type ModeCompteur,
  type SaisiesCompteur,
} from '../model/compteurs-alcool';

/**
 * Fiche compteur alcoolique (dialogue `liste-des-compteurs-alcooliques-fiche`, modèle de fiche Modele_Fiche_Mere), lot
 * L16 — Stocks et cuverie. Sources : docs/specs/fiche_compteurs_alcool.md, docs/origine/fiche_compteurs_alcool.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les compteurs sélectionnés, relus
 * par le port de l'entité COMPTEURS_ALCOOL. La liste « Site distillerie » est chargée comme
 * Combos.Charge_Combo_Sur_Table (libellé SITES_DISTILLERIES.LIBELLE, trié sur le libellé).
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, paramètres [COM-R3] à [COM-R7]) : services du socle
 *   (DEC-13) ; [COM-R8] MDIFenetre_En_Cours : sans équivalent (DEC-30).
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche
 *   affichée est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation,
 *   Validation_Creation_Cascade, Annulation) : absent des documents ; le parcours se fait dans les fiches transmises.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte de la
 *   question absent des documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (numéro et site obligatoires) est fait par l'écran : pas de règle d'écriture dans le service
 *   propriétaire (module operations-de-cave) ; à porter côté serveur par le propriétaire.
 * - RADImprime : le modèle affiche Variables.sEnCoursDev, texte absent des documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_COMPTEUR, contexte: 'OK (F5), Nouveau (Ins.) · numéro de compteur ou site distillerie vide' },
];

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function sousTitre(mode: ModeCompteur, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** Liste « Site distillerie » (Combos.Charge_Combo_Sur_Table, tri sur le libellé). */
function useSites(signaler: (texte: string) => void): OptionListe[] {
  const port = useGateway(sitesDistilleriesGateway);
  const [options, setOptions] = useState<OptionListe[]>([]);
  useEffect(() => {
    port
      .list()
      .then((lignes) =>
        setOptions(
          lignes
            .filter((ligne) => ligne.IDSITES_DISTILLERIES !== undefined)
            .map((ligne) => ({ valeur: String(ligne.IDSITES_DISTILLERIES), libelle: ligne.LIBELLE ?? '' }))
            .sort((a, b) => a.libelle.localeCompare(b.libelle, 'fr')),
        ),
      )
      .catch((cause: unknown) => signaler(messageErreur(cause)));
  }, []);
  return options;
}

interface PropsFiche {
  mode: ModeCompteur;
  fiches: readonly CompteursAlcool[];
}

function FicheCompteur({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(compteursAlcoolGateway);
  const [modeCourant, setModeCourant] = useState<ModeCompteur>(mode);
  const [liste, setListe] = useState<readonly CompteursAlcool[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<SaisiesCompteur>(() => saisiesCompteur(mode === 'Création' ? undefined : fiches[0]));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const signaler = (texteAvis: string, ton: Ton = 'erreur') => setAvis({ texte: texteAvis, ton });
  const sites = useSites((texteErreur) => signaler(texteErreur));

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  /** Premier, Précédent, Suivant, Dernier : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    const borne = rangCompteur(rang, liste.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesCompteur(liste[borne]));
    setModifie(false);
  }

  function changer<K extends keyof SaisiesCompteur>(nom: K, valeur: SaisiesCompteur[K]) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<CompteursAlcool | undefined> {
    // Règle d'origine (Controle_Fiche_Local) : numéro de compteur et site distillerie obligatoires.
    if (champsCompteurManquants(saisies.IDSITES_DISTILLERIES, saisies.NUM_COMPTEUR)) {
      signaler(CHAMPS_OBLIGATOIRES_COMPTEUR);
      return undefined;
    }
    const id = courante ? idCompteur(courante) : undefined;
    try {
      const ecrite = id === undefined ? await port.create(corpsCompteur(saisies)) : await port.update(String(id), corpsCompteur(saisies));
      if (id === undefined) {
        setListe([ecrite]);
        setPosition(0);
        setModeCourant('Modif');
      } else {
        setListe((actuelles) => actuelles.map((fiche, rang) => (rang === position ? ecrite : fiche)));
      }
      setModifie(false);
      return ecrite;
    } catch (cause) {
      signaler(messageErreur(cause));
      return undefined;
    }
  }

  async function okF5() {
    if (!enSaisie) return;
    const enModification = modeCourant === 'Modif';
    const ecrite = await enregistrer();
    if (!ecrite) return;
    if (enModification) {
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme.
      fermer();
      return;
    }
    // Origine (Validation, mode « Création ») : la fiche créée reste affichée.
    setSaisies(saisiesCompteur(ecrite));
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!enSaisie) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(saisiesCompteur(undefined));
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const saisie = (nom: keyof SaisiesCompteur, longueur: number) => ({
    value: saisies[nom],
    maxLength: longueur,
    disabled: !enSaisie,
    onChange: (event: ChangeEvent<HTMLInputElement>) => changer(nom, event.target.value),
  });

  const titre = saisies.NUM_COMPTEUR.trim() || 'Nouveau compteur alcoolique';

  return (
    <section className="stack" data-page="liste-des-compteurs-alcooliques-fiche" aria-labelledby="t-fiche-compteur">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-compteur">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-saisie-compteur">
        <CarteEnTete>
          <CarteTitre id="t-saisie-compteur">Fiche compteur alcoolique</CarteTitre>
          <Espace />
          <GroupeBoutons role="group" aria-label="Parcourir les fiches">
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(0)}>
              Premier
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position - 1)}>
              Précédent
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position + 1)}>
              Suivant
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(liste.length - 1)}>
              Dernier
            </Bouton>
          </GroupeBoutons>
        </CarteEnTete>
        <MentionObligatoire />
        <GrilleFormulaire>
          <ChampSaisie id="fcpt-numero" libelle="Numéro de compteur" obligatoire {...saisie('NUM_COMPTEUR', 10)} />
          <ChampListe
            id="fcpt-site"
            libelle="Site distillerie"
            obligatoire
            value={saisies.IDSITES_DISTILLERIES}
            disabled={!enSaisie}
            options={sites}
            optionVide=""
            onChange={(event: ChangeEvent<HTMLSelectElement>) => changer('IDSITES_DISTILLERIES', event.target.value)}
          />
          <ChampSaisie id="fcpt-volume" libelle="Index volume" inputMode="decimal" {...saisie('INDEX_VOLUME', 24)} />
          <ChampSaisie id="fcpt-alcool" libelle="Index alcool" inputMode="decimal" {...saisie('INDEX_ALCOOL', 24)} />
          <ChampSaisie id="fcpt-freinte" libelle="% de freinte" inputMode="decimal" {...saisie('PRCT_FREINTE', 24)} />
          <ChampSaisie id="fcpt-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
        </GrilleFormulaire>
        <CartePied>
          <Bouton variante="principal" aria-keyshortcuts="F5" disabled={!enSaisie} onClick={() => void okF5()}>
            <Icone nom="check" />
            OK (F5)
          </Bouton>
          <Bouton aria-keyshortcuts="Control+M" onClick={modifierCtrlM}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </Bouton>
          <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveauIns()}>
            <Icone nom="plus" />
            Nouveau (Ins.)
          </Bouton>
          <Espace />
          {/* Origine (RADImprime) : voir l'en-tête. */}
          <MenuDeroulant libelle="Plus d'actions" open>
            <Bouton onClick={() => setAvis(null)}>
              <Icone nom="print" />
              Imprimer
            </Bouton>
          </MenuDeroulant>
          {/* Origine (Annulation → Terminaison) : la fiche se ferme. */}
          <Bouton onClick={() => fermer()}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
      </Carte>
      <MessagesEcran titre="Messages de la fiche" messages={MESSAGES} />
    </section>
  );
}

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesCompteursAlcooliquesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(compteursAlcoolGateway);
  const mode: ModeCompteur = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<CompteursAlcool[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idCompteur(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is CompteursAlcool => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche compteur alcoolique" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheCompteur mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
