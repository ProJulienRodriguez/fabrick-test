import type { ReactNode } from 'react';
import {
  Bouton,
  GroupeBoutons,
  Saisie,
  Case,
  Choix,
  Liste,
  ZoneTexte,
  Libelle,
  Champ,
  GrilleFormulaire,
  SectionFormulaire,
  Carte,
  CarteEnTete,
  CarteTitre,
  CarteSousTitre,
  CartePied,
  ZoneTableau,
  Tableau,
  Onglets,
  Onglet,
  Badge,
  Puce,
  Avis,
  Tuile,
  TuileTexte,
  Indicateur,
  Jauge,
  BandeauPage,
  BoiteDialogue,
  BoiteDialogueEnTete,
  BoiteDialogueCorps,
  BoiteDialoguePied,
  Icone,
  Etapes,
  FilAriane,
  Interrupteur,
  Vide,
  Aide,
  Erreur,
  Montant,
  Recherche,
} from './composants';

const EXEMPLES = { display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' } as const;
const PAGE = { display: 'grid', gap: 20 } as const;

/** Un exemple : le composant rendu, sa variante en légende. */
function Exemple({ legende, children }: Readonly<{ legende: string; children: ReactNode }>) {
  return (
    <figure style={{ margin: 0 }}>
      {children}
      <figcaption className="hint">{legende}</figcaption>
    </figure>
  );
}

/**
 * Design system vivant de l'application (#/design-system, hors menu métier) : chaque composant du
 * catalogue (catalogue.json) avec ses variantes, rendu par les classes du kit.
 */
export default function PageDesignSystem() {
  return (
    <div style={PAGE}>
      <BandeauPage>
        <div>
          <h1 className="page-title">Design system</h1>
          <p className="page-subtitle">Composants de shared/ds, sur les classes du kit des maquettes.</p>
        </div>
      </BandeauPage>
      <Carte aria-labelledby="ds-bouton">
        <CarteEnTete>
          <CarteTitre id="ds-bouton">Bouton</CarteTitre>
          <CarteSousTitre>{"Bouton d'action ; sans variante : bouton secondaire — <button class=\"btn\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Bouton>Enregistrer</Bouton></Exemple>
          <Exemple legende={"variante=\"principal\""}><Bouton variante="principal">Enregistrer</Bouton></Exemple>
          <Exemple legende={"variante=\"fantome\""}><Bouton variante="fantome">Enregistrer</Bouton></Exemple>
          <Exemple legende={"variante=\"danger\""}><Bouton variante="danger">Enregistrer</Bouton></Exemple>
          <Exemple legende={"taille=\"petit\""}><Bouton taille="petit">Enregistrer</Bouton></Exemple>
          <Exemple legende={"seuleIcone"}><Bouton seuleIcone>Enregistrer</Bouton></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-groupeboutons">
        <CarteEnTete>
          <CarteTitre id="ds-groupeboutons">GroupeBoutons</CarteTitre>
          <CarteSousTitre>{"Boutons côte à côte — <div class=\"btn-group\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><GroupeBoutons><Bouton>Annuler</Bouton><Bouton variante="principal">Valider</Bouton></GroupeBoutons></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-saisie">
        <CarteEnTete>
          <CarteTitre id="ds-saisie">Saisie</CarteTitre>
          <CarteSousTitre>{"Champ de saisie (tout type sauf case à cocher et bouton radio) — <input>"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Saisie aria-label="Exemple de saisie" placeholder="Saisie" /></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-case">
        <CarteEnTete>
          <CarteTitre id="ds-case">Case</CarteTitre>
          <CarteSousTitre>{"Case à cocher — <input type=\"checkbox\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Case aria-label="Exemple de case à cocher" /></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-choix">
        <CarteEnTete>
          <CarteTitre id="ds-choix">Choix</CarteTitre>
          <CarteSousTitre>{"Bouton radio — <input type=\"radio\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Choix aria-label="Exemple de choix" name="ds-choix" /></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-liste">
        <CarteEnTete>
          <CarteTitre id="ds-liste">Liste</CarteTitre>
          <CarteSousTitre>{"Liste déroulante — <select>"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Liste aria-label="Exemple de liste"><option>Premier choix</option><option>Second choix</option></Liste></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-zonetexte">
        <CarteEnTete>
          <CarteTitre id="ds-zonetexte">ZoneTexte</CarteTitre>
          <CarteSousTitre>{"Saisie sur plusieurs lignes — <textarea>"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><ZoneTexte aria-label="Exemple de zone de texte" /></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-libelle">
        <CarteEnTete>
          <CarteTitre id="ds-libelle">Libelle</CarteTitre>
          <CarteSousTitre>{"Libellé d'un champ — <label>"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Libelle>Libellé</Libelle></Exemple>
          <Exemple legende={"obligatoire"}><Libelle obligatoire>Libellé</Libelle></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-champ">
        <CarteEnTete>
          <CarteTitre id="ds-champ">Champ</CarteTitre>
          <CarteSousTitre>{"Champ de formulaire : libellé et saisie — <div class=\"field\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Champ><Libelle>Nom</Libelle><Saisie aria-label="Nom" /></Champ></Exemple>
          <Exemple legende={"pleineLargeur"}><Champ pleineLargeur><Libelle>Nom</Libelle><Saisie aria-label="Nom" /></Champ></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-grilleformulaire">
        <CarteEnTete>
          <CarteTitre id="ds-grilleformulaire">GrilleFormulaire</CarteTitre>
          <CarteSousTitre>{"Grille des champs d'un formulaire — <div class=\"form-grid\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><GrilleFormulaire><Champ><Libelle>Nom</Libelle><Saisie aria-label="Nom" /></Champ><Champ><Libelle>Ville</Libelle><Saisie aria-label="Ville" /></Champ></GrilleFormulaire></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-sectionformulaire">
        <CarteEnTete>
          <CarteTitre id="ds-sectionformulaire">SectionFormulaire</CarteTitre>
          <CarteSousTitre>{"Section d'un formulaire — <section class=\"form-section\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><SectionFormulaire><Aide>Section de formulaire</Aide></SectionFormulaire></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-carte">
        <CarteEnTete>
          <CarteTitre id="ds-carte">Carte</CarteTitre>
          <CarteSousTitre>{"Carte : bloc de contenu — <section class=\"card\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Carte>Contenu de la carte</Carte></Exemple>
          <Exemple legende={"accent"}><Carte accent>Contenu de la carte</Carte></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-carteentete">
        <CarteEnTete>
          <CarteTitre id="ds-carteentete">CarteEnTete</CarteTitre>
          <CarteSousTitre>{"En-tête d'une carte — <div class=\"card__header\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><CarteEnTete><CarteTitre>Titre</CarteTitre><CarteSousTitre>Sous-titre</CarteSousTitre></CarteEnTete></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-cartetitre">
        <CarteEnTete>
          <CarteTitre id="ds-cartetitre">CarteTitre</CarteTitre>
          <CarteSousTitre>{"Titre d'une carte — <h2 class=\"card__title\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><CarteTitre>Titre de carte</CarteTitre></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-cartesoustitre">
        <CarteEnTete>
          <CarteTitre id="ds-cartesoustitre">CarteSousTitre</CarteTitre>
          <CarteSousTitre>{"Sous-titre d'une carte — <p class=\"card__subtitle\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><CarteSousTitre>Sous-titre de carte</CarteSousTitre></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-cartepied">
        <CarteEnTete>
          <CarteTitre id="ds-cartepied">CartePied</CarteTitre>
          <CarteSousTitre>{"Pied d'une carte (actions) — <div class=\"card__footer\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><CartePied><Bouton variante="principal">Action</Bouton></CartePied></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-zonetableau">
        <CarteEnTete>
          <CarteTitre id="ds-zonetableau">ZoneTableau</CarteTitre>
          <CarteSousTitre>{"Cadre défilant d'un tableau — <div class=\"table-wrap\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><ZoneTableau><Tableau><thead><tr><th>Code</th><th>Libellé</th></tr></thead><tbody><tr><td>001</td><td>Exemple</td></tr></tbody></Tableau></ZoneTableau></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-tableau">
        <CarteEnTete>
          <CarteTitre id="ds-tableau">Tableau</CarteTitre>
          <CarteSousTitre>{"Tableau de lignes — <table class=\"table\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Tableau><thead><tr><th>Code</th><th>Libellé</th></tr></thead><tbody><tr><td>001</td><td>Exemple</td></tr></tbody></Tableau></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-onglets">
        <CarteEnTete>
          <CarteTitre id="ds-onglets">Onglets</CarteTitre>
          <CarteSousTitre>{"Barre d'onglets — <div class=\"tabs\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Onglets><Onglet>Général</Onglet><Onglet>Détail</Onglet></Onglets></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-onglet">
        <CarteEnTete>
          <CarteTitre id="ds-onglet">Onglet</CarteTitre>
          <CarteSousTitre>{"Onglet d'une barre d'onglets — <button class=\"tab\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Onglet>Onglet</Onglet></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-badge">
        <CarteEnTete>
          <CarteTitre id="ds-badge">Badge</CarteTitre>
          <CarteSousTitre>{"Badge d'état — <span class=\"badge\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Badge>Badge</Badge></Exemple>
          <Exemple legende={"ton=\"succes\""}><Badge ton="succes">Badge</Badge></Exemple>
          <Exemple legende={"ton=\"danger\""}><Badge ton="danger">Badge</Badge></Exemple>
          <Exemple legende={"ton=\"info\""}><Badge ton="info">Badge</Badge></Exemple>
          <Exemple legende={"ton=\"alerte\""}><Badge ton="alerte">Badge</Badge></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-puce">
        <CarteEnTete>
          <CarteTitre id="ds-puce">Puce</CarteTitre>
          <CarteSousTitre>{"Puce (filtre, étiquette) — <span class=\"chip\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Puce>Puce</Puce></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-avis">
        <CarteEnTete>
          <CarteTitre id="ds-avis">Avis</CarteTitre>
          <CarteSousTitre>{"Avis : message mis en valeur — <div class=\"notice\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Avis>Message d'avis</Avis></Exemple>
          <Exemple legende={"ton=\"succes\""}><Avis ton="succes">Message d'avis</Avis></Exemple>
          <Exemple legende={"ton=\"danger\""}><Avis ton="danger">Message d'avis</Avis></Exemple>
          <Exemple legende={"ton=\"alerte\""}><Avis ton="alerte">Message d'avis</Avis></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-tuile">
        <CarteEnTete>
          <CarteTitre id="ds-tuile">Tuile</CarteTitre>
          <CarteSousTitre>{"Tuile de navigation — <a class=\"tile\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Tuile href="#/design-system"><Icone nom="home" /><TuileTexte>Tuile</TuileTexte></Tuile></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-tuiletexte">
        <CarteEnTete>
          <CarteTitre id="ds-tuiletexte">TuileTexte</CarteTitre>
          <CarteSousTitre>{"Texte d'une tuile — <span class=\"tile__text\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><TuileTexte>Texte de tuile</TuileTexte></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-indicateur">
        <CarteEnTete>
          <CarteTitre id="ds-indicateur">Indicateur</CarteTitre>
          <CarteSousTitre>{"Indicateur chiffré — <div class=\"kpi\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Indicateur><span className="kpi__label">Indicateur</span><span className="kpi__value">1 234</span></Indicateur></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-jauge">
        <CarteEnTete>
          <CarteTitre id="ds-jauge">Jauge</CarteTitre>
          <CarteSousTitre>{"Jauge de progression — <div class=\"meter\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Jauge><div className="meter__fill" style={{ width: '60%' }} /></Jauge></Exemple>
          <Exemple legende={"ton=\"succes\""}><Jauge ton="succes"><div className="meter__fill" style={{ width: '60%' }} /></Jauge></Exemple>
          <Exemple legende={"ton=\"danger\""}><Jauge ton="danger"><div className="meter__fill" style={{ width: '60%' }} /></Jauge></Exemple>
          <Exemple legende={"ton=\"alerte\""}><Jauge ton="alerte"><div className="meter__fill" style={{ width: '60%' }} /></Jauge></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-bandeaupage">
        <CarteEnTete>
          <CarteTitre id="ds-bandeaupage">BandeauPage</CarteTitre>
          <CarteSousTitre>{"Bandeau d'une page : titre et actions — <header class=\"page-header\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><BandeauPage><div><h2 className="page-title">Titre de page</h2></div><GroupeBoutons><Bouton variante="principal">Action</Bouton></GroupeBoutons></BandeauPage></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-boitedialogue">
        <CarteEnTete>
          <CarteTitre id="ds-boitedialogue">BoiteDialogue</CarteTitre>
          <CarteSousTitre>{"Boîte de dialogue (contenu ; le modal est le Dialogue de shared/ui) — <div class=\"dialog\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><BoiteDialogue><BoiteDialogueEnTete><CarteTitre>Titre</CarteTitre></BoiteDialogueEnTete><BoiteDialogueCorps>Contenu</BoiteDialogueCorps><BoiteDialoguePied><Bouton variante="principal">Valider</Bouton></BoiteDialoguePied></BoiteDialogue></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-boitedialogueentete">
        <CarteEnTete>
          <CarteTitre id="ds-boitedialogueentete">BoiteDialogueEnTete</CarteTitre>
          <CarteSousTitre>{"En-tête d'une boîte de dialogue — <div class=\"dialog__header\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><BoiteDialogueEnTete><CarteTitre>Titre du dialogue</CarteTitre></BoiteDialogueEnTete></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-boitedialoguecorps">
        <CarteEnTete>
          <CarteTitre id="ds-boitedialoguecorps">BoiteDialogueCorps</CarteTitre>
          <CarteSousTitre>{"Corps d'une boîte de dialogue — <div class=\"dialog__body\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><BoiteDialogueCorps>Corps du dialogue</BoiteDialogueCorps></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-boitedialoguepied">
        <CarteEnTete>
          <CarteTitre id="ds-boitedialoguepied">BoiteDialoguePied</CarteTitre>
          <CarteSousTitre>{"Pied d'une boîte de dialogue (actions) — <div class=\"dialog__footer\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><BoiteDialoguePied><Bouton>Fermer</Bouton></BoiteDialoguePied></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-icone">
        <CarteEnTete>
          <CarteTitre id="ds-icone">Icone</CarteTitre>
          <CarteSousTitre>{"Icône du kit (`nom` : `home` → classe `i-home`) — <i class=\"icon\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Icone nom="check" /></Exemple>
          <Exemple legende={"grande"}><Icone nom="check" grande /></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-etapes">
        <CarteEnTete>
          <CarteTitre id="ds-etapes">Etapes</CarteTitre>
          <CarteSousTitre>{"Étapes d'un parcours — <ol class=\"steps\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Etapes><li className="is-done">Saisie</li><li className="is-active">Contrôle</li><li>Validation</li></Etapes></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-filariane">
        <CarteEnTete>
          <CarteTitre id="ds-filariane">FilAriane</CarteTitre>
          <CarteSousTitre>{"Fil d'Ariane — <nav class=\"breadcrumb\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><FilAriane aria-label="Fil d'Ariane"><a href="#/design-system">Accueil</a><span>Design system</span></FilAriane></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-interrupteur">
        <CarteEnTete>
          <CarteTitre id="ds-interrupteur">Interrupteur</CarteTitre>
          <CarteSousTitre>{"Interrupteur (allumé ; `eteint` sinon) — <span class=\"switch\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Interrupteur title="Interrupteur" /></Exemple>
          <Exemple legende={"eteint"}><Interrupteur title="Interrupteur" eteint /></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-vide">
        <CarteEnTete>
          <CarteTitre id="ds-vide">Vide</CarteTitre>
          <CarteSousTitre>{"État vide d'une liste — <div class=\"empty\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Vide>Aucune donnée</Vide></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-aide">
        <CarteEnTete>
          <CarteTitre id="ds-aide">Aide</CarteTitre>
          <CarteSousTitre>{"Texte d'aide sous un champ — <p class=\"hint\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Aide>Texte d'aide</Aide></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-erreur">
        <CarteEnTete>
          <CarteTitre id="ds-erreur">Erreur</CarteTitre>
          <CarteSousTitre>{"Erreur de saisie sous un champ — <p class=\"error-text\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Erreur>Message d'erreur</Erreur></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-montant">
        <CarteEnTete>
          <CarteTitre id="ds-montant">Montant</CarteTitre>
          <CarteSousTitre>{"Montant affiché (formaté par formatMontant de shared/ui) — <span class=\"amount\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Montant>1 234,56 €</Montant></Exemple>
          <Exemple legende={"signe=\"plus\""}><Montant signe="plus">1 234,56 €</Montant></Exemple>
          <Exemple legende={"signe=\"moins\""}><Montant signe="moins">1 234,56 €</Montant></Exemple>
        </div>
      </Carte>
      <Carte aria-labelledby="ds-recherche">
        <CarteEnTete>
          <CarteTitre id="ds-recherche">Recherche</CarteTitre>
          <CarteSousTitre>{"Zone de recherche — <div class=\"search\">"}</CarteSousTitre>
        </CarteEnTete>
        <div style={EXEMPLES}>
          <Exemple legende={"défaut"}><Recherche><Saisie type="search" aria-label="Rechercher" placeholder="Rechercher" /></Recherche></Exemple>
        </div>
      </Carte>
    </div>
  );
}
