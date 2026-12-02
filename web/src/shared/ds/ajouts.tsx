/*
 * Compléments du design system : éléments du kit (kit.css) et du design system validé
 * (docs/design-system.html) que le catalogue généré ne couvre pas encore. Mêmes conventions que
 * composants.tsx : classes du kit posées, toute prop HTML transmise. Chaque ajout est noté dans
 * web/DS-AJOUTS.md pour être repris dans le design system de Concevoir.
 */
import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from 'react';
import { classes } from './classes';
import './ajouts.css';

/** Props de Repli : celles de `<details>`, et le titre du `summary`. */
export interface RepliProps extends Omit<ComponentPropsWithoutRef<'details'>, 'title'> {
  titre: ReactNode;
}

/** Bloc à déplier, signe + ou − (`details.fold` et `div.fold__body`). */
export function Repli({ titre, className, children, ...reste }: Readonly<RepliProps>) {
  return (
    <details {...reste} className={classes('fold', className)}>
      <summary>{titre}</summary>
      <div className="fold__body">{children}</div>
    </details>
  );
}

/** Props de MenuDeroulant : celles de `<details>`, le libellé du bouton qui l'ouvre et la variante toujours ouverte. */
export interface MenuDeroulantProps extends ComponentPropsWithoutRef<'details'> {
  libelle: ReactNode;
  /** Menu toujours ouvert : le bouton ne le referme pas et la liste prend place dans le flux (`menu--ouvert`). */
  toujoursOuvert?: boolean;
}

/** Empêche le `summary` de refermer un menu toujours ouvert (clic, Entrée ou Espace). */
function garderOuvert(event: MouseEvent<HTMLElement>) {
  event.preventDefault();
}

/** Menu d'actions secondaires (`details.menu`, `summary.btn`, `div.menu__list`) ; ses entrées sont des `Bouton` ou des liens `.btn`. */
export function MenuDeroulant({ libelle, toujoursOuvert = false, className, children, open, ...reste }: Readonly<MenuDeroulantProps>) {
  return (
    <details {...reste} open={toujoursOuvert || open} className={classes('menu', toujoursOuvert && 'menu--ouvert', className)}>
      <summary className="btn btn--ghost btn--small" onClick={toujoursOuvert ? garderOuvert : undefined}>
        {libelle}
      </summary>
      <div className="menu__list">{children}</div>
    </details>
  );
}

/** Props de BarreOutils : celles de `<div>`. */
export type BarreOutilsProps = ComponentPropsWithoutRef<'div'>;

/** Barre de recherche, de filtres ou d'actions au-dessus d'une liste (`div.toolbar`). */
export function BarreOutils({ className, children, ...reste }: Readonly<BarreOutilsProps>) {
  return (
    <div {...reste} className={classes('toolbar', className)}>
      {children}
    </div>
  );
}

/** Props de GroupePuces : celles de `<div>`. */
export type GroupePucesProps = ComponentPropsWithoutRef<'div'>;

/** Puces côte à côte (`div.chips`). */
export function GroupePuces({ className, children, ...reste }: Readonly<GroupePucesProps>) {
  return (
    <div {...reste} className={classes('chips', className)}>
      {children}
    </div>
  );
}

/** Props de PuceFiltre : celles de `<button>`, et l'état du filtre. */
export interface PuceFiltreProps extends ComponentPropsWithoutRef<'button'> {
  actif: boolean;
}

/** Filtre à bascule qui annonce son état (`button.chip`, `is-active`, `aria-pressed`). */
export function PuceFiltre({ actif, className, children, ...reste }: Readonly<PuceFiltreProps>) {
  return (
    <button type="button" aria-pressed={actif} {...reste} className={classes('chip', actif && 'is-active', className)}>
      {children}
    </button>
  );
}

const BULLE_TON = { succes: 'bubble--success', alerte: 'bubble--warning', danger: 'bubble--danger', info: 'bubble--info' } as const;

/** Props de Bulle : celles de `<span>`, le ton et l'icône du kit. */
export interface BulleProps extends ComponentPropsWithoutRef<'span'> {
  ton?: keyof typeof BULLE_TON;
  /** Nom de l'icône du kit (`info` → classe `i-info`). */
  icone: string;
}

/** Pastille d'icône (`span.bubble`) ; décorative sauf si elle reçoit `role="img"` et `aria-label`. */
export function Bulle({ ton, icone, className, ...reste }: Readonly<BulleProps>) {
  return (
    <span aria-hidden={reste['aria-label'] === undefined ? true : undefined} {...reste} className={classes('bubble', ton && BULLE_TON[ton], className)}>
      <i className={`icon i-${icone}`} aria-hidden="true"></i>
    </span>
  );
}

const AVATAR_TON = { accent: 'avatar--accent', succes: 'avatar--success' } as const;

/** Props de Avatar : celles de `<span>`. */
export interface AvatarProps extends ComponentPropsWithoutRef<'span'> {
  ton?: keyof typeof AVATAR_TON;
}

/** Initiales d'une personne ou d'un tiers (`span.avatar`). */
export function Avatar({ ton, className, children, ...reste }: Readonly<AvatarProps>) {
  return (
    <span {...reste} className={classes('avatar', ton && AVATAR_TON[ton], className)}>
      {children}
    </span>
  );
}

/** Props de ListeElements : celles de `<ul>`. */
export type ListeElementsProps = ComponentPropsWithoutRef<'ul'>;

