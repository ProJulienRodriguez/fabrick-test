import { useEffect, useMemo, useState, type ChangeEvent } from 'react';
import { famillesProduitsGateway } from '../../../entities/familles-produits';
import { nomenclatureCeeGateway } from '../../../entities/nomenclature-cee';
import { produitsGateway, type Produits } from '../../../entities/produits';
import { produitsDouanesGateway, type ProduitsDouanes } from '../../../entities/produits-douanes';
import { produitsPaiementGateway } from '../../../entities/produits-paiement';
import { unitesStockagesGateway } from '../../../entities/unites-stockages';
import { zoneViticoleGateway } from '../../../entities/zone-viticole';
import { useGateway } from '../../../shared/di';
import {
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Espace,
  Etiquette,
  Grille,
  GrilleFormulaire,
  GroupeBoutons,
  Icone,
  Libelle,
  MenuDeroulant,
  Pile,
  Repli,
  SectionFormulaire,
} from '../../../shared/ds';
import { fermer } from '../../../shared/router';
import {
  ChampListe,
  ChampSaisie,
  ChampZoneTexte,
  Dialogue,
  EnTetePage,
  FilArianePage,
  MentionObligatoire,
  Message,
  MessagesEcran,
  formatDateHeure,
  formatNombre,
  type MessageDocumente,
  type OptionListe,
} from '../../../shared/ui';
import {
  MESSAGE_CHAMPS_OBLIGATOIRES,
  TYPES_PRODUIT,
  champsObligatoiresManquants,
  degreProduitDouane,
  rangVise,
  trierParId,
  versEnregistrement,
  versValeurs,
  type ValeursProduit,
} from '../model/fiche-produit';

/**
 * Fiche produit (page `#/fiche-produit`, lot L14). Elle s'ouvre sur le premier produit (création si aucun) et se
 * parcourt par Premier, Précédent, Suivant et Dernier.
 *
 * À reprendre : l'ouverture d'un produit précis (identifiant, mode Création, Modif ou Visu) depuis la liste des
 * produits dépend de cette liste (autre US) : la liste ne transmet aucune valeur.
 * À reprendre : raccourcis F5, Ctrl+M et Inser (seulement `aria-keyshortcuts`, pas de gestion du clavier).
 * À reprendre : question sur des modifications non enregistrées lors d'un changement de fiche (code d'origine absent).
 * À reprendre : grisage du type de produit pour une matière première (Est_Matiere_Premiere : valeur de
 * nCategorieProduit_Matiere_Premiere absente, code de Grise_Degrise_Champ absent) ; la liste reste active.
 */

type Options = Record<string, OptionListe[]>;
type Sens = 'premier' | 'precedent' | 'suivant' | 'dernier';

const AUCUN = '—';
// À reprendre : contenu de tTab_TypeProduitProdouane et tTab_CategorieProduitProdouane absent : identifiants présents dans PRODUITS, sans libellé.
const MESSAGES_FICHE: MessageDocumente[] = [
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · paramètre mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · même cas' },
  { nature: 'Contrôle', texte: "Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu' },
  { nature: 'Contrôle', texte: 'La valeur doit être comprise entre 0 et 255 caractéres', contexte: 'Ouverture · valeur de paramètre trop longue' },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] doit être un booléen (0,1)', contexte: 'Ouverture · valeur relue d\'un type inattendu' },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] doit être numérique', contexte: 'Ouverture · valeur relue d\'un type inattendu' },
  { nature: 'Contrôle', texte: 'Le paramètre [titre] doit être une date', contexte: 'Ouverture · valeur relue d\'un type inattendu' },
];

function versOptions(lignes: readonly object[], id: string, libelle: (ligne: Record<string, unknown>) => string): OptionListe[] {
  return lignes
    .map((brute) => brute as Record<string, unknown>)
    .map((ligne) => ({ valeur: String(ligne[id] ?? ''), libelle: libelle(ligne) }))
    .sort((a, b) => a.libelle.localeCompare(b.libelle, 'fr'));
}

