import { useEffect, useState, type ChangeEvent, type HTMLInputTypeAttribute, type MouseEvent } from 'react';
import {
  Aide,
  BarreOutils,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Espace,
  Grille,
  GrilleFormulaire,
  GroupePuces,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Pile,
  Repli,
  Saisie,
  SectionFormulaire,
  Tableau,
  Vide,
  ZoneTableau,
  ZoneTexte,
} from '../../../shared/ds';
import { fermer, ouvrir, useDialogues } from '../../../shared/router';
import { EnTetePage, FilArianePage, Message, formatDate, formatMontant, formatNombre } from '../../../shared/ui';
import {
  MESSAGES_DTI,
  affichageApresOuverture,
  avecCodesManip,
  codeChoisi,
  codesChoisis,
  completerRepertoire,
  controlerAvantValidation,
  controlerDuree,
  estDsa,
  libelleCodesManip,
  libelleTypeDocument,
  lireFichier,
  saisieVide,
  texteEnregistrement,
  type CacheDti,
  type ChampDti,
  type LigneProduitDti,
  type SaisieDti,
} from '../model/dti';
import './declarations-reglementaires.css';

/**
 * Page « DTI + », lot L3 — Déclarations réglementaires : document d'accompagnement d'une expédition (DAE, DSA,
 * M.V.V.), saisi, ouvert depuis un fichier « DTI+ », enregistré dans un fichier, contrôlé avant validation.
 * Aucune opération d'API pour cette page (CONTRAT-LOT.md) : règles d'écran dans ../model/dti.ts.
 *
 * Écarts et reprises :
 * - « Importer DAE / DSA » et « Exporter DAE / DSA » ne sont pas affichés : leur code d'origine est vide ou
 *   commenté (composantdti-fen_principale.md l. 500-525), sans effet à reproduire.
 * - Instance unique de l'application (ExeLancé, l. 59-63) : propre au poste, écartée.
 * - À reprendre : document transmis par l'appelant (opération de vente, lot L2 : type de demande, logiciel,
 *   document d'achat) ; sans lui, la page s'ouvre vide, type de demande vide (ni DSA ni DAA).
 * - À reprendre : chemin par défaut du fichier XML (paramètre « CHEMINXML » du poste, l. 72) : non lu.
 * - À reprendre : affichage du groupe lié à la circulation intracommunautaire (Groupe1, contenu inconnu).
 */

type Ton = 'info' | 'succes' | 'avertissement' | 'erreur';
interface Avis {
  texte: string;
  ton: Ton;
}

/** Accès aux champs de la saisie depuis les sections de la page. */
interface Formulaire {
  saisie: SaisieDti;
  maj: (champ: ChampDti, valeur: string) => void;
  invalides: ReadonlySet<ChampDti>;
}

const URL_DOUANE = 'https://www.douane.gouv.fr/';
const ID_FICHIER = 'dti-fichier';
const ID_CHEMIN = 'dti-chemin-xml';

/** Rubriques de la barre de navigation interne (ancres de la maquette). */
const RUBRIQUES: ReadonlyArray<{ id: string; libelle: string }> = [
  { id: 'rub-document', libelle: 'Document' },
  { id: 'rub-intervenants', libelle: 'Expéditeur et destinataire' },
  { id: 'rub-transport', libelle: 'Transport' },
  { id: 'rub-fiscal', libelle: 'Représentant fiscal et export' },
  { id: 'rub-produits', libelle: 'Produits' },
  { id: 'rub-fichier', libelle: 'Fichier XML' },
];

/** Défilement vers une rubrique sans changer l'adresse (#/dti) du routeur. */
function allerA(event: MouseEvent<HTMLAnchorElement>, id: string): void {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView();
}

/** Fichier « DTI+ » proposé au téléchargement (équivalent du sélecteur de fichiers du poste). */
function telecharger(texte: string, nom: string): void {
  const url = URL.createObjectURL(new Blob([texte], { type: 'text/plain' }));
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = nom;
  lien.click();
  URL.revokeObjectURL(url);
}

interface PropsChamp {
  f: Formulaire;
  champ: ChampDti;
  libelle: string;
  type?: HTMLInputTypeAttribute;
  pleineLargeur?: boolean;
  id?: string;
  onBlur?: () => void;
}

