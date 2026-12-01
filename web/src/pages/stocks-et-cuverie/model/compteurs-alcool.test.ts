/*
 * Vérification du modèle de la liste des compteurs alcooliques (même convention que feux.test.ts : la fonction lève
 * une erreur au premier cas faux).
 */
import {
  aucunCompteurChoisi,
  basculerCompteur,
  champsCompteurManquants,
  corpsCompteur,
  demandeConfirmationCompteurs,
  joindreSites,
  questionCompteursNombreux,
  rangCompteur,
  saisiesCompteur,
  trierCompteurs,
} from './compteurs-alcool';

function attendre(condition: boolean, titre: string): void {
  if (!condition) throw new Error(`Échec : ${titre}`);
}

export function verifierCompteursAlcool(): void {
  attendre(aucunCompteurChoisi(0), '[STO-R12] [STO-R14] aucune ligne choisie');
  attendre(!aucunCompteurChoisi(1), '[STO-R12] une ligne choisie');
  attendre(!demandeConfirmationCompteurs(999), '[STO-R13] 999 lignes : pas de question');
  attendre(demandeConfirmationCompteurs(1000), '[STO-R13] 1000 lignes : question (borne incluse)');
  attendre(
    questionCompteursNombreux(1000) === 'Vous avez demandé à passer en modification sur 1000 fiche(s). Cette opération peut être relativement longue.',
    '[STO-R13] texte de la question',
  );
  attendre(champsCompteurManquants('', 'C1'), 'site vide');
  attendre(champsCompteurManquants('1', ' '), 'numéro vide');
  attendre(!champsCompteurManquants('1', 'C1'), 'site et numéro renseignés');
  attendre(basculerCompteur([1], 2, false).join() === '2', 'clic : ligne seule');
  attendre(basculerCompteur([1], 2, true).join() === '1,2', 'Ctrl+clic : ajout');
  attendre(basculerCompteur([1, 2], 2, true).join() === '1', 'Ctrl+clic : retrait');
  attendre(rangCompteur(5, 3) === 2 && rangCompteur(-1, 3) === 0 && rangCompteur(0, 0) === -1, 'rang borné');
  attendre(trierCompteurs([{ IDCOMPTEURS_ALCOOL: 3 }, { IDCOMPTEURS_ALCOOL: 1 }])[0].IDCOMPTEURS_ALCOOL === 1, 'tri par identifiant');
  attendre(joindreSites([{ IDCOMPTEURS_ALCOOL: 1, IDSITES_DISTILLERIES: 7 }], [{ IDSITES_DISTILLERIES: 7, CODE_SITE: 'S7' }])[0].CODE_SITE === 'S7', 'jointure site');
  const corps = corpsCompteur({ ...saisiesCompteur(undefined), NUM_COMPTEUR: ' C1 ', IDSITES_DISTILLERIES: '1', INDEX_VOLUME: '12,5' });
  attendre(corps.NUM_COMPTEUR === 'C1' && corps.INDEX_VOLUME === 12.5 && !('INDEX_ALCOOL' in corps), 'corps : nombre vide non envoyé');
}
