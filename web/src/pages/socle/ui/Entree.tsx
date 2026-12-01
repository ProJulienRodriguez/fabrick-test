// Écran converti du prototype (page Entrée) : balisage du prototype validé, à brancher.
import { useEffect, useState } from 'react';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { campagnesGateway } from '../../../entities/campagnes';
import { useGateway } from '../../../shared/di';
import { ouvrir } from '../../../shared/router';
import { Avis, Badge, CarteEnTete, CartePied, CarteSousTitre, CarteTitre, Icone } from '../../../shared/ds';
import { EnTetePage, FilArianePage, formatDate } from '../../../shared/ui';
import {
  CLEF_LOGO,
  FAMILLE_LOGO,
  VARIANTES_LOGO,
  dateSelectionnee,
  jourLocal,
  libelleVariante,
  lireParametreDansLignes,
  logoAffiche,
  type DefinitionParametre,
  type LogoRetenu,
  type ValeurParametre,
} from '../model/logo-du-jour';
import { campagneEnCoursSociete, listeCampagnes, type CampagneLue, type SocieteLue } from '../model/campagne-en-cours';

type Lignes = Array<Record<string, unknown>>;

/**
 * Écran d'origine Entrée (« Entrée »), lot L0 — Socle.
 * Fin d'initialisation : Charge_Campagnes() puis Affiche_Logo_SelonDate() (docs/origine/fen_entree.md l. 9-28).
 */