/** Champ de saisie lié à la saisie de la page, marqué en erreur s'il est obligatoire et vide. */
function ChampTexte({ f, champ, libelle, type, pleineLargeur, id, onBlur }: Readonly<PropsChamp>) {
  return (
    <Champ pleineLargeur={pleineLargeur}>
      <Libelle>{libelle}</Libelle>
      <Saisie
        id={id}
        type={type}
        value={f.saisie[champ]}
        aria-invalid={f.invalides.has(champ) || undefined}
        onChange={(event) => f.maj(champ, event.target.value)}
        onBlur={onBlur}
      />
    </Champ>
  );
}

/** Adresse, complément, code postal, ville et pays d'un intervenant (libellés de la maquette). */
function ChampsAdresse({ f, champs }: Readonly<{ f: Formulaire; champs: readonly [ChampDti, ChampDti, ChampDti, ChampDti, ChampDti] }>) {
  const [adresse, complement, codePostal, ville, pays] = champs;
  return (
    <>
      <ChampTexte f={f} champ={adresse} libelle="Adresse" />
      <ChampTexte f={f} champ={complement} libelle="Complément d'adresse" />
      <ChampTexte f={f} champ={codePostal} libelle="Code postal" />
      <ChampTexte f={f} champ={ville} libelle="Ville" />
      <ChampTexte f={f} champ={pays} libelle="Pays" />
    </>
  );
}

/** Lien « Choisir … » d'un bloc : ouvre la fenêtre de choix d'une valeur de référence. */
function LienChoix({ libelle, idTitre, onChoisir }: Readonly<{ libelle: string; idTitre: string; onChoisir: (event: MouseEvent<HTMLAnchorElement>) => void }>) {
  return (
    <a className="btn btn--ghost btn--small" href="#/dti" aria-describedby={idTitre} onClick={onChoisir}>
      <Icone nom="search" />
      {libelle}
    </a>
  );
}

interface PropsDocument {
  f: Formulaire;
  dsa: boolean;
  procedureSecours: boolean;
  onProcedureSecours: (coche: boolean) => void;
  onSortieDuree: () => void;
}

/** Rubrique « Document (cases 3 à 17) ». */
function SectionDocument({ f, dsa, procedureSecours, onProcedureSecours, onSortieDuree }: Readonly<PropsDocument>) {
  // Init_Fenetre (l. 264-278) : un DSA masque le type de document, les sceaux et la procédure de secours, et
  // montre le type de circulation ; un M.V.V. masque la procédure de secours (l. 1049).
  const secoursVisible = !dsa && f.saisie.typeDocument !== '2';
  return (
    <Repli id="rub-document" open titre={<CarteTitre id="t-document">Document (cases 3 à 17)</CarteTitre>}>
      <GrilleFormulaire>
        <SectionFormulaire>Type et circulation</SectionFormulaire>
        {!dsa && (
          <Champ>
            <Libelle>Type de document</Libelle>
            <Liste value={f.saisie.typeDocument} onChange={(event) => f.maj('typeDocument', event.target.value)}>
              <option value="1">D.A.E.</option>
              <option value="2">M.V.V.</option>
            </Liste>
          </Champ>
        )}
        {dsa && (
          <Champ>
            <Libelle>Type de circulation</Libelle>
            <Liste value={f.saisie.typeCirculation} onChange={(event) => f.maj('typeCirculation', event.target.value)}>
              <option value="N">Circulation nationale</option>
              <option value="IC">Circulation intracommunautaire</option>
            </Liste>
          </Champ>
        )}
        {secoursVisible && (
          <Champ>
            <Libelle className="check">
              <Case className={procedureSecours ? 'switch' : 'switch switch--off'} checked={procedureSecours} onChange={(event) => onProcedureSecours(event.target.checked)} />
              Procédure de secours
            </Libelle>
          </Champ>
        )}
        <ChampTexte f={f} champ="nombre" libelle="Nombre" />
        <SectionFormulaire>Références</SectionFormulaire>
        <ChampTexte f={f} champ="reference" libelle="3 · N° de référence" />
        <ChampTexte f={f} champ="numeroFacture" libelle="5 · N° de facture / N° de BL" />
        <ChampTexte f={f} champ="dateFacture" libelle="6 · Date de la facture / du BL" type="date" />
        <SectionFormulaire>Garantie</SectionFormulaire>
        <ChampTexte f={f} champ="garantie" libelle="10 · Garantie" />
        <ChampTexte f={f} champ="typeGarant" libelle="Type de garant" />
        <SectionFormulaire>Expédition et destination</SectionFormulaire>
        <ChampTexte f={f} champ="paysExpedition" libelle="12 · Pays d'expédition" />
        <ChampTexte f={f} champ="paysDestination" libelle="13 · Pays de destination" />
        <ChampTexte f={f} champ="typeDestination" libelle="Type de destination" />
        <ChampTexte f={f} champ="lieuExpedition" libelle="15 · Lieu d'expédition" />
        <ChampTexte f={f} champ="dateExpedition" libelle="16 · Date d'expédition" type="date" />
        <ChampTexte f={f} champ="dureeTransport" libelle="17 · Durée du transport" onBlur={onSortieDuree} />
      </GrilleFormulaire>
    </Repli>
  );
}

