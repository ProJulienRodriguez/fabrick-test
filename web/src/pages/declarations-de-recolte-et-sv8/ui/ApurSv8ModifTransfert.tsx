// Écran construit sur sa maquette (docs/maquettes/fen_apursv8_modiftransfert.html) : mêmes blocs et classes, branché.
import { useEffect, useState } from 'react';
import { alcoolObtenuGateway, type LectureApurementSv8, type TransfertApurementSv8 } from '../../../entities/alcool-obtenu';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import {
  Aide,
  Avatar,
  Avis,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  CelluleTitre,
  Choix,
  Espace,
  FilAriane,
  Icone,
  Ligne,
  MenuDeroulant,
  Pile,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Message, MessagesEcran, formatDate, formatNombre, type MessageDocumente } from '../../../shared/ui';
import {
  LECTURE_VIDE,
  ajouterApports,
  apporteurDeLApport,
  apportsAffectes,
  couleurFeu,
  estLiquide,
  recevoirApurement,
  rendreTransfertsModifies,
  restesInitiaux,
  retirerApports,
  transfertsDeLaLigne,
  type RestesApports,
} from '../model/apurement';

/**
 * Modification des transferts (page `#/apur-sv8-modif-transfert`, lot L10), fenêtre d'origine sur le modèle
 * Modele_Traitement_Mere (docs/origine/fen_apursv8_modiftransfert.md, docs/specs/fen_apursv8_modiftransfert.md).
 *
 * À l'origine, la fenêtre reçoit de l'Apurement SV8 les transferts de la ligne choisie (MaFenêtre(tabTransferts, bIn,
 * sTypeMLV), l. 19) : l'Apurement transmet ici sa lecture et la ligne choisie ; ouverte par sa route seule, la page
 * relit l'apurement (GET /alcool_obtenu/apurement-sv8) et montre tous les transferts.
 *
 * La lecture porte les apports (tabApportsGlobal, avec leur reste calculé par le serveur) et, pour chaque transfert,
 * son produit, son degré cible et ses apports affectables (RechercheApportsAffectables, filtre fait par le serveur).
 * L'ajout et le retrait d'apports sont un état de session (restes partagés entre transferts) ; les transferts
 * modifiés sont rendus à l'Apurement SV8 (DireTransfertModife), qui les enregistre
 * (POST /apport_transfert_repartition/enregistrer). Valider : procédure vide à l'origine.
 *
 * Écarts assumés (voir le rapport du lot) :
 * - RAD_FERME bloque la fermeture si Controle_Feux échoue : le code de Gestion_FeuxTricolores.Controle_Feux n'est pas
 *   dans l'espace ; la fermeture n'est pas bloquée.
 * - Colonnes poids / volume masquées selon bLiquide à l'origine : la maquette garde les deux colonnes.
 * - Couleurs de fond des cellules (degré inférieur au degré cible, quantité partielle) : non reprises ; les lignes
 *   sans reste sont grisées par leur case désactivée.
 *
 * Règles d'origine :
 * - Règle d'origine : [DEC-R55] si TableSelect(Table_tabApportsAffectables) <= 0 → « Aucune ligne sélectionnée! »
 * - Règle d'origine : [DEC-R57] si TableSelect(Table_tabApportsLies) <= 0 → « Aucune ligne sélectionnée! »
 * - Règle d'origine : [DEC-R56] si … ET PAS (tabTransferts[nIndice]:CtrlApportsAffectes()) → « Transfert "[libellé]" du [date] pas totalement affecté » (feu rouge, déblocable)
 * - Règle d'origine : [COM-R15] si rQteReste <= 0 → AjouterApport renvoie Faux
 * - Règle d'origine : [COM-R16] si TableauCherche(tabApportsGlobal, …, nIdApportAAjouter) <= 0 → AjouterApport renvoie Faux
 * - Règle d'origine : [COM-R17] si PAS (monApportAAffecter:DonneQteReste(bLiquide) > 0) → AjouterApport renvoie Faux
 * - Règle d'origine : [COM-R18] si aucun apport du site d'origine pour le produit → « Il n'y a pas d'apports affectable pour les transferts de ce site. »
 * - Règle d'origine : [COM-R3], [COM-R4], [COM-R5] : contrôles des paramètres lus (procédures du socle).
 */

