import { Bouton, Grille } from '../../../shared/ds';
import { CarteSection, EnTetePage, FilArianePage, ValeurAffichee } from '../../../shared/ui';

/**
 * Adresse du support technique : libellé du bouton d'envoi d'e-mail à l'origine.
 * À reprendre : la valeur est masquée dans les documents fournis (« *** ») ; à renseigner ici seul.
 */
const ADRESSE_SUPPORT = '***';

/**
 * Numéro du support technique.
 * À reprendre : la valeur est masquée dans les documents fournis (« *** ») ; à renseigner ici seul.
 */
const TELEPHONE_SUPPORT = '***';

/** Site du support : adresse ouverte au clic à l'origine (différente du libellé du bouton). */
const SITE_SUPPORT = 'http://www.ics-coop.fr';

/**
 * Écran d'origine Apropos (« Apropos »), lot L0 — Socle.
 * Fenêtre interne du composant « À propos », ouverte depuis le menu de l'écran principal
 * (docs/origine/procedures-4.md, Menu_A_Propos). Écran sans maquette ni prototype
 * (web/CONVERSION.md) : construit sur la présentation des autres pages du lot (Information).
 *
 * Règles d'origine (docs/origine/fi_apropos.md) :
 * - À l'ouverture : les blocs « Version », blocs supplémentaires, « Support technique » et
 *   « Informations Système » sont empilés l'un sous l'autre ; la mise en page web les empile.
 * - Clic sur le bouton d'e-mail : ouvre l'application associée à « mailto: » + libellé du bouton.
 * - Clic sur le bouton Internet : ouvre l'application associée à « http://www.ics-coop.fr ».
 *
 * À reprendre : bloc « Version » — « Version du %1 » (date de compilation), « Logiciel : %1 »
 * (nom du logiciel) et « Version des données : %1 » (version de l'analyse) viennent de variables
 * globales du composant (date de compilation, nom du logiciel, version d'analyse) dont la source
 * est absente (DEC-11) ; aucune opération de l'API ni de CONTRAT-LOT.md ne les fournit.
 * À reprendre : blocs supplémentaires — liste de blocs (intitulé, texte) tenue par le composant,
 * source absente (DEC-11).
 * À reprendre : bloc « Informations Système » (mémoire vive, espace disque C:, imprimante en cours,
 * adresse IP, nom du poste, système d'exploitation) — informations du poste WinDev, que le
 * navigateur ne donne pas ; écarté, sans scénario de recette concerné.
 */
export default function Apropos() {
  function envoyerMail() {
    // Origine : « mailto: » + libellé du bouton.
    window.location.href = `mailto:${ADRESSE_SUPPORT}`;
  }

  function ouvrirSite() {
    // Origine : ouverture du site par l'application associée (navigateur) ; ici un nouvel onglet.
    window.open(SITE_SUPPORT, '_blank', 'noopener');
  }

  return (
    <>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'A propos' }]} />
      <EnTetePage titre="A propos" />
      <div className="stack" data-page="apropos">
        <CarteSection titre="Version" icone="info">
          <p>Copyright @ ICS</p>
        </CarteSection>
        <CarteSection titre="Support technique" icone="user">
          <Grille colonnes={3}>
            <ValeurAffichee libelle="Internet :">
              <Bouton variante="fantome" taille="petit" onClick={ouvrirSite}>
                https://ics-coop.fr
              </Bouton>
            </ValeurAffichee>
            <ValeurAffichee libelle="E-mail :">
              <Bouton variante="fantome" taille="petit" onClick={envoyerMail}>
                {ADRESSE_SUPPORT}
              </Bouton>
            </ValeurAffichee>
            <ValeurAffichee libelle="Téléphonique :">{TELEPHONE_SUPPORT}</ValeurAffichee>
          </Grille>
        </CarteSection>
      </div>
    </>
  );
}