export default function Entree() {
  const [message, setMessage] = useState('');
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const campagnes = useGateway(campagnesGateway);
  // Lignes lues à l'ouverture, par chemin d'API ; une lecture en échec affiche le message de l'API.
  const [lists, setLists] = useState<Record<string, Lignes>>({});
  // Date « AAAA-MM-JJ » du logo (Date_Actuelle / DateDuJour, ou date choisie par « Ouvrir la sélection »)
  // et logo retenu ; null tant que les paramètres ne sont pas lus.
  const [dateLogo, setDateLogo] = useState(() => jourLocal(new Date()));
  const [logo, setLogo] = useState<LogoRetenu | null>(null);

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/campagnes", () => campagnes.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Lignes })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  const definitionsLues = lists["/sys_params_definitions"];
  const valeursLues = lists["/sys_params_valeurs"];

  /**
   * Composant_Parametres.Parametre_lit("Dossier[Préférences]", "LogoEvenementiel"), dans les lignes lues.
   * [COM-R3], [COM-R4], [COM-R5], [COM-R7] : messages d'origine affichés (`Erreur`), la lecture se poursuit.
   */
  function lireLogoEvenementiel(): string {
    const lecture = lireParametreDansLignes(
      (definitionsLues ?? []) as DefinitionParametre[],
      (valeursLues ?? []) as ValeurParametre[],
      FAMILLE_LOGO,
      CLEF_LOGO,
    );
    if (lecture.messages.length > 0) setMessage(lecture.messages.join(' '));
    return lecture.valeur;
  }

  useEffect(() => {
    // Affiche_Logo_SelonDate() à l'ouverture (bDemanderDate = Faux), une fois les paramètres lus.
    if (!definitionsLues || !valeursLues) return;
    setLogo(logoAffiche(jourLocal(new Date()), lireLogoEvenementiel(), false));
  }, [definitionsLues, valeursLues]);

  // Charge_Campagnes (docs/origine/fen_entree.md l. 218-227) : « Campagne : » + Variables.nCampagneEnCours,
  // campagne en cours de la société, retenue parmi les campagnes lues (/campagnes), comme l'écran principal.
  // À reprendre : « Base : » + serveur ou nom de la base de la connexion (Connexion.MaconnexionCuverie),
  // information de connexion du poste absente de l'API.
  const campagnesLues = lists["/campagnes"];
  const societesLues = lists["/societe"];
  const campagne = campagnesLues && societesLues
    ? listeCampagnes(campagnesLues as CampagneLue[], campagneEnCoursSociete(societesLues as SocieteLue[])).selection
    : '';

  async function bouton() {
    // Bouton1.Clic : Affiche_Logo_SelonDate(vrai) — bChercherLogo est vrai quelle que soit la valeur du paramètre.
    // Règle d'origine : [COM-R3] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [COM-R4] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [COM-R5] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [COM-R7] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    const parametre = lireLogoEvenementiel();
    // maSelection:Initialise(faux, "Voir le logo de la date") ; Ajouter_SelectionDate("Date à tester", "le").
    // À reprendre : transmission du titre et de la date à tester au dialogue de sélection (lot L20, pas encore construit).
    // Règle d'origine : [COM-R111] si PAS (Ouvre(Sélection, objet, bConstruitListe, bCompteNombre, bFocusPremierChamp)) → `maSelection:Selectionner` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // → sélection abandonnée : retour, le logo ne change pas.
    ouvrir("selection", undefined, (resultat) => {
      const date = dateSelectionnee(resultat);
      if (!date) return;
      setDateLogo(date);
      setLogo(logoAffiche(date, parametre, true));
    });
  }

  const cleAffichee = logo?.cle;
  const sousTitre = [
    cleAffichee ? `Logo du jour : ${libelleVariante(cleAffichee).toLowerCase()}` : 'Logo du jour',
    formatDate(dateLogo),
    campagne ? `campagne ${campagne}` : '',
  ].filter((partie) => partie !== '').join(' · ');

  return (
    <>
      {/* Fil d'Ariane, titre et introduction de la maquette (docs/maquettes/fen_entree.html). */}
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Entrée' }]} />
      <EnTetePage titre="Entrée" sousTitre="Écran d'ouverture : logo du jour, campagnes chargées et accès à la sélection des données." />
      {/* Le repère de la page englobe aussi le socle (« Ouvrir la sélection »), resté hors de lui à la conversion. */}
      <div data-page="entree">
        <div className="grid-main" id="ecran">
          <section className="stack" aria-labelledby="t-entree-logo">
            {/* IMG_Logo : la bulle d'origine (IMG_Logo..Bulle) devient l'info-bulle du cartouche. */}
            <div className="card card--accent" title={logo?.bulle || undefined}>
              <CarteEnTete>
                {/* À reprendre : le cartouche tient la place du logo du logiciel (IMG_Logo), pas du nom de la
                    société : la raison sociale de SOCIETE, déjà lue, n'y correspond pas, et aucune opération
                    de l'API ne fournit le nom du logiciel ; état explicite, sans valeur inventée. */}
                <CarteTitre id="t-entree-logo">
                  <span className="muted">Non disponible</span>
                </CarteTitre>
              </CarteEnTete>
              <CarteSousTitre>
                {sousTitre}
              </CarteSousTitre>
            </div>
            <Avis role="note">
              <Icone nom="info" />
              <div>
                <strong>
                  Logo selon la date
                </strong>
                {""}
                Le logo affiché à l'ouverture est choisi d'après la date du jour parmi les variantes saisonnières.
              </div>
            </Avis>
          </section>
          <aside className="stack" aria-label="Variantes du logo et messages">
            <details className="fold">
              <summary>
                <CarteTitre id="t-entree-variantes">
                  Variantes du logo
                </CarteTitre>
              </summary>
              <div className="fold__body">
                <ul className="list" aria-labelledby="t-entree-variantes">
                  {VARIANTES_LOGO.map((variante) => (
                    <li className="list__item" key={variante.cle}>
                      <span className={variante.cle === cleAffichee ? 'bubble bubble--info' : 'bubble'}>
                        <Icone nom={variante.icone} />
                      </span>
                      <span className="list__main">
                        <strong>
                          {variante.libelle}
                        </strong>
                        <small>
                          {variante.nature}
                        </small>
                      </span>
                      {variante.cle === cleAffichee && (
                        <Badge ton="info">
                          <span className="dot"></span>
                          {""}
                          Affiché aujourd'hui
                        </Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </details>
            <details className="fold">
              <summary>
                Messages de l'ouverture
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
                        Ouverture, Ouvrir la sélection · lecture d'un paramètre, famille vide ou trop longue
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
                        Ouverture, Ouvrir la sélection · lecture d'un paramètre, clé vide ou trop longue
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
                        Ouverture, Ouvrir la sélection · paramètre absent des définitions
                      </small>
                    </span>
                  </li>
                </ul>
              </div>
            </details>
          </aside>
          {message && <p className="message">{message}</p>}
        </div>
        {/* Socle de la maquette (docs/maquettes/fen_entree.html) : « Ouvrir la sélection » en lien principal. */}
        <CartePied>
          <span className="spacer"></span>
          <a className="btn btn--primary" href="#/entree" onClick={(event) => { event.preventDefault(); void bouton(); }}>
            <Icone nom="filter" />
            Ouvrir la sélection
          </a>
        </CartePied>
      </div>
    </>
  );
}
