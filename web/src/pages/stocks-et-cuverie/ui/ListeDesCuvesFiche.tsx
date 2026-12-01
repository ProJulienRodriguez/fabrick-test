import { useEffect, useState, type ChangeEvent } from 'react';
import { cuvesGateway, type Cuves } from '../../../entities/cuves';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Case, Champ, Espace, GroupeBoutons, GrilleFormulaire, Icone, Libelle, MenuDeroulant } from '../../../shared/ds';
import { ChampListe, ChampSaisie, Dialogue, MentionObligatoire, Message, MessagesEcran, formatDateHeure, type MessageDocumente, type OptionListe } from '../../../shared/ui';
import { CHAMPS_OBLIGATOIRES_CUVE, champsCuveManquants, corpsCuve, idCuve, rangCuve, saisiesCuve, type ModeCuve, type SaisiesCuve } from '../model/cuves';

/**
 * Fiche cuve (dialogue `liste-des-cuves-fiche`, modèle de fiche Modele_Fiche_Mere), lot L16 — Stocks et cuverie.
 * Sources : docs/specs/fiche_cuves.md, docs/origine/fiche_cuves.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` : le mode d'ouverture et les cuves sélectionnées, relues
 * par le port de l'entité CUVES. La liste « Site » est chargée comme Combos.Charge_Combo_Sur_Table (libellé
 * SITES_DISTILLERIES.LIBELLE, trié sur le libellé).
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, paramètres [COM-R3] à [COM-R7]) : services du socle
 *   (DEC-13) ; [COM-R8] MDIFenetre_En_Cours : sans équivalent (DEC-30).
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche
 *   affichée est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier, Validation, Annulation) : absent
 *   des documents ; le parcours se fait dans les fiches transmises, sans question avant de changer de fiche.
 * - Controle_Fiche_Local (code et site obligatoires) est fait par l'écran : à porter côté serveur chez le
 *   propriétaire de CUVES (module referentiel).
 * - RADImprime : texte absent des documents, rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [{ nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_CUVE, contexte: 'OK (F5), Nouveau (Ins.) · code ou site vide' }];

function messageErreur(cause: unknown): string {
  return cause instanceof Error ? cause.message : String(cause);
}

function sousTitre(mode: ModeCuve, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

/** Liste « Site » (Combos.Charge_Combo_Sur_Table, tri sur le libellé). */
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
  mode: ModeCuve;
  fiches: readonly Cuves[];
}

function FicheCuve({ mode, fiches }: Readonly<PropsFiche>) {
  const port = useGateway(cuvesGateway);
  const [modeCourant, setModeCourant] = useState<ModeCuve>(mode);
  const [liste, setListe] = useState<readonly Cuves[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<SaisiesCuve>(() => saisiesCuve(mode === 'Création' ? undefined : fiches[0]));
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
    const borne = rangCuve(rang, liste.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesCuve(liste[borne]));
    setModifie(false);
  }

  function changer<K extends keyof SaisiesCuve>(nom: K, valeur: SaisiesCuve[K]) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /** Validation : Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<Cuves | undefined> {
    // Règle d'origine (Controle_Fiche_Local) : code et site obligatoires.
    if (champsCuveManquants(saisies.CODE, saisies.IDSITES_DISTILLERIES)) {
      signaler(CHAMPS_OBLIGATOIRES_CUVE);
      return undefined;
    }
    const id = courante ? idCuve(courante) : undefined;
    try {
      const ecrite = id === undefined ? await port.create(corpsCuve(saisies)) : await port.update(String(id), corpsCuve(saisies));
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
    setSaisies(saisiesCuve(ecrite));
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (!enSaisie) return;
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(saisiesCuve(undefined));
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const saisie = (nom: 'CODE' | 'LIBELLE', longueur: number) => ({
    value: saisies[nom],
    maxLength: longueur,
    disabled: !enSaisie,
    onChange: (event: ChangeEvent<HTMLInputElement>) => changer(nom, event.target.value),
  });

  const titre = saisies.CODE.trim() || 'Nouvelle cuve';

  return (
    <section className="stack" data-page="liste-des-cuves-fiche" aria-labelledby="t-fiche-cuve">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-cuve">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      {avis && <Message texte={avis.texte} ton={avis.ton} />}
      <Carte aria-labelledby="t-saisie-cuve">
        <CarteEnTete>
          <CarteTitre id="t-saisie-cuve">Fiche cuve</CarteTitre>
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
          <ChampSaisie id="fcuve-code" libelle="Code" obligatoire {...saisie('CODE', 20)} />
          <ChampSaisie id="fcuve-libelle" libelle="Libellé" {...saisie('LIBELLE', 50)} />
          <ChampListe
            id="fcuve-site"
            libelle="Site"
            obligatoire
            value={saisies.IDSITES_DISTILLERIES}
            disabled={!enSaisie}
            options={sites}
            optionVide=""
            onChange={(event: ChangeEvent<HTMLSelectElement>) => changer('IDSITES_DISTILLERIES', event.target.value)}
          />
          <Champ>
            <Libelle className="check" htmlFor="fcuve-inactif">
              <Case
                id="fcuve-inactif"
                className={saisies.EST_INACTIF ? 'switch' : 'switch switch--off'}
                checked={saisies.EST_INACTIF}
                disabled={!enSaisie}
                onChange={(event) => changer('EST_INACTIF', event.target.checked)}
              />{' '}
              Inactif
            </Libelle>
          </Champ>
          <ChampSaisie id="fcuve-datemaj" libelle="Date de mise à jour" readOnly value={formatDateHeure(courante?.DATEHEURE_MODIFICATION)} aide="Renseignée automatiquement à l'enregistrement." />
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

export default function ListeDesCuvesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(cuvesGateway);
  const mode: ModeCuve = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<Cuves[] | null>(mode === 'Création' ? [] : null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (mode === 'Création') return;
    port
      .list()
      .then((lignes) => {
        const parId = new Map(lignes.map((ligne) => [idCuve(ligne), ligne]));
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is Cuves => ligne !== undefined));
      })
      .catch((cause: unknown) => setErreur(messageErreur(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche cuve" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheCuve mode={mode} fiches={fiches} />}
    </Dialogue>
  );
}
