/*
 * Design system de l'application : composants typés qui rendent exactement les classes du kit
 * des maquettes (kit.css). Un écran les utilise plutôt que d'écrire les classes à la main ; toute
 * prop HTML (data-page, onClick, value, id, aria-*) est transmise à l'élément. Dans un Champ, la
 * saisie prend le nom de son Libelle : on la trouve par son libellé.
 * Généré par wdparse avec catalogue.json, depuis la même table : ne pas modifier à la main.
 */
import { createContext, useContext, useId, type ComponentPropsWithoutRef } from 'react';
import { classes } from './classes';

/** Identifiant du libellé du Champ englobant (aucun hors d'un Champ). */
const LibelleDuChamp = createContext<string | undefined>(undefined);

const BOUTON_VARIANTE = { principal: 'btn--primary', fantome: 'btn--ghost', danger: 'btn--danger' } as const;
const BOUTON_TAILLE = { petit: 'btn--small' } as const;

/** Props de Bouton : celles de `<button>`, transmises à l'élément. */
export interface BoutonProps extends ComponentPropsWithoutRef<'button'> {
  variante?: keyof typeof BOUTON_VARIANTE;
  taille?: keyof typeof BOUTON_TAILLE;
  /** Classe `btn--icon`. */
  seuleIcone?: boolean;
}

/** Bouton d'action ; sans variante : bouton secondaire (`button.btn`). */
export function Bouton({ variante, taille, seuleIcone, className, children, ...reste }: Readonly<BoutonProps>) {
  return (
    <button type="button" {...reste} className={classes('btn', variante && BOUTON_VARIANTE[variante], taille && BOUTON_TAILLE[taille], seuleIcone && 'btn--icon', className)}>
      {children}
    </button>
  );
}

/** Props de GroupeBoutons : celles de `<div>`, transmises à l'élément. */
export type GroupeBoutonsProps = ComponentPropsWithoutRef<'div'>;

/** Boutons côte à côte (`div.btn-group`). */
export function GroupeBoutons({ className, children, ...reste }: Readonly<GroupeBoutonsProps>) {
  return (
    <div {...reste} className={classes('btn-group', className)}>
      {children}
    </div>
  );
}

/** Props de Saisie : celles de `<input>`, transmises à l'élément. */
export type SaisieProps = ComponentPropsWithoutRef<'input'>;

/** Champ de saisie (tout type sauf case à cocher et bouton radio) (`input`). */
export function Saisie({ className, ...reste }: Readonly<SaisieProps>) {
  const libelle = useContext(LibelleDuChamp);
  return <input aria-labelledby={reste['aria-label'] === undefined ? libelle : undefined} {...reste} className={classes(className)} />;
}

/** Props de Case : celles de `<input>`, transmises à l'élément. */
export type CaseProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'>;

/** Case à cocher (`input[type=checkbox]`). */
export function Case({ className, ...reste }: Readonly<CaseProps>) {
  return <input {...reste} type="checkbox" className={classes(className)} />;
}

/** Props de Choix : celles de `<input>`, transmises à l'élément. */
export type ChoixProps = Omit<ComponentPropsWithoutRef<'input'>, 'type'>;

/** Bouton radio (`input[type=radio]`). */
export function Choix({ className, ...reste }: Readonly<ChoixProps>) {
  return <input {...reste} type="radio" className={classes(className)} />;
}

/** Props de Liste : celles de `<select>`, transmises à l'élément. */
export type ListeProps = ComponentPropsWithoutRef<'select'>;

/** Liste déroulante (`select`). */
export function Liste({ className, children, ...reste }: Readonly<ListeProps>) {
  const libelle = useContext(LibelleDuChamp);
  return (
    <select aria-labelledby={reste['aria-label'] === undefined ? libelle : undefined} {...reste} className={classes(className)}>
      {children}
    </select>
  );
}

/** Props de ZoneTexte : celles de `<textarea>`, transmises à l'élément. */
export type ZoneTexteProps = ComponentPropsWithoutRef<'textarea'>;