type Choisir = (event: MouseEvent<HTMLAnchorElement>) => void;

/** Rubriques « Expéditeur (case 2) », « Destinataire (case 4) » et « Lieu de livraison ». */
function SectionsIntervenants({ f, choisirExp, choisirDest, choisirLiv }: Readonly<{ f: Formulaire; choisirExp: Choisir; choisirDest: Choisir; choisirLiv: Choisir }>) {
  return (
    <>
      <Grille colonnes={2} id="rub-intervenants">
        <Repli open titre={<CarteTitre id="t-exp">Expéditeur (case 2)</CarteTitre>}>
          <Ligne>
            <Espace />
            <LienChoix libelle="Choisir l'expéditeur" idTitre="t-exp" onChoisir={choisirExp} />
          </Ligne>
          <GrilleFormulaire>
            <ChampTexte f={f} champ="acciseExp" libelle="2 · N° d'accise de l'expéditeur" />
            <ChampTexte f={f} champ="tvaExp" libelle="N° de TVA" />
            <ChampTexte f={f} champ="nomExp" libelle="Nom ou raison sociale" pleineLargeur />
            <ChampsAdresse f={f} champs={['adr1Exp', 'adr2Exp', 'cpExp', 'villeExp', 'paysExp']} />
          </GrilleFormulaire>
        </Repli>
        <Repli open titre={<CarteTitre id="t-dest">Destinataire (case 4)</CarteTitre>}>
          <Ligne>
            <Espace />
            <LienChoix libelle="Choisir le destinataire" idTitre="t-dest" onChoisir={choisirDest} />
          </Ligne>
          <GrilleFormulaire>
            <ChampTexte f={f} champ="acciseDest" libelle="4 · N° d'accise du destinataire" />
            <ChampTexte f={f} champ="tvaDest" libelle="N° de TVA" />
            <ChampTexte f={f} champ="nomDest" libelle="Nom ou raison sociale" pleineLargeur />
            <ChampsAdresse f={f} champs={['adr1Dest', 'adr2Dest', 'cpDest', 'villeDest', 'paysDest']} />
          </GrilleFormulaire>
        </Repli>
      </Grille>
      <Repli open titre={<CarteTitre id="t-livraison">Lieu de livraison</CarteTitre>}>
        <Ligne>
          <Espace />
          <LienChoix libelle="Choisir le lieu de livraison" idTitre="t-livraison" onChoisir={choisirLiv} />
        </Ligne>
        <GrilleFormulaire>
          <ChampTexte f={f} champ="acciseLiv" libelle="N° d'accise" />
          <ChampTexte f={f} champ="nomLiv" libelle="Nom ou raison sociale" />
          <ChampsAdresse f={f} champs={['adr1Liv', 'adr2Liv', 'cpLiv', 'villeLiv', 'paysLiv']} />
        </GrilleFormulaire>
      </Repli>
    </>
  );
}

