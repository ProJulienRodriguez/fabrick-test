/*
 * Vérification du modèle de la fiche « Société » (docs/origine/fiche_societe.md).
 *
 * À reprendre : l'interface n'a pas de lanceur de tests (même situation que ecriture-parametre.test.ts) :
 * ce fichier est vérifié par les types ; `verifierFicheSociete()` lève une erreur au premier cas faux et
 * s'enveloppera dans un cas de test quand le lanceur existera.
 */
import type { Campagnes } from '../../../entities/campagnes';
import {
  MESSAGE_CHAMPS_OBLIGATOIRES,
  assurerCampagne,
  champsObligatoiresManquants,
  versEnregistrement,
  versValeurs,
  villesDuCodePostal,
} from './fiche-societe';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export async function verifierFicheSociete(): Promise<void> {
  // OK (F5) — champs obligatoires (Controle_Fiche_Local) : tous vides, dans l'ordre d'origine.
  const vide = versValeurs(undefined);
  attendre(
    champsObligatoiresManquants(vide).join(',') === 'Nom,Raison_sociale,CodePostal,NoTVAcommunautaire,RC_SIRET,CampagneEnCours',
    'OK (F5) — champs obligatoires : ordre du contrôle',
  );
  attendre(MESSAGE_CHAMPS_OBLIGATOIRES === 'Saisie de la fiche incorrecte. Les champs * sont obligatoires.', 'OK (F5) — message d’origine');

  // Un texte fait d'espaces est vide (SansEspace) ; une campagne à 0 est vide (Val).
  const remplie = { ...vide, Nom: 'A', Raison_sociale: 'B', CodePostal: '00000', NoTVAcommunautaire: 'C', RC_SIRET: 'D', CampagneEnCours: '2026' };
  attendre(champsObligatoiresManquants(remplie).length === 0, 'OK (F5) — fiche complète');
  attendre(champsObligatoiresManquants({ ...remplie, Nom: '   ' }).join(',') === 'Nom', 'OK (F5) — nom fait d’espaces');
  attendre(champsObligatoiresManquants({ ...remplie, CampagneEnCours: '0' }).join(',') === 'CampagneEnCours', 'OK (F5) — campagne à 0');

  // Écriture : les nombres partent en nombre, vides non envoyés.
  const corps = versEnregistrement({ ...remplie, DACORGANISATEURTRANSPORT: '' });
  attendre(corps.CampagneEnCours === 2026 && !('DACORGANISATEURTRANSPORT' in corps), 'OK (F5) — corps d’écriture');

  // CP et ville : villes dont le code postal commence par la saisie.
  const codes = [
    { IDZCODESPOSTAUX: 1, CodePostal: '00100', Ville: 'Ville A' },
    { IDZCODESPOSTAUX: 2, CodePostal: '00200', Ville: 'Ville B' },
  ];
  attendre(villesDuCodePostal(codes, '001').length === 1, 'CP et ville — filtre par début de code postal');
  attendre(villesDuCodePostal(codes, '').length === 0, 'CP et ville — sans code postal');

  // Après l'enregistrement : la campagne absente est ajoutée, une campagne présente ne l'est pas.
  const lignes: Campagnes[] = [{ IDCAMPAGNES: 1, CAMPAGNE: 2025 }];
  const port = {
    list: async () => lignes,
    create: async (input: Record<string, unknown>) => {
      const ligne = { IDCAMPAGNES: lignes.length + 1, CAMPAGNE: Number(input.CAMPAGNE) };
      lignes.push(ligne);
      return ligne;
    },
  };
  attendre(await assurerCampagne(port, 2026), 'OK (F5) — campagne ajoutée');
  attendre(!(await assurerCampagne(port, 2025)), 'OK (F5) — campagne déjà présente');
}
