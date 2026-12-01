// Écran converti du prototype (page Restauration des paramètres par défaut d'affichage) : balisage du prototype validé, à brancher.
import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { useGateway } from '../../../shared/di';
import { fermer } from '../../../shared/router';
import { listerEcransApplication } from '../model/ecrans-application';
import { Avis, Badge, Bouton, Carte, CarteEnTete, CartePied, CarteTitre, Case, Choix, Icone, Libelle, Saisie, Tableau, ZoneTableau } from '../../../shared/ds';
import { EnTetePage, FilArianePage } from '../../../shared/ui';

/**
 * Écran d'origine Restauration des paramètres par défaut d'affichage (« Restauration des paramètres par défaut d'affichage »), lot L0 — Socle.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function RestaurationDesParametresParDefautD() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  // Lignes lues à l'ouverture, par chemin d'API ; une lecture en échec affiche le message de l'API.
  // À reprendre : exploitation des lignes lues, hors de la correction en cours.
  const [, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});
  // Déclarations globales de l'origine : EnumèreElément(enumFenêtre) liste les fenêtres du projet, une ligne
  // par fenêtre (case décochée), puis TableTrie(Table1, "Nom"). La source n'est pas SYS_Parametres_Affichages
  // (décision « Question L0 : la restauration des paramètres d'affichage ») : c'est la liste des écrans de
  // l'application, fournie par listerEcransApplication (source provisoire, vide sans rien inventer).
  const [ecrans] = useState<string[]>(() => listerEcransApplication());
  // Colonne Sel (interrupteur) : une case par écran.
  const [selection, setSelection] = useState<Record<string, boolean>>({});
  const cocher = (nom: string, coche: boolean) => setSelection((courante) => ({ ...courante, [nom]: coche }));
  // Sélecteur1, à chaque modification : 1 → Table1..etat = Grisé, sinon actif.
  // À reprendre : effet de « Tout cocher » / « Tout décocher » sur les cases, absent du code d'origine fourni.
  const tableGrisee = (values["Sélecteur1"] ?? '3') === '1';

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function executerF5() {
    // Règle d'origine : [SOC-R5] si nbMDI_OUVERT(slisteFens) > 0 → le message « Veuillez fermer toutes les fenêtres qui sont ouvertes avant de restaurer l'affichage. » est affiché
    // Règle d'origine : [SOC-R6] si Dialogue(<§?183528C6017FDCC1§>) = 2 → le message « message traduit non lisible dans les sources » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue Dialogue
    // À reprendre : appel nbMDI_OUVERT
    // À reprendre : appel Ferme
    fermer();
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function importerLesAffichages() {
    // Règle d'origine : [SOC-R7] si ErreurDétectée → le traitement est interrompu
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue Erreur
    // À reprendre : appel Erreur
    // À reprendre : appel ferme
    fermer();
  }

  async function exporterLesAffichages() {
    // Règle d'origine : [SOC-R8] si ErreurDétectée → le traitement est interrompu
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue Erreur
    // À reprendre : appel Erreur
    setMessage("« Exporter les affichages » : à réaliser.");
  }

  return (
    <>
      {/* Fil d'Ariane, titre et introduction de la maquette (docs/maquettes/restaureaffich.html). */}
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: "Restauration de l'affichage" }]} />
      <EnTetePage titre="Restauration des paramètres par défaut d'affichage" sousTitre="Remet à leur présentation d'origine (colonnes, tris, tailles) les écrans cochés ; les affichages peuvent aussi être exportés ou importés." />
      <Carte data-page="restauration-des-parametres-par-defaut-d" aria-labelledby="t-affichages">
        <CarteEnTete>
          <CarteTitre id="t-affichages">
            Affichages enregistrés
          </CarteTitre>
          <Badge>
            {`${ecrans.length} écran${ecrans.length > 1 ? 's' : ''}`}
          </Badge>
        </CarteEnTete>
        <Avis ton="alerte">
          <Icone nom="alert" />
          <div>
            <strong>
              Avant de restaurer
            </strong>
            {""}
            Veuillez fermer toutes les fenêtres qui sont ouvertes avant de restaurer l'affichage.
          </div>
        </Avis>
        <div className="toolbar">
          <fieldset className="row">
            <legend className="label">
              Sélection
            </legend>
            {/* Sélecteur de l'origine (Sélecteur1) : 1 tout cocher, 2 tout décocher, 3 choix ligne à ligne (par défaut). */}
            <Libelle className="check">
              <Choix name="restaure-sel" value="1" checked={(values["Sélecteur1"] ?? '3') === '1'} onChange={() => change("Sélecteur1", '1')} />
              Tout cocher
            </Libelle>
            <Libelle className="check">
              <Choix name="restaure-sel" value="2" checked={(values["Sélecteur1"] ?? '3') === '2'} onChange={() => change("Sélecteur1", '2')} />
              Tout décocher
            </Libelle>
            <Libelle className="check">
              <Choix name="restaure-sel" value="3" checked={(values["Sélecteur1"] ?? '3') === '3'} onChange={() => change("Sélecteur1", '3')} />
              Choix ligne à ligne
            </Libelle>
          </fieldset>
          <span className="spacer"></span>
          <Saisie className="search" type="search" id="restaure-recherche" aria-label="Rechercher un écran par son nom" placeholder="Nom de l'écran" />
          <Bouton variante="fantome" taille="petit">
            <Icone nom="search" />
            Rechercher
          </Bouton>
        </div>
        <ZoneTableau>
          <Tableau>
            <caption>
              Écrans dont l'affichage peut être restauré
            </caption>
            <thead>
              <tr>
                <th scope="col">
                  Sélection
                </th>
                <th scope="col">
                  Nom de l'écran
                </th>
              </tr>
            </thead>
            <tbody>
              {/* Une ligne par écran de l'application (case décochée + nom, triés par nom), lue par
                  listerEcransApplication (model/ecrans-application.ts). */}
              {ecrans.length === 0 && (
                <tr>
                  <td colSpan={2} className="muted">
                    Aucun écran listé.
                  </td>
                </tr>
              )}
              {ecrans.map((nom, index) => (
                <tr key={nom}>
                  <td>
                    <Case aria-labelledby={`ra-${index + 1}`} disabled={tableGrisee} checked={selection[nom] ?? false} onChange={(event) => cocher(nom, event.target.checked)} />
                  </td>
                  <td id={`ra-${index + 1}`}>
                    {nom}
                  </td>
                </tr>
              ))}
            </tbody>
          </Tableau>
        </ZoneTableau>
        <details className="fold">
          <summary>
            Messages de la restauration, de l'import et de l'export
          </summary>
          <div className="fold__body">
            <ul className="list">
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Veuillez fermer toutes les fenêtres qui sont ouvertes avant de restaurer l'affichage.
                  </strong>
                  <small>
                    Exécuter · au moins une fenêtre de l'application est encore ouverte
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="info">
                  Question
                </Badge>
                <span className="list__main">
                  <strong>
                    Confirmation demandée avant de restaurer l'affichage des écrans cochés.
                  </strong>
                  <small>
                    Exécuter · le texte de la question n'est pas lisible dans les sources d'origine
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="info">
                  Compte rendu
                </Badge>
                <span className="list__main">
                  <strong>
                    Notification de fin d'export des affichages.
                  </strong>
                  <small>
                    Exporter les affichages
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="info">
                  Compte rendu
                </Badge>
                <span className="list__main">
                  <strong>
                    Notification de fin d'import des affichages, puis fermeture de l'écran.
                  </strong>
                  <small>
                    Importer les affichages
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Erreur détectée : le traitement est interrompu.
                  </strong>
                  <small>
                    Importer les affichages, Exporter les affichages
                  </small>
                </span>
              </li>
            </ul>
          </div>
        </details>
        <details className="fold">
          <summary>
            Contrôles des paramètres à l'ouverture
          </summary>
          <div className="fold__body">
            <ul className="list">
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    La famille doit être comprise entre 0 et 50 caractères
                  </strong>
                  <small>
                    Ouverture · famille du paramètre vide ou trop longue (le message peut être précédé de « Famille : [famille] · Clé : [clé] »)
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    La clé doit être comprise entre 0 et 50 caractères
                  </strong>
                  <small>
                    Ouverture · clé du paramètre vide ou trop longue (le message peut être précédé de « Famille : [famille] · Clé : [clé] »)
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Famille : [famille] · Clé : [clé] · Valeur : [valeur] · La valeur doit être comprise entre 0 et 255 caractères
                  </strong>
                  <small>
                    Ouverture · valeur de plus de 255 caractères
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="danger">
                  Erreur
                </Badge>
                <span className="list__main">
                  <strong>
                    Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide
                  </strong>
                  <small>
                    Ouverture · paramètre absent des définitions
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Le paramètre [titre] doit être un booléen (0,1)
                  </strong>
                  <small>
                    Ouverture · paramètre de type booléen
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Le paramètre [titre] doit être numérique
                  </strong>
                  <small>
                    Ouverture · paramètre de type numérique
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]
                  </strong>
                  <small>
                    Ouverture · trop de décimales
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Le paramètre [titre] a comme borne minimum : [borne minimum]
                  </strong>
                  <small>
                    Ouverture · valeur numérique ou date sous la borne minimum
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Le paramètre [titre] a comme borne maximum : [borne maximum]
                  </strong>
                  <small>
                    Ouverture · valeur numérique ou date au-dessus de la borne maximum
                  </small>
                </span>
              </li>
              <li className="list__item">
                <Badge ton="alerte">
                  Contrôle
                </Badge>
                <span className="list__main">
                  <strong>
                    Le paramètre [titre] doit être une date
                  </strong>
                  <small>
                    Ouverture · paramètre de type date
                  </small>
                </span>
              </li>
            </ul>
          </div>
        </details>
        {message && <p className="message">{message}</p>}
        <CartePied>
          <span className="spacer"></span>
          <Bouton variante="principal" aria-keyshortcuts="F5" onClick={() => void executerF5()}>
            <Icone nom="refresh" />
            Exécuter (F5)
          </Bouton>
          <Bouton onClick={() => void exporterLesAffichages()}>
            <Icone nom="download" />
            Exporter les affichages
          </Bouton>
          <Bouton onClick={() => void importerLesAffichages()}>
            <Icone nom="upload" />
            Importer les affichages
          </Bouton>
          <Bouton onClick={() => void fermerAction()}>
            <Icone nom="x" />
            Fermer
          </Bouton>
        </CartePied>
      </Carte>
    </>
  );
}
