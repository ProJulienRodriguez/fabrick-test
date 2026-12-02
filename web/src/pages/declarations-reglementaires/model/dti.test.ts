/*
 * Vérification des règles d'écran de la page « DTI + » (même convention que les autres tests de pages : vérifié
 * par les types tant que vitest n'est pas ajouté à web/ ; la fonction lève une erreur au premier cas faux).
 */
import {
  MESSAGES_DTI,
  champsObligatoires,
  codeChoisi,
  codesChoisis,
  completerRepertoire,
  controlerAvantValidation,
  controlerDuree,
  controlerLignesProduits,
  libelleCodesManip,
  libelleTypeDocument,
  lireEnTeteFichier,
  lireFichier,
  saisieVide,
  texteEnregistrement,
  type LigneProduitDti,
  type SaisieDti,
} from './dti';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

function saisieComplete(): SaisieDti {
  return {
    ...saisieVide(),
    acciseExp: '1',
    tvaExp: '1',
    typeDestination: '1',
    typeGarant: '1',
    moyenTransport: '1',
    paysDestination: 'BE',
    dateEnlevement: '2026-01-01',
    nomDest: 'Destinataire',
    adr1Dest: 'Adresse',
    cpDest: '00000',
    villeDest: 'Ville',
    acciseDest: '1',
    tvaDest: '1',
    dureeTransport: 'H12',
    heureEnlevement: '12:00',
  };
}

const LIGNE: LigneProduitDti = {
  description: 'Produit',
  codeProduit: '',
  millesime: '',
  codeAdministratif: '',
  codeProduitAccise: '',
  categorieVinicole: '1',
  codeEBacchus: '',
  codeAppellation: '',
  codeGeo: '',
  zoneViti: '',
  paysOrigine: '',
  codeCompl: '',
  quantite: '10',
  nbCols: '',
  nbCartons: '',
  nbPalettes: '',
  conditionnement: '',
  centilisation: '',
  degre: '',
  poidsNet: '',
  poidsBrut: '',
  prix: '',
  marqueFiscale: '',
  codesManip: [],
  autreInformation: '',
};

