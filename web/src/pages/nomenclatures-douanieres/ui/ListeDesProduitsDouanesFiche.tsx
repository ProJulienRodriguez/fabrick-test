import { useEffect, useState } from 'react';
import { famillesProduitsDouanesGateway, type FamillesProduitsDouanes } from '../../../entities/familles-produits-douanes';
import { produitsDouanesGateway, type ProduitsDouanes } from '../../../entities/produits-douanes';
import { typesDroitsGateway, type TypesDroits } from '../../../entities/types-droits';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Liste, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message, MessagesEcran, formatDateHeure, type MessageDocumente } from '../../../shared/ui';
import {
  ALCOOL_AVEC_TYPE_DROIT,
  CHAMPS_OBLIGATOIRES_PRODUIT_DOUANE,
  MATIERE_PREMIERE_SANS_TYPE_DROIT,
  champsProduitDouaneManquants,
  controleCategorieTypeDroit,
  degreVisible,
  idProduitDouane,
  rangProduitDouane,
  type ModeProduitDouane,
} from '../model/liste-produits-douanes';

/**
 * Fiche produit douane (dialogue `liste-des-produits-douanes-fiche`, fenêtre d'origine Fiche produit douane sur le
 * modèle Modele_Fiche_Mere), lot L6 — Nomenclatures douanières. Champs : « * Code : », « * Libellé : »,
 * « * Catégorie : », « Code prodouane », « Type de droit : », « Famille : », « Degré d'alcool » (visible pour la
 * catégorie 3, MAJ_CHAMPS), identifiant et date de mise à jour ; docs/specs/fiche_produits_douanes.md.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }`. À la fermeture, la liste est relue.
 *
 * Contrôles du modèle sans effet ici :
 * - Lectures du modèle de fiche à l'ouverture (journal de bord, paramètres d'affichage [COM-R3] à [COM-R7]) : services
 *   du socle (DEC-13).
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] à [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche est lue par l'API.
 * À reprendre :
 * - Code de la classe WCP2_CWDFiche_Sur_Modele (premier, precedent, suivant, dernier…) : absent des documents ; le
 *   parcours se fait dans les fiches sélectionnées.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte absent des
 *   documents ; la fiche change ou se ferme sans enregistrer.
 * - Controle_Fiche_Local (champs obligatoires, catégorie / type de droit) est fait par l'écran : le service
 *   PRODUITS_DOUANES appartient au module referentiel, qui devra le reprendre côté serveur.
 * - « * Catégorie : » : libellés et codes de Tables_Memoires.tTab_CategorieProduit absents des documents (DEC-11) ; la
 *   liste propose les identifiants déjà présents dans PRODUITS_DOUANES, avec leur nombre de produits, sans libellé inventé.
 * - Le code d'origine utilise la valeur littérale 1 pour « matière première » (l. 172), alors que
 *   nCategorieProduit_Matiere_Premiere n'a pas de valeur dans les hypothèses du lot L2.
 * - Variables.sAucun (première entrée « aucun » des listes) absent des documents : « — ».
 * - RADImprime : la fiche n'a pas d'impression propre : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

const MESSAGES: MessageDocumente[] = [
  { nature: 'Erreur', texte: CHAMPS_OBLIGATOIRES_PRODUIT_DOUANE, contexte: 'OK (F5), Nouveau (Ins.) · code, libellé ou catégorie vide' },
  { nature: 'Information', texte: MATIERE_PREMIERE_SANS_TYPE_DROIT, contexte: 'OK (F5), Nouveau (Ins.) · catégorie 1 avec un type de droit' },
  { nature: 'Information', texte: ALCOOL_AVEC_TYPE_DROIT, contexte: 'OK (F5), Nouveau (Ins.) · autre catégorie sans type de droit' },
];

interface Saisies {
  CODE_PRODUIT_DOUANE: string;
  LIBELLE: string;
  ID_CATEGORIE_PRODUIT: string;
  CODE_PRODOUANE: string;
  IDTYPES_DROITS: string;
  IDFAMILLES_PRODUITS_DOUANES: string;
  DEGRE: string;
}

const VIDE: Saisies = {
  CODE_PRODUIT_DOUANE: '',
  LIBELLE: '',
  ID_CATEGORIE_PRODUIT: '',
  CODE_PRODOUANE: '',
  IDTYPES_DROITS: '0',
  IDFAMILLES_PRODUITS_DOUANES: '',
  DEGRE: '',
};

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesDe(fiche: ProduitsDouanes | undefined): Saisies {
  if (!fiche) return VIDE;
  return {
    CODE_PRODUIT_DOUANE: texte(fiche.CODE_PRODUIT_DOUANE),
    LIBELLE: texte(fiche.LIBELLE),
    ID_CATEGORIE_PRODUIT: texte(fiche.ID_CATEGORIE_PRODUIT),
    CODE_PRODOUANE: texte(fiche.CODE_PRODOUANE),
    IDTYPES_DROITS: fiche.IDTYPES_DROITS ? String(fiche.IDTYPES_DROITS) : '0',
    IDFAMILLES_PRODUITS_DOUANES: fiche.IDFAMILLES_PRODUITS_DOUANES ? String(fiche.IDFAMILLES_PRODUITS_DOUANES) : '',
    DEGRE: texte(fiche.DEGRE),
  };
}

/** Corps écrit : textes sans espaces de bord ; type de droit 0 ou famille vide écrits `null` (clés étrangères). */
function corpsDe(saisies: Saisies): Record<string, unknown> {
  const degre = saisies.DEGRE.trim();
  return {
    CODE_PRODUIT_DOUANE: saisies.CODE_PRODUIT_DOUANE.trim(),
    LIBELLE: saisies.LIBELLE.trim(),
    ID_CATEGORIE_PRODUIT: Number(saisies.ID_CATEGORIE_PRODUIT),
    CODE_PRODOUANE: saisies.CODE_PRODOUANE.trim(),
    IDTYPES_DROITS: saisies.IDTYPES_DROITS === '' || saisies.IDTYPES_DROITS === '0' ? null : Number(saisies.IDTYPES_DROITS),
    IDFAMILLES_PRODUITS_DOUANES: saisies.IDFAMILLES_PRODUITS_DOUANES === '' ? null : Number(saisies.IDFAMILLES_PRODUITS_DOUANES),
    DEGRE: degre === '' ? 0 : Number(degre),
  };
}