const libelleDe = (ligne: Record<string, unknown>) => String(ligne.LIBELLE ?? '');

function libelleOption(options: OptionListe[] | undefined, valeur: string): string {
  return options?.find((option) => option.valeur === valeur)?.libelle ?? '';
}

/** Valeurs des listes de choix (Charge_Combo_Sur_Table), lues une fois à l'ouverture. */
function useOptions(setErreur: (texte: string) => void) {
  const unites = useGateway(unitesStockagesGateway);
  const familles = useGateway(famillesProduitsGateway);
  const paiements = useGateway(produitsPaiementGateway);
  const zones = useGateway(zoneViticoleGateway);
  const nomenclatures = useGateway(nomenclatureCeeGateway);
  const douanes = useGateway(produitsDouanesGateway);
  const produitsPort = useGateway(produitsGateway);
  const [options, setOptions] = useState<Options>({});
  const [produitsDouanes, setProduitsDouanes] = useState<ProduitsDouanes[]>([]);
  const [produits, setProduits] = useState<Produits[]>([]);

  useEffect(() => {
    const signaler = (cause: Error) => setErreur(cause.message);
    const sources: Array<[string, () => Promise<object[]>, string, (ligne: Record<string, unknown>) => string]> = [
      ['unites', () => unites.list(), 'IDUNITES_STOCKAGES', libelleDe],
      ['familles', () => familles.list(), 'IDFAMILLES_PRODUITS', libelleDe],
      ['paiements', () => paiements.list(), 'IDPRODUITS_PAIEMENT', libelleDe],
      ['zones', () => zones.list(), 'IDZONE_VITICOLE', libelleDe],
      ['nomenclatures', () => nomenclatures.list(), 'IDNOMENCLATURE_CEE', libelleDe],
      ['douanes', () => douanes.list(), 'IDPRODUITS_DOUANES', libelleDe],
    ];
    for (const [cle, charger, id, libelle] of sources) {
      charger()
        .then((lignes) => {
          if (cle === 'douanes') setProduitsDouanes(lignes as ProduitsDouanes[]);
          setOptions((courantes) => ({ ...courantes, [cle]: versOptions(lignes, id, libelle) }));
        })
        .catch(signaler);
    }
    produitsPort
      .list()
      .then((lignes) => {
        setProduits(trierParId(lignes));
        setOptions((courantes) => ({ ...courantes, stock: versOptions(lignes, 'IDPRODUITS', libelleDe) }));
      })
      .catch(signaler);
  }, []);

  return { options, produitsDouanes, produits, setProduits };
}

/** InterrupteurProduit de la fiche : case dans son libellé, allumée ou éteinte. */
function InterrupteurProduit({ id, libelle, valeur, onChange }: Readonly<{ id: string; libelle: string; valeur: boolean; onChange: (valeur: boolean) => void }>) {
  return (
    <Champ pleineLargeur>
      <Libelle className="check" htmlFor={id}>
        <Case id={id} className={valeur ? 'switch' : 'switch switch--off'} checked={valeur} onChange={(event) => onChange(event.target.checked)} /> {libelle}
      </Libelle>
    </Champ>
  );
}

interface Liaison {
  valeurs: ValeursProduit;
  change: (nom: string, valeur: string) => void;
}

