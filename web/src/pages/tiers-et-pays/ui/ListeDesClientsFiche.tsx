import { useEffect, useState } from 'react';
import { clientsGateway, type Clients } from '../../../entities/clients';
import { paysGateway, type Pays } from '../../../entities/pays';
import { useGateway } from '../../../shared/di';
import { fermer, useValeursDialogue } from '../../../shared/router';
import { Bouton, Carte, CarteEnTete, CarteSousTitre, CarteTitre, Champ, Espace, GroupeBoutons, Icone, Libelle, Liste, Ligne, Saisie } from '../../../shared/ds';
import { Dialogue, Message } from '../../../shared/ui';
import { MESSAGE_CHAMPS_OBLIGATOIRES_CLIENT, champsObligatoiresManquantsClient, idClient, valeursInitialesClient, type ModeClient } from '../model/liste-clients';
import { rangPays } from '../model/liste-pays';

/**
 * Fiche client (dialogue `liste-des-clients-fiche`, fenêtre d'origine Fiche client sur le modèle Modele_Fiche_Mere),
 * lot L7 — Tiers et pays. Source : docs/origine/fiche_clients.md. Même code que la fiche des pays.
 *
 * Ouverte par la liste (Ouvre_Fiche) avec `{ mode, ids }` ; les fiches sont relues par le port de l'entité `clients`
 * (pas de lecture par identifiant dans le port).
 *
 * Règle d'origine : Controle_Fiche_Local : CODE et RAISON_SOCIALE obligatoires (Controle_Champ_Obligatoire_Unitaire) ;
 * message de la décision L7 : « Saisie de la fiche incorrecte. Les champs * sont obligatoires. ».
 * Règle d'origine : RADAffiche_Local : en création, PAYS = "FRA".
 *
 * Contrôles du modèle sans effet ici :
 * - Règle d'origine : [COM-R9] [COM-R10] Bloque_Enregistrement : remplacé par le contrôle de version du serveur (DEC-26).
 * - Règle d'origine : [COM-R19] [COM-R20] [COM-R21] [COM-R22] :m_clFic:bLitEnrEnCours : sans objet, la fiche affichée
 *   est lue par l'API.
 * À reprendre :
 * - SC_CP_Ville (ville et code postal liés) : la ville et le code postal sont deux champs texte simples. Le contrôle
 *   d'origine dépend de la table ZCODESPOSTAUX, absente des entités du lot, et de la décision L6
 *   (bAutoriseVilleSansCP = faux). Aucun message n'est inventé ; le bouton « CP et Ville : » n'est pas repris.
 * - Avant de changer de fiche ou de fermer, l'origine demande s'il faut appliquer les modifications : texte absent
 *   des documents ; la fiche change ou se ferme sans enregistrer.
 * - RADImprime : le modèle affiche Variables.sEnCoursDev, texte absent des documents : rien n'est affiché.
 */

type Ton = 'info' | 'succes' | 'erreur';

type Nom =
  | 'CODE'
  | 'RAISON_SOCIALE'
  | 'NOM'
  | 'PRENOM'
  | 'ADRESSE1'
  | 'ADRESSE2'
  | 'VILLE'
  | 'CODEPOSTAL'
  | 'TELEPHONE1'
  | 'TELEPHONE2'
  | 'TELEPHONEPORTABLE'
  | 'TELECOPIE'
  | 'ADRESSEEMAIL'
  | 'ADRESSESITE'
  | 'PAYS'
  | 'NUM_TVA'
  | 'NUM_ACCISE';

type Saisies = Record<Nom, string>;

/** Champs de la fiche, dans l'ordre d'origine, avec leur libellé et leur longueur. */
const CHAMPS: ReadonlyArray<{ nom: Nom; libelle: string; max?: number }> = [
  { nom: 'CODE', libelle: '* Code :' },
  { nom: 'RAISON_SOCIALE', libelle: '* Raison sociale :' },
  { nom: 'NOM', libelle: 'Nom :' },
  { nom: 'PRENOM', libelle: 'Prénom :' },
  { nom: 'ADRESSE1', libelle: 'Adresse1 :' },
  { nom: 'ADRESSE2', libelle: 'Adresse 2 :' },
  { nom: 'VILLE', libelle: 'Ville' },
  { nom: 'CODEPOSTAL', libelle: 'Code postal' },
  { nom: 'TELEPHONE1', libelle: 'Téléphone 1 :' },
  { nom: 'TELEPHONE2', libelle: 'Téléphone 2 :' },
  { nom: 'TELEPHONEPORTABLE', libelle: 'Téléphone Portable :' },
  { nom: 'TELECOPIE', libelle: 'Télécopie :' },
  { nom: 'ADRESSEEMAIL', libelle: 'EMail :' },
  { nom: 'ADRESSESITE', libelle: 'Site internet :' },
];

