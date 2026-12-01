import { useState } from 'react';
import { EnTetePage, FilArianePage, Message, SoclePage, formatNombre } from '../../../shared/ui';
import { Badge, Bouton, Carte, CarteEnTete, CarteTitre, Icone, Tableau, Vide, ZoneTableau } from '../../../shared/ds';
import { etatBoutons, libelleStatut, type EtapeCircuit } from '../model/circuit-doc';

/**
 * Écran d'origine « Circuit du document » (fenêtre interne affichée dans la fiche d'un objet), lot L0 — Socle.
 * Écran sans prototype ni maquette : présentation des autres écrans du lot (fil d'Ariane, en-tête, carte,
 * tableau, socle d'actions).
 *
 * Reporté (DEC-19, jalon J9) : gestion documentaire (déclaration dans web/A-REPRENDRE.md demandée dans le
 * rapport du lot : ce fichier est hors des dossiers du lot).
 * Décision de l'équipe (DECISIONS.md, « Question EQ-BACK », option (b) provisoire) : la gestion documentaire
 * (tables des étapes du circuit, des documents, des objets et des autorisations du circuit) relève d'un lot
 * et d'un module dédiés au jalon J9, consommés par les écrans hôtes via le port d'une entité front ; d'ici là,
 * l'onglet du circuit reste affiché, sans appel d'API ni écriture (rien n'est simulé dans le navigateur).
 * Numéro du lot dédié : L21 (hypothèse du référent, premier numéro libre, à valider par le plan de la fabrique).
 * Les tables ne sont pas au schéma : les routes du circuit décrites dans `CONTRAT-LOT.md` répondent 501, et
 * aucune entité front ne les porte encore (hors des dossiers de ce lot).
 * De plus, l'écran reçoit à l'origine sa table, son numéro d'enregistrement et son texte d'objet de la fiche
 * qui l'héberge (procédure d'initialisation), et la fiche d'étape qu'ouvrent « Nouveau » et « Modifier... »
 * n'est ni dans le lot ni dans les dialogues.
 */
