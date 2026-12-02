import { useEffect, useState, type ChangeEvent } from 'react';
import { unitesStockagesGateway, type UnitesStockages } from '../../../entities/unites-stockages';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Espace, GroupeBoutons, GrilleFormulaire, Icone, MenuDeroulant } from '../../../shared/ds';
import { ChampSaisie, Dialogue, MentionObligatoire, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import { CHAMPS_OBLIGATOIRES_UNITE, champsUniteManquants, corpsUnite, idUnite, rangUnite, saisiesUnite, type ModeUnite, type SaisiesUnite } from '../model/unites-stockages';

/**
 * Fiche unité de stockage (dialogue `liste-des-unites-de-stockages-fiche`, modèle de fiche Modele_Fiche_Mere), lot L16.
 * Sources : docs/specs/fiche_unites_stockages.md, docs/origine/fiche_unites_stockages.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les unités sélectionnées, relues
 * par le port de l'entité UNITES_STOCKAGES.
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, paramètres) : services du socle (DEC-13).
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche
 *   affichée est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation, Annulation) : absent
 *   des documents ; le parcours se fait dans les fiches transmises, sans question avant de changer de fiche.
 * - Controle_Fiche_Local (code et libellé obligatoires) est fait par l'écran : à porter côté serveur chez le
 *   propriétaire de UNITES_STOCKAGES (module referentiel).
 * - RADImprime : texte absent des documents, rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [{ nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_UNITE, contexte: 'OK (F5), Nouveau (Ins.) · code ou libellé vide' }];

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function sousTitre(mode: ModeUnite, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeUnite;
  fiches: readonly UnitesStockages[];
}

function FicheUnite({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(unitesStockagesGateway);
  const [modeCourant, setModeCourant] = useState<ModeUnite>(mode);
  const [liste, setListe] = useState<readonly UnitesStockages[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<SaisiesUnite>(() => saisiesUnite(mode === 'Création' ? undefined : fiches[0]));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);
  const signaler = (texteAvis: string, ton: Ton = 'erreur') => setAvis({ texte: texteAvis, ton });

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  /** Premier, Précédent, Suivant, Dernier : parcours des fiches transmises ; sans objet en création. */
  function parcourir(rang: number) {
    if (modeCourant === 'Création') return;
    setAvis(null);
    const borne = rangUnite(rang, liste.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesUnite(liste[borne]));
    setModifie(false);
  }

  function changer<K extends keyof SaisiesUnite>(nom: K, valeur: SaisiesUnite[K]) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<UnitesStockages | undefined> {
    // Règle d'origine (Controle_Fiche_Local) : code et libellé obligatoires.
    if (champsUniteManquants(saisies.CODE_UNITE, saisies.LIBELLE)) {
      signaler(CHAMPS_OBLIGATOIRES_UNITE);
      return undefined;
    }
    const id = courante ? idUnite(courante) : undefined;
    try {
      const ecrite = id === undefined ? await port.create(corpsUnite(saisies)) : await port.update(String(id), corpsUnite(saisies));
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
    setSaisies(saisiesUnite(ecrite));
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!enSaisie) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(saisiesUnite(undefined));
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const saisie = (nom: keyof SaisiesUnite, longueur: number) => ({
    value: saisies[nom],
    maxLength: longueur,
    disabled: !enSaisie,
    onChange: (event: ChangeEvent<HTMLInputElement>) => changer(nom, event.target.value),
  });

  const titre = saisies.CODE_UNITE.trim() || 'Nouvelle unité de stockage';

  return (
    <section className="stack" data-page="liste-des-unites-de-stockages-fiche" aria-labelledby="t-fiche-unite">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-unite">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-saisie-unite">
        <CarteEnTete>
          <CarteTitre id="t-saisie-unite">Fiche unité de stockage</CarteTitre>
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
          <ChampSaisie id="funite-code" libelle="Code" obligatoire {...saisie('CODE_UNITE', 20)} />
          <ChampSaisie id="funite-libelle" libelle="Libellé" obligatoire {...saisie('LIBELLE', 50)} />
          <ChampSaisie id="funite-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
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

export default function ListeDesUnitesDeStockagesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(unitesStockagesGateway);
  const mode: ModeUnite = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<UnitesStockages[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idUnite(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is UnitesStockages => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche unité de stockage" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheUnite mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