function Champs({ valeurs, change, options, degre, idsDistincts }: Readonly<Liaison & { options: Options; degre: { visible: boolean; valeur: number }; idsDistincts: { type: OptionListe[]; categorie: OptionListe[] } }>) {
  const saisie = (nom: string) => ({ value: valeurs[nom] ?? '', onChange: (event: ChangeEvent<HTMLInputElement>) => change(nom, event.target.value) });
  const decimal = (nom: string) => ({ ...saisie(nom), inputMode: 'decimal' as const });
  const liste = (nom: string) => ({ value: valeurs[nom] ?? '', onChange: (event: ChangeEvent<HTMLSelectElement>) => change(nom, event.target.value) });
  const interrupteur = (nom: string) => ({ valeur: valeurs[nom] === 'true', onChange: (valeur: boolean) => change(nom, String(valeur)) });
  const aucun = (cle: string) => [...(options[cle] ?? [])];
  return (
    <GrilleFormulaire>
      <SectionFormulaire>Identification</SectionFormulaire>
      <ChampSaisie id="fp-code" libelle="Code" obligatoire {...saisie('CODE_PRODUIT')} />
      <ChampSaisie id="fp-libelle" libelle="Libellé" obligatoire {...saisie('LIBELLE')} />
      <ChampListe id="fp-famille" libelle="Famille" obligatoire optionVide="" options={aucun('familles')} {...liste('IDFAMILLES_PRODUITS')} />
      <ChampListe id="fp-mlv" libelle="Type de produit" optionVide="" options={TYPES_PRODUIT.map((type) => ({ valeur: type.valeur, libelle: `${type.valeur} · ${type.libelle}` }))} {...liste('TypeMLV')} />
      <ChampSaisie id="fp-code-apport" libelle="Code apport" aide="Renseigné pour les produits reçus en apport (M, L, V)." {...saisie('CODE_APPORT')} />
      <InterrupteurProduit id="fp-inactif" libelle="Produit inactif" {...interrupteur('ESTINACTIF')} />
      <SectionFormulaire>Stockage</SectionFormulaire>
      <ChampListe id="fp-unite1" libelle="Unité de stockage" obligatoire optionVide="" options={aucun('unites')} {...liste('IDUNITES_STOCKAGES_1')} />
      <ChampListe id="fp-unite2" libelle="Unité de stockage piquette" optionVide={AUCUN} options={aucun('unites')} {...liste('IDUNITES_STOCKAGES_2')} />
      <ChampListe id="fp-stock" libelle="Produit de stock" optionVide={AUCUN} pleineLargeur options={aucun('stock')} {...liste('IDPRODUITS_STOCK')} />
      <SectionFormulaire>Degrés</SectionFormulaire>
      <ChampSaisie id="fp-deg-min" libelle="Degré d'alcool min." {...decimal('DEGRE_MIN')} />
      <ChampSaisie id="fp-deg-max" libelle="Degré d'alcool max." {...decimal('DEGRE_MAX')} />
      <ChampSaisie id="fp-deg-bt" libelle="Degré d'alcool bouteille" aide="En % vol., deux décimales." {...decimal('DEGRE_BOUTEILLE')} />
      <SectionFormulaire>Conditionnement</SectionFormulaire>
      <ChampSaisie id="fp-capacite" libelle="Capacité bouteille" aide="En litres." {...decimal('CAPACITE_BOUTEILLE')} />
      <ChampSaisie id="fp-cond" libelle="Conditionnement" inputMode="numeric" {...saisie('CONDITIONNEMENT')} />
      <ChampSaisie id="fp-brut" libelle="Poids brut" aide="En kg, par unité de stockage." {...decimal('POIDSBRUT')} />
      <ChampSaisie id="fp-net" libelle="Poids net" {...decimal('POIDSNET')} />
      <SectionFormulaire>Douane</SectionFormulaire>
      <ChampListe id="fp-douane" libelle="Produit douane" obligatoire optionVide={AUCUN} options={aucun('douanes')} {...liste('IDPRODUITS_DOUANES')} />
      {degre.visible && <ChampSaisie id="fp-deg-douane" libelle="Degré produit douane" aide="Repris du produit douane choisi, en % vol." readOnly value={formatNombre(degre.valeur, 2)} />}
      <ChampListe id="fp-type-douane" libelle="Type" optionVide={AUCUN} options={idsDistincts.type} {...liste('IDTYPEPRODUITPRODOUANE')} />
      <ChampListe id="fp-cat-douane" libelle="Catégorie" optionVide={AUCUN} options={idsDistincts.categorie} {...liste('IDCATEGORIEPRODUITPRODOUANE')} />
      <ChampListe id="fp-cee" libelle="Nomenclature CEE" optionVide={AUCUN} options={aucun('nomenclatures')} {...liste('IDNOMENCLATURE_CEE')} />
      <ChampListe id="fp-zone" libelle="Zone viticole" optionVide={AUCUN} options={aucun('zones')} {...liste('IDZONE_VITICOLE')} />
      <InterrupteurProduit id="fp-fiscalise" libelle="Produit fiscalisé" {...interrupteur('FISCALISE')} />
      <SectionFormulaire>Paiement et présentation commerciale</SectionFormulaire>
      <ChampListe id="fp-paiement" libelle="Produit de paiement" optionVide={AUCUN} options={aucun('paiements')} {...liste('IDPRODUITS_PAIEMENT')} />
      <ChampSaisie id="fp-marque" libelle="Marque commerciale" {...saisie('MARQUE_COMMERCIALE')} />
      <ChampZoneTexte id="fp-description" libelle="Description commerciale" pleineLargeur value={valeurs.DESCRIPTION_COMMERCIALE ?? ''} onChange={(event) => change('DESCRIPTION_COMMERCIALE', event.target.value)} />
      <SectionFormulaire>Export des sorties FranceAgriMer</SectionFormulaire>
      <InterrupteurProduit id="fp-export" libelle="Inclure le produit dans l'exportation des sorties" {...interrupteur('EXPORT_SORTIE')} />
      <ChampSaisie id="fp-export-libelle" libelle="Libellé produit exportation des sorties fichier FranceAgriMer" pleineLargeur {...saisie('EXPORT_LIBELLE')} />
    </GrilleFormulaire>
  );
}

