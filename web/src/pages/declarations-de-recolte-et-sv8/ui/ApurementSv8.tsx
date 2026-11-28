import { useEffect, useState } from 'react';
import { sitesDistilleriesGateway } from '../../../entities/sites-distilleries';
import { sysParamsValeursGateway } from '../../../entities/sys-params-valeurs';
import { societeGateway } from '../../../entities/societe';
import { sysParamsDefinitionsGateway } from '../../../entities/sys-params-definitions';
import { produitsGateway } from '../../../entities/produits';
import { alcoolObtenuGateway } from '../../../entities/alcool-obtenu';
import { useGateway } from '../../../shared/di';
import { fermer, navigate } from '../../../shared/router';

/**
 * Écran d'origine Fen_ApurementSV8 (« Fen_ApurementSV8 »), lot L10 — Déclarations de récolte et SV8.
 * Squelette généré par wdparse : champs, actions et navigation de l'écran d'origine ;
 * règles et effets à reprendre en commentaire.
 */
export default function ApurementSv8() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const change = (name: string, value: string) => setValues((current) => ({ ...current, [name]: value }));
  const sitesDistilleries = useGateway(sitesDistilleriesGateway);
  const sysParamsValeurs = useGateway(sysParamsValeursGateway);
  const societe = useGateway(societeGateway);
  const sysParamsDefinitions = useGateway(sysParamsDefinitionsGateway);
  const produits = useGateway(produitsGateway);
  const alcoolObtenu = useGateway(alcoolObtenuGateway);
  // Lignes lues à l'ouverture, par chemin d'API.
  const [lists, setLists] = useState<Record<string, Array<Record<string, unknown>>>>({});

  useEffect(() => {
    const sources: Array<[string, () => Promise<unknown[]>]> = [["/sites_distilleries", () => sitesDistilleries.list()], ["/sys_params_valeurs", () => sysParamsValeurs.list()], ["/societe", () => societe.list()], ["/sys_params_definitions", () => sysParamsDefinitions.list()], ["/produits", () => produits.list()], ["/alcool_obtenu", () => alcoolObtenu.list()]];
    for (const [path, load] of sources) {
      load()
        .then((found) => setLists((current) => ({ ...current, [path]: found as Array<Record<string, unknown>> })))
        .catch((cause: Error) => setMessage(cause.message));
    }
  }, []);

  async function bouton() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Ajuster_Transfert
    navigate("apur-sv8-modif-transfert");
  }

  async function bouton2() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Ajuster_Transfert
    navigate("apur-sv8-modif-transfert");
  }

  async function enregistrer() {
    // Règle d'origine : [Fen_ApurementSV8/Enreg_AlcoolObtenu/R1] si PAS monApurement:bAlcoolObtenuModifie() → le message « Aucune modification n'a été effectuée sur l'alcool obtenu » est affiché
    // Règle d'origine : [Surcharge_WL/HEnregistre/R1] si HFichierExiste(Fichier) ET PAS WL.Henregistre(Fichier) → le message « [22] » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue Erreur
    // À reprendre : appel Enreg_AlcoolObtenu
    setMessage("« Enregistrer » : à réaliser.");
  }

  async function detailS() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function btnDetail() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser2() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes2() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function enregistrer2() {
    // Règle d'origine : [Fen_ApurementSV8/Enreg_Transferts/R1] si PAS monApurement:bTransfertsModifies() → le message « Aucune modification n'a été effectuée sur les transferts » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : modification APPORT_TRANSFERT_REPARTITION (ligne ou valeurs à déterminer)
    // À reprendre : suppression APPORT_TRANSFERT_REPARTITION (ligne ou valeurs à déterminer)
    // À reprendre : création APPORT_TRANSFERT_REPARTITION (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Info
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue erreur
    // À reprendre : appel Enreg_Transferts
    setMessage("« Enregistrer » : à réaliser.");
  }

  async function btnDetail2() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser3() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes3() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function affecterLeDegre() {
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Degre/R1] si SAI_Degre = 0 → le message « Aucun degré n'est saisi ! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Degre/R2] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Degre/R3] si tabDemandes..Occurrence = 0 → le message « Aucune ligne affectable n'a été sélectionnée » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue ouinon
    // À reprendre : appel Affecter_Degre
    setMessage("« Affecter le degré » : à réaliser.");
  }

  async function enregistrer3() {
    // Règle d'origine : [Fen_ApurementSV8/Enreg_degres/R1] si PAS monApurement:bDegreModifies() → le message « Aucune modification n'a été effectuée sur les degrés » est affiché
    // Règle d'origine : [Procedures_Globales_ClientX/ZRechercheAvecBlocage/R1] si PAS HLitRecherchePremier(sFichierHFSQL, sRubriqueID, nIdRecherche) → `Procedures_Globales_ClientX.ZRechercheAvecBlocage` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : modification APPORTS (ligne ou valeurs à déterminer)
    // À reprendre : modification apports (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Info
    // À reprendre : dialogue ToastAffiche
    // À reprendre : dialogue info
    // À reprendre : dialogue Erreur
    // À reprendre : appel Enreg_degres
    setMessage("« Enregistrer » : à réaliser.");
  }

  async function affecterLAlcoolObtenu() {
    // Règle d'origine : [Fen_ApurementSV8/Affecter_AlcoolObtenu/R1] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_AlcoolObtenu/R2] si tabDemandes..Occurrence = 0 → le message « Aucune ligne affectable n'a été sélectionnée » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [clApurementSV8/OkPourAffecterAlcoolObtenu/R1] si :DonneLigneDetail(nIdsiteATester, sTypeMLVATester) = Null → `monApurement:OkPourAffecterAlcoolObtenu` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [clAPPORT_TRANSFERT_ApurementSV8/CtrlApportsAffectes/R1] si bTesterAussiDegreAZero ET monApportLie:monApport:m_DEGRE = 0 → `monTransfert:CtrlApportsAffectes` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : dialogue info
    // À reprendre : appel Affecter_AlcoolObtenu
    setMessage("« Affecter l'alcool obtenu » : à réaliser.");
  }

  async function enregistrer4() {
    // Règle d'origine : [Fen_ApurementSV8/Enreg_AffectationObtenu/R1] si PAS monApurement:bAffectationlObtenuModifie() → le message « Aucune modification n'a été effectuée sur la répartition de l'alcool obtenu » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : modification ALCOOL_OBTENU (ligne ou valeurs à déterminer)
    // À reprendre : création ALCOOL_OBTENU (ligne ou valeurs à déterminer)
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel Enreg_AffectationObtenu
    setMessage("« Enregistrer » : à réaliser.");
  }

  async function btnDetail3() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser4() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes4() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function enregistrer5() {
    // Règle d'origine : [Fen_ApurementSV8/Enreg_AjustementSV8/R1] si PAS monApurement:bAjustementsEffectues() → le message « Aucun ajustement n'a été effectué » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R1] si Taille(sFamille) = 0 OU Taille(sFamille) > 50 → le message « La famille doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R2] si Taille(sClef) = 0 OU Taille(sClef) > 50 → le message « La clé doit être compris entre 0 et 50 caractéres » est affiché
    // Règle d'origine : [Composant_Parametres/Parametre_Lit/R3] si PAS Est_Parametre_Valide(sFamille, sClef) ET PAS (bSilencieuxSiParamNonDefini) → le message « Le paramètre [sFamille] [sClef] n'est pas défini comme un paramètre valide » est affiché
    // Règle d'origine : [Composant_Parametres/Est_Parametre_Valide/R1] si PAS (HLitRecherchePremier(SYS_PARAMS_DEFINITIONS, FamilleClef, [sFamille, sClef])) → `Est_Parametre_Valide` renvoie Faux (effet sur l'action à observer : l'appelant décide)
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue Erreur
    // À reprendre : appel Enreg_AjustementSV8
    setMessage("« Enregistrer » : à réaliser.");
  }

  async function ajustementDeLObtenu() {
    // Règle d'origine : [Fen_ApurementSV8/Ajuster_Apporteur/R1] si TableSelect(Table_tabApporteurs) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Ajuster_Apporteur/R2] si Table_tabApporteurs[nIndice].rDiffALCP_SV8 < 0 ET ouinon("L'alcool puissance est inférieur au volume SV8 !", "L'apporteur ne pourra pas apurer le SV8 sans forcer l'apurement!", "Procéder tout de même à l'ajustement?") <> oui → le message « L'alcool puissance est inférieur au volume SV8 ! L'apporteur ne pourra pas apurer le SV8 sans forcer l'apurement! Procéder tout de même à l'ajustement? » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue info
    // À reprendre : dialogue ouinon
    // À reprendre : appel Ajuster_Apporteur
    navigate("ajustement-obtenu");
  }

  async function btnDetail4() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser5() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes5() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function affecterLesTransfertsEntrants() {
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R1] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R2] si OuiNon("Vous allez affecter les apports aux transferts " + sTitreTransfert + " sélectionnés" + RC + "Toutes les affectations existantes sur les transferts concernés vont être perdues" + RC + "Continuer?") <> Oui → le message « Vous allez affecter les apports aux transferts [sTitreTransfert] sélectionnés Toutes les affectations existantes sur les transferts concernés vont être perdues Continuer? » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R1] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : appel Affecter_Transferts
    setMessage("« bouton « Affecter les transferts » › Affecter les transferts entrants » : à réaliser.");
  }

  async function affecterLesTransfertsSortants() {
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R1] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R2] si OuiNon("Vous allez affecter les apports aux transferts " + sTitreTransfert + " sélectionnés" + RC + "Toutes les affectations existantes sur les transferts concernés vont être perdues" + RC + "Continuer?") <> Oui → le message « Vous allez affecter les apports aux transferts [sTitreTransfert] sélectionnés Toutes les affectations existantes sur les transferts concernés vont être perdues Continuer? » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R1] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : appel Affecter_Transferts
    setMessage("« bouton « Affecter les transferts » › Affecter les transferts sortants » : à réaliser.");
  }

  async function affecterLesTransfertsEntrantsEtSortants() {
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R1] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R2] si OuiNon("Vous allez affecter les apports aux transferts " + sTitreTransfert + " sélectionnés" + RC + "Toutes les affectations existantes sur les transferts concernés vont être perdues" + RC + "Continuer?") <> Oui → le message « Vous allez affecter les apports aux transferts [sTitreTransfert] sélectionnés Toutes les affectations existantes sur les transferts concernés vont être perdues Continuer? » est affiché
    // Règle d'origine : [Gestion_Niveau_Securite/Demande_Autorisation/R1] si Saisie(<§?150EB3FC0190A5FD§>, sMotDePasse, sQuestion) = 1 ET SansEspace(sMotDePasse) <> "" ET PAS (nNiveauAccorde > 0 ET nNiveauAccorde <= nNiveauDemande) → le message « Accès protégé niveau [nNiveauDemande] refusé. » est affiché
    // Règle d'origine : [Fen_ApurementSV8/Affecter_Transferts/R1] si TableSelect(Table_tabDetailMLVSite) <= 0 → le message « Aucune ligne sélectionnée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : dialogue Info
    // À reprendre : dialogue OuiNon
    // À reprendre : dialogue Erreur
    // À reprendre : appel Affecter_Transferts
    setMessage("« bouton « Affecter les transferts » › Affecter les transferts entrants et sortants » : à réaliser.");
  }

  async function valider() {
    // À reprendre : appel RAD_VALIDE
    setMessage("« Valider » : à réaliser.");
  }

  async function fermerAction() {
    // À reprendre : appel ferme
    fermer();
  }

  async function btnDetail5() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser6() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes6() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  async function btnDetail6() {
    // À reprendre : appel maGestionFeux:AfficheDetail
    // À reprendre : appel Gerer_Allumage_Feux
    navigate("detail-des-messages");
  }

  async function actualiser7() {
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R1] si Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0 ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) → le message « [sLib] alcool obtenu saisi sans apports » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R2] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0 → le message « [sLib] non saisi malgré la présence d'apports! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R3] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) → le message « [sLib] degré à affecter » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R4] si PAS (Table_tabDetailMLVSite[nLigne].COL_KgTotal = 0 _ET_ Table_tabDetailMLVSite[nLigne].COL_HLTotal = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu = 0) ET PAS (Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg) ET PAS (ArrondiSupérieur(nPrctMinALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4) <= Table_tabDetailMLVSite[nLigne].COL_HLAlcoolObtenu <= ArrondiSupérieur(nPrctMaxALCP * Table_tabDetailMLVSite[nLigne].COL_ALCPTotal / 100, 4)) → le message « [sLib] en dehors de la zone cible » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R5] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R6] si monApurement:Controle_TransfertsIn(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) entrant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R7] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 1 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , le traitement peut être lancé) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R8] si monApurement:Controle_TransfertsOut(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 2 → le message « [sLib]: Transfert(s) sortant(s) non affecté(s) , Apports d'origine sans degré ou Degré obtenu destination non saisi, le traitement NE peut PAS être lancé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R9] si Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPSansDeg > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_repSansDeg > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportSansDegre][Table_tabDetailMLVSite[nLigne].COL_GPSansDeg][Table_tabDetailMLVSite[nLigne].COL_RepSansDeg] apports sans degré » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R10] si Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse > 0 _OU_ Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse > 0 → le message « [sLib]:[Table_tabDetailMLVSite[nLigne].COL_NbApportNonAnalyse][Table_tabDetailMLVSite[nLigne].COL_GPNonAnalyse] apports avec degré non analysé » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R11] si monApurement:ControleAlcoolObtenuOK(Table_tabDetailMLVSite[nLigne].COL_Site, Table_tabDetailMLVSite[nLigne].COL_TypeMLV) = 0 → le message « [sLib]: la répartition de l'alcool obtenu doit être effectuée » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R12] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffALCP_SV8 < 0 → le message « [sLib] : Alcool puissance < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R13] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET Table_tabApporteurs[nLigne].rAffectable > 0 → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R14] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET PAS (Table_tabApporteurs[nLigne].rSV8 = 0) ET Table_tabApporteurs[nLigne].rDiffObtenu_SV8 < 0 ET PAS (Table_tabApporteurs[nLigne].rAffectable > 0) → le message « [sLib] : Alcool obtenu < SV8 !!! » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R15] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 0 → le message « Tous les apporteurs apurent » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R16] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 1 → le message « Présence d'apporteurs sans SV8 » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R17] si PAS (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0) OU nIdSiteDistillerieTravail > 0 OU monApurement:EstModifie(Vrai, Faux, Faux)) ET nOkSV8 = 2 → le message « Certains apporteurs n'apurent pas » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R18] si nIdSiteDistillerieTravail > 0 → le message « Contrôle SV8 / apporteur inaccessible si un seul site sélectionné » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R19] si PAS (nIdSiteDistillerieTravail > 0) ET monApurement:EstModifie(Vrai, Faux, Faux) → le message « Contrôle SV8 / apporteur inaccessible: enregistrez les modifications saisies » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R20] si PAS (nIdSiteDistillerieTravail > 0) ET (PAS bOkRepartition OU PAS bOkDegre OU PAS bOkTransferts OU PAS (nOkAlcoolProduit = 0)) → le message « Contrôle SV8 / apporteur inaccessible: anomalies sur les phases précédentes » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R21] si FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Alcool obtenu OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R22] si PAS (FeuxTricoloresAlcoolObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur l'alcool obtenu » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R23] si FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R24] si PAS (FeuxTricoloresTransferts.Controle_Feux(Vrai, Vrai, Faux)) → le message « Anomalies sur les transferts » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R25] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET bDegreNonAnalyse → le message « Degrés affectés OK (présence de degrés non analysés) » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R26] si FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux) ET PAS (bDegreNonAnalyse) → le message « Degrés affectés OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R27] si PAS (FeuxTricoloresDegre.Controle_Feux(Vrai, Vrai, Faux)) → le message « Il reste des degrés non affectés » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R28] si FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux) → le message « Transferts OK » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R29] si PAS (FeuxTricoloresRepartitionObtenu.Controle_Feux(Vrai, Vrai, Faux)) → le message « Répartition de l'alcool obtenu à effectuer » est affiché
    // Règle d'origine : [Fen_ApurementSV8/controles_champs/R30] si monApurement:EstModifie(Vrai, Faux, Faux) → le message « Il faut enregistrer les modifications avant de passer à la répartition de l'alcool obtenu » est affiché
    // À reprendre : appel Actualiser_Feux
    setMessage("« Actualiser » : à réaliser.");
  }

  async function deverrouillerLesErreursBloquantes7() {
    // À reprendre : appel maGestionFeux:Debloquer_TousFeuxRouge
    // À reprendre : appel Gerer_Allumage_Feux
    setMessage("« Déverrouiller les erreurs bloquantes » : à réaliser.");
  }

  return (
    <section className="screen" data-ecran={"Fen_ApurementSV8"}>
      <h1>{"Fen_ApurementSV8"}</h1>
      <form className="form" onSubmit={(event) => event.preventDefault()}>
        <label className="field">
          <span>{"Site"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COL_Site"} value={values["COL_Site"] ?? ''} onChange={(event) => change("COL_Site", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"M/L/V"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"COL_TypeMLV"} value={values["COL_TypeMLV"] ?? ''} onChange={(event) => change("COL_TypeMLV", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"Kg"}</span>
          <input data-testid={"COL_KgApport"} value={values["COL_KgApport"] ?? ''} onChange={(event) => change("COL_KgApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HL"}</span>
          <input data-testid={"COL_VolApport"} value={values["COL_VolApport"] ?? ''} onChange={(event) => change("COL_VolApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Analysé"}</span>
          <input data-testid={"COL_AlcpApportAnalyse"} value={values["COL_AlcpApportAnalyse"] ?? ''} onChange={(event) => change("COL_AlcpApportAnalyse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Sans D°"}</span>
          <input data-testid={"COL_NbApportSansDegre"} value={values["COL_NbApportSansDegre"] ?? ''} onChange={(event) => change("COL_NbApportSansDegre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Non Analysé"}</span>
          <input data-testid={"COL_AlcpApportNonAnalyse"} value={values["COL_AlcpApportNonAnalyse"] ?? ''} onChange={(event) => change("COL_AlcpApportNonAnalyse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Total apports"}</span>
          <input data-testid={"COL_AlcpApport"} value={values["COL_AlcpApport"] ?? ''} onChange={(event) => change("COL_AlcpApport", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Trs. Entrée"}</span>
          <input data-testid={"COL_AlcpTransfertIn"} value={values["COL_AlcpTransfertIn"] ?? ''} onChange={(event) => change("COL_AlcpTransfertIn", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Trs. Sortie"}</span>
          <input data-testid={"COL_AlcpTransfertOut"} value={values["COL_AlcpTransfertOut"] ?? ''} onChange={(event) => change("COL_AlcpTransfertOut", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool apporté"}</span>
          <input data-testid={"COL_ALCPTotal"} value={values["COL_ALCPTotal"] ?? ''} onChange={(event) => change("COL_ALCPTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Alcool obtenu"}</span>
          <input data-testid={"COL_HLAlcoolObtenu"} value={values["COL_HLAlcoolObtenu"] ?? ''} onChange={(event) => change("COL_HLAlcoolObtenu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Kg Total"}</span>
          <input data-testid={"COL_KgTotal"} value={values["COL_KgTotal"] ?? ''} onChange={(event) => change("COL_KgTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HL Total"}</span>
          <input data-testid={"COL_HLTotal"} value={values["COL_HLTotal"] ?? ''} onChange={(event) => change("COL_HLTotal", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré obtenu"}</span>
          <input data-testid={"COL_Degre"} value={values["COL_Degre"] ?? ''} onChange={(event) => change("COL_Degre", event.target.value)} />
        </label>
        <label className="field">
          <span>{"D° Moyen"}</span>
          <input data-testid={"COL_DegreMoyen"} value={values["COL_DegreMoyen"] ?? ''} onChange={(event) => change("COL_DegreMoyen", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NbTrsOut"}</span>
          <input data-testid={"COL_NbTrsOut"} value={values["COL_NbTrsOut"] ?? ''} onChange={(event) => change("COL_NbTrsOut", event.target.value)} />
        </label>
        <label className="field">
          <span>{"NbTrsIn"}</span>
          <input data-testid={"COL_NbTrsIn"} value={values["COL_NbTrsIn"] ?? ''} onChange={(event) => change("COL_NbTrsIn", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nb non analysé"}</span>
          <input data-testid={"COL_NbApportNonAnalyse"} value={values["COL_NbApportNonAnalyse"] ?? ''} onChange={(event) => change("COL_NbApportNonAnalyse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Kg Entrée"}</span>
          <input data-testid={"COL_KgTrsEntree"} value={values["COL_KgTrsEntree"] ?? ''} onChange={(event) => change("COL_KgTrsEntree", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HL entrée"}</span>
          <input data-testid={"COL_HLTrsEntree"} value={values["COL_HLTrsEntree"] ?? ''} onChange={(event) => change("COL_HLTrsEntree", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Kg Sortie"}</span>
          <input data-testid={"COL_KgTrsSortie"} value={values["COL_KgTrsSortie"] ?? ''} onChange={(event) => change("COL_KgTrsSortie", event.target.value)} />
        </label>
        <label className="field">
          <span>{"HL Sortie"}</span>
          <input data-testid={"COL_HLTrsSortie"} value={values["COL_HLTrsSortie"] ?? ''} onChange={(event) => change("COL_HLTrsSortie", event.target.value)} />
        </label>
        <label className="field">
          <span>{"GP Sans D°"}</span>
          <input data-testid={"COL_GPSansDeg"} value={values["COL_GPSansDeg"] ?? ''} onChange={(event) => change("COL_GPSansDeg", event.target.value)} />
        </label>
        <label className="field">
          <span>{"GP non analysé"}</span>
          <input data-testid={"COL_GPNonAnalyse"} value={values["COL_GPNonAnalyse"] ?? ''} onChange={(event) => change("COL_GPNonAnalyse", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Répartis sans D°"}</span>
          <input data-testid={"COL_RepSansDeg"} value={values["COL_RepSansDeg"] ?? ''} onChange={(event) => change("COL_RepSansDeg", event.target.value)} />
        </label>
        <label className="field">
          <span>{"et"}</span>
          <input data-testid={"SAI_PrctMaxObtenu"} value={values["SAI_PrctMaxObtenu"] ?? ''} onChange={(event) => change("SAI_PrctMaxObtenu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"L'alcool obtenu doit être compris entre"}</span>
          <input data-testid={"SAI_PrctMinObtenu"} value={values["SAI_PrctMinObtenu"] ?? ''} onChange={(event) => change("SAI_PrctMinObtenu", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Degré à appliquer"}</span>
          <input data-testid={"SAI_Degre"} value={values["SAI_Degre"] ?? ''} onChange={(event) => change("SAI_Degre", event.target.value)} />
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_AffecterNonAnalyses"} checked={values["INT_AffecterNonAnalyses"] === 'true'} onChange={(event) => change("INT_AffecterNonAnalyses", String(event.target.checked))} />
          {"Affecter aussi les d° non analysés"}
        </label>
        <label className="check">
          <input type="checkbox" data-testid={"INT_AffecterFictifs"} checked={values["INT_AffecterFictifs"] === 'true'} onChange={(event) => change("INT_AffecterFictifs", String(event.target.checked))} />
          {"Affecter aussi les d° non analysés"}
        </label>
        <label className="field">
          <span>{"m_IDAPPORTEURS"}</span>
          <input data-testid={"m_IDAPPORTEURS"} value={values["m_IDAPPORTEURS"] ?? ''} onChange={(event) => change("m_IDAPPORTEURS", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Site apporteur"}</span>
          {/* Valeurs de la liste à reprendre de l'écran d'origine. */}
          <select data-testid={"m_IDSITES_DISTILLERIES"} value={values["m_IDSITES_DISTILLERIES"] ?? ''} onChange={(event) => change("m_IDSITES_DISTILLERIES", event.target.value)}>
            <option value="">—</option>
          </select>
        </label>
        <label className="field">
          <span>{"CVI"}</span>
          <input data-testid={"m_NOCVI_EVV"} value={values["m_NOCVI_EVV"] ?? ''} onChange={(event) => change("m_NOCVI_EVV", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Code"}</span>
          <input data-testid={"m_CODE_APPORTEUR"} value={values["m_CODE_APPORTEUR"] ?? ''} onChange={(event) => change("m_CODE_APPORTEUR", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Nom"}</span>
          <input data-testid={"m_RAISON_SOCIALE"} value={values["m_RAISON_SOCIALE"] ?? ''} onChange={(event) => change("m_RAISON_SOCIALE", event.target.value)} />
        </label>
        <label className="field">
          <span>{"SV8"}</span>
          <input data-testid={"rSV8"} value={values["rSV8"] ?? ''} onChange={(event) => change("rSV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.P. Marcs"}</span>
          <input data-testid={"rALCP_M"} value={values["rALCP_M"] ?? ''} onChange={(event) => change("rALCP_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.P. Lies"}</span>
          <input data-testid={"rALCP_L"} value={values["rALCP_L"] ?? ''} onChange={(event) => change("rALCP_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.P. Vin"}</span>
          <input data-testid={"rALCP_V"} value={values["rALCP_V"] ?? ''} onChange={(event) => change("rALCP_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.P. Total"}</span>
          <input data-testid={"rALCP_total"} value={values["rALCP_total"] ?? ''} onChange={(event) => change("rALCP_total", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. SV8"}</span>
          <input data-testid={"rDiffALCP_SV8"} value={values["rDiffALCP_SV8"] ?? ''} onChange={(event) => change("rDiffALCP_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.O. Marcs"}</span>
          <input data-testid={"rALCObtenu_M"} value={values["rALCObtenu_M"] ?? ''} onChange={(event) => change("rALCObtenu_M", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.O. Lies"}</span>
          <input data-testid={"rALCObtenu_L"} value={values["rALCObtenu_L"] ?? ''} onChange={(event) => change("rALCObtenu_L", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.O. Vins"}</span>
          <input data-testid={"rALCObtenu_V"} value={values["rALCObtenu_V"] ?? ''} onChange={(event) => change("rALCObtenu_V", event.target.value)} />
        </label>
        <label className="field">
          <span>{"A.O. Total"}</span>
          <input data-testid={"rALCObtenu_total"} value={values["rALCObtenu_total"] ?? ''} onChange={(event) => change("rALCObtenu_total", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Diff. SV8"}</span>
          <input data-testid={"rDiffObtenu_SV8"} value={values["rDiffObtenu_SV8"] ?? ''} onChange={(event) => change("rDiffObtenu_SV8", event.target.value)} />
        </label>
        <label className="field">
          <span>{"Affectable"}</span>
          <input data-testid={"rAffectable"} value={values["rAffectable"] ?? ''} onChange={(event) => change("rAffectable", event.target.value)} />
        </label>
      </form>
      {Object.entries(lists)
        .filter(([, rows]) => rows.length > 0)
        .map(([path, rows]) => (
          <table key={path} className="table">
            <caption>{path}</caption>
            <thead>
              <tr>
                {Object.keys(rows[0]).map((key) => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <tr key={index}>
                  {Object.keys(rows[0]).map((key) => (
                    <td key={key}>{String(row[key] ?? '')}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        ))}
      <div className="actions">
        <button type="button" data-testid={"BTN_DetailTrsEntree"} onClick={() => void bouton()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"BTN_DetailTrsSortie"} onClick={() => void bouton2()}>
          {"Bouton"}
        </button>
        <button type="button" data-testid={"BTN_EnregistrerAlcoolObtenu"} onClick={() => void enregistrer()}>
          {"Enregistrer"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void detailS()}>
          {"Détail(s)"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser2()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes2()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"BTN_EnregistrerTransferts"} onClick={() => void enregistrer2()}>
          {"Enregistrer"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail2()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser3()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes3()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"BTN_AffecterDegre"} onClick={() => void affecterLeDegre()}>
          {"Affecter le degré"}
        </button>
        <button type="button" data-testid={"BTN_EnregistrerDegre"} onClick={() => void enregistrer3()}>
          {"Enregistrer"}
        </button>
        <button type="button" data-testid={"BTN_AffecterAlcoolObtenu"} onClick={() => void affecterLAlcoolObtenu()}>
          {"Affecter l'alcool obtenu"}
        </button>
        <button type="button" data-testid={"BTN_EnregistrerAffectationObtenu"} onClick={() => void enregistrer4()}>
          {"Enregistrer"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail3()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser4()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes4()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"BTN_EnregistrerCTRSV8"} onClick={() => void enregistrer5()}>
          {"Enregistrer"}
        </button>
        <button type="button" data-testid={"BTN_AjusteObtenu"} onClick={() => void ajustementDeLObtenu()}>
          {"Ajustement de l'obtenu"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail4()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser5()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes5()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"OPT_Entrant"} onClick={() => void affecterLesTransfertsEntrants()}>
          {"bouton « Affecter les transferts » › Affecter les transferts entrants"}
        </button>
        <button type="button" data-testid={"OPT_Sortant"} onClick={() => void affecterLesTransfertsSortants()}>
          {"bouton « Affecter les transferts » › Affecter les transferts sortants"}
        </button>
        <button type="button" data-testid={"OPT_Tous"} onClick={() => void affecterLesTransfertsEntrantsEtSortants()}>
          {"bouton « Affecter les transferts » › Affecter les transferts entrants et sortants"}
        </button>
        <button type="button" data-testid={"BtnOK"} onClick={() => void valider()}>
          {"Valider"}
        </button>
        <button type="button" data-testid={"Btn_Fermer_Plan1"} onClick={() => void fermerAction()}>
          {"Fermer"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail5()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser6()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes6()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
        <button type="button" data-testid={"Btn_Detail"} onClick={() => void btnDetail6()}>
          {"Btn_Detail"}
        </button>
        <button type="button" data-testid={"Btn_MAJ_Regles_Metiers"} onClick={() => void actualiser7()}>
          {"Actualiser"}
        </button>
        <button type="button" data-testid={"Btn_deverouiller"} onClick={() => void deverrouillerLesErreursBloquantes7()}>
          {"Déverrouiller les erreurs bloquantes"}
        </button>
      </div>
      {message && <p className="message">{message}</p>}
    </section>
  );
}
