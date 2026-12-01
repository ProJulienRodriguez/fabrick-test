// Écran construit sur sa maquette (docs/maquettes/fen_ajustementobtenu_sv8.html) : mêmes blocs et classes, branché.
import { useEffect, useState } from 'react';
import { alcoolObtenuGateway, type ApporteurApurementSv8, type LectureApurementSv8 } from '../../../entities/alcool-obtenu';
import {
  Aide,
  Avis,
  Badge,
  Bouton,
  Carte,
  CarteEnTete,
  CartePied,
  CarteSousTitre,
  CarteTitre,
  Case,
  Champ,
  Espace,
  FilAriane,
  GrilleFormulaire,
  Grille,
  Icone,
  Libelle,
  Ligne,
  Liste,
  MenuDeroulant,
  Montant,
  Pile,
  Saisie,
  Tableau,
  ZoneTableau,
} from '../../../shared/ds';
import { useGateway } from '../../../shared/di';
import { fermer, ouvrir } from '../../../shared/router';
import { Message, MessagesEcran, QuestionOuiNon, formatNombre, type MessageDocumente } from '../../../shared/ui';
import { LECTURE_VIDE, calculerTotaux, controlerAjustement, couleurFeu, recevoirApurement, repartirApporteurs, type DetailAjustement } from '../model/apurement';

/**
 * Ajustement de l'alcool obtenu (page `#/ajustement-obtenu`, lot L10), fenêtre d'origine sur le modèle
 * Modele_Traitement_Mere (docs/origine/fen_ajustementobtenu_sv8.md, docs/specs/fen_ajustementobtenu_sv8.md).
 *
 * À l'origine, la fenêtre reçoit l'objet d'apurement et les deux apporteurs (MaFenêtre(monApurementRecu,
 * nIdApporteurNonApure, nIdApporteurApure), l. 19) : l'Apurement SV8 transmet ici sa lecture et l'apporteur choisi ;
 * ouverte par sa route seule, la page relit l'apurement (GET /alcool_obtenu/apurement-sv8).
 * Listes (Charge_Donnees), totaux (CalculerTotaux) et contrôle (Controler) : model/apurement.ts, d'après l'origine.
 *
 * À reprendre :
 * - Détail par site d'apport (RemplirDetail → clAjustementObtenuDetail:CalculerValeurs : rDispo, rAffectable, puissance
 *   et obtenu par site) : CalculerValeurs n'est pas dans l'espace et la lecture ne porte pas ces valeurs ; le tableau
 *   reste vide, donc [COM-R26], [COM-R27] ne se déclenchent pas et [COM-R32] signale qu'aucune valeur n'est saisie.
 * - monAjustement:ValiderAjustement (Valider_Ajustement de chaque détail) et son retour à l'Apurement SV8, qui
 *   l'enregistre (Enreg_AjustementSV8) : aucune opération serveur (CONTRAT-LOT.md).
 * - Recherche par code (Positionne_Code) dans les listes.
 *
 * Règles d'origine (monAjustement:Controler, docs/origine/procedures.md l. 383-442) :
 * - Règle d'origine : [COM-R23] si monApporteurApure = Null → « Il faut sélectionner un apporteur qui apure »
 * - Règle d'origine : [COM-R24] si monApporteurnonApure = Null → « Il faut sélectionner un apporteur qui n'apure pas »
 * - Règle d'origine : [COM-R25] si monApporteurApure:m_IDAPPORTEURS = monApporteurNonApure:m_IDAPPORTEURS → « L'apporteur receveur est le même que l'apporteur donneur »
 * - Règle d'origine : [COM-R26] si mAtransferer > mAffectable → « [sLibLigne] : Valeur à transférer supérieure à l'affectable »
 * - Règle d'origine : [COM-R27] si mAtransferer > mDispo → « [sLibLigne] : Valeur à transférer supérieure à l'attribuable »
 * - Règle d'origine : [COM-R28] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rALCP_total → « L'alcool obtenu serait supérieur à l'alcool puissance ! »
 * - Règle d'origine : [COM-R29] si :monApporteurApure:rALCObtenu_total - :rTransfereTotal < :monApporteurApure:rSV8 → « L'apporteur qui apure n'apurerait plus ! »
 * - Règle d'origine : [COM-R30] si :monApporteurNonApure:rALCObtenu_total + :rTransfereTotal >= :monApporteurNonApure:rSV8 → « L'apporteur pourra apurer ! »
 * - Règle d'origine : [COM-R31] si PAS (… >= :monApporteurNonApure:rSV8) → « L'apporteur n'apurera pas ! »
 * - Règle d'origine : [COM-R32] si PAS bSaisie → « Aucune valeur n'a été saisie! »
 */