const CHAMPS_FIN: ReadonlyArray<{ nom: Nom; libelle: string }> = [
  { nom: 'NUM_TVA', libelle: 'Numéro TVA :' },
  { nom: 'NUM_ACCISE', libelle: "Numéro d'accise :" },
];

const VIDE: Saisies = {
  CODE: '',
  RAISON_SOCIALE: '',
  NOM: '',
  PRENOM: '',
  ADRESSE1: '',
  ADRESSE2: '',
  VILLE: '',
  CODEPOSTAL: '',
  TELEPHONE1: '',
  TELEPHONE2: '',
  TELEPHONEPORTABLE: '',
  TELECOPIE: '',
  ADRESSEEMAIL: '',
  ADRESSESITE: '',
  PAYS: '',
  NUM_TVA: '',
  NUM_ACCISE: '',
};

function texte(valeur: unknown): string {
  return valeur === undefined || valeur === null ? '' : String(valeur);
}

function saisiesVierges(): Saisies {
  return { ...VIDE, ...valeursInitialesClient() };
}

function saisiesDe(fiche: Clients | undefined): Saisies {
  if (!fiche) return saisiesVierges();
  const saisies = { ...VIDE };
  for (const nom of Object.keys(VIDE) as Nom[]) saisies[nom] = texte(fiche[nom]);
  return saisies;
}

function sousTitre(mode: ModeClient, rang: number, total: number): string {
  const libelle = mode === 'Visu' ? 'Consultation' : mode;
  return mode === 'Création' || total === 0 ? libelle : `${libelle} · fiche ${rang} sur ${total}`;
}

interface PropsFiche {
  mode: ModeClient;
  fiches: readonly Clients[];
  pays: readonly Pays[];
}