export function verifierReglesDti(): void {
  // Contrôle avant validation
  const barre = controlerAvantValidation({ ...saisieComplete(), reference: 'A/1' }, [], '');
  attendre(!barre.ok && barre.message === MESSAGES_DTI.referenceAvecBarre, '[COM-R257] « / » dans la référence : erreur, arrêt');
  const vide = controlerAvantValidation({ ...saisieVide(), reference: '1' }, [], '');
  attendre(!vide.ok && vide.message === 'La saisie des champs en rouge est obligatoire', '[COM-R258] champs obligatoires vides : message sans point');
  attendre(vide.invalides.includes('dureeTransport') && vide.invalides.includes('acciseDest'), '[COM-R258] hors DSA : durée et accise du destinataire obligatoires');
  attendre(!champsObligatoires({ ...saisieVide(), typeDestination: '6' }, '').includes('acciseDest'), '[COM-R258] type de destination 6 : accise du destinataire non obligatoire');
  const dsa = controlerAvantValidation({ ...saisieComplete(), bureauExpedition: '' }, [], 'DSA');
  attendre(dsa.invalides.join() === 'bureauExpedition' && dsa.saisie.nomAutorite === '.' && dsa.saisie.paysAutorite === '.', '[COM-R258] DSA : bureau d\'expédition obligatoire, autorité complétée de « . »');
  attendre(controlerAvantValidation(saisieComplete(), [], '').ok, 'saisie complète : contrôle réussi');

  // Durée du transport
  attendre(controlerDuree('X12') === MESSAGES_DTI.dureeFormat, '[COM-R262] premier caractère ni H ni D');
  attendre(controlerDuree('H1a') === MESSAGES_DTI.dureeFormat, '[COM-R263] caractère suivant non numérique');
  attendre(controlerDuree('D05') === null && controlerDuree('H12') === null, '[COM-R262] [COM-R263] Hnn et Dnn acceptés');
  const duree = controlerAvantValidation({ ...saisieComplete(), dureeTransport: 'Essai' }, [], '');
  attendre(duree.message === MESSAGES_DTI.dureeFormat, '[COM-R262] durée contrôlée hors DSA à la validation');

  // Lignes de produits
  attendre(controlerLignesProduits([{ ...LIGNE, categorieVinicole: '4' }]) === MESSAGES_DTI.paysOrigine, '[COM-R265] vin importé sans pays d\'origine');
  attendre(controlerLignesProduits([{ ...LIGNE, categorieVinicole: '4', paysOrigine: 'IT' }]) === null, '[COM-R265] vin importé avec pays d\'origine');
  attendre(controlerLignesProduits([{ ...LIGNE, quantite: '-1' }]) === MESSAGES_DTI.quantitePositive, '[COM-R266] quantité négative');
  attendre(controlerLignesProduits([{ ...LIGNE, quantite: '0' }]) === null, '[COM-R266] quantité nulle acceptée');

  // Fichier : en-tête
  attendre(lireEnTeteFichier('AUTRE\nGCV|DAA').message === MESSAGES_DTI.pasUnFichierDti, '[COM-R254] première ligne différente de DTI+');
  attendre(lireEnTeteFichier('dti+\n|DAA').ok, '[COM-R254] DTI+ sans tenir compte de la casse');
  const sansLigne2 = lireEnTeteFichier('DTI+\n');
  attendre(!sansLigne2.ok && sansLigne2.message === null, '[COM-R255] pas de deuxième ligne : refus sans message');
  attendre(lireEnTeteFichier('DTI+\nGCV|XYZ').message === MESSAGES_DTI.typeInconnu, '[COM-R256] type de document inconnu');

  // Fichier : écriture puis relecture
  const saisie: SaisieDti = { ...saisieComplete(), reference: 'REF-1', dateFacture: '2026-03-04', nomLiv: 'Livraison', organisateur: '2' };
  const texte = texteEnregistrement(saisie, { ligne2: 'x' }, 'GCV', 'DAA', ['1|2|3']);
  const lu = lireFichier(texte, saisieVide());
  attendre(texte.startsWith('DTI+\r\nGCV|DAA|DTI+\r\n'), 'deux premières lignes du fichier');
  attendre(lu.ok && lu.saisie.reference === 'REF-1' && lu.saisie.dateFacture === '2026-03-04' && lu.cache.ligne2 === 'x', 'relecture du fichier enregistré');
  attendre(lu.lignesBrutes.join() === '1|2|3', 'lignes de produits gardées telles quelles');
  const sansLivraison = lireFichier(texteEnregistrement({ ...saisie, nomLiv: '', organisateur: '' }, {}, '', 'DSA', []), saisieVide());
  attendre(sansLivraison.saisie.nomLiv === 'Destinataire' && sansLivraison.saisie.organisateur === '1', 'lieu de livraison vide : celui du destinataire ; organisateur 1 par défaut');

  // Divers
  attendre(libelleTypeDocument('2', 'D.A.E.') === 'M.V.V.', 'type de document M.V.V.');
  attendre(libelleCodesManip(['A', 'B']) === '< plusieurs valeurs >' && libelleCodesManip([]) === '', 'libellé des codes de manipulation');
  attendre(codeChoisi('M1|Libellé') === 'M1' && codeChoisi('|') === '' && codeChoisi(undefined) === '', 'code choisi dans la fenêtre de choix');
  attendre(codesChoisis(['A', 'B'])?.length === 2 && codesChoisis(undefined) === null, 'codes choisis par la sélection multiple');
  attendre(completerRepertoire('C:\\DTI') === 'C:\\DTI\\' && completerRepertoire('') === '', 'chemin complété');
}