/** Saisie sur plusieurs lignes (`textarea`). */
export function ZoneTexte({ className, children, ...reste }: Readonly<ZoneTexteProps>) {
  const libelle = useContext(LibelleDuChamp);
  return (
    <textarea aria-labelledby={reste['aria-label'] === undefined ? libelle : undefined} {...reste} className={classes(className)}>
      {children}
    </textarea>
  );
}

/** Props de Libelle : celles de `<label>`, transmises à l'élément. */
export interface LibelleProps extends ComponentPropsWithoutRef<'label'> {
  /** Classe `required`. */
  obligatoire?: boolean;
}

/** Libellé d'un champ (`label`). */
export function Libelle({ obligatoire, className, children, ...reste }: Readonly<LibelleProps>) {
  const libelle = useContext(LibelleDuChamp);
  return (
    <label id={libelle} {...reste} className={classes(obligatoire && 'required', className)}>
      {children}
    </label>
  );
}

/** Props de Champ : celles de `<div>`, transmises à l'élément. */
export interface ChampProps extends ComponentPropsWithoutRef<'div'> {
  /** Classe `field--full`. */
  pleineLargeur?: boolean;
}

/** Champ de formulaire : libellé et saisie (`div.field`). */
export function Champ({ pleineLargeur, className, children, ...reste }: Readonly<ChampProps>) {
  const libelle = useId();
  return (
    <div {...reste} className={classes('field', pleineLargeur && 'field--full', className)}>
      <LibelleDuChamp.Provider value={libelle}>{children}</LibelleDuChamp.Provider>
    </div>
  );
}

/** Props de GrilleFormulaire : celles de `<div>`, transmises à l'élément. */
export type GrilleFormulaireProps = ComponentPropsWithoutRef<'div'>;

/** Grille des champs d'un formulaire (`div.form-grid`). */
export function GrilleFormulaire({ className, children, ...reste }: Readonly<GrilleFormulaireProps>) {
  return (
    <div {...reste} className={classes('form-grid', className)}>
      {children}
    </div>
  );
}

/** Props de SectionFormulaire : celles de `<section>`, transmises à l'élément. */
export type SectionFormulaireProps = ComponentPropsWithoutRef<'section'>;

/** Section d'un formulaire (`section.form-section`). */
export function SectionFormulaire({ className, children, ...reste }: Readonly<SectionFormulaireProps>) {
  return (
    <section {...reste} className={classes('form-section', className)}>
      {children}
    </section>
  );
}

/** Props de Carte : celles de `<section>`, transmises à l'élément. */
export interface CarteProps extends ComponentPropsWithoutRef<'section'> {
  /** Classe `card--accent`. */
  accent?: boolean;
}

/** Carte : bloc de contenu (`section.card`). */
export function Carte({ accent, className, children, ...reste }: Readonly<CarteProps>) {
  return (
    <section {...reste} className={classes('card', accent && 'card--accent', className)}>
      {children}
    </section>
  );
}

/** Props de CarteEnTete : celles de `<div>`, transmises à l'élément. */
export type CarteEnTeteProps = ComponentPropsWithoutRef<'div'>;

/** En-tête d'une carte (`div.card__header`). */
export function CarteEnTete({ className, children, ...reste }: Readonly<CarteEnTeteProps>) {
  return (
    <div {...reste} className={classes('card__header', className)}>
      {children}
    </div>
  );
}

/** Props de CarteTitre : celles de `<h2>`, transmises à l'élément. */
export type CarteTitreProps = ComponentPropsWithoutRef<'h2'>;

/** Titre d'une carte (`h2.card__title`). */
export function CarteTitre({ className, children, ...reste }: Readonly<CarteTitreProps>) {
  return (
    <h2 {...reste} className={classes('card__title', className)}>
      {children}
    </h2>
  );
}

/** Props de CarteSousTitre : celles de `<p>`, transmises à l'élément. */
export type CarteSousTitreProps = ComponentPropsWithoutRef<'p'>;

