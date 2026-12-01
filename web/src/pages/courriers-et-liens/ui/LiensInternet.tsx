import { useEffect, useState, type CSSProperties } from 'react';
import { lienInternetGateway, type LienInternet } from '../../../entities/lien-internet';
import { Aide, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Champ, Choix, Espace, FilAriane, GrilleFormulaire, GroupeBoutons, Icone, Ligne } from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { MessagesEcran, Pagination, type MessageDocumente } from '../../../shared/ui';

/**
 * Écran d'origine Liens internet (« Liens internet »), lot L9 — Courriers et liens.
 * Liste des liens regroupés par famille, filtrée par type (site internet / adresse e-mail), et ouverture du lien choisi.
 *
 * Origine : RemplirListe (filtre sur le type, tri par famille puis désignation), OuvrirLien (type 1 : site,
 * type 2 : messagerie, autre type : rien ; sans lien choisi : rien).
 * Équivalent web de l'ouverture du poste : nouvel onglet pour un site, `mailto:` pour une adresse e-mail.
 *
 * Règle d'origine : [COM-R3] [COM-R4] [COM-R5] contrôles de lecture d'un paramètre, déclenchés par « Gérer les liens internet ».
 * À reprendre : contrôle du port « paramètres » du socle (DEC-13), non déclenché par cet écran : il ne fait que naviguer.
 * Règle d'origine : [COM-R7] [COM-R8] Est_Parametre_Valide, MDIFenetre_En_Cours.
 * À reprendre : socle ; la mécanique des fenêtres MDI n'a pas d'équivalent.
 * À reprendre : l'erreur grave à l'ouverture (gestionnaire d'erreurs) relève du socle.
 */

/*
 * Liste des liens (RemplirListe) de hauteur bornée : sans borne, plus d'un millier de liens étiraient la page et
 * repoussaient « Gérer les liens internet » hors de l'écran. La borne vient de la pagination du socle (LIENS_PAR_PAGE
 * liens au plus), et non plus d'une zone à défilement interne : les boutons masqués par le défilement gardaient leur
 * emprise sous le pied de carte et recouvraient « Gérer les liens internet » (vérification visuelle, écran moyen).
 * Les boutons de liens passent à la ligne (GroupeBoutons) et leur texte aussi, bornés à la largeur de la carte
 * (style minimal, sans couleur : `.btn` impose `white-space: nowrap`).
 */
const LIENS_PAR_PAGE = 10;
const BOUTON_LIEN: CSSProperties = { whiteSpace: 'normal', maxWidth: '100%', textAlign: 'left' };

const TYPE_SITE = 1;
const TYPE_MAIL = 2;