/** Liste de lignes (`ul.list`). */
export function ListeElements({ className, children, ...reste }: Readonly<ListeElementsProps>) {
  return (
    <ul {...reste} className={classes('list', className)}>
      {children}
    </ul>
  );
}

/** Props de ElementListe : celles de `<li>`. */
export type ElementListeProps = ComponentPropsWithoutRef<'li'>;

/** Ligne d'une liste (`li.list__item`) ; son texte principal se place dans `.list__main`. */
export function ElementListe({ className, children, ...reste }: Readonly<ElementListeProps>) {
  return (
    <li {...reste} className={classes('list__item', className)}>
      {children}
    </li>
  );
}

/** Props de Pile : celles de `<div>`. */
export type PileProps = ComponentPropsWithoutRef<'div'>;

/** Blocs empilés, espacés de 20 px (`div.stack`). */
export function Pile({ className, children, ...reste }: Readonly<PileProps>) {
  return (
    <div {...reste} className={classes('stack', className)}>
      {children}
    </div>
  );
}

const GRILLE_COLONNES = { 2: 'grid-2', 3: 'grid-3', 4: 'grid-4', principale: 'grid-main' } as const;

/** Props de Grille : celles de `<div>`, et le nombre de colonnes. */
export interface GrilleProps extends ComponentPropsWithoutRef<'div'> {
  /** 2, 3 ou 4 colonnes égales ; `principale` : deux tiers et un tiers. */
  colonnes: keyof typeof GRILLE_COLONNES;
}

/** Grille de blocs (`div.grid-2`, `grid-3`, `grid-4`, `grid-main`). */
export function Grille({ colonnes, className, children, ...reste }: Readonly<GrilleProps>) {
  return (
    <div {...reste} className={classes(GRILLE_COLONNES[colonnes], className)}>
      {children}
    </div>
  );
}

/** Props de Ligne : celles de `<div>`. */
export type LigneProps = ComponentPropsWithoutRef<'div'>;

/** Éléments alignés sur une ligne, qui passent à la ligne au besoin (`div.row`). */
export function Ligne({ className, children, ...reste }: Readonly<LigneProps>) {
  return (
    <div {...reste} className={classes('row', className)}>
      {children}
    </div>
  );
}

/** Espace extensible qui pousse la suite à droite (`span.spacer`). */
export function Espace() {
  return <span className="spacer"></span>;
}

/** Props de Etiquette : celles de `<p>`. */
export type EtiquetteProps = ComponentPropsWithoutRef<'p'>;

/** Intitulé d'une valeur affichée, hors formulaire (`p.label`). */
export function Etiquette({ className, children, ...reste }: Readonly<EtiquetteProps>) {
  return (
    <p {...reste} className={classes('label', className)}>
      {children}
    </p>
  );
}

/** Props de Touche : celles de `<kbd>`. */
export type ToucheProps = ComponentPropsWithoutRef<'kbd'>;

/** Touche du clavier (`kbd.kbd`). */
export function Touche({ className, children, ...reste }: Readonly<ToucheProps>) {
  return (
    <kbd {...reste} className={classes('kbd', className)}>
      {children}
    </kbd>
  );
}

const TENDANCE_SENS = { hausse: 'trend--up', baisse: 'trend--down' } as const;

/** Props de Tendance : celles de `<span>`, et le sens. */
export interface TendanceProps extends ComponentPropsWithoutRef<'span'> {
  sens: keyof typeof TENDANCE_SENS;
}

/** Évolution d'un indicateur, flèche et texte (`span.trend`) : le texte dit le sens, pas la couleur seule. */
export function Tendance({ sens, className, children, ...reste }: Readonly<TendanceProps>) {
  return (
    <span {...reste} className={classes('trend', TENDANCE_SENS[sens], className)}>
      <i className={`icon ${sens === 'hausse' ? 'i-up' : 'i-down'}`} aria-hidden="true"></i>
      {children}
    </span>
  );
}

/** Props de CelluleTitre : celles de `<div>`. */
export type CelluleTitreProps = ComponentPropsWithoutRef<'div'>;

/** Cellule principale d'une ligne de tableau : avatar, texte fort et précision (`div.cell-main`). */
export function CelluleTitre({ className, children, ...reste }: Readonly<CelluleTitreProps>) {
  return (
    <div {...reste} className={classes('cell-main', className)}>
      {children}
    </div>
  );
}

/** Point d'état devant le texte d'un badge (`span.dot`), décoratif. */
export function Point() {
  return <span className="dot" aria-hidden="true"></span>;
}

/** Props de CaseLibellee : celles de `<input type="checkbox">`, et le libellé. */
export interface CaseLibelleeProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type'> {
  libelle: ReactNode;
}

/** Case à cocher dans son libellé (`label.check`) : on la trouve par son libellé. */
export function CaseLibellee({ libelle, className, ...reste }: Readonly<CaseLibelleeProps>) {
  return (
    <label className={classes('check', className)}>
      <input {...reste} type="checkbox" />
      {libelle}
    </label>
  );
}

/** Props de Chronologie : celles de `<ul>`. */
export type ChronologieProps = ComponentPropsWithoutRef<'ul'>;

/** Suite d'événements datés, du plus récent au plus ancien (`ul.timeline`). */
export function Chronologie({ className, children, ...reste }: Readonly<ChronologieProps>) {
  return (
    <ul {...reste} className={classes('timeline', className)}>
      {children}
    </ul>
  );
}