/** Sous-titre d'une carte (`p.card__subtitle`). */
export function CarteSousTitre({ className, children, ...reste }: Readonly<CarteSousTitreProps>) {
  return (
    <p {...reste} className={classes('card__subtitle', className)}>
      {children}
    </p>
  );
}

/** Props de CartePied : celles de `<div>`, transmises à l'élément. */
export type CartePiedProps = ComponentPropsWithoutRef<'div'>;

/** Pied d'une carte (actions) (`div.card__footer`). */
export function CartePied({ className, children, ...reste }: Readonly<CartePiedProps>) {
  return (
    <div {...reste} className={classes('card__footer', className)}>
      {children}
    </div>
  );
}

/** Props de ZoneTableau : celles de `<div>`, transmises à l'élément. */
export type ZoneTableauProps = ComponentPropsWithoutRef<'div'>;

/** Cadre défilant d'un tableau (`div.table-wrap`). */
export function ZoneTableau({ className, children, ...reste }: Readonly<ZoneTableauProps>) {
  return (
    <div {...reste} className={classes('table-wrap', className)}>
      {children}
    </div>
  );
}

/** Props de Tableau : celles de `<table>`, transmises à l'élément. */
export type TableauProps = ComponentPropsWithoutRef<'table'>;

/** Tableau de lignes (`table.table`). */
export function Tableau({ className, children, ...reste }: Readonly<TableauProps>) {
  return (
    <table {...reste} className={classes('table', className)}>
      {children}
    </table>
  );
}

/** Props de Onglets : celles de `<div>`, transmises à l'élément. */
export type OngletsProps = ComponentPropsWithoutRef<'div'>;

/** Barre d'onglets (`div.tabs`). */
export function Onglets({ className, children, ...reste }: Readonly<OngletsProps>) {
  return (
    <div {...reste} className={classes('tabs', className)}>
      {children}
    </div>
  );
}

/** Props de Onglet : celles de `<button>`, transmises à l'élément. */
export type OngletProps = ComponentPropsWithoutRef<'button'>;

/** Onglet d'une barre d'onglets (`button.tab`). */
export function Onglet({ className, children, ...reste }: Readonly<OngletProps>) {
  return (
    <button type="button" {...reste} className={classes('tab', className)}>
      {children}
    </button>
  );
}

const BADGE_TON = { succes: 'badge--success', danger: 'badge--danger', info: 'badge--info', alerte: 'badge--warning' } as const;

/** Props de Badge : celles de `<span>`, transmises à l'élément. */
export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  ton?: keyof typeof BADGE_TON;
}

/** Badge d'état (`span.badge`). */
export function Badge({ ton, className, children, ...reste }: Readonly<BadgeProps>) {
  return (
    <span {...reste} className={classes('badge', ton && BADGE_TON[ton], className)}>
      {children}
    </span>
  );
}

/** Props de Puce : celles de `<span>`, transmises à l'élément. */
export type PuceProps = ComponentPropsWithoutRef<'span'>;

/** Puce (filtre, étiquette) (`span.chip`). */
export function Puce({ className, children, ...reste }: Readonly<PuceProps>) {
  return (
    <span {...reste} className={classes('chip', className)}>
      {children}
    </span>
  );
}

const AVIS_TON = { succes: 'notice--success', danger: 'notice--danger', alerte: 'notice--warning' } as const;

/** Props de Avis : celles de `<div>`, transmises à l'élément. */
export interface AvisProps extends ComponentPropsWithoutRef<'div'> {
  ton?: keyof typeof AVIS_TON;
}

/** Avis : message mis en valeur (`div.notice`). */
export function Avis({ ton, className, children, ...reste }: Readonly<AvisProps>) {
  return (
    <div {...reste} className={classes('notice', ton && AVIS_TON[ton], className)}>
      {children}
    </div>
  );
}

/** Props de Tuile : celles de `<a>`, transmises à l'élément. */
export type TuileProps = ComponentPropsWithoutRef<'a'>;

/** Tuile de navigation (`a.tile`). */
export function Tuile({ className, children, ...reste }: Readonly<TuileProps>) {
  return (
    <a {...reste} className={classes('tile', className)}>
      {children}
    </a>
  );
}