function FicheClient({ mode, fiches, pays }: Readonly<PropsFiche>) {
  const port = useGateway(clientsGateway);
  const [modeCourant, setModeCourant] = useState<ModeClient>(mode);
  const [liste, setListe] = useState<readonly Clients[]>(mode === 'Création' ? [] : fiches);
  const [position, setPosition] = useState(0);
  const [saisies, setSaisies] = useState<Saisies>(() => (mode === 'Création' ? saisiesVierges() : saisiesDe(fiches[0])));
  const [modifie, setModifie] = useState(false);
  const [avis, setAvis] = useState<{ texte: string; ton: Ton } | null>(null);

  const courante = modeCourant === 'Création' ? undefined : liste[position];
  const enSaisie = modeCourant !== 'Visu';

  function afficherFiche(rang: number, parcourues: readonly Clients[] = liste) {
    const borne = rangPays(rang, parcourues.length);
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

  function changer(nom: Nom, valeur: string) {
    setSaisies((actuelles) => ({ ...actuelles, [nom]: valeur }));
    setModifie(true);
  }

  /** Controle_Fiche_Local puis écriture (création ou modification) ; la ligne écrite, ou rien. */
  async function enregistrer(): Promise<Clients | undefined> {
    if (champsObligatoiresManquantsClient(saisies).length > 0) {
      setAvis({ texte: MESSAGE_CHAMPS_OBLIGATOIRES_CLIENT, ton: 'erreur' });
      return undefined;
    }
    const corps: Record<string, string> = {};
    for (const nom of Object.keys(saisies) as Nom[]) corps[nom] = saisies[nom].trim();
    const id = courante ? idClient(courante) : undefined;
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
    // Origine (Validation, mode « Création ») : la fiche créée passe en modification.
    setListe([ecrite]);
    afficherFiche(0, [ecrite]);
    setModeCourant('Modif');
    setAvis({ texte: 'Enregistré.', ton: 'succes' });
  }

  /** Origine (Validation_Creation_Cascade) : la fiche saisie est enregistrée, puis une nouvelle fiche s'ouvre en création. */
  async function nouveauIns() {
    if (modifie && !(await enregistrer())) return;
    setModeCourant('Création');
    setSaisies(saisiesVierges());
    setAvis(modifie ? { texte: 'Enregistré.', ton: 'succes' } : null);
    setModifie(false);
  }

  /** Origine (Passer_En_Modif) : une fiche existante passe en modification ; en création, rien. */
  function modifierCtrlM() {
    if (!courante) return;
    setModeCourant('Modif');
  }

  const titre = courante ? `Client ${texte(courante.CODE)} · ${texte(courante.RAISON_SOCIALE)}` : 'Nouveau client';

  return (
    <section className="stack" data-page="liste-des-clients-fiche" aria-labelledby="t-fiche-client">
      <Carte accent>
        <CarteEnTete>
          <CarteTitre id="t-fiche-client">{titre}</CarteTitre>
        </CarteEnTete>
        <CarteSousTitre>{sousTitre(modeCourant, position + 1, liste.length)}</CarteSousTitre>
      </Carte>
      <Carte aria-labelledby="t-fiche-client">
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
          {CHAMPS.map(({ nom, libelle }) => (
            <Champ key={nom}>
              <Libelle>{libelle}</Libelle>
              <Saisie value={saisies[nom]} disabled={!enSaisie} onChange={(event) => changer(nom, event.target.value)} />
            </Champ>
          ))}
          <Champ>
            <Libelle>Pays :</Libelle>
            <Liste value={saisies.PAYS} disabled={!enSaisie} onChange={(event) => changer('PAYS', event.target.value)}>
              <option value="">—</option>
              {pays.map((p) => (
                <option key={texte(p.IDPAYS)} value={texte(p.Code)}>
                  {texte(p.Libelle)}
                </option>
              ))}
            </Liste>
          </Champ>
          {CHAMPS_FIN.map(({ nom, libelle }) => (
            <Champ key={nom}>
              <Libelle>{libelle}</Libelle>
              <Saisie value={saisies[nom]} disabled={!enSaisie} onChange={(event) => changer(nom, event.target.value)} />
            </Champ>
          ))}
        </Ligne>
        <Ligne>
          <Champ>
            <Libelle>Identifiant</Libelle>
            <Saisie value={texte(courante?.IDCLIENTS)} readOnly />
          </Champ>
          <Champ>
            <Libelle>Dernière modification</Libelle>
            <Saisie value={texte(courante?.DATEHEURE_MODIFICATION)} readOnly />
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
          <Bouton onClick={() => fermer()}>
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
  );
}

/** Valeurs reçues de la liste : identifiants sélectionnés (tableau ou chaîne « 1|2 »). */
function identifiantsRecus(valeur: unknown): number[] {
  if (Array.isArray(valeur)) return valeur.map(Number).filter((id) => Number.isFinite(id));
  if (typeof valeur === 'string' && valeur !== '') return valeur.split('|').map(Number).filter((id) => Number.isFinite(id));
  return [];
}

export default function ListeDesClientsFiche() {
  const valeurs = useValeursDialogue();
  const port = useGateway(clientsGateway);
  const portPays = useGateway(paysGateway);
  const mode: ModeClient = valeurs.mode === 'Modif' || valeurs.mode === 'Visu' ? valeurs.mode : 'Création';
  const ids = identifiantsRecus(valeurs.ids);
  const [fiches, setFiches] = useState<Clients[] | null>(null);
  const [pays, setPays] = useState<Pays[]>([]);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    const lecture = mode === 'Création' ? Promise.resolve<Clients[]>([]) : port.list();
    Promise.all([lecture, portPays.list().catch((): Pays[] => [])])
      .then(([lignes, listePays]) => {
        const parId = new Map(lignes.map((ligne) => [idClient(ligne), ligne]));
        setPays(listePays);
        setFiches(ids.map((id) => parId.get(id)).filter((ligne): ligne is Clients => ligne !== undefined));
      })
      .catch((cause: unknown) => {
        setErreur(cause instanceof Error ? cause.message : String(cause));
        if (mode === 'Création') setFiches([]);
      });
  }, []);

  return (
    <Dialogue titre="Fiche client" onFermer={() => fermer()} actions={null}>
      <Message texte={erreur} ton="erreur" />
      {fiches && <FicheClient mode={mode} fiches={fiches} pays={pays} />}
    </Dialogue>
  );
}