/** Identifiants distincts présents dans PRODUITS, affichés comme codes (listes en mémoire d'origine absentes). */
function idsDistincts(produits: readonly Produits[], propriete: 'IDTYPEPRODUITPRODOUANE' | 'IDCATEGORIEPRODUITPRODOUANE'): OptionListe[] {
  const ids = new Set<number>();
  for (const produit of produits) if (produit[propriete]) ids.add(produit[propriete]);
  return [...ids].sort((a, b) => a - b).map((id) => ({ valeur: String(id), libelle: String(id) }));
}

export default function FicheProduit() {
  const port = useGateway(produitsGateway);
  const [erreur, setErreur] = useState('');
  const [info, setInfo] = useState('');
  const { options, produitsDouanes, produits, setProduits } = useOptions(setErreur);
  const [courant, setCourant] = useState<Produits | undefined>();
  const [rang, setRang] = useState(0);
  const [valeurs, setValeurs] = useState<ValeursProduit>(() => versValeurs());
  const [modifie, setModifie] = useState(false);
  const [questionFermeture, setQuestionFermeture] = useState(false);
  const [ouvert, setOuvert] = useState(false);

  // Ouverture : première fiche de la liste ; sans produit, la fiche reste vierge (création).
  useEffect(() => {
    if (ouvert || produits.length === 0) return;
    setOuvert(true);
    afficher(produits[0], 0);
  }, [produits, ouvert]);

  function afficher(produit: Produits | undefined, nouveauRang: number) {
    setCourant(produit);
    setRang(nouveauRang);
    setValeurs(versValeurs(produit));
    setModifie(false);
  }

  function change(nom: string, valeur: string) {
    setValeurs((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  function parcourir(sens: Sens) {
    setErreur('');
    setInfo('');
    if (produits.length === 0) return;
    const vise = rangVise(sens, rang, produits.length);
    afficher(produits[vise], vise);
  }

  /** Validation : champs obligatoires, puis écriture par le port ; renvoie vrai si la fiche est enregistrée. */
  async function enregistrer(): Promise<boolean> {
    setErreur('');
    setInfo('');
    // Règle d'origine : Controle_Fiche_Local (l. 762-766), champs obligatoires.
    if (champsObligatoiresManquants(valeurs).length > 0) {
      setErreur(MESSAGE_CHAMPS_OBLIGATOIRES);
      return false;
    }
    try {
      const corps = versEnregistrement(valeurs);
      const ligne = courant?.IDPRODUITS === undefined ? await port.create(corps) : await port.update(String(courant.IDPRODUITS), corps);
      const suite = courant?.IDPRODUITS === undefined ? [...produits, ligne] : produits.map((p) => (p.IDPRODUITS === ligne.IDPRODUITS ? ligne : p));
      const tries = trierParId(suite);
      setProduits(tries);
      setCourant(ligne);
      setRang(Math.max(tries.findIndex((p) => p.IDPRODUITS === ligne.IDPRODUITS), 0));
      setModifie(false);
      setInfo('Enregistré.');
      return true;
    } catch (cause) {
      setErreur((cause as Error).message);
      return false;
    }
  }

  async function nouveau() {
    // Validation_Creation_Cascade : enregistrement, puis fiche vierge en création.
    if (!(await enregistrer())) return;
    setCourant(undefined);
    setValeurs(versValeurs());
    setModifie(false);
  }

  function modifier() {
    // Modifier → Passer_En_Modif : la fiche est déjà en modification à l'ouverture.
    // À reprendre : règles [COM-R9], [COM-R10], [COM-R19] à [COM-R22] (verrouillage du poste, pas d'équivalent web) et
    // message d'information (texte absent).
  }

  function imprimer() {
    // À reprendre : RADImprime affiche un message d'information dont le texte est absent de l'espace ; rien n'est affiché.
  }

  function fermerFiche() {
    if (modifie) setQuestionFermeture(true);
    else fermer();
  }

  async function fermetureValider() {
    setQuestionFermeture(false);
    if (await enregistrer()) fermer();
    else setErreur((precedent) => `Les modifications n'ont pas été enregistrées. ${precedent}`.trim());
  }

  const produitDouane = useMemo(() => produitsDouanes.find((p) => String(p.IDPRODUITS_DOUANES) === valeurs.IDPRODUITS_DOUANES), [produitsDouanes, valeurs.IDPRODUITS_DOUANES]);
  const degre = degreProduitDouane(produitDouane);
  const types = useMemo(() => ({ type: idsDistincts(produits, 'IDTYPEPRODUITPRODOUANE'), categorie: idsDistincts(produits, 'IDCATEGORIEPRODUITPRODOUANE') }), [produits]);
  const enCreation = courant?.IDPRODUITS === undefined;
  const intitule = `${valeurs.CODE_PRODUIT ?? ''} · ${valeurs.LIBELLE ?? ''}`;
  const sousTitre = [
    valeurs.CODE_PRODUIT ? `Produit ${valeurs.CODE_PRODUIT}` : '',
    libelleOption(options.familles, valeurs.IDFAMILLES_PRODUITS ?? ''),
    valeurs.DEGRE_BOUTEILLE ? `${valeurs.DEGRE_BOUTEILLE} % vol.` : '',
    valeurs.FISCALISE === 'true' ? 'fiscalisé' : '',
    valeurs.ESTINACTIF === 'true' ? 'inactif' : 'actif',
  ]
    .filter((partie) => partie !== '')
    .join(' · ');

  return (
    <>
      {questionFermeture && (
        <Dialogue
          // Textes provisoires : texte d'origine non fourni.
          titre="Voulez-vous enregistrer les modifications : Fiche produit ?"
          icone="i-alert"
          ton="warning"
          onFermer={() => setQuestionFermeture(false)}
          actions={
            <>
              <Bouton variante="principal" onClick={() => void fermetureValider()}>
                Valider
              </Bouton>
              <Bouton
                onClick={() => {
                  setQuestionFermeture(false);
                  fermer();
                }}
              >
                Ne pas valider
              </Bouton>
              <Bouton onClick={() => setQuestionFermeture(false)}>Retourner sur la fiche</Bouton>
            </>
          }
        />
      )}
      <div data-page="fiche-produit">
        <FilArianePage etapes={[{ libelle: 'Accueil', route: '' }, { libelle: 'Liste des produits', route: 'liste-des-produits' }, { libelle: enCreation ? 'Fiche produit' : intitule }]} />
        <EnTetePage
          titre={enCreation ? 'Fiche produit' : `Produit ${intitule}`}
          sousTitre="Produit embouteillé : stockage, degrés, conditionnement, rattachement douanier, produit de paiement et export FranceAgriMer."
          valeur={valeurs.DEGRE_BOUTEILLE ? `${formatNombre(valeurs.DEGRE_BOUTEILLE.replace(',', '.'), 2)} % vol.` : undefined}
        />
        <Pile id="fiche">
          <Carte accent>
            <CarteEnTete>
              <CarteTitre>{valeurs.LIBELLE || 'Fiche produit'}</CarteTitre>
            </CarteEnTete>
            <CarteSousTitre>{sousTitre}</CarteSousTitre>
          </Carte>
          <Grille colonnes="principale">
            <Carte aria-labelledby="t-saisie">
              <CarteEnTete>
                <CarteTitre id="t-saisie">Fiche produit</CarteTitre>
                <Espace />
                <GroupeBoutons role="group" aria-label="Parcourir les fiches">
                  <Bouton variante="fantome" taille="petit" onClick={() => parcourir('premier')}>
                    Premier
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" onClick={() => parcourir('precedent')}>
                    Précédent
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" onClick={() => parcourir('suivant')}>
                    Suivant
                  </Bouton>
                  <Bouton variante="fantome" taille="petit" onClick={() => parcourir('dernier')}>
                    Dernier
                  </Bouton>
                </GroupeBoutons>
              </CarteEnTete>
              <MentionObligatoire />
              <Champs valeurs={valeurs} change={change} options={options} degre={degre} idsDistincts={types} />
            </Carte>
            <Pile aria-label="Informations sur le produit">
              <Carte aria-labelledby="t-resume">
                <CarteEnTete>
                  <CarteTitre id="t-resume">En bref</CarteTitre>
                </CarteEnTete>
                <Grille colonnes={2}>
                  <div>
                    <Etiquette>Code</Etiquette>
                    <p>{valeurs.CODE_PRODUIT}</p>
                  </div>
                  <div>
                    <Etiquette>Famille</Etiquette>
                    <p>{libelleOption(options.familles, valeurs.IDFAMILLES_PRODUITS ?? '')}</p>
                  </div>
                  <div>
                    <Etiquette>Unité de stockage</Etiquette>
                    <p>{libelleOption(options.unites, valeurs.IDUNITES_STOCKAGES_1 ?? '')}</p>
                  </div>
                  <div>
                    <Etiquette>Produit douane</Etiquette>
                    <p>{libelleOption(options.douanes, valeurs.IDPRODUITS_DOUANES ?? '')}</p>
                  </div>
                </Grille>
              </Carte>
              <Repli titre="Données techniques">
                <ChampSaisie id="fp-datemaj" libelle="Date de mise à jour" aide="Renseignée automatiquement à l'enregistrement." readOnly value={formatDateHeure(courant?.DATEHEURE_MODIFICATION)} />
              </Repli>
              <MessagesEcran titre="Messages de la fiche" messages={MESSAGES_FICHE} />
            </Pile>
          </Grille>
        </Pile>
        <CartePied>
          <Espace />
          <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void enregistrer()}>
            <Icone nom="check" />
            OK (F5)
          </Bouton>
          <Bouton aria-keyshortcuts="Control+M" onClick={modifier}>
            <Icone nom="edit" />
            Modifier (Ctrl+M)
          </Bouton>
          <Bouton aria-keyshortcuts="Insert" onClick={() => void nouveau()}>
            <Icone nom="plus" />
            Nouveau (Ins.)
          </Bouton>
          <MenuDeroulant libelle="Plus d'actions" open>
            <Bouton onClick={imprimer}>
              <Icone nom="print" />
              Imprimer la fiche
            </Bouton>
          </MenuDeroulant>
          <Bouton onClick={fermerFiche}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
        <Message texte={erreur} ton="erreur" />
        <Message texte={erreur === '' ? info : ''} ton="succes" />
      </div>
    </>
  );
}