/** Props de TuileTexte : celles de `<span>`, transmises à l'élément. */
export type TuileTexteProps = ComponentPropsWithoutRef<'span'>;

/** Texte d'une tuile (`span.tile__text`). */
export function TuileTexte({ className, children, ...reste }: Readonly<TuileTexteProps>) {
  return (
    <span {...reste} className={classes('tile__text', className)}>
      {children}
    </span>
  );
}

/** Props de Indicateur : celles de `<div>`, transmises à l'élément. */
export type IndicateurProps = ComponentPropsWithoutRef<'div'>;

/** Indicateur chiffré (`div.kpi`). */
export function Indicateur({ className, children, ...reste }: Readonly<IndicateurProps>) {
  return (
    <div {...reste} className={classes('kpi', className)}>
      {children}
    </div>
  );
}

const JAUGE_TON = { succes: 'meter--success', danger: 'meter--danger', alerte: 'meter--warning' } as const;

/** Props de Jauge : celles de `<div>`, transmises à l'élément. */
export interface JaugeProps extends ComponentPropsWithoutRef<'div'> {
  ton?: keyof typeof JAUGE_TON;
}

/** Jauge de progression (`div.meter`). */
export function Jauge({ ton, className, children, ...reste }: Readonly<JaugeProps>) {
  return (
    <div {...reste} className={classes('meter', ton && JAUGE_TON[ton], className)}>
      {children}
    </div>
  );
}

/** Props de BandeauPage : celles de `<header>`, transmises à l'élément. */
export type BandeauPageProps = ComponentPropsWithoutRef<'header'>;

/** Bandeau d'une page : titre et actions (`header.page-header`). */
export function BandeauPage({ className, children, ...reste }: Readonly<BandeauPageProps>) {
  return (
    <header {...reste} className={classes('page-header', className)}>
      {children}
    </header>
  );
}

/** Props de BoiteDialogue : celles de `<div>`, transmises à l'élément. */
export type BoiteDialogueProps = ComponentPropsWithoutRef<'div'>;

/** Boîte de dialogue (contenu ; le modal est le Dialogue de shared/ui) (`div.dialog`). */
export function BoiteDialogue({ className, children, ...reste }: Readonly<BoiteDialogueProps>) {
  return (
    <div {...reste} className={classes('dialog', className)}>
      {children}
    </div>
  );
}

/** Props de BoiteDialogueEnTete : celles de `<div>`, transmises à l'élément. */
export type BoiteDialogueEnTeteProps = ComponentPropsWithoutRef<'div'>;

/** En-tête d'une boîte de dialogue (`div.dialog__header`). */
export function BoiteDialogueEnTete({ className, children, ...reste }: Readonly<BoiteDialogueEnTeteProps>) {
  return (
    <div {...reste} className={classes('dialog__header', className)}>
      {children}
    </div>
  );
}

/** Props de BoiteDialogueCorps : celles de `<div>`, transmises à l'élément. */
export type BoiteDialogueCorpsProps = ComponentPropsWithoutRef<'div'>;

/** Corps d'une boîte de dialogue (`div.dialog__body`). */
export function BoiteDialogueCorps({ className, children, ...reste }: Readonly<BoiteDialogueCorpsProps>) {
  return (
    <div {...reste} className={classes('dialog__body', className)}>
      {children}
    </div>
  );
}

/** Props de BoiteDialoguePied : celles de `<div>`, transmises à l'élément. */
export type BoiteDialoguePiedProps = ComponentPropsWithoutRef<'div'>;

/** Pied d'une boîte de dialogue (actions) (`div.dialog__footer`). */
export function BoiteDialoguePied({ className, children, ...reste }: Readonly<BoiteDialoguePiedProps>) {
  return (
    <div {...reste} className={classes('dialog__footer', className)}>
      {children}
    </div>
  );
}

/** Props de Icone : celles de `<i>`, transmises à l'élément. */
export interface IconeProps extends ComponentPropsWithoutRef<'i'> {
  /** Nom de l'icône du kit : classe `i-<nom>`. */
  nom: string;
  /** Classe `icon--lg`. */
  grande?: boolean;
}