/** Rubrique « Transport », avec le transporteur. */
function SectionTransport({ f, dsa, choisirTransp }: Readonly<{ f: Formulaire; dsa: boolean; choisirTransp: Choisir }>) {
  return (
    <Repli id="rub-transport" open titre={<CarteTitre id="t-transport">Transport</CarteTitre>}>
      <GrilleFormulaire>
        <SectionFormulaire>Organisation et enlèvement</SectionFormulaire>
        <ChampTexte f={f} champ="organisateur" libelle="Organisateur du transport" />
        <ChampTexte f={f} champ="moyenTransport" libelle="Moyen de transport" />
        <ChampTexte f={f} champ="dateEnlevement" libelle="Date d'enlèvement" type="date" />
        <ChampTexte f={f} champ="heureEnlevement" libelle="Heure d'enlèvement" type="time" />
        <SectionFormulaire>Véhicule et scellés</SectionFormulaire>
        <ChampTexte f={f} champ="immatriculation" libelle="Immatriculation" />
        {!dsa && <ChampTexte f={f} champ="sceaux" libelle="Sceaux" />}
        {!dsa && <ChampTexte f={f} champ="infoScelles" libelle="Informations sur les scellés du moyen de transport" pleineLargeur />}
        <Champ pleineLargeur>
          <Libelle>Informations complémentaires sur le transport</Libelle>
          <ZoneTexte value={f.saisie.infoTransport} onChange={(event) => f.maj('infoTransport', event.target.value)} />
        </Champ>
      </GrilleFormulaire>
      <Ligne>
        <h3 className="card__title" id="t-transporteur">
          Transporteur
        </h3>
        <Espace />
        <LienChoix libelle="Choisir le transporteur" idTitre="t-transporteur" onChoisir={choisirTransp} />
      </Ligne>
      <GrilleFormulaire>
        <ChampTexte f={f} champ="tvaTransp" libelle="N° de TVA du transporteur" />
        <ChampTexte f={f} champ="nomTransp" libelle="Nom ou raison sociale du transporteur" />
        <ChampTexte f={f} champ="adr1Transp" libelle="Adresse du transporteur" />
        <ChampTexte f={f} champ="adr2Transp" libelle="Complément d'adresse du transporteur" />
        <ChampTexte f={f} champ="cpTransp" libelle="Code postal du transporteur" />
        <ChampTexte f={f} champ="villeTransp" libelle="Ville du transporteur" />
        <ChampTexte f={f} champ="paysTransp" libelle="Pays du transporteur" />
      </GrilleFormulaire>
    </Repli>
  );
}

/** Rubriques « Représentant fiscal » et « Exportation et autorité compétente », repliées. */
function SectionsFiscal({ f, bureauExportVisible, choisirRep }: Readonly<{ f: Formulaire; bureauExportVisible: boolean; choisirRep: Choisir }>) {
  return (
    <Grille colonnes={2} id="rub-fiscal">
      <Repli titre={<CarteTitre id="t-repfisc">Représentant fiscal</CarteTitre>}>
        <Ligne>
          <Espace />
          <LienChoix libelle="Choisir le représentant fiscal" idTitre="t-repfisc" onChoisir={choisirRep} />
        </Ligne>
        <GrilleFormulaire>
          <ChampTexte f={f} champ="acciseRep" libelle="N° d'accise" />
          <ChampTexte f={f} champ="tvaRep" libelle="N° de TVA" />
          <ChampTexte f={f} champ="nomRep" libelle="Nom ou raison sociale" pleineLargeur />
          <ChampsAdresse f={f} champs={['adr1Rep', 'adr2Rep', 'cpRep', 'villeRep', 'paysRep']} />
        </GrilleFormulaire>
      </Repli>
      <Repli titre={<CarteTitre id="t-export">Exportation et autorité compétente</CarteTitre>}>
        <GrilleFormulaire>
          {bureauExportVisible && <ChampTexte f={f} champ="bureauExport" libelle="Numéro de référence du bureau d'exportation" pleineLargeur />}
          <ChampTexte f={f} champ="bureauExpedition" libelle="Numéro de référence du bureau d'expédition" pleineLargeur />
          <SectionFormulaire>Autorité compétente</SectionFormulaire>
          <ChampTexte f={f} champ="nomAutorite" libelle="Nom de l'autorité compétente" pleineLargeur />
          <ChampsAdresse f={f} champs={['adr1Autorite', 'adr2Autorite', 'cpAutorite', 'villeAutorite', 'paysAutorite']} />
        </GrilleFormulaire>
      </Repli>
    </Grille>
  );
}

/** Nombre affiché par le format commun, ou la valeur telle quelle si ce n'est pas un nombre. */
function nombre(valeur: string, decimales?: number): string {
  return formatNombre(valeur, decimales) || valeur;
}

