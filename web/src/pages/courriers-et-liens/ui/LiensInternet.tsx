import { useEffect, useState } from 'react';
import { lienInternetGateway, type LienInternet } from '../../../entities/lien-internet';
import { Aide, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Champ, Choix, Espace, FilAriane, GrilleFormulaire, Icone, Ligne } from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { MessagesEcran, type MessageDocumente } from '../../../shared/ui';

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

  useEffect(() => {
    port
      .list()
      .then((trouves) => {
        setLiens(lignesAffichees(trouves as LienInternet[], typeLien));
        setChoisi(undefined);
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
            {liens.map((lien, index) => (
              <div key={lien.IDLIEN_INTERNET ?? index}>
                {(index === 0 || liens[index - 1].Famille !== lien.Famille) && <p className="label">{lien.Famille}</p>}
                <Bouton variante="fantome" aria-describedby="lien-adresse-label" aria-pressed={choisi === lien.IDLIEN_INTERNET} onClick={() => ouvrirDe(lien)}>
                  {lien.Designation}
                </Bouton>
              </div>
            ))}
            <Aide>Le lien s'ouvre dans le navigateur (site) ou dans la messagerie (adresse e-mail).</Aide>
          </Champ>
        </GrilleFormulaire>
        <MessagesEcran titre="Messages de l'écran" messages={MESSAGES} />
      </Carte>
      <CartePied>
        <Espace />
        <a className="btn" href="#/liste-des-liens-internets">
          <Icone nom="list" />
          Gérer les liens internet
        </a>
      </CartePied>
      {message && <p className="message">{message}</p>}
    </div>
  );
}