/** Icône du kit (`nom` : `home` → classe `i-home`) (`i.icon`). */
export function Icone({ nom, grande, className, children, ...reste }: Readonly<IconeProps>) {
  return (
    <i aria-hidden="true" {...reste} className={classes('icon', `i-${nom}`, grande && 'icon--lg', className)}>
      {children}
    </i>
  );
}

/** Props de Etapes : celles de `<ol>`, transmises à l'élément. */
export type EtapesProps = ComponentPropsWithoutRef<'ol'>;

/** Étapes d'un parcours (`ol.steps`). */
export function Etapes({ className, children, ...reste }: Readonly<EtapesProps>) {
  return (
    <ol {...reste} className={classes('steps', className)}>
      {children}
    </ol>
  );
}

/** Props de FilAriane : celles de `<nav>`, transmises à l'élément. */
export type FilArianeProps = ComponentPropsWithoutRef<'nav'>;

/** Fil d'Ariane (`nav.breadcrumb`). */
export function FilAriane({ className, children, ...reste }: Readonly<FilArianeProps>) {
  return (
    <nav {...reste} className={classes('breadcrumb', className)}>
      {children}
    </nav>
  );
}

/** Props de Interrupteur : celles de `<span>`, transmises à l'élément. */
export interface InterrupteurProps extends ComponentPropsWithoutRef<'span'> {
  /** Classe `switch--off`. */
  eteint?: boolean;
}

/** Interrupteur (allumé ; `eteint` sinon) (`span.switch`). */
export function Interrupteur({ eteint, className, children, ...reste }: Readonly<InterrupteurProps>) {
  return (
    <span {...reste} className={classes('switch', eteint && 'switch--off', className)}>
      {children}
    </span>
  );
}

/** Props de Vide : celles de `<div>`, transmises à l'élément. */
export type VideProps = ComponentPropsWithoutRef<'div'>;

/** État vide d'une liste (`div.empty`). */
export function Vide({ className, children, ...reste }: Readonly<VideProps>) {
  return (
    <div {...reste} className={classes('empty', className)}>
      {children}
    </div>
  );
}

/** Props de Aide : celles de `<p>`, transmises à l'élément. */
export type AideProps = ComponentPropsWithoutRef<'p'>;

/** Texte d'aide sous un champ (`p.hint`). */
export function Aide({ className, children, ...reste }: Readonly<AideProps>) {
  return (
    <p {...reste} className={classes('hint', className)}>
      {children}
    </p>
  );
}

/** Props de Erreur : celles de `<p>`, transmises à l'élément. */
export type ErreurProps = ComponentPropsWithoutRef<'p'>;

/** Erreur de saisie sous un champ (`p.error-text`). */
export function Erreur({ className, children, ...reste }: Readonly<ErreurProps>) {
  return (
    <p {...reste} className={classes('error-text', className)}>
      {children}
    </p>
  );
}

const MONTANT_SIGNE = { plus: 'amount--plus', moins: 'amount--minus' } as const;

/** Props de Montant : celles de `<span>`, transmises à l'élément. */
export interface MontantProps extends ComponentPropsWithoutRef<'span'> {
  signe?: keyof typeof MONTANT_SIGNE;
}

/** Montant affiché (formaté par formatMontant de shared/ui) (`span.amount`). */
export function Montant({ signe, className, children, ...reste }: Readonly<MontantProps>) {
  return (
    <span {...reste} className={classes('amount', signe && MONTANT_SIGNE[signe], className)}>
      {children}
    </span>
  );
}

/** Props de Recherche : celles de `<div>`, transmises à l'élément. */
export type RechercheProps = ComponentPropsWithoutRef<'div'>;

/** Zone de recherche (`div.search`). */
export function Recherche({ className, children, ...reste }: Readonly<RechercheProps>) {
  return (
    <div {...reste} className={classes('search', className)}>
      {children}
    </div>
  );
}
