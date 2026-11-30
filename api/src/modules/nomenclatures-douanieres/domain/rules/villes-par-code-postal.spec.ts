import type { Zcodespostaux } from '../zcodespostaux';
import { AUTORISE_VILLE_SANS_CP, codePostalVide, controlerVille, villeSelectionneeDOffice, villesParCodePostal } from './villes-par-code-postal';

const lignes: Zcodespostaux[] = [
  { IDZCODESPOSTAUX: 100, CodePostal: '99100', Ville: 'Essai-sur-Loire' },
  { IDZCODESPOSTAUX: 101, CodePostal: '99110', Ville: 'Essai-le-Haut' },
  { IDZCODESPOSTAUX: 102, CodePostal: '99110', Ville: 'Essai-le-Bas' },
  { IDZCODESPOSTAUX: 103, CodePostal: '98200', Ville: 'Autre-Essai' },
  { IDZCODESPOSTAUX: 104, Ville: 'Ville sans code postal' },
];

describe('Recherche des villes par code postal (Fiche_VITI_RECETTES_DOUANES, SAI_CODEPOSTAL — Sortie du champ)', () => {
  it('renvoie les villes dont le code postal commence par la saisie (CodePostal like « cp* »)', () => {
    expect(villesParCodePostal(lignes, '991').map((l) => l.IDZCODESPOSTAUX)).toEqual([100, 101, 102]);
    expect(villesParCodePostal(lignes, '99110').map((l) => l.IDZCODESPOSTAUX)).toEqual([101, 102]);
  });

  it('un code postal vide ou fait d’espaces (SAI_CODEPOSTAL ~= "") ne renvoie aucune ville', () => {
    expect(codePostalVide('   ')).toBe(true);
    expect(villesParCodePostal(lignes, '')).toEqual([]);
    expect(villesParCodePostal(lignes, '  ')).toEqual([]);
    expect(villesParCodePostal(lignes, undefined)).toEqual([]);
  });

  it('un code postal sans ville correspondante ne renvoie aucune ville', () => {
    expect(villesParCodePostal(lignes, '97')).toEqual([]);
  });

  it('une seule ville trouvée (HNbEnr = 1) est sélectionnée d’office, sinon aucune', () => {
    expect(villeSelectionneeDOffice(villesParCodePostal(lignes, '99100'))).toMatchObject({ IDZCODESPOSTAUX: 100 });
    expect(villeSelectionneeDOffice(villesParCodePostal(lignes, '99110'))).toBeNull();
    expect(villeSelectionneeDOffice([])).toBeNull();
  });
});

describe('Contrôle de la ville (Fiche_VITI_RECETTES_DOUANES, COMBO_ZCODESPOSTAUX — Sortie du champ)', () => {
  it('l’hypothèse retenue désactive l’ajout de ville (bAutoriseVilleSansCP = faux)', () => {
    expect(AUTORISE_VILLE_SANS_CP).toBe(false);
  });

  it('une ville référencée donne son code postal au champ code postal', () => {
    expect(controlerVille(lignes, 'Essai-sur-Loire', '')).toMatchObject({ resultat: 'trouvee', codePostal: '99100', ville: { IDZCODESPOSTAUX: 100 } });
  });

  it('une ville inconnue est refusée, que le code postal soit saisi ou non (option désactivée)', () => {
    expect(controlerVille(lignes, 'Ville inconnue', '99100')).toEqual({ resultat: 'refusee', codePostal: '99100' });
    expect(controlerVille(lignes, 'Ville inconnue', '')).toEqual({ resultat: 'refusee', codePostal: '' });
  });

  it('condition d’origine : même autorisée, une ville inconnue sans code postal est refusée', () => {
    expect(controlerVille(lignes, 'Ville inconnue', '  ', true)).toMatchObject({ resultat: 'refusee' });
  });

  it('une ville vide vide le code postal', () => {
    expect(controlerVille(lignes, '', '99100')).toEqual({ resultat: 'vide', codePostal: '' });
    expect(controlerVille(lignes, undefined, '99100')).toEqual({ resultat: 'vide', codePostal: '' });
  });
});