/** Messages d'origine des contrôles de l'ajustement (docs/specs/fen_ajustementobtenu_sv8.md). */
const MESSAGES_AJUSTEMENT: MessageDocumente[] = [
  { nature: 'Question', texte: "Valider l'ajustement saisi ?", contexte: "Valider · posée avant l'enregistrement" },
  { nature: 'Contrôle', texte: 'Il faut sélectionner un apporteur qui apure', contexte: 'Détail, Actualiser, Déverrouiller · aucun apporteur qui apure choisi' },
  { nature: 'Contrôle', texte: "Il faut sélectionner un apporteur qui n'apure pas", contexte: "Détail, Actualiser, Déverrouiller · aucun apporteur qui n'apure pas choisi" },
  { nature: 'Contrôle', texte: "L'apporteur receveur est le même que l'apporteur donneur", contexte: 'Détail, Actualiser, Déverrouiller · le même apporteur des deux côtés' },
  { nature: 'Contrôle', texte: "[sLibLigne] : Valeur à transférer supérieure à l'affectable", contexte: '« À transférer » plus grand que « Affectable »' },
  { nature: 'Contrôle', texte: "[sLibLigne] : Valeur à transférer supérieure à l'attribuable", contexte: '« À transférer » plus grand que « Attribuable »' },
  { nature: 'Contrôle', texte: "Aucune valeur n'a été saisie!", contexte: 'aucune valeur à transférer saisie' },
  { nature: 'Erreur', texte: "L'alcool obtenu serait supérieur à l'alcool puissance !", contexte: 'obtenu du receveur plus le total transféré au moins égal à son alcool puissance total' },
  { nature: 'Erreur', texte: "L'apporteur qui apure n'apurerait plus !", contexte: 'obtenu du donneur moins le total transféré inférieur à sa SV8' },
  { nature: 'Information', texte: "L'apporteur pourra apurer !", contexte: 'obtenu du receveur plus le total transféré au moins égal à sa SV8' },
  { nature: 'Information', texte: "L'apporteur n'apurera pas !", contexte: 'obtenu du receveur plus le total transféré inférieur à sa SV8' },
];

function libelleApporteur(apporteur: ApporteurApurementSv8): string {
  return `${apporteur.CODE_APPORTEUR} · ${apporteur.RAISON_SOCIALE}`;
}

function texteSigne(valeur: number): string {
  return `${valeur > 0 ? '+ ' : ''}${formatNombre(valeur, 2)}`;
}