/** Message d'origine de [COM-R18] (RechercheApportsAffectables, docs/origine/procedures.md l. 602). */
const AUCUN_APPORT_AFFECTABLE = "Il n'y a pas d'apports affectable pour les transferts de ce site.";

/** Messages d'origine des apports (docs/specs/fen_apursv8_modiftransfert.md). */
const MESSAGES_APPORTS: MessageDocumente[] = [
  { nature: 'Contrôle', texte: 'Aucune ligne sélectionnée!', contexte: 'Ajouter des apports · aucun apport affectable coché ; Retirer les apports · aucun apport affecté coché' },
  { nature: 'Contrôle', texte: AUCUN_APPORT_AFFECTABLE, contexte: "Ajouter des apports, Retirer les apports · aucun apport du site d'origine pour le produit du transfert" },
  { nature: 'Contrôle', texte: 'Transfert "[libellé]" du [date] pas totalement affecté', contexte: 'Ajouter des apports, Retirer les apports, Actualiser · apports affectés inférieurs à la quantité transférée' },
  { nature: 'Erreur', texte: 'La famille doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · famille du paramètre vide ou de plus de 50 caractères' },
  { nature: 'Erreur', texte: 'La clé doit être compris entre 0 et 50 caractéres', contexte: 'Ouverture · clé du paramètre vide ou de plus de 50 caractères' },
  { nature: 'Erreur', texte: "Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide", contexte: 'Ouverture · paramètre inconnu des définitions' },
];

const TYPES_MLV: Record<string, string> = { M: 'Marcs', L: 'Lies', V: 'Vins' };

function initiales(nom: string): string {
  return nom
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((mot) => mot[0])
    .join('')
    .toUpperCase();
}

interface Props {
  /**
   * Fermeture quand la page est ouverte par l'Apurement SV8 au-dessus de son écran (Ouvre modal d'Ajuster_Transfert) :
   * l'appelant reprend les transferts modifiés et recalcule ses feux. Sans appelant (route seule), fermer().
   */
  onFermer?: () => void;
}

