/*
 * Vérification du modèle de la fiche contact (docs/origine/fiche_contacts.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que fiche-apporteur.test.ts) : ce
 * fichier est vérifié par les types ; `verifierFicheContact()` lève une erreur au premier cas faux et
 * s'enveloppera dans un cas de test quand le lanceur existera.
 */
import {
  champsObligatoiresManquantsContact,
  corpsFicheContact,
  ficheContactVierge,
  idsOuvertureContact,
  modeOuvertureContact,
  optionsFonctionsContact,
  optionsPaysContact,
} from './fiche-contact';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierFicheContact(): void {
  // Controle_Fiche_Local : nom obligatoire, vide sans ses espaces.
  attendre(champsObligatoiresManquantsContact({}).join(',') === 'NOM', 'nom absent : refusé');
  attendre(champsObligatoiresManquantsContact({ NOM: '   ' }).join(',') === 'NOM', 'nom fait d’espaces : refusé');
  attendre(champsObligatoiresManquantsContact({ NOM: 'Martin' }).length === 0, 'nom saisi : accepté');

  // Ouverture : mode « Modif » par défaut, fiches parcourues.
  attendre(modeOuvertureContact(undefined) === 'Modif', 'mode par défaut');
  attendre(modeOuvertureContact('Visu') === 'Visu', 'consultation');
  attendre(idsOuvertureContact({ ids: '3|5', IDCONTACTS: 3 }).join(',') === '3,5', 'filtre de la liste');
  attendre(idsOuvertureContact({ IDCONTACTS: 7 }).join(',') === '7', 'contact de la fiche apporteur');
  attendre(idsOuvertureContact({ mode: 'Création', ids: '' }).length === 0, 'création sans fiche');

  // RADAffiche_Local : pays « FRA » en création.
  attendre(ficheContactVierge().PAYS === 'FRA', 'pays en création');

  // Corps envoyé : sans identifiant ni date de mise à jour.
  const corps = corpsFicheContact({ IDCONTACTS: 1, NOM: 'Martin', DATEHEURE_MODIFICATION: 'x' });
  attendre(!('IDCONTACTS' in corps) && !('DATEHEURE_MODIFICATION' in corps) && corps.NOM === 'Martin', 'corps de la fiche');

  // Listes : fonctions triées sur le libellé ; code de pays enregistré toujours proposé.
  const fonctions = optionsFonctionsContact([
    { IDCONTACT_FONCTION: 2, LIBELLE: 'Gérant' },
    { IDCONTACT_FONCTION: 1, LIBELLE: 'Associé' },
  ]);
  attendre(fonctions.map((f) => f.valeur).join(',') === '1,2', 'fonctions triées');
  attendre(optionsPaysContact([{ Code: 'FRA', Libelle: 'France' }], 'BEL')[0]?.valeur === 'BEL', 'pays enregistré proposé');
}