function sousTitre(mode: ModeProduitDouane, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

function parLibelle<T extends { LIBELLE?: string }>(lignes: readonly T[]): T[] {
  return [...lignes].sort((a, b) => texte(a.LIBELLE).localeCompare(texte(b.LIBELLE), 'fr'));
}

interface PropsFiche {
  mode: ModeProduitDouane;
  fiches: readonly ProduitsDouanes[];
  categories: ReadonlyMap<number, number>;
  types: readonly TypesDroits[];
  familles: readonly FamillesProduitsDouanes[];
}

function FicheProduit({ mode, fiches, categories, types, familles }: Readonly<PropsFiche>) {
  const port = useGateway(produitsDouanesGateway);
  const [modeCourant, setModeCourant] = useState<ModeProduitDouane>(mode);
  const [liste, setListe] = useState<readonly ProduitsDouanes[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? VIDE : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';
  const categorieChoisie = saisies.ID_CATEGORIE_PRODUIT === '' ? Number.NaN : Number(saisies.ID_CATEGORIE_PRODUIT);

  // Identifiants de catégorie connus (déjà présents dans la table) et valeur courante.
  const identifiantsCategorie = new Set<number>(categories.keys());
  if (!Number.isNaN(categorieChoisie)) identifiantsCategorie.add(categorieChoisie);
  const optionsCategorie = [...identifiantsCategorie].sort((a, b) => a - b);

  function afficherFiche(rang: number, parcourues: readonly ProduitsDouanes[] = liste) {
    const borne = rangProduitDouane(rang, parcourues.length);
    if (borne < 0) return;
    setPosition(borne);
    setSaisies(saisiesDe(parcourues[borne]));
    setModifie(false);
  }

  /** Premier, Précédent, Suivant, Dernier : parcours des fiches transmises ; sans objet en création. */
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
  async function enregistrer(): Promise<ProduitsDouanes | undefined> {
    // Règle d'origine (Controle_Fiche_Local, l. 16 à 18) : code, libellé et catégorie obligatoires ; message de
    // Controle_Champ_Obligatoire (procedures-3.md, l. 20).
    if (champsProduitDouaneManquants(saisies.CODE_PRODUIT_DOUANE, saisies.LIBELLE, saisies.ID_CATEGORIE_PRODUIT)) {
      setAvis({ texte: CHAMPS_OBLIGATOIRES_PRODUIT_DOUANE, ton: 'erreur' });
      return undefined;
    }
    // Règle d'origine (Controle_Fiche_Local, l. 23 et 29) : catégorie 1 sans type de droit ; autre catégorie avec
    // un type de droit ; sinon écriture refusée (nRetour = -2).
    const typeDroit = saisies.IDTYPES_DROITS === '' ? 0 : Number(saisies.IDTYPES_DROITS);
    const refus = controleCategorieTypeDroit(Number(saisies.ID_CATEGORIE_PRODUIT), typeDroit);
    if (refus !== null) {
      setAvis({ texte: refus, ton: 'erreur' });
      return undefined;
    }
    const corps = corpsDe(saisies);
    const id = courante ? idProduitDouane(courante) : undefined;
    try {
      return id === undefined ? await port.create(corps) : await port.update(String(id), corps);
    } catch (cause) {
      setAvis({ texte: cause instanceof Error ? cause.message : String(cause), ton: 'erreur' });
      return undefined;
    }
  }

  async function okF5() {
    if (!enSaisie) return;
    const ecrite = await enregistrer();
    if (!ecrite) return;
    if (modeCourant === 'Modif') {
      // Origine (Validation, mode « Modif ») : après l'écriture, la fiche se ferme.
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
    setSaisies(VIDE);
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Produit ${texte(courante.CODE_PRODUIT_DOUANE)} · ${texte(courante.LIBELLE)}` : 'Nouveau produit douane';

  return (
    <section className="stack" data-page="liste-des-produits-douanes-fiche" aria-labelledby="t-fiche-produit-douane">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-produit-douane">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-produit-douane">
        <CarteEnTete>
          <Espace />
          <GroupeBoutons role="group" aria-label="Parcourir les fiches">
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(0)}>
              <Icone nom="up" />
              Premier
            </Bouton>
            <Bouton variante="fantome" taille="petit" onClick={() => parcourir(position - 1)}>
              <Icone nom="up" />
              Précédent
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
            <Saisie aria-required maxLength={20} value={saisies.CODE_PRODUIT_DOUANE} disabled={!enSaisie} onChange={(event) => changer('CODE_PRODUIT_DOUANE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Libellé :</Libelle>
            <Saisie aria-required maxLength={50} value={saisies.LIBELLE} disabled={!enSaisie} onChange={(event) => changer('LIBELLE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>* Catégorie :</Libelle>
            {/* À reprendre : libellés absents des documents (DEC-11) ; identifiants et nombre de produits. */}
            <Liste aria-required value={saisies.ID_CATEGORIE_PRODUIT} disabled={!enSaisie} onChange={(event) => changer('ID_CATEGORIE_PRODUIT', event.target.value)}>
              <option value="">—</option>
              {optionsCategorie.map((identifiant) => (
                <option key={identifiant} value={String(identifiant)}>
                  {`${identifiant} (${categories.get(identifiant) ?? 0} produit(s))`}
                </option>
              ))}
            </Liste>
          </Champ>
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Code prodouane</Libelle>
            <Saisie maxLength={20} value={saisies.CODE_PRODOUANE} disabled={!enSaisie} onChange={(event) => changer('CODE_PRODOUANE', event.target.value)} />
          </Champ>
          <Champ>
            <Libelle>Type de droit :</Libelle>
            <Liste value={saisies.IDTYPES_DROITS} disabled={!enSaisie} onChange={(event) => changer('IDTYPES_DROITS', event.target.value)}>
              <option value="0">—</option>
              {parLibelle(types).map((type) => (
                <option key={texte(type.IDTYPES_DROITS)} value={texte(type.IDTYPES_DROITS)}>
                  {texte(type.LIBELLE)}
                </option>
              ))}
            </Liste>
          </Champ>
          <Champ>
            <Libelle>Famille :</Libelle>
            <Liste value={saisies.IDFAMILLES_PRODUITS_DOUANES} disabled={!enSaisie} onChange={(event) => changer('IDFAMILLES_PRODUITS_DOUANES', event.target.value)}>
              <option value="">—</option>
              {parLibelle(familles).map((famille) => (
                <option key={texte(famille.IDFAMILLES_PRODUITS_DOUANES)} value={texte(famille.IDFAMILLES_PRODUITS_DOUANES)}>
                  {texte(famille.LIBELLE)}
                </option>
              ))}
            </Liste>
          </Champ>
          {degreVisible(categorieChoisie) && (
            <Champ>
              <Libelle>Degré d'alcool</Libelle>
              <Saisie type="number" step="any" value={saisies.DEGRE} disabled={!enSaisie} onChange={(event) => changer('DEGRE', event.target.value)} />
            </Champ>
          )}
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDPRODUITS_DOUANES)} readOnly />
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

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

interface Chargement {
  fiches: ProduitsDouanes[];
  categories: Map<number, number>;
  types: TypesDroits[];
  familles: FamillesProduitsDouanes[];
}

export default function ListeDesProduitsDouanesFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(produitsDouanesGateway);
  const typesPort = useGateway(typesDroitsGateway);
  const famillesPort = useGateway(famillesProduitsDouanesGateway);
  const mode: ModeProduitDouane = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [donnees, setDonnees] = useState<Chargement | null>(null);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    Promise.all([port.list(), typesPort.list(), famillesPort.list()])
      .then(([lignes, types, familles]) => {
        const parId = new Map(lignes.map((ligne) => [idProduitDouane(ligne), ligne]));
        const categories = new Map<number, number>();
        for (const ligne of lignes) {
          if (ligne.ID_CATEGORIE_PRODUIT === undefined || ligne.ID_CATEGORIE_PRODUIT === null) continue;
          const categorie = Number(ligne.ID_CATEGORIE_PRODUIT);
          categories.set(categorie, (categories.get(categorie) ?? 0) + 1);
        }
        const fiches = mode === 'Création' ? [] : ids.map((id) => parId.get(id)).filter((ligne): ligne is ProduitsDouanes => ligne !== undefined);
        setDonnees({ fiches, categories, types, familles });
      })
      .catch((cause: unknown) => setErreur(cause instanceof Error ? cause.message : String(cause)));
  }, []);

  return (
    <Dialogue titre="Fiche produit douane" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {donnees && <FicheProduit mode={mode} fiches={donnees.fiches} categories={donnees.categories} types={donnees.types} familles={donnees.familles} />}
    </Dialogue>
  );
}
