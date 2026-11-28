import { provide, type Gateways } from '../shared/di';
import { alcoolObtenuGateway } from '../entities/alcool-obtenu';
import { alcoolObtenuHttp } from '../entities/alcool-obtenu/infrastructure/alcool-obtenu.http';
import { apportFamilleGateway } from '../entities/apport-famille';
import { apportFamilleHttp } from '../entities/apport-famille/infrastructure/apport-famille.http';
import { apportTransfertGateway } from '../entities/apport-transfert';
import { apportTransfertHttp } from '../entities/apport-transfert/infrastructure/apport-transfert.http';
import { apportTransfertRepartitionGateway } from '../entities/apport-transfert-repartition';
import { apportTransfertRepartitionHttp } from '../entities/apport-transfert-repartition/infrastructure/apport-transfert-repartition.http';
import { apportTypeGateway } from '../entities/apport-type';
import { apportTypeHttp } from '../entities/apport-type/infrastructure/apport-type.http';
import { apporteursGateway } from '../entities/apporteurs';
import { apporteursHttp } from '../entities/apporteurs/infrastructure/apporteurs.http';
import { apporteursContactsGateway } from '../entities/apporteurs-contacts';
import { apporteursContactsHttp } from '../entities/apporteurs-contacts/infrastructure/apporteurs-contacts.http';
import { apportsGateway } from '../entities/apports';
import { apportsHttp } from '../entities/apports/infrastructure/apports.http';
import { apporttypeProduitZonevitiTypevinGateway } from '../entities/apporttype-produit-zoneviti-typevin';
import { apporttypeProduitZonevitiTypevinHttp } from '../entities/apporttype-produit-zoneviti-typevin/infrastructure/apporttype-produit-zoneviti-typevin.http';
import { banquesGateway } from '../entities/banques';
import { banquesHttp } from '../entities/banques/infrastructure/banques.http';
import { basePaiementCollecteGateway } from '../entities/base-paiement-collecte';
import { basePaiementCollecteHttp } from '../entities/base-paiement-collecte/infrastructure/base-paiement-collecte.http';
import { bonLivraisonGateway } from '../entities/bon-livraison';
import { bonLivraisonHttp } from '../entities/bon-livraison/infrastructure/bon-livraison.http';
import { campagnesGateway } from '../entities/campagnes';
import { campagnesHttp } from '../entities/campagnes/infrastructure/campagnes.http';
import { cccavet4Gateway } from '../entities/cccavet4';
import { cccavet4Http } from '../entities/cccavet4/infrastructure/cccavet4.http';
import { clientsGateway } from '../entities/clients';
import { clientsHttp } from '../entities/clients/infrastructure/clients.http';
import { compteursGateway } from '../entities/compteurs';
import { compteursHttp } from '../entities/compteurs/infrastructure/compteurs.http';
import { compteursAlcoolGateway } from '../entities/compteurs-alcool';
import { compteursAlcoolHttp } from '../entities/compteurs-alcool/infrastructure/compteurs-alcool.http';
import { contactFonctionGateway } from '../entities/contact-fonction';
import { contactFonctionHttp } from '../entities/contact-fonction/infrastructure/contact-fonction.http';
import { contactsGateway } from '../entities/contacts';
import { contactsHttp } from '../entities/contacts/infrastructure/contacts.http';
import { contratGateway } from '../entities/contrat';
import { contratHttp } from '../entities/contrat/infrastructure/contrat.http';
import { courtiersGateway } from '../entities/courtiers';
import { courtiersHttp } from '../entities/courtiers/infrastructure/courtiers.http';
import { cuvesGateway } from '../entities/cuves';
import { cuvesHttp } from '../entities/cuves/infrastructure/cuves.http';
import { declarationRecolteGateway } from '../entities/declaration-recolte';
import { declarationRecolteHttp } from '../entities/declaration-recolte/infrastructure/declaration-recolte.http';
import { depotsGateway } from '../entities/depots';
import { depotsHttp } from '../entities/depots/infrastructure/depots.http';
import { distillerieApporteuseGateway } from '../entities/distillerie-apporteuse';
import { distillerieApporteuseHttp } from '../entities/distillerie-apporteuse/infrastructure/distillerie-apporteuse.http';
import { drmCompteursAlcoolMensuelGateway } from '../entities/drm-compteurs-alcool-mensuel';
import { drmCompteursAlcoolMensuelHttp } from '../entities/drm-compteurs-alcool-mensuel/infrastructure/drm-compteurs-alcool-mensuel.http';
import { emailEditonGateway } from '../entities/email-editon';
import { emailEditonHttp } from '../entities/email-editon/infrastructure/email-editon.http';
import { emailingDetailGateway } from '../entities/emailing-detail';
import { emailingDetailHttp } from '../entities/emailing-detail/infrastructure/emailing-detail.http';
import { emailingDetailContactsGateway } from '../entities/emailing-detail-contacts';
import { emailingDetailContactsHttp } from '../entities/emailing-detail-contacts/infrastructure/emailing-detail-contacts.http';
import { emailingEnteteGateway } from '../entities/emailing-entete';
import { emailingEnteteHttp } from '../entities/emailing-entete/infrastructure/emailing-entete.http';
import { etatFragrimerApporteursGateway } from '../entities/etat-fragrimer-apporteurs';
import { etatFragrimerApporteursHttp } from '../entities/etat-fragrimer-apporteurs/infrastructure/etat-fragrimer-apporteurs.http';
import { etatFragrimerApportsGateway } from '../entities/etat-fragrimer-apports';
import { etatFragrimerApportsHttp } from '../entities/etat-fragrimer-apports/infrastructure/etat-fragrimer-apports.http';
import { etatFragrimerDetailGateway } from '../entities/etat-fragrimer-detail';
import { etatFragrimerDetailHttp } from '../entities/etat-fragrimer-detail/infrastructure/etat-fragrimer-detail.http';
import { etatFragrimerEnteteGateway } from '../entities/etat-fragrimer-entete';
import { etatFragrimerEnteteHttp } from '../entities/etat-fragrimer-entete/infrastructure/etat-fragrimer-entete.http';
import { etatFragrimerProduitsGateway } from '../entities/etat-fragrimer-produits';
import { etatFragrimerProduitsHttp } from '../entities/etat-fragrimer-produits/infrastructure/etat-fragrimer-produits.http';
import { exportsComptablesGateway } from '../entities/exports-comptables';
import { exportsComptablesHttp } from '../entities/exports-comptables/infrastructure/exports-comptables.http';
import { facturesEntetesGateway } from '../entities/factures-entetes';
import { facturesEntetesHttp } from '../entities/factures-entetes/infrastructure/factures-entetes.http';
import { famillesProduitsGateway } from '../entities/familles-produits';
import { famillesProduitsHttp } from '../entities/familles-produits/infrastructure/familles-produits.http';
import { famillesProduitsDouanesGateway } from '../entities/familles-produits-douanes';
import { famillesProduitsDouanesHttp } from '../entities/familles-produits-douanes/infrastructure/familles-produits-douanes.http';
import { famillesProduitsPaiementGateway } from '../entities/familles-produits-paiement';
import { famillesProduitsPaiementHttp } from '../entities/familles-produits-paiement/infrastructure/familles-produits-paiement.http';
import { fournisseursGateway } from '../entities/fournisseurs';
import { fournisseursHttp } from '../entities/fournisseurs/infrastructure/fournisseurs.http';
import { gestionGroupesUtilisateursGateway } from '../entities/gestion-groupes-utilisateurs';
import { gestionGroupesUtilisateursHttp } from '../entities/gestion-groupes-utilisateurs/infrastructure/gestion-groupes-utilisateurs.http';
import { gpuHistoMdpGateway } from '../entities/gpu-histomdp';
import { gpuHistoMdpHttp } from '../entities/gpu-histomdp/infrastructure/gpu-histomdp.http';
import { histoBonificationGateway } from '../entities/histo-bonification';
import { histoBonificationHttp } from '../entities/histo-bonification/infrastructure/histo-bonification.http';
import { journalDeBordGateway } from '../entities/journal-de-bord';
import { journalDeBordHttp } from '../entities/journal-de-bord/infrastructure/journal-de-bord.http';
import { lienInternetGateway } from '../entities/lien-internet';
import { lienInternetHttp } from '../entities/lien-internet/infrastructure/lien-internet.http';
import { messageseditionsGateway } from '../entities/messageseditions';
import { messageseditionsHttp } from '../entities/messageseditions/infrastructure/messageseditions.http';
import { modeReglementGateway } from '../entities/mode-reglement';
import { modeReglementHttp } from '../entities/mode-reglement/infrastructure/mode-reglement.http';
import { modeleImportapportDetailGateway } from '../entities/modele-importapport-detail';
import { modeleImportapportDetailHttp } from '../entities/modele-importapport-detail/infrastructure/modele-importapport-detail.http';
import { modeleImportapportEnteteGateway } from '../entities/modele-importapport-entete';
import { modeleImportapportEnteteHttp } from '../entities/modele-importapport-entete/infrastructure/modele-importapport-entete.http';
import { nomenclatureCeeGateway } from '../entities/nomenclature-cee';
import { nomenclatureCeeHttp } from '../entities/nomenclature-cee/infrastructure/nomenclature-cee.http';
import { operationsEntetesGateway } from '../entities/operations-entetes';
import { operationsEntetesHttp } from '../entities/operations-entetes/infrastructure/operations-entetes.http';
import { operationsEntetesSupprimeesGateway } from '../entities/operations-entetes-supprimees';
import { operationsEntetesSupprimeesHttp } from '../entities/operations-entetes-supprimees/infrastructure/operations-entetes-supprimees.http';
import { operationsLignesGateway } from '../entities/operations-lignes';
import { operationsLignesHttp } from '../entities/operations-lignes/infrastructure/operations-lignes.http';
import { operationsLignesSupprimeesGateway } from '../entities/operations-lignes-supprimees';
import { operationsLignesSupprimeesHttp } from '../entities/operations-lignes-supprimees/infrastructure/operations-lignes-supprimees.http';
import { partsCodemvtGateway } from '../entities/parts-codemvt';
import { partsCodemvtHttp } from '../entities/parts-codemvt/infrastructure/parts-codemvt.http';
import { partsHistoriqueMvtGateway } from '../entities/parts-historique-mvt';
import { partsHistoriqueMvtHttp } from '../entities/parts-historique-mvt/infrastructure/parts-historique-mvt.http';
import { partsLibelleMvtGateway } from '../entities/parts-libelle-mvt';
import { partsLibelleMvtHttp } from '../entities/parts-libelle-mvt/infrastructure/parts-libelle-mvt.http';
import { partsTypesGateway } from '../entities/parts-types';
import { partsTypesHttp } from '../entities/parts-types/infrastructure/parts-types.http';
import { paysGateway } from '../entities/pays';
import { paysHttp } from '../entities/pays/infrastructure/pays.http';
import { piecesJointesGateway } from '../entities/pieces-jointes';
import { piecesJointesHttp } from '../entities/pieces-jointes/infrastructure/pieces-jointes.http';
import { prefacturesEntetesGateway } from '../entities/prefactures-entetes';
import { prefacturesEntetesHttp } from '../entities/prefactures-entetes/infrastructure/prefactures-entetes.http';
import { prefacturesLignesGateway } from '../entities/prefactures-lignes';
import { prefacturesLignesHttp } from '../entities/prefactures-lignes/infrastructure/prefactures-lignes.http';
import { prefacturesTvaDetailGateway } from '../entities/prefactures-tva-detail';
import { prefacturesTvaDetailHttp } from '../entities/prefactures-tva-detail/infrastructure/prefactures-tva-detail.http';
import { produitsGateway } from '../entities/produits';
import { produitsHttp } from '../entities/produits/infrastructure/produits.http';
import { produitsDouanesGateway } from '../entities/produits-douanes';
import { produitsDouanesHttp } from '../entities/produits-douanes/infrastructure/produits-douanes.http';
import { produitsPaiementGateway } from '../entities/produits-paiement';
import { produitsPaiementHttp } from '../entities/produits-paiement/infrastructure/produits-paiement.http';
import { racineComptableGateway } from '../entities/racine-comptable';
import { racineComptableHttp } from '../entities/racine-comptable/infrastructure/racine-comptable.http';
import { secteurGateway } from '../entities/secteur';
import { secteurHttp } from '../entities/secteur/infrastructure/secteur.http';
import { sitesDistilleriesGateway } from '../entities/sites-distilleries';
import { sitesDistilleriesHttp } from '../entities/sites-distilleries/infrastructure/sites-distilleries.http';
import { societeGateway } from '../entities/societe';
import { societeHttp } from '../entities/societe/infrastructure/societe.http';
import { sousEntrepositairesGateway } from '../entities/sous-entrepositaires';
import { sousEntrepositairesHttp } from '../entities/sous-entrepositaires/infrastructure/sous-entrepositaires.http';
import { stocksProduitsGateway } from '../entities/stocks-produits';
import { stocksProduitsHttp } from '../entities/stocks-produits/infrastructure/stocks-produits.http';
import { sv8ProduitGateway } from '../entities/sv8-produit';
import { sv8ProduitHttp } from '../entities/sv8-produit/infrastructure/sv8-produit.http';
import { sv8VolumeGateway } from '../entities/sv8-volume';
import { sv8VolumeHttp } from '../entities/sv8-volume/infrastructure/sv8-volume.http';
import { sv8ZoneViticoleProduitGateway } from '../entities/sv8-zone-viticole-produit';
import { sv8ZoneViticoleProduitHttp } from '../entities/sv8-zone-viticole-produit/infrastructure/sv8-zone-viticole-produit.http';
import { sysChampsComplementsDefinitionGateway } from '../entities/sys-champs-complements-definition';
import { sysChampsComplementsDefinitionHttp } from '../entities/sys-champs-complements-definition/infrastructure/sys-champs-complements-definition.http';
import { sysChampsComplementsValeursGateway } from '../entities/sys-champs-complements-valeurs';
import { sysChampsComplementsValeursHttp } from '../entities/sys-champs-complements-valeurs/infrastructure/sys-champs-complements-valeurs.http';
import { sysCompteurJDBGateway } from '../entities/sys-compteurjdb';
import { sysCompteurJDBHttp } from '../entities/sys-compteurjdb/infrastructure/sys-compteurjdb.http';
import { sysParametresAffichagesGateway } from '../entities/sys-parametres-affichages';
import { sysParametresAffichagesHttp } from '../entities/sys-parametres-affichages/infrastructure/sys-parametres-affichages.http';
import { sysParametresAffichagesDefautGateway } from '../entities/sys-parametres-affichages-defaut';
import { sysParametresAffichagesDefautHttp } from '../entities/sys-parametres-affichages-defaut/infrastructure/sys-parametres-affichages-defaut.http';
import { sysParametresAffichagesPreFiltresGateway } from '../entities/sys-parametres-affichages-pre-filtres';
import { sysParametresAffichagesPreFiltresHttp } from '../entities/sys-parametres-affichages-pre-filtres/infrastructure/sys-parametres-affichages-pre-filtres.http';
import { sysParametresVersionGateway } from '../entities/sys-parametres-version';
import { sysParametresVersionHttp } from '../entities/sys-parametres-version/infrastructure/sys-parametres-version.http';
import { sysParamsDefinitionsGateway } from '../entities/sys-params-definitions';
import { sysParamsDefinitionsHttp } from '../entities/sys-params-definitions/infrastructure/sys-params-definitions.http';
import { sysParamsValeursGateway } from '../entities/sys-params-valeurs';
import { sysParamsValeursHttp } from '../entities/sys-params-valeurs/infrastructure/sys-params-valeurs.http';
import { texteCourrierGateway } from '../entities/texte-courrier';
import { texteCourrierHttp } from '../entities/texte-courrier/infrastructure/texte-courrier.http';
import { transporteursGateway } from '../entities/transporteurs';
import { transporteursHttp } from '../entities/transporteurs/infrastructure/transporteurs.http';
import { tvaTauxGateway } from '../entities/tva-taux';
import { tvaTauxHttp } from '../entities/tva-taux/infrastructure/tva-taux.http';
import { typeAlcoolGateway } from '../entities/type-alcool';
import { typeAlcoolHttp } from '../entities/type-alcool/infrastructure/type-alcool.http';
import { typeApporteurGateway } from '../entities/type-apporteur';
import { typeApporteurHttp } from '../entities/type-apporteur/infrastructure/type-apporteur.http';
import { typesDroitsGateway } from '../entities/types-droits';
import { typesDroitsHttp } from '../entities/types-droits/infrastructure/types-droits.http';
import { typevinGateway } from '../entities/typevin';
import { typevinHttp } from '../entities/typevin/infrastructure/typevin.http';
import { unitesStockagesGateway } from '../entities/unites-stockages';
import { unitesStockagesHttp } from '../entities/unites-stockages/infrastructure/unites-stockages.http';
import { virementsGateway } from '../entities/virements';
import { virementsHttp } from '../entities/virements/infrastructure/virements.http';
import { vitiCommunesGateway } from '../entities/viti-communes';
import { vitiCommunesHttp } from '../entities/viti-communes/infrastructure/viti-communes.http';
import { vitiRecettesDouanesGateway } from '../entities/viti-recettes-douanes';
import { vitiRecettesDouanesHttp } from '../entities/viti-recettes-douanes/infrastructure/viti-recettes-douanes.http';
import { vitiServicesGateway } from '../entities/viti-services';
import { vitiServicesHttp } from '../entities/viti-services/infrastructure/viti-services.http';
import { zcodespostauxGateway } from '../entities/zcodespostaux';
import { zcodespostauxHttp } from '../entities/zcodespostaux/infrastructure/zcodespostaux.http';
import { zoneViticoleGateway } from '../entities/zone-viticole';
import { zoneViticoleHttp } from '../entities/zone-viticole/infrastructure/zone-viticole.http';