interface PropsLigneProduit {
  ligne: LigneProduitDti;
  rang: number;
  courante: boolean;
  prixVisible: boolean;
  appellationVisible: boolean;
  onChoisir: () => void;
  onCodes: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/** Ligne de la liste des produits, regroupée en 9 colonnes comme la maquette. */
function LigneProduitExpedie({ ligne, rang, courante, prixVisible, appellationVisible, onChoisir, onCodes }: Readonly<PropsLigneProduit>) {
  const idLigne = `dti-l${rang}`;
  return (
    <tr className={courante ? 'is-selected' : undefined} aria-selected={courante} onClick={onChoisir}>
      <td>
        <strong id={idLigne}>{ligne.description}</strong>
        <br />
        <small className="muted">
          <span>{ligne.codeProduit}</span> · <span>{ligne.millesime}</span>
        </small>
      </td>
      <td>
        <span>{ligne.codeAdministratif}</span>
        <br />
        <small className="muted">
          <span>{ligne.codeProduitAccise}</span> · <span>{ligne.categorieVinicole}</span> · <span>{ligne.codeEBacchus}</span>
        </small>
      </td>
      <td>
        {appellationVisible && <span>{ligne.codeAppellation}</span>}
        <br />
        <small className="muted">
          <span>{ligne.codeGeo}</span> · <span>{ligne.zoneViti}</span> · <span>{ligne.paysOrigine}</span> · <span>{ligne.codeCompl}</span>
        </small>
      </td>
      <td className="table__num">
        <strong>{nombre(ligne.quantite, 2)}</strong>
        <br />
        <small className="muted">
          <span>{nombre(ligne.nbCols)}</span> · <span>{nombre(ligne.nbCartons)}</span> · <span>{nombre(ligne.nbPalettes)}</span>
        </small>
      </td>
      <td>
        <span>{ligne.conditionnement}</span>
        <br />
        <small className="muted">{ligne.centilisation}</small>
      </td>
      <td className="table__num">{nombre(ligne.degre, 1)}</td>
      <td className="table__num">
        <span>{nombre(ligne.poidsNet, 1)}</span>
        <br />
        <small className="muted">{nombre(ligne.poidsBrut, 1)}</small>
      </td>
      {prixVisible && (
        <td className="table__num">
          <span>{formatMontant(ligne.prix === '' ? null : Number(ligne.prix))}</span>
          <br />
          <small className="muted">{ligne.marqueFiscale}</small>
        </td>
      )}
      <td className="table__actions">
        <span>{libelleCodesManip(ligne.codesManip)}</span>
        <br />
        <small className="muted">
          <span>{ligne.codesManip.join(' ')}</span> · <span>{ligne.autreInformation}</span>
        </small>
        <br />
        <a className="btn btn--ghost btn--small" href="#/dti" aria-describedby={idLigne} onClick={onCodes}>
          <Icone nom="edit" />
          Codes
        </a>
      </td>
    </tr>
  );
}

interface PropsProduits {
  lignes: ReadonlyArray<LigneProduitDti>;
  reference: string;
  typeDocument: string;
  courante: number;
  prixVisible: boolean;
  appellationVisible: boolean;
  onCourante: (rang: number) => void;
  onCodes: (rang: number) => (event: MouseEvent<HTMLAnchorElement>) => void;
}

/** Carte « Produits expédiés » : lignes du document, sans pagination (elles ne viennent pas d'une table). */
function CarteProduits({ lignes, reference, typeDocument, courante, prixVisible, appellationVisible, onCourante, onCodes }: Readonly<PropsProduits>) {
  // Libellés des colonnes selon le type de document (Type de document, l. 1037-1048).
  const mvv = typeDocument === '2';
  return (
    <Carte id="rub-produits" aria-labelledby="t-produits">
      <CarteEnTete>
        <CarteTitre id="t-produits">Produits expédiés</CarteTitre>
        <Espace />
        <a className="btn btn--ghost btn--small" href="#/dti" onClick={onCodes(courante)}>
          <Icone nom="edit" />
          Codes de manipulation…
        </a>
      </CarteEnTete>
      <ZoneTableau>
        <Tableau>
          <caption>{`Lignes de produits du document ${reference}`.trim()}</caption>
          <thead>
            <tr>
              <th scope="col">
                <span>Produit</span>
                <br />
                <small>
                  <span>{mvv ? 'code appellation' : 'marque commerciale'}</span> · <span>millésime</span>
                </small>
              </th>
              <th scope="col">
                <span>Code administratif</span>
                <br />
                <small>accise · catégorie vinicole · e-Bacchus</small>
              </th>
              <th scope="col">
                {appellationVisible && <span>Appellation</span>}
                <br />
                <small>
                  <span>{mvv ? 'code cépage' : 'code géo'}</span> · zone viticole · pays d'origine · code compl.
                </small>
              </th>
              <th scope="col" className="table__num">
                <span>Quantité</span>
                <br />
                <small>cols · cartons · palettes</small>
              </th>
              <th scope="col">
                <span>Conditionnement</span>
                <br />
                <small>centilisation</small>
              </th>
              <th scope="col" className="table__num">
                Degré
              </th>
              <th scope="col" className="table__num">
                <span>Poids net</span>
                <br />
                <small>poids brut</small>
              </th>
              {prixVisible && (
                <th scope="col" className="table__num">
                  <span>Prix</span>
                  <br />
                  <small>marque fiscale</small>
                </th>
              )}
              <th scope="col" className="table__actions">
                <span>Manipulations</span>
                <br />
                <small>codes · autre information · choix</small>
              </th>
            </tr>
          </thead>
          <tbody>
            {lignes.length === 0 && (
              <tr>
                <td colSpan={prixVisible ? 9 : 8}>
                  <Vide>Aucune ligne de produit.</Vide>
                </td>
              </tr>
            )}
            {lignes.map((ligne, rang) => (
              <LigneProduitExpedie
                key={`${rang}-${ligne.description}`}
                ligne={ligne}
                rang={rang}
                courante={rang === courante}
                prixVisible={prixVisible}
                appellationVisible={appellationVisible}
                onChoisir={() => onCourante(rang)}
                onCodes={onCodes(rang)}
              />
            ))}
          </tbody>
        </Tableau>
      </ZoneTableau>
    </Carte>
  );
}

/** Carte « Fichier XML du document » : chemin du fichier et bouton « Rechercher... ». */
function CarteFichier({ f }: Readonly<{ f: Formulaire }>) {
  return (
    <Carte id="rub-fichier" aria-labelledby="t-fichier">
      <CarteEnTete>
        <CarteTitre id="t-fichier">Fichier XML du document</CarteTitre>
      </CarteEnTete>
      <GrilleFormulaire>
        <Champ pleineLargeur>
          <Libelle>Indiquez le chemin et le nom du fichier</Libelle>
          <Ligne>
            <Saisie
              id={ID_CHEMIN}
              className="spacer"
              value={f.saisie.cheminXml}
              aria-describedby="dti-xml-aide"
              onChange={(event) => f.maj('cheminXml', event.target.value)}
              onBlur={() => f.maj('cheminXml', completerRepertoire(f.saisie.cheminXml))}
            />
            {/* Sélecteur de répertoire du poste (fRepSélecteur) sans équivalent dans le navigateur : le chemin se saisit. */}
            <Bouton taille="petit" onClick={() => document.getElementById(ID_CHEMIN)?.focus()}>
              <Icone nom="search" />
              Rechercher...
            </Bouton>
          </Ligne>
          <Aide id="dti-xml-aide">Fichier produit à la validation, à déposer ensuite sur le portail douanier.</Aide>
        </Champ>
      </GrilleFormulaire>
    </Carte>
  );
}

/** Valeur de référence à choisir (Cherche_Valeur) : table de référence et champ qui reçoit le code choisi. */
const CHOIX: Readonly<Record<'exp' | 'dest' | 'liv' | 'transp' | 'rep', { table: string; champ: ChampDti }>> = {
  // Les liens de la maquette portent le nom du bloc où ils sont placés ; leur effet est celui de l'origine.
  exp: { table: 'TAB_M05', champ: 'typeDestination' },
  dest: { table: 'TAB_M10', champ: 'moyenTransport' },
  liv: { table: 'TAB_M04', champ: 'typeGarant' },
  transp: { table: 'TAB_M11', champ: 'organisateur' },
  rep: { table: 'TAB_M04', champ: 'garantie' },
};

export default function Dti() {
  const [saisie, setSaisie] = useState<SaisieDti>(saisieVide);
  const [invalides, setInvalides] = useState<ReadonlyArray<ChampDti>>([]);
  const [procedureSecours, setProcedureSecours] = useState(false);
  const [typeDemande, setTypeDemande] = useState('');
  const [logiciel, setLogiciel] = useState('');
  const [affichage, setAffichage] = useState({ libelle: 'D.A.E.', bureauExportVisible: true });
  const [cache, setCache] = useState<CacheDti>({});
  const [lignesBrutes, setLignesBrutes] = useState<ReadonlyArray<string>>([]);
  const [lignes, setLignes] = useState<ReadonlyArray<LigneProduitDti>>([]);
  const [courante, setCourante] = useState(-1);
  const [avis, setAvis] = useState<Avis | null>(null);
  const dialogues = useDialogues();

  // « Sortir (Echap) » : la touche Échap ferme la page, sauf quand un dialogue est ouvert au-dessus.
  useEffect(() => {
    const touche = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && dialogues.length === 0) fermer();
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, [dialogues.length]);

  const dsa = typeDemande === 'DSA';

  function maj(champ: ChampDti, valeur: string) {
    setSaisie((courant) => ({ ...courant, [champ]: valeur }));
    if (champ === 'typeDocument') setAffichage((courant) => ({ ...courant, libelle: libelleTypeDocument(valeur, courant.libelle) }));
    // Type de circulation : le bureau d'exportation n'est visible qu'en circulation intracommunautaire.
    if (champ === 'typeCirculation') setAffichage((courant) => ({ ...courant, bureauExportVisible: valeur === 'IC' }));
  }

  /** Durée contrôlée à la sortie du champ (Controle_Duree) : [COM-R262] / [COM-R263] ; seulement une fois saisie (déduction). */
  function sortieDuree() {
    const message = saisie.dureeTransport === '' ? null : controlerDuree(saisie.dureeTransport);
    if (message) setAvis({ texte: message, ton: 'erreur' });
  }

  const f: Formulaire = { saisie, maj, invalides: new Set(invalides) };

  function choisir(cle: keyof typeof CHOIX) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      const { table, champ } = CHOIX[cle];
      ouvrir('popup', { table }, (resultat) => {
        const code = codeChoisi(resultat);
        if (code !== '') maj(champ, code);
      });
    };
  }

  /** Codes de manipulation de la ligne (sélection multiple), puis leur libellé (CodesManipVersLib). */
  function codesManipulation(rang: number) {
    return (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      ouvrir('multi-sel', { table: 'TAB_M09', valeurs: lignes[rang]?.codesManip ?? [], codeAnnuleAutres: '0' }, (resultat) => {
        const codes = codesChoisis(resultat);
        if (codes && rang >= 0) setLignes(avecCodesManip(lignes, rang, codes));
      });
    };
  }

  function changerProcedureSecours(coche: boolean) {
    setProcedureSecours(coche);
    if (coche) setAvis({ texte: MESSAGES_DTI.procedureSecours, ton: 'info' });
  }

  function valider() {
    const controle = controlerAvantValidation(saisie, lignes, typeDemande);
    setSaisie(controle.saisie);
    setInvalides(controle.invalides);
    setAvis(controle.message ? { texte: controle.message, ton: controle.ton } : null);
    if (!controle.ok) return;
    // À reprendre : mise à jour des lignes (MAJ_Onglet) puis création et contrôle du document XML (CréeXML) :
    // [COM-R267], [COM-R268], [COM-R271], [COM-R272] (Fonctions_Internes.Creer_*), [COM-R245] (fSauveTexte),
    // [COM-R269] « Le document n'a pas pu être créé. », [COM-R270] message du contrôle XML. Procédures absentes de
    // docs/origine/ et aucune opération dans openapi.json ni CONTRAT-LOT.md : aucun document créé, aucun message.
  }

  function enregistrerLaSaisie() {
    // [COM-R253] Échec d'ouverture du fichier en écriture : sans équivalent, le navigateur télécharge le fichier.
    telecharger(texteEnregistrement(saisie, cache, logiciel, typeDemande, lignesBrutes), 'saisie-dti.txt');
  }

  async function fichierChoisi(event: ChangeEvent<HTMLInputElement>) {
    const fichier = event.target.files?.[0];
    event.target.value = '';
    // Aucun fichier choisi : rien ne se passe (l. 575-578).
    if (!fichier) return;
    const lu = lireFichier(await fichier.text(), saisie);
    if (!lu.ok) {
      // [COM-R254], [COM-R256] message d'information ; [COM-R255] refus sans message.
      setAvis(lu.message ? { texte: lu.message, ton: 'info' } : null);
      return;
    }
    setSaisie(lu.saisie);
    setTypeDemande(lu.typeDemande);
    setLogiciel(lu.logiciel);
    setCache(lu.cache);
    setLignesBrutes(lu.lignesBrutes);
    setLignes([]);
    setCourante(-1);
    setInvalides([]);
    setAvis(null);
    setAffichage((courant) => affichageApresOuverture(lu.typeDemande, lu.saisie.typeCirculation, courant));
  }

  function prodouane() {
    if (navigator.onLine) window.open(URL_DOUANE, '_blank', 'noopener');
    else setAvis({ texte: MESSAGES_DTI.sansInternet, ton: 'info' });
  }

  const nbLignes = lignes.length + lignesBrutes.length;
  const cartouche = `Réf. ${saisie.reference || '—'} · ${saisie.nomExp || '—'} vers ${saisie.nomDest || '—'} · expédition du ${formatDate(saisie.dateExpedition) || '—'} · ${nbLignes} ligne(s) de produits`;

  return (
    <div data-page="dti">
      <FilArianePage etapes={[{ libelle: 'Accueil', route: '' }, { libelle: 'DTI +' }]} />
      <EnTetePage titre="DTI +" sousTitre={affichage.libelle} />
      <BarreOutils role="navigation" aria-label="Rubriques de l'écran">
        <GroupePuces>
          {RUBRIQUES.map((rubrique) => (
            <a key={rubrique.id} className="chip" href="#/dti" onClick={(event) => allerA(event, rubrique.id)}>
              {rubrique.libelle}
            </a>
          ))}
        </GroupePuces>
      </BarreOutils>
      <Pile>
        <Carte accent>
          <CarteEnTete>
            <CarteTitre>Document d'accompagnement</CarteTitre>
          </CarteEnTete>
          <CarteSousTitre>{cartouche}</CarteSousTitre>
        </Carte>
        <SectionDocument f={f} dsa={dsa} procedureSecours={procedureSecours} onProcedureSecours={changerProcedureSecours} onSortieDuree={sortieDuree} />
        <SectionsIntervenants f={f} choisirExp={choisir('exp')} choisirDest={choisir('dest')} choisirLiv={choisir('liv')} />
        <SectionTransport f={f} dsa={dsa} choisirTransp={choisir('transp')} />
        <SectionsFiscal f={f} bureauExportVisible={affichage.bureauExportVisible} choisirRep={choisir('rep')} />
        <CarteProduits
          lignes={lignes}
          reference={saisie.reference}
          typeDocument={saisie.typeDocument}
          courante={courante}
          prixVisible={estDsa(typeDemande)}
          appellationVisible={logiciel.trim().toUpperCase() !== 'GCV'}
          onCourante={setCourante}
          onCodes={codesManipulation}
        />
        <CarteFichier f={f} />
      </Pile>
      <Message texte={avis?.texte} ton={avis?.ton} />
      <Saisie id={ID_FICHIER} type="file" accept=".txt" hidden aria-label="Fichier DTI+ à ouvrir" onChange={(event) => void fichierChoisi(event)} />
      <CartePied>
        <Espace />
        <Bouton variante="principal" onClick={valider}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <MenuDeroulant libelle="Plus d'actions" open>
          {/* Mise à jour des données Gamma : hors périmètre (DECISIONS.md l. 903, répertoire et fichiers du poste). */}
          <Bouton>
            <Icone nom="refresh" />
            Mise à jour des données Gamma
          </Bouton>
          <Bouton onClick={valider}>
            <Icone nom="check" />
            Validation et Création du fichier pour les Douanes
          </Bouton>
          <Bouton onClick={enregistrerLaSaisie}>
            <Icone nom="download" />
            Enregistrer la saisie
          </Bouton>
          <Bouton onClick={() => document.getElementById(ID_FICHIER)?.click()}>
            <Icone nom="folder" />
            Ouvrir un fichier
          </Bouton>
          <Bouton onClick={prodouane}>
            <Icone nom="upload" />
            Prodou@ne
          </Bouton>
        </MenuDeroulant>
        <Bouton aria-keyshortcuts="Escape" onClick={() => fermer()}>
          <Icone nom="x" />
          Sortir (Echap)
        </Bouton>
      </CartePied>
    </div>
  );
}