const MESSAGES: MessageDocumente[] = [
  { nature: 'Question', texte: "Confirmation avant l'ouverture de la liste des liens internet", contexte: 'Gérer les liens internet' },
  { nature: 'Contrôle', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Gérer les liens internet · paramètre de la liste mal nommé' },
  { nature: 'Contrôle', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Gérer les liens internet · même cas' },
  { nature: 'Contrôle', texte: "Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide", contexte: 'Gérer les liens internet · paramètre inconnu' },
  { nature: 'Erreur', texte: 'Erreur grave interceptée : le traitement est interrompu (fin ou relance du programme)', contexte: "Ouverture de l'écran" },
];

function comparer(a: LienInternet, b: LienInternet): number {
  return (a.Famille ?? '').localeCompare(b.Famille ?? '') || (a.Designation ?? '').localeCompare(b.Designation ?? '');
}

/** Filtre sur le type (0 = tous) puis tri par famille et désignation, sans modifier la liste reçue. */
function lignesAffichees(liens: LienInternet[], typeLien: number): LienInternet[] {
  return liens.filter((lien) => typeLien === 0 || lien.IDTypeLien === typeLien).sort(comparer);
}

/** Liens consécutifs d'une même famille (intitulé affiché au changement de famille, comme avant). */
function parFamille(liens: LienInternet[]): { famille: string; liens: LienInternet[] }[] {
  const groupes: { famille: string; liens: LienInternet[] }[] = [];
  for (const lien of liens) {
    const famille = lien.Famille ?? '';
    const dernier = groupes.length > 0 ? groupes[groupes.length - 1] : undefined;
    if (dernier && dernier.famille === famille) dernier.liens.push(lien);
    else groupes.push({ famille, liens: [lien] });
  }
  return groupes;
}

function ouvrirLien(lien: LienInternet | undefined) {
  if (!lien) return;
  const adresse = lien.Adresse ?? '';
  if (lien.IDTypeLien === TYPE_SITE) window.open(adresse, '_blank', 'noopener');
  else if (lien.IDTypeLien === TYPE_MAIL) window.location.href = `mailto:${adresse}`;
}

export default function LiensInternet() {
  const port = useGateway(lienInternetGateway);
  const [typeLien, setTypeLien] = useState(0);
  const [liens, setLiens] = useState<LienInternet[]>([]);
  const [choisi, setChoisi] = useState<number | undefined>(undefined);
  const [message, setMessage] = useState('');
  const [debut, setDebut] = useState(0);

  useEffect(() => {
    port
      .list()
      .then((trouves) => {
        setLiens(lignesAffichees(trouves as LienInternet[], typeLien));
        setChoisi(undefined);
        setDebut(0);
      })
      .catch((cause: Error) => setMessage(cause.message));
  }, [typeLien]);

  function ouvrirDe(lien: LienInternet) {
    setChoisi(lien.IDLIEN_INTERNET);
    ouvrirLien(lien);
  }

  return (
    <div data-page="liens-internet">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <span aria-current="page">Liens internet</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Liens internet</h1>
          <p className="page-subtitle">Ouvrir un site ou une messagerie enregistrés dans les liens internet de la société.</p>
        </div>
      </div>
      <Carte aria-labelledby="t-lien">
        <CarteEnTete>
          <CarteTitre id="t-lien">Lien à ouvrir</CarteTitre>
        </CarteEnTete>
        <GrilleFormulaire>
          <fieldset className="field">
            <legend className="label">Type de lien</legend>
            <label className="check">
              <Choix name="lien-type" checked={typeLien === TYPE_SITE} onChange={() => setTypeLien(TYPE_SITE)} /> <Icone nom="search" /> Site internet
            </label>
            <label className="check">
              <Choix name="lien-type" checked={typeLien === TYPE_MAIL} onChange={() => setTypeLien(TYPE_MAIL)} /> <Icone nom="transfer" /> Adresse e-mail
            </label>
          </fieldset>
          <Champ>
            <p className="label" id="lien-adresse-label">
              Liens internet :
            </p>
            <Ligne>
              <Bouton variante="fantome" seuleIcone aria-label="Ouvrir le lien choisi" onClick={() => ouvrirLien(liens.find((lien) => lien.IDLIEN_INTERNET === choisi))}>
                <Icone nom="up" />
              </Bouton>
            </Ligne>
            {parFamille(liens.slice(debut, debut + LIENS_PAR_PAGE)).map((groupe, rang) => (
              <div key={`${rang}-${groupe.famille}`}>
                <p className="label">{groupe.famille}</p>
                <GroupeBoutons>
                  {groupe.liens.map((lien, index) => (
                    <Bouton key={lien.IDLIEN_INTERNET ?? index} variante="fantome" style={BOUTON_LIEN} aria-describedby="lien-adresse-label" aria-pressed={choisi === lien.IDLIEN_INTERNET} onClick={() => ouvrirDe(lien)}>
                      {lien.Designation}
                    </Bouton>
                  ))}
                </GroupeBoutons>
              </div>
            ))}
            {liens.length > LIENS_PAR_PAGE && (
              <Pagination
                debut={debut + 1}
                fin={Math.min(debut + LIENS_PAR_PAGE, liens.length)}
                total={liens.length}
                onPrecedent={() => setDebut(Math.max(debut - LIENS_PAR_PAGE, 0))}
                onSuivant={() => setDebut(debut + LIENS_PAR_PAGE)}
              />
            )}
            <Aide>Le lien s'ouvre dans le navigateur (site) ou dans la messagerie (adresse e-mail).</Aide>
          </Champ>
        </GrilleFormulaire>
        <MessagesEcran titre="Messages de l'écran" messages={MESSAGES} />
        <CartePied>
          <Espace />
          <a className="btn" href="#/liste-des-liens-internets">
            <Icone nom="list" />
            Gérer les liens internet
          </a>
        </CartePied>
      </Carte>
      {message && <p className="message">{message}</p>}
    </div>
  );
}