/** Adaptateurs branchés sur les ports : le seul endroit qui connaît l'infrastructure. */
export const gateways: Gateways = new Map([
  provide(alcoolObtenuGateway, alcoolObtenuHttp),
  provide(apportFamilleGateway, apportFamilleHttp),
  provide(apportTransfertGateway, apportTransfertHttp),
  provide(apportTransfertRepartitionGateway, apportTransfertRepartitionHttp),
  provide(apportTypeGateway, apportTypeHttp),
  provide(apporteursGateway, apporteursHttp),
  provide(apporteursContactsGateway, apporteursContactsHttp),
  provide(apportsGateway, apportsHttp),
  provide(apporttypeProduitZonevitiTypevinGateway, apporttypeProduitZonevitiTypevinHttp),
  provide(banquesGateway, banquesHttp),
  provide(basePaiementCollecteGateway, basePaiementCollecteHttp),
  provide(bonLivraisonGateway, bonLivraisonHttp),
  provide(campagnesGateway, campagnesHttp),
  provide(cccavet4Gateway, cccavet4Http),
  provide(clientsGateway, clientsHttp),
  provide(compteursGateway, compteursHttp),
  provide(compteursAlcoolGateway, compteursAlcoolHttp),
  provide(contactFonctionGateway, contactFonctionHttp),
  provide(contactsGateway, contactsHttp),
  provide(contratGateway, contratHttp),
  provide(courtiersGateway, courtiersHttp),
  provide(cuvesGateway, cuvesHttp),
  provide(declarationRecolteGateway, declarationRecolteHttp),
  provide(depotsGateway, depotsHttp),
  provide(distillerieApporteuseGateway, distillerieApporteuseHttp),
  provide(drmCompteursAlcoolMensuelGateway, drmCompteursAlcoolMensuelHttp),
  provide(emailEditonGateway, emailEditonHttp),
  provide(emailingDetailGateway, emailingDetailHttp),
  provide(emailingDetailContactsGateway, emailingDetailContactsHttp),
  provide(emailingEnteteGateway, emailingEnteteHttp),
  provide(etatFragrimerApporteursGateway, etatFragrimerApporteursHttp),
  provide(etatFragrimerApportsGateway, etatFragrimerApportsHttp),
  provide(etatFragrimerDetailGateway, etatFragrimerDetailHttp),
  provide(etatFragrimerEnteteGateway, etatFragrimerEnteteHttp),
  provide(etatFragrimerProduitsGateway, etatFragrimerProduitsHttp),
  provide(exportsComptablesGateway, exportsComptablesHttp),
  provide(facturesEntetesGateway, facturesEntetesHttp),
  provide(famillesProduitsGateway, famillesProduitsHttp),
  provide(famillesProduitsDouanesGateway, famillesProduitsDouanesHttp),
  provide(famillesProduitsPaiementGateway, famillesProduitsPaiementHttp),
  provide(fournisseursGateway, fournisseursHttp),
  provide(gestionGroupesUtilisateursGateway, gestionGroupesUtilisateursHttp),
  provide(gpuHistoMdpGateway, gpuHistoMdpHttp),
  provide(histoBonificationGateway, histoBonificationHttp),
  provide(journalDeBordGateway, journalDeBordHttp),
  provide(lienInternetGateway, lienInternetHttp),
  provide(messageseditionsGateway, messageseditionsHttp),
  provide(modeReglementGateway, modeReglementHttp),
  provide(modeleImportapportDetailGateway, modeleImportapportDetailHttp),
  provide(modeleImportapportEnteteGateway, modeleImportapportEnteteHttp),
  provide(nomenclatureCeeGateway, nomenclatureCeeHttp),
  provide(operationsEntetesGateway, operationsEntetesHttp),
  provide(operationsEntetesSupprimeesGateway, operationsEntetesSupprimeesHttp),
  provide(operationsLignesGateway, operationsLignesHttp),
  provide(operationsLignesSupprimeesGateway, operationsLignesSupprimeesHttp),
  provide(partsCodemvtGateway, partsCodemvtHttp),
  provide(partsHistoriqueMvtGateway, partsHistoriqueMvtHttp),
  provide(partsLibelleMvtGateway, partsLibelleMvtHttp),
  provide(partsTypesGateway, partsTypesHttp),
  provide(paysGateway, paysHttp),
  provide(piecesJointesGateway, piecesJointesHttp),
  provide(prefacturesEntetesGateway, prefacturesEntetesHttp),
  provide(prefacturesLignesGateway, prefacturesLignesHttp),
  provide(prefacturesTvaDetailGateway, prefacturesTvaDetailHttp),
  provide(produitsGateway, produitsHttp),
  provide(produitsDouanesGateway, produitsDouanesHttp),
  provide(produitsPaiementGateway, produitsPaiementHttp),
  provide(racineComptableGateway, racineComptableHttp),
  provide(secteurGateway, secteurHttp),
  provide(sitesDistilleriesGateway, sitesDistilleriesHttp),
  provide(societeGateway, societeHttp),
  provide(sousEntrepositairesGateway, sousEntrepositairesHttp),
  provide(stocksProduitsGateway, stocksProduitsHttp),
  provide(sv8ProduitGateway, sv8ProduitHttp),
  provide(sv8VolumeGateway, sv8VolumeHttp),
  provide(sv8ZoneViticoleProduitGateway, sv8ZoneViticoleProduitHttp),
  provide(sysChampsComplementsDefinitionGateway, sysChampsComplementsDefinitionHttp),
  provide(sysChampsComplementsValeursGateway, sysChampsComplementsValeursHttp),
  provide(sysCompteurJDBGateway, sysCompteurJDBHttp),
  provide(sysParametresAffichagesGateway, sysParametresAffichagesHttp),
  provide(sysParametresAffichagesDefautGateway, sysParametresAffichagesDefautHttp),
  provide(sysParametresAffichagesPreFiltresGateway, sysParametresAffichagesPreFiltresHttp),
  provide(sysParametresVersionGateway, sysParametresVersionHttp),
  provide(sysParamsDefinitionsGateway, sysParamsDefinitionsHttp),
  provide(sysParamsValeursGateway, sysParamsValeursHttp),
  provide(texteCourrierGateway, texteCourrierHttp),
  provide(transporteursGateway, transporteursHttp),
  provide(tvaTauxGateway, tvaTauxHttp),
  provide(typeAlcoolGateway, typeAlcoolHttp),
  provide(typeApporteurGateway, typeApporteurHttp),
  provide(typesDroitsGateway, typesDroitsHttp),
  provide(typevinGateway, typevinHttp),
  provide(unitesStockagesGateway, unitesStockagesHttp),
  provide(virementsGateway, virementsHttp),
  provide(vitiCommunesGateway, vitiCommunesHttp),
  provide(vitiRecettesDouanesGateway, vitiRecettesDouanesHttp),
  provide(vitiServicesGateway, vitiServicesHttp),
  provide(zcodespostauxGateway, zcodespostauxHttp),
  provide(zoneViticoleGateway, zoneViticoleHttp),
]);