/** Tableau alcool puissance / obtenu par type d'un apporteur (GP_Apure / GP_NonApure). */
function TableauApporteur({ apporteur, legende, testids: _testids }: Readonly<{ apporteur: ApporteurApurementSv8 | null; legende: string; testids: Record<'pL' | 'oL' | 'pM' | 'oM' | 'pV' | 'oV' | 'pT' | 'oT', string> }>) {
  return (
    <ZoneTableau>
      <Tableau>
        <caption>{legende}</caption>
        <thead>
          <tr>
            <th scope="col">Type</th>
            <th scope="col" className="table__num">Alcool puissance</th>
            <th scope="col" className="table__num">Alcool obtenu</th>
          </tr>
        </thead>
        <tbody>
          <tr><th scope="row">Lies</th><td className="table__num">{formatNombre(apporteur?.rALCP_L, 2)}</td><td className="table__num">{formatNombre(apporteur?.rALCObtenu_L, 2)}</td></tr>
          <tr><th scope="row">Marcs</th><td className="table__num">{formatNombre(apporteur?.rALCP_M, 2)}</td><td className="table__num">{formatNombre(apporteur?.rALCObtenu_M, 2)}</td></tr>
          <tr><th scope="row">Vins</th><td className="table__num">{formatNombre(apporteur?.rALCP_V, 2)}</td><td className="table__num">{formatNombre(apporteur?.rALCObtenu_V, 2)}</td></tr>
        </tbody>
        <tfoot>
          <tr><th scope="row">Alcool total</th><td className="table__num"><strong>{formatNombre(apporteur?.rALCP_total, 2)}</strong></td><td className="table__num"><strong>{formatNombre(apporteur?.rALCObtenu_total, 2)}</strong></td></tr>
        </tfoot>
      </Tableau>
    </ZoneTableau>
  );
}