export default function ApurSv8ModifTransfert({ onFermer }: Readonly<Props> = {}) {
  const alcoolObtenu = useGateway(alcoolObtenuGateway);
  const sitesDistilleries = useGateway(sitesDistilleriesGateway);

  const [lecture, setLecture] = useState<LectureApurementSv8>(LECTURE_VIDE);
  const [transferts, setTransferts] = useState<TransfertApurementSv8[]>([]);
  const [libellesSites, setLibellesSites] = useState<Map<number, string>>(new Map());
  const [restes, setRestes] = useState<RestesApports>({});
  const [transfertChoisi, setTransfertChoisi] = useState<number | null>(null);
  const [liesCoches, setLiesCoches] = useState<number[]>([]);
  const [affectablesCoches, setAffectablesCoches] = useState<number[]>([]);
  const [clesDebloquees, setClesDebloquees] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<'info' | 'erreur'>('info');

  function informer(texte: string) {
    setTon('info');
    setMessage(texte);
  }

  function signalerErreur(texte: string) {
    setTon('erreur');
    setMessage(texte);
  }

  /** Ouverture : valeurs transmises par l'Apurement SV8, sinon lecture de l'apurement (tous les sites). */
  async function charger() {
    try {
      const recu = recevoirApurement();
      const [lue, sites] = await Promise.all([recu ? Promise.resolve(recu.lecture) : alcoolObtenu.lireApurementSv8(0), sitesDistilleries.list()]);
      const affiches = transfertsDeLaLigne(lue.transferts, recu?.transferts ?? null);
      setLecture(lue);
      setTransferts(affiches);
      setRestes(restesInitiaux(lue.apports ?? []));
      setLibellesSites(new Map(sites.map((site) => [site.IDSITES_DISTILLERIES ?? 0, site.LIBELLE ?? ''])));
      // Afficher_Transfert : le premier transfert est affiché à l'ouverture.
      setTransfertChoisi(affiches[0]?.IDAPPORT_TRANSFERT ?? null);
    } catch (cause) {
      signalerErreur((cause as Error).message);
    }
  }

  /** Choix d'un transfert (sélection d'une ligne de Table_tabTransferts → Afficher_Transfert). */
  function choisirTransfert(id: number) {
    setTransfertChoisi(id);
    setLiesCoches([]);
    setAffectablesCoches([]);
    setMessage('');
  }

  useEffect(() => {
    void charger();
  }, []);

  const site = (id: number) => libellesSites.get(id) ?? String(id);
  const choisi = transferts.find((transfert) => transfert.IDAPPORT_TRANSFERT === transfertChoisi);
  const apports = lecture.apports ?? [];
  const apportParId = new Map(apports.map((apport) => [apport.IDAPPORTS, apport]));
  // Table_tabApportsAffectables : tabApportsAffectablesTous du transfert choisi.
  const apportsAffectables = (choisi?.apportsAffectables?.tous ?? []).flatMap((id) => apportParId.get(id) ?? []);
  // Règle d'origine : [COM-R18] aucun apport affectable pour le site d'origine et le produit du transfert
  // → Erreur « Il n'y a pas d'apports affectable pour les transferts de ce site. » (à l'affichage du transfert).
  const aucunAffectable = choisi !== undefined && apportsAffectables.length === 0;
  const liquide = choisi ? estLiquide(choisi.TypeMLV) : true;

  /** Transferts après une modification du transfert choisi : rendus à l'Apurement (DireTransfertModife). */
  function remplacerTransfert(modifie: TransfertApurementSv8, nouveauxRestes: RestesApports) {
    const misAJour = transferts.map((transfert) => (transfert.IDAPPORT_TRANSFERT === modifie.IDAPPORT_TRANSFERT ? modifie : transfert));
    setTransferts(misAJour);
    setRestes(nouveauxRestes);
    setMessage('');
    rendreTransfertsModifies(misAJour);
  }

  /** controles_champs : [DEC-R56] pour chaque transfert dont les apports ne couvrent pas la quantité transférée. */
  const elements = transferts
    .filter((transfert) => !apportsAffectes(transfert))
    .map((transfert) => ({
      cle: String(transfert.IDAPPORT_TRANSFERT),
      niveau: 2,
      message: `Transfert "${transfert.LIBELLE ?? ''}" du ${formatDate(transfert.DATE_MVT)} pas totalement affecté`,
      deblocable: true,
      debloquee: clesDebloquees.includes(String(transfert.IDAPPORT_TRANSFERT)),
    }));
  const couleur = couleurFeu(elements);

  function basculer(liste: number[], id: number): number[] {
    return liste.includes(id) ? liste.filter((autre) => autre !== id) : [...liste, id];
  }

  /** Ajouter des apports (AjouterSelection). */
  function ajouterDesApports() {
    // Règle d'origine : [DEC-R55] si TableSelect(Table_tabApportsAffectables) <= 0 → « Aucune ligne sélectionnée! »
    if (affectablesCoches.length === 0) {
      informer('Aucune ligne sélectionnée!');
      return;
    }
    if (!choisi) return;
    // monTransfertEnCours:AjouterApport pour chaque apport coché ([COM-R15], [COM-R16], [COM-R17] : apport ignoré),
    // puis Afficher_Transfert : les feux [DEC-R56] se recalculent depuis l'état.
    const resultat = ajouterApports(choisi, affectablesCoches, apports, restes);
    setAffectablesCoches([]);
    remplacerTransfert(resultat.transfert, resultat.restes);
  }

  /** Retirer les apports (RetirerSelection). */
  function retirerLesApports() {
    // Règle d'origine : [DEC-R57] si TableSelect(Table_tabApportsLies) <= 0 → « Aucune ligne sélectionnée! »
    if (liesCoches.length === 0) {
      informer('Aucune ligne sélectionnée!');
      return;
    }
    if (!choisi) return;
    // monTransfertEnCours:RetirerApport pour chaque ligne cochée, puis DireTransfertModife (retour à l'Apurement)
    // et Afficher_Transfert : les feux [DEC-R56] se recalculent depuis l'état ; les clés débloquées sont gardées
    // (Purger_Elements(faux)).
    const resultat = retirerApports(choisi, liesCoches, restes);
    setLiesCoches([]);
    remplacerTransfert(resultat.transfert, resultat.restes);
  }

  /** Détail : Détail des messages reçoit les éléments du feu ; il rend les clés débloquées. */
  function detail() {
    ouvrir('detail-des-messages', { gestionFeux: { elements, clesDebloquees }, bValiderAnnule: false, sTitreFenetre: 'Modification des transferts' }, (resultat) => {
      const retour = resultat as { gestionFeux?: { clesDebloquees?: string[] } } | undefined;
      if (retour?.gestionFeux?.clesDebloquees) setClesDebloquees(retour.gestionFeux.clesDebloquees);
    });
  }

  /** Actualiser (Actualiser_Feux → controles_champs) : les feux se recalculent à chaque affichage. */
  function actualiser() {
    setMessage('');
  }

  /** Déverrouiller (Debloquer_TousFeuxRouge) : les éléments [DEC-R56] sont déblocables. */
  function deverrouiller() {
    setClesDebloquees(elements.map((element) => element.cle));
  }

  /** Valider (RAD_VALIDE) : procédure vide à l'origine (l. 118). */
  function valider() {
    // RAD_VALIDE ne contient aucun traitement.
  }

  return (
    <div data-page="apur-sv8-modif-transfert">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/apurement-sv8">Apurement SV8</a>
        <span aria-current="page">Modification des transferts</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Modification des transferts</h1>
          <p className="page-subtitle">Apurement SV8 · transferts d'apports entre sites et apports affectés à chacun.</p>
        </div>
      </div>
      <Pile data-page="apur-sv8-modif-transfert">
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier des transferts</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            {couleur === 'rouge' ? (
              <Badge ton="danger"><span className="dot"></span>Erreur bloquante</Badge>
            ) : (
              <Badge>Pas d'erreur bloquante</Badge>
            )}
            <Badge>Pas d'alerte</Badge>
            {couleur === 'rouge' ? (
              <Badge>Non validé</Badge>
            ) : (
              <Badge ton="succes"><span className="dot"></span>Conforme</Badge>
            )}
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles" onClick={(event) => { event.preventDefault(); detail(); }}>
              <Icone nom="info" />
              Détail
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions">
              <a className="btn" href="#/apur-sv8-modif-transfert" aria-describedby="t-controles" onClick={(event) => { event.preventDefault(); deverrouiller(); }}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
          {elements.map((element) => (
            <Avis key={element.cle} ton="alerte">
              <Icone nom="alert" />
              <div>
                <strong>À vérifier</strong>
                {element.message}
              </div>
            </Avis>
          ))}
        </Carte>

        <Carte aria-labelledby="t-transferts">
          <CarteEnTete>
            <CarteTitre id="t-transferts">Transferts</CarteTitre>
            <Badge>{`${transferts.length} transferts`}</Badge>
          </CarteEnTete>
          <Aide>Choisissez un transfert : ses apports affectés et les apports encore affectables s'affichent dessous. Selon le produit, le poids (marcs) ou le volume (vins, lies) est renseigné.</Aide>
          <ZoneTableau>
            <Tableau>
              <caption>Transferts d'apports entre sites</caption>
              <thead>
                <tr>
                  <th scope="col"><span>Libellé</span><br /><small>N° de transfert</small></th>
                  <th scope="col">Date</th>
                  <th scope="col"><span>Origine</span><br /><small>Dest.</small></th>
                  <th scope="col">Produit</th>
                  <th scope="col" className="table__num">Poids</th>
                  <th scope="col" className="table__num">Volume</th>
                </tr>
              </thead>
              <tbody>
                {transferts.map((transfert) => (
                  <tr
                    key={transfert.IDAPPORT_TRANSFERT}
                    className={transfert.IDAPPORT_TRANSFERT === transfertChoisi ? 'is-selected' : undefined}
                    aria-selected={transfert.IDAPPORT_TRANSFERT === transfertChoisi}
                    onClick={() => {
                      if (transfert.IDAPPORT_TRANSFERT !== transfertChoisi) choisirTransfert(transfert.IDAPPORT_TRANSFERT);
                    }}
                  >
                    <td>
                      <CelluleTitre>
                        <Choix
                          name="transfert-choisi"
                          aria-label={`Choisir le transfert ${transfert.IDAPPORT_TRANSFERT}`}
                          checked={transfert.IDAPPORT_TRANSFERT === transfertChoisi}
                          onChange={() => choisirTransfert(transfert.IDAPPORT_TRANSFERT)}
                        />
                        <Icone nom="transfer" />
                        <span><strong>{transfert.LIBELLE ?? ''}</strong><br /><small className="muted">{transfert.IDAPPORT_TRANSFERT}</small></span>
                      </CelluleTitre>
                    </td>
                    <td>{formatDate(transfert.DATE_MVT)}</td>
                    <td><span>{site(transfert.IDSITES_DISTILLERIES_ORIGINE)}</span><br /><small className="muted">{site(transfert.IDSITES_DISTILLERIES_DESTINATION)}</small></td>
                    <td>{TYPES_MLV[transfert.TypeMLV] ?? transfert.TypeMLV}</td>
                    <td className="table__num">{formatNombre(transfert.POIDSNET)}</td>
                    <td className="table__num">{formatNombre(transfert.VOLUME, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </Carte>

        <Carte id="apports-lies" aria-labelledby="t-lies">
          <CarteEnTete>
            <CarteTitre id="t-lies">Apports affectés au transfert</CarteTitre>
            <Espace />
            <Bouton taille="petit" aria-describedby="t-lies" onClick={retirerLesApports}>
              <Icone nom="up" />
              Retirer les apports
            </Bouton>
          </CarteEnTete>
          {/* LIB_DegreCible (Afficher_Transfert) : monTransfertEnCours:DonneDegreCible(). */}
          {choisi ? <Aide>{`Degré du site de destination :${formatNombre(choisi.degreCible, 2)}`}</Aide> : null}
          <ZoneTableau>
            <Tableau>
              <caption>Apports affectés au transfert choisi</caption>
              <thead>
                <tr>
                  <th scope="col">Choix</th>
                  <th scope="col"><span>N° Apport</span><br /><small>N° de répartition</small></th>
                  <th scope="col">Date</th>
                  <th scope="col"><span>Nom</span><br /><small>Code</small></th>
                  <th scope="col" className="table__num">Affecté<br /><small>Pds affecté · Vol. affecté</small></th>
                  <th scope="col" className="table__num">Apport<br /><small>Pds apport · Vol. apport</small></th>
                  <th scope="col" className="table__num">D°</th>
                </tr>
              </thead>
              <tbody>
                {(choisi?.apportsLies ?? []).map((lie) => {
                  // monApport : l'apport de tabApportsGlobal ; à défaut, l'apporteur des apporteurs de la lecture.
                  const apport = apportParId.get(lie.IDAPPORTS);
                  const apporteur = apport?.apporteur ?? apporteurDeLApport(lecture.apporteurs, lie.IDAPPORTS);
                  const id = lie.IDAPPORT_TRANSFERT_REPARTITION ?? lie.IDAPPORTS;
                  const numero = apport?.NUM_APPORT ?? String(lie.IDAPPORTS);
                  return (
                    <tr key={id} className={liesCoches.includes(id) ? 'is-selected' : undefined}>
                      <td><Case aria-label={`Choisir l'apport ${numero}`} checked={liesCoches.includes(id)} onChange={() => setLiesCoches((liste) => basculer(liste, id))} /></td>
                      <td><strong>{numero}</strong><br /><small className="muted">{lie.IDAPPORT_TRANSFERT_REPARTITION ?? ''}</small></td>
                      <td>{formatDate(apport?.DATE)}</td>
                      <td><CelluleTitre><Avatar>{initiales(apporteur?.RAISON_SOCIALE ?? '')}</Avatar><span><strong>{apporteur?.RAISON_SOCIALE ?? ''}</strong><br /><small className="muted">{apporteur?.CODE_APPORTEUR ?? ''}</small></span></CelluleTitre></td>
                      <td className="table__num"><span>{formatNombre(lie.POIDSNET)}</span><br /><strong>{formatNombre(lie.VOLUME, 2)}</strong></td>
                      <td className="table__num"><span className="muted">{formatNombre(apport?.POIDSNET)}</span><br /><span>{formatNombre(apport?.VOLUME, 2)}</span></td>
                      <td className="table__num">{formatNombre(apport?.DEGRE, 2)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </Tableau>
          </ZoneTableau>
        </Carte>

        <Carte id="apports-affectables" aria-labelledby="t-affectables">
          <CarteEnTete>
            <CarteTitre id="t-affectables">Apports affectables</CarteTitre>
            <Espace />
            <Bouton taille="petit" aria-describedby="t-affectables" onClick={ajouterDesApports}>
              <Icone nom="plus" />
              Ajouter des apports
            </Bouton>
          </CarteEnTete>
          <Aide>Cochez les apports à affecter au transfert choisi, puis « Ajouter des apports ». Le reste est la part de l'apport non encore affectée.</Aide>
          <ZoneTableau>
            <Tableau>
              <caption>Apports du site d'origine encore affectables au transfert</caption>
              <thead>
                <tr>
                  <th scope="col">Choix</th>
                  <th scope="col"><span>N° Apport</span><br /><small>N° interne</small></th>
                  <th scope="col">Date</th>
                  <th scope="col"><span>Nom</span><br /><small>Code</small></th>
                  <th scope="col" className="table__num">Apport<br /><small>Pds apport · Vol. apport</small></th>
                  <th scope="col" className="table__num">D°</th>
                  <th scope="col" className="table__num">Reste<br /><small>Poids · Volume</small></th>
                </tr>
              </thead>
              <tbody>
                {apportsAffectables.map((apport) => {
                  const numero = apport.NUM_APPORT ?? String(apport.IDAPPORTS);
                  const reste = restes[apport.IDAPPORTS] ?? 0;
                  const coche = affectablesCoches.includes(apport.IDAPPORTS);
                  return (
                    <tr key={apport.IDAPPORTS} className={coche ? 'is-selected' : undefined}>
                      {/* Ligne grisée à l'origine quand le reste vaut 0 : la case est désactivée. */}
                      <td><Case aria-label={`Choisir l'apport ${numero}`} checked={coche} disabled={reste === 0} onChange={() => setAffectablesCoches((liste) => basculer(liste, apport.IDAPPORTS))} /></td>
                      <td><strong>{numero}</strong><br /><small className="muted">{apport.IDAPPORTS}</small></td>
                      <td>{formatDate(apport.DATE)}</td>
                      <td><CelluleTitre><Avatar>{initiales(apport.apporteur?.RAISON_SOCIALE ?? '')}</Avatar><span><strong>{apport.apporteur?.RAISON_SOCIALE ?? ''}</strong><br /><small className="muted">{apport.apporteur?.CODE_APPORTEUR ?? ''}</small></span></CelluleTitre></td>
                      <td className="table__num"><span className="muted">{formatNombre(apport.POIDSNET)}</span><br /><span>{formatNombre(apport.VOLUME, 2)}</span></td>
                      <td className="table__num">{formatNombre(apport.DEGRE, 2)}</td>
                      {/* nPdsReste (marcs) ou rVolReste (liquides) : DonneQteReste(bLiquide). */}
                      <td className="table__num"><span className="muted">{liquide ? '' : formatNombre(reste)}</span><br /><strong>{liquide ? formatNombre(reste, 2) : ''}</strong></td>
                    </tr>
                  );
                })}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <Message texte={aucunAffectable ? AUCUN_APPORT_AFFECTABLE : ''} ton="erreur" />
          <MessagesEcran titre="Messages des apports" messages={MESSAGES_APPORTS} />
        </Carte>
      </Pile>

      <Message texte={message} ton={ton} />

      <CartePied>
        <Espace />
        <Bouton variante="principal" onClick={valider}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={() => (onFermer ? onFermer() : fermer())}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>
    </div>
  );
}