export default function TabCircuitDoc() {
  // Origine : chargement des étapes de l'objet, triées par numéro ; sans objet (identifiant < 1), la liste reste vide.
  // Reporté (DEC-19, jalon J9) : gestion documentaire — lecture des étapes (`GET /api/ged_circuit/circuit`) par
  // le port de l'entité du circuit du lot dédié.
  const [etapes] = useState<EtapeCircuit[]>([]);
  const [selection, setSelection] = useState<number | null>(null);
  const [message, setMessage] = useState('');

  const rangSelectionne = etapes.findIndex((etape) => etape.id === selection);
  // Origine : contrôle des boutons après chargement et à chaque sélection.
  // Reporté (DEC-19, jalon J9) : gestion documentaire — objet archivé, profil superviseur et droit de
  // l'utilisateur sur le circuit (renvoyés par la lecture du circuit, champ `boutons`) : valeurs neutres d'ici là.
  const boutons = etatBoutons({
    archive: false,
    superviseur: false,
    droit: true,
    nombreLignes: etapes.length,
    ligneSelectionneeEstDerniere: rangSelectionne >= 0 && rangSelectionne === etapes.length - 1,
  });

  function doc(etape: EtapeCircuit) {
    // Origine : sans document lié (identifiant ≤ 0), rien ne se passe.
    if (etape.idDoc <= 0) return;
    // Règle d'origine : [COM-R246] si PAS HLitRecherchePremier(GED_DOC, IDDoc, nIdDoc) → le message « Document introuvable » est affiché
    // Règle d'origine : [COM-R247] si PAS HExtraitMémo(GED_DOC, Doc_binaire, sFicDestination) → le message « Impossible de récupérer le document » est affiché
    // Règle d'origine : [COM-R248] si PAS LanceAppliAssociée(sFicDestination) → le message « Impossible d'ouvrir le document info mémo : [HInfoMémo(GED_DOC, Doc_binaire)] » est affiché
    // Reporté (DEC-19, jalon J9) : gestion documentaire — lecture du contenu (`GET /api/ged_doc/:id/contenu`,
    // 404 « Document introuvable », 400 « Impossible de récupérer le document ») par le port du lot dédié, puis
    // ouverture dans le navigateur (équivalent web de l'application associée du poste).
    setMessage('');
  }

  function nouveau() {
    // Règle d'origine : [SOC-R9] si nNumEnr = 0 ET ExécuteTraitement(FenEnExécution() + "." + sProcedure_Validation_Fiche_Appelante, trtProcédureProjet) → le message « Numéro d'enregistrement de la table : [sFichier] invalide » est affiché
    // Règle d'origine : [SOC-R10] si nNumEnr = 0 ET PAS (ExécuteTraitement(FenEnExécution() + "." + sProcedure_Validation_Fiche_Appelante, trtProcédureProjet)) → `Controle_Object_ICS` renvoie Faux (l'action s'arrête sans message)
    // Règle d'origine : [SOC-R11] si nIDObject_ICS = 0 ET PAS HAjoute(GED_OBJET) → le message « Impossible de créer l'objet » est affiché
    // Règle d'origine : [COM-R249] si bAjoutHorsCircuit = Faux ET TableauCherche(Fonctions_Internes.tTabTypesDocs, tcLinéairePremier, "sTable", sFichier) < 1 → le message « Aucun type de document n'a été associé à la table : [sFichier]dans Agate » est affiché
    // Règle d'origine : [COM-R250] si GET_idObjet(sFichier, nId) = 0 ET PAS HAjoute(GED_OBJET) → le message « Impossible de créer l'objet » est affiché
    // Reporté (DEC-19, jalon J9) : gestion documentaire — validation préalable de la fiche hôte (ses valeurs
    // viennent de l'écran appelant), création de l'objet (`POST /api/ged_circuit/objet`) et du document, puis
    // ouverture de la fiche d'étape en création (dialogue du lot dédié) et relecture du circuit. Aucun appel
    // d'API ni écriture d'ici là (décision de l'équipe) : l'action ne fait rien.
    setMessage('');
  }

  function supprimer() {
    // Origine : sans ligne sélectionnée, rien ne se passe.
    if (rangSelectionne < 0) return;
    // Règle d'origine : [SOC-R12] si ouinon(non, "Voulez-vous supprimer l'enregistrement ?") ET HErreurIntegrite() → le message « [HErreurInfo()] » est affiché
    // Règle d'origine : [SOC-R13] si TABLE_GED_CIRCUIT..Vide → `RADBloque` renvoie Faux (l'action s'arrête)
    // Règle d'origine : [SOC-R14] si HNumEnr(GED_CIRCUIT) > 0 ET HErreurBlocage() → `RADBloque` renvoie Faux (l'action s'arrête)
    // Règle d'origine : [SOC-R15] si HNumEnr(GED_CIRCUIT) > 0 ET PAS (HEtat() = HEtatActif) → `RADBloque` renvoie Faux (l'action s'arrête)
    // Règle d'origine : [COM-R249] si bAjoutHorsCircuit = Faux ET TableauCherche(Fonctions_Internes.tTabTypesDocs, tcLinéairePremier, "sTable", sFichier) < 1 → le message « Aucun type de document n'a été associé à la table : [sFichier]dans Agate » est affiché
    // Règle d'origine : [COM-R250] si GET_idObjet(sFichier, nId) = 0 ET PAS HAjoute(GED_OBJET) → le message « Impossible de créer l'objet » est affiché
    // Reporté (DEC-19, jalon J9) : gestion documentaire — question Oui/Non (QuestionOuiNon, sur 409
    // `confirmation_requise`) puis `POST /api/ged_circuit/etapes/:id/supprimer`, affichage du `message` renvoyé
    // et relecture du circuit ; l'action n'est accessible qu'avec des lignes, qui ne sont pas chargées d'ici là.
    setMessage('');
  }

  function modifier() {
    // Origine : sans ligne sélectionnée, rien ne se passe.
    if (rangSelectionne < 0) return;
    // Règle d'origine : [SOC-R13] si TABLE_GED_CIRCUIT..Vide → `RADBloque` renvoie Faux (l'action s'arrête)
    // Règle d'origine : [SOC-R14] si HNumEnr(GED_CIRCUIT) > 0 ET HErreurBlocage() → `RADBloque` renvoie Faux (l'action s'arrête)
    // Règle d'origine : [SOC-R15] si HNumEnr(GED_CIRCUIT) > 0 ET PAS (HEtat() = HEtatActif) → `RADBloque` renvoie Faux (l'action s'arrête)
    // Règle d'origine : [COM-R251] si HErreurBlocage() ET z = 5 → le message « Problèmes grave lors d'un déblocage d'enregistrement sur le fichier [_Nomfic], code erreur : [herreur()]. Deuxième tentative. » est affiché
    // Règle d'origine : [COM-R252] si HErreurBlocage() ET z = 10 → le message « Problèmes grave lors d'un déblocage d'enregistrement sur le fichier [_Nomfic], code erreur : [herreur()]. Abandon de la transaction. Prévenez votre revendeur. Il est IMPERATIF de fermer l'applicatif et de revenir aux icônes. » est affiché
    // Reporté (DEC-19, jalon J9) : gestion documentaire — blocage et déblocage de l'enregistrement (propres à la
    // base du poste, confiés à l'API), ouverture de la fiche d'étape en modification (dialogue du lot dédié),
    // puis relecture du circuit.
  }

  return (
    <>
      <FilArianePage etapes={[{ libelle: 'Accueil', route: 'ecran-principal' }, { libelle: 'Circuit du document' }]} />
      <EnTetePage titre="Circuit du document" />
      <Carte data-page="tab-circuit-doc" aria-labelledby="t-circuit">
        <CarteEnTete>
          <CarteTitre id="t-circuit">
            Étapes du circuit
          </CarteTitre>
          <Badge>
            {formatNombre(etapes.length)} étapes
          </Badge>
        </CarteEnTete>
        <ZoneTableau>
          <Tableau>
            <caption>
              Étapes du circuit du document
            </caption>
            <thead>
              <tr>
                <th scope="col">N°</th>
                <th scope="col">Serv. org</th>
                <th scope="col">Resp. org</th>
                <th scope="col">Le</th>
                <th scope="col">Délai</th>
                <th scope="col">Serv. dest</th>
                <th scope="col">Resp. dest</th>
                <th scope="col">Réception</th>
                <th scope="col">Commentaire</th>
                <th scope="col">Statut</th>
                <th scope="col">Doc</th>
              </tr>
            </thead>
            <tbody>
              {etapes.map((etape) => (
                <tr
                  key={etape.id}
                  className={etape.id === selection ? 'is-selected' : undefined}
                  aria-selected={etape.id === selection}
                  onClick={() => setSelection(etape.id)}
                  onKeyDown={(evenement) => {
                    if (evenement.key === 'Delete' && boutons.supprimer) supprimer();
                  }}
                  tabIndex={0}
                >
                  <td>{formatNombre(etape.noLigne)}</td>
                  <td>{etape.serviceOrigine}</td>
                  <td>{etape.responsableOrigine}</td>
                  {/* Reporté (DEC-19, jalon J9) : format des dates et du délai renvoyés par l'API du circuit. */}
                  <td>{etape.dateDemande}</td>
                  <td>{etape.delai}</td>
                  <td>{etape.serviceDestination}</td>
                  <td>{etape.responsableDestination}</td>
                  <td>{etape.dateReception}</td>
                  <td>{etape.commentaire}</td>
                  <td>
                    <Badge>{libelleStatut(etape.statut)}</Badge>
                  </td>
                  <td>
                    {etape.idDoc > 0 && (
                      <Bouton variante="fantome" taille="petit" seuleIcone aria-label={`Doc de l'étape ${etape.noLigne}`} onClick={() => doc(etape)}>
                        <Icone nom="file" />
                      </Bouton>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Tableau>
          {etapes.length === 0 && <Vide>Aucune étape dans le circuit de ce document.</Vide>}
        </ZoneTableau>
        <Message texte={message} />
        <SoclePage>
          <Bouton variante="principal" disabled={!boutons.nouveau} onClick={nouveau}>
            <Icone nom="plus" />
            Nouveau
          </Bouton>
          {/* Libellé avec son raccourci (touche Suppr sur la liste), comme les autres listes de l'application. */}
          <Bouton disabled={!boutons.supprimer} onClick={supprimer} aria-keyshortcuts="Delete">
            <Icone nom="trash" />
            Supprimer (Suppr)
          </Bouton>
          <Bouton disabled={!boutons.modifier} onClick={modifier}>
            <Icone nom="edit" />
            Modifier...
          </Bouton>
        </SoclePage>
      </Carte>
    </>
  );
}