export default function AjustementObtenu() {
  const alcoolObtenu = useGateway(alcoolObtenuGateway);

  const [lecture, setLecture] = useState<LectureApurementSv8>(LECTURE_VIDE);
  const [idApure, setIdApure] = useState('');
  const [idNonApure, setIdNonApure] = useState('');
  const [rechercheApure, setRechercheApure] = useState('');
  const [rechercheNonApure, setRechercheNonApure] = useState('');
  const [tous, setTous] = useState(false);
  // À reprendre : détail par site (RemplirDetail / CalculerValeurs), voir l'en-tête.
  const [detail] = useState<DetailAjustement[]>([]);
  const [clesDebloquees, setClesDebloquees] = useState<string[]>([]);
  const [question, setQuestion] = useState(false);
  const [message, setMessage] = useState('');

  /** Ouverture (Charge_Donnees) : objet transmis par l'Apurement SV8, sinon lecture de l'apurement. */
  async function charger() {
    try {
      const recu = recevoirApurement();
      setLecture(recu ? recu.lecture : await alcoolObtenu.lireApurementSv8(0));
      if (recu?.apporteurs) {
        setIdApure(recu.apporteurs.idApure ? String(recu.apporteurs.idApure) : '');
        setIdNonApure(recu.apporteurs.idNonApure ? String(recu.apporteurs.idNonApure) : '');
      }
    } catch (cause) {
      setMessage((cause as Error).message);
    }
  }

  useEffect(() => {
    void charger();
  }, []);

  const listes = repartirApporteurs(lecture.apporteurs, tous);
  const apure = lecture.apporteurs.find((apporteur) => String(apporteur.IDAPPORTEURS) === idApure) ?? null;
  const nonApure = lecture.apporteurs.find((apporteur) => String(apporteur.IDAPPORTEURS) === idNonApure) ?? null;
  const totaux = calculerTotaux(apure, nonApure, detail);
  const elements = controlerAjustement(apure, nonApure, detail).map((element) => ({ ...element, debloquee: element.deblocable && clesDebloquees.includes(element.cle) }));
  const couleur = couleurFeu(elements);
  const compteRendu = elements.find((element) => element.cle === 'Apurement');

  /** Détail : Détail des messages reçoit les éléments du feu ; il rend les clés débloquées. */
  function detailFeux() {
    ouvrir('detail-des-messages', { gestionFeux: { elements, clesDebloquees }, bValiderAnnule: false, sTitreFenetre: 'Ajustement obtenu' }, (resultat) => {
      const retour = resultat as { gestionFeux?: { clesDebloquees?: string[] } } | undefined;
      if (retour?.gestionFeux?.clesDebloquees) setClesDebloquees(retour.gestionFeux.clesDebloquees);
    });
  }

  /** Actualiser (Actualiser_Feux → controles_champs) : le contrôle se recalcule à chaque affichage. */
  function actualiser() {
    setMessage('');
  }

  /** Déverrouiller (Debloquer_TousFeuxRouge) : lève les éléments déblocables. */
  function deverrouiller() {
    setClesDebloquees(elements.filter((element) => element.deblocable).map((element) => element.cle));
  }

  /** Valider (RAD_VALIDE) : question puis ValiderAjustement et fermeture avec Vrai. */
  function valider() {
    // Règle d'origine : [DEC-R64] si ouinon("Valider l'ajustement saisi ?") <> Oui → RETOUR
    setQuestion(true);
  }

  function confirmerValidation() {
    setQuestion(false);
    // À reprendre : monAjustement:ValiderAjustement() et son retour à l'Apurement SV8 (voir l'en-tête).
    fermer(true);
  }

  return (
    <div data-page="ajustement-obtenu">
      <FilAriane aria-label="Fil d'Ariane">
        <a href="#/ecran-principal">Accueil</a>
        <a href="#/apurement-sv8">Apurement SV8</a>
        <span aria-current="page">Ajustement obtenu</span>
      </FilAriane>
      <div className="page-header">
        <div>
          <h1 className="page-title">Ajustement de l'alcool obtenu</h1>
          <p className="page-subtitle">Apurement SV8 · transférer de l'alcool obtenu d'un apporteur qui apure vers un apporteur qui n'apure pas.</p>
        </div>
      </div>
      <Pile data-page="ajustement-obtenu">
        <Carte id="etat-controles" aria-labelledby="t-controles">
          <CarteEnTete>
            <CarteTitre id="t-controles">État des contrôles</CarteTitre>
            <CarteSousTitre>Feux des règles métier de l'ajustement</CarteSousTitre>
          </CarteEnTete>
          <Ligne>
            {couleur === 'rouge' ? <Badge ton="danger"><span className="dot"></span>Erreur bloquante</Badge> : <Badge>Pas d'erreur bloquante</Badge>}
            {couleur === 'orange' ? <Badge ton="alerte"><span className="dot"></span>Alerte à vérifier</Badge> : <Badge>Pas d'alerte</Badge>}
            {couleur === 'vert' ? <Badge ton="succes"><span className="dot"></span>Conforme</Badge> : <Badge>Non validé</Badge>}
            <Espace />
            <a className="btn btn--ghost btn--small" href="#/detail-des-messages" aria-describedby="t-controles" onClick={(event) => { event.preventDefault(); detailFeux(); }}>
              <Icone nom="info" />
              Détail
            </a>
            <Bouton variante="fantome" taille="petit" aria-describedby="t-controles" onClick={actualiser}>
              <Icone nom="refresh" />
              Actualiser
            </Bouton>
            <MenuDeroulant libelle="Plus d'actions">
              <a className="btn" href="#/ajustement-obtenu" aria-describedby="t-controles" onClick={(event) => { event.preventDefault(); deverrouiller(); }}>
                <Icone nom="lock" />
                Déverrouiller les erreurs bloquantes
              </a>
            </MenuDeroulant>
          </Ligne>
          {compteRendu && (
            <Avis ton={compteRendu.niveau === 0 ? 'succes' : 'alerte'} role="status">
              <Icone nom={compteRendu.niveau === 0 ? 'check' : 'alert'} />
              <div>
                <strong>Contrôle de l'ajustement</strong>
                {compteRendu.message}
              </div>
            </Avis>
          )}
        </Carte>

        <Aide>Les champs marqués * sont obligatoires. Les quantités sont en hl d'alcool pur (hl AP).</Aide>

        <Grille colonnes={2}>
          <Carte aria-labelledby="t-donneur">
            <CarteEnTete>
              <CarteTitre id="t-donneur">Apporteur qui apure</CarteTitre>
              <Badge ton="info">Donneur</Badge>
            </CarteEnTete>
            <GrilleFormulaire>
              <Champ>
                <Libelle htmlFor="mc-apure-recherche">Rechercher l'apporteur qui apure</Libelle>
                {/* À reprendre : Positionne_Code (recherche par code dans la liste). */}
                <Saisie id="mc-apure-recherche" type="search" aria-describedby="mc-apure-aide" value={rechercheApure} onChange={(event) => setRechercheApure(event.target.value)} />
                <Aide id="mc-apure-aide">Nom ou code apporteur.</Aide>
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="mc-apure-choix">Apporteur qui apure</Libelle>
                <Liste id="mc-apure-choix" aria-required="true" value={idApure} onChange={(event) => setIdApure(event.target.value)}>
                  <option value="">—</option>
                  {listes.apure.map((apporteur) => (
                    <option key={apporteur.IDAPPORTEURS} value={String(apporteur.IDAPPORTEURS)}>{libelleApporteur(apporteur)}</option>
                  ))}
                </Liste>
              </Champ>
              <Champ>
                <Libelle htmlFor="sv8-apure">SV8</Libelle>
                <Saisie id="sv8-apure" inputMode="decimal" readOnly aria-describedby="unite-hlap" value={formatNombre(apure?.rSV8, 2)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="utilisable-apure">Utilisable</Libelle>
                <Saisie id="utilisable-apure" inputMode="decimal" readOnly aria-describedby="utilisable-aide" value={formatNombre(apure?.rDiffObtenu_SV8, 2)} />
                <Aide id="utilisable-aide">Alcool obtenu moins SV8, en hl AP.</Aide>
              </Champ>
            </GrilleFormulaire>
            <TableauApporteur
              apporteur={apure}
              legende="Alcool puissance et alcool obtenu de l'apporteur qui apure, par type"
              testids={{ pL: 'rALCP_LApu', oL: 'rALCObtenu_LApu', pM: 'rALCP_MApu', oM: 'rALCObtenu_MApu', pV: 'rALCP_VApu', oV: 'rALCObtenu_VApu', pT: 'rALCP_totalApu', oT: 'rALCObtenu_totalApu' }}
            />
          </Carte>

          <Carte aria-labelledby="t-receveur">
            <CarteEnTete>
              <CarteTitre id="t-receveur">Apporteur qui n'apure pas</CarteTitre>
              <Badge ton="alerte">Receveur</Badge>
            </CarteEnTete>
            <GrilleFormulaire>
              <Champ>
                <Libelle htmlFor="mc-nonapure-recherche">Rechercher l'apporteur qui n'apure pas</Libelle>
                <Saisie id="mc-nonapure-recherche" type="search" aria-describedby="mc-nonapure-aide" value={rechercheNonApure} onChange={(event) => setRechercheNonApure(event.target.value)} />
                <Aide id="mc-nonapure-aide">Nom ou code apporteur.</Aide>
              </Champ>
              <Champ>
                <Libelle obligatoire htmlFor="mc-nonapure-choix">Apporteur qui n'apure pas</Libelle>
                <Liste id="mc-nonapure-choix" aria-required="true" value={idNonApure} onChange={(event) => setIdNonApure(event.target.value)}>
                  <option value="">—</option>
                  {listes.nonApure.map((apporteur) => (
                    <option key={apporteur.IDAPPORTEURS} value={String(apporteur.IDAPPORTEURS)}>{libelleApporteur(apporteur)}</option>
                  ))}
                </Liste>
              </Champ>
              <Champ>
                <Libelle htmlFor="sv8-nonapure">SV8</Libelle>
                <Saisie id="sv8-nonapure" inputMode="decimal" readOnly aria-describedby="unite-hlap" value={formatNombre(nonApure?.rSV8, 2)} />
              </Champ>
              <Champ>
                <Libelle htmlFor="manquant-nonapure">Manquant</Libelle>
                <Saisie id="manquant-nonapure" inputMode="decimal" readOnly aria-describedby="manquant-aide" value={formatNombre(nonApure?.rDiffObtenu_SV8, 2)} />
                <Aide id="manquant-aide">Alcool obtenu moins SV8, en hl AP.</Aide>
              </Champ>
            </GrilleFormulaire>
            <TableauApporteur
              apporteur={nonApure}
              legende="Alcool puissance et alcool obtenu de l'apporteur qui n'apure pas, par type"
              testids={{ pL: 'SAI_ALCP_LnonAp', oL: 'rALCObtenu_LNonApp', pM: 'SAI_ALCP_MnonAp', oM: 'rALCObtenu_MNonApp', pV: 'SAI_ALCP_VnonAp', oV: 'rALCObtenu_VNonApp', pT: 'SAI_ALCP_totalnonAp', oT: 'rALCObtenu_totalNonApp' }}
            />
          </Carte>
        </Grille>
        <Aide id="unite-hlap">En hl d'alcool pur (hl AP).</Aide>

        <Carte id="detail-transfert" aria-labelledby="t-detail">
          <CarteEnTete>
            <CarteTitre id="t-detail">Alcool à transférer par site d'apport</CarteTitre>
            <Espace />
            <Libelle className="check" htmlFor="int-tous">
              <Case id="int-tous" className="switch" checked={tous} onChange={(event) => setTous(event.target.checked)} /> Tous
            </Libelle>
          </CarteEnTete>
          <Aide>Saisissez dans « À transférer » l'alcool obtenu cédé par l'apporteur qui apure, ligne par ligne ; la valeur ne dépasse ni l'attribuable ni l'affectable. Puis « Actualiser » pour relire les feux.</Aide>
          <ZoneTableau>
            <Tableau>
              <caption>Détail de l'ajustement par site d'apport et par type (M : marcs, L : lies, V : vins), en hl AP</caption>
              <thead>
                <tr>
                  <th scope="col"><span>Site d'apport</span><br /><small>M/ L /V</small></th>
                  <th scope="col" className="table__num">N'apure pas<br /><small>Puissance · Obtenu</small></th>
                  <th scope="col" className="table__num">Apure<br /><small>Puissance · Obtenu</small></th>
                  <th scope="col" className="table__num">Attribuable</th>
                  <th scope="col" className="table__num">Affectable</th>
                  <th scope="col" className="table__num">À transférer</th>
                </tr>
              </thead>
              {/* À reprendre : lignes de RemplirDetail / CalculerValeurs (voir l'en-tête). */}
              <tbody>
                {detail.map((ligne) => (
                  <tr key={ligne.cle}>
                    <td>{ligne.libelle}</td>
                    <td className="table__num"></td>
                    <td className="table__num"></td>
                    <td className="table__num">{formatNombre(ligne.rDispo, 2)}</td>
                    <td className="table__num">{formatNombre(ligne.rAffectable, 2)}</td>
                    <td className="table__num">{formatNombre(ligne.rAtransferer, 2)}</td>
                  </tr>
                ))}
              </tbody>
            </Tableau>
          </ZoneTableau>
          <MessagesEcran titre="Messages des contrôles de l'ajustement" messages={MESSAGES_AJUSTEMENT} />
        </Carte>
      </Pile>

      <Message texte={message} ton="erreur" />

      <CartePied>
        <span className="muted">Utilisable en cours</span>
        <Montant>{`${texteSigne(totaux.rUtilisableEnCours)} hl AP`}</Montant>
        <span className="muted">Manquant en cours</span>
        <Montant>{`${texteSigne(totaux.rManquantEnCours)} hl AP`}</Montant>
        <Espace />
        <Bouton variante="principal" onClick={valider}>
          <Icone nom="check" />
          Valider
        </Bouton>
        <Bouton onClick={() => fermer()}>
          <Icone nom="x" />
          Fermer
        </Bouton>
      </CartePied>

      {question && <QuestionOuiNon question="Valider l'ajustement saisi ?" onOui={confirmerValidation} onNon={() => setQuestion(false)} />}
    </div>
  );
}
