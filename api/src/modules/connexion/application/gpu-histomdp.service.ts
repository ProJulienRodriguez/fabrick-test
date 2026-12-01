import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { GpuHistoMdp } from '../domain/gpu-histomdp';
import { GpuHistoMdpRepository } from './ports/gpu-histomdp.repository';

/**
 * Ligne lue sans ses empreintes de mots de passe (MotPasse1 à 3) : elles ne quittent jamais le
 * serveur (proposition de la cible, à valider par la revue données personnelles et sécurité, DEC-23).
 */
function sansEmpreintes(ligne: GpuHistoMdp): GpuHistoMdp {
  const copie: GpuHistoMdp = { ...ligne };
  delete copie.MotPasse1;
  delete copie.MotPasse2;
  delete copie.MotPasse3;
  return copie;
}

/**
 * Cas d'usage de la ressource GPU_HistoMdp. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class GpuHistoMdpService {
  constructor(private readonly repository: GpuHistoMdpRepository) {}

  async list(): Promise<GpuHistoMdp[]> {
    return (await this.repository.findAll()).map(sansEmpreintes);
  }

  async get(id: string): Promise<GpuHistoMdp> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `GPU_HistoMdp ${id} introuvable`);
    return sansEmpreintes(row);
  }

  async create(input: Partial<GpuHistoMdp>): Promise<GpuHistoMdp> {
    // Règles d'origine relevées sur les écrans : elles ne portent pas sur une écriture directe de la
    // ligne, mais sur les actions de l'écran Connexion, traduites dans connexion.service.ts :
    // - [CON-R5] Se connecter : si goUtilisateur.MotDePasseASaisir ET PAS Mot de passe.EstValide → message (illisible) — domain/rules/connexion.ts
    // - [CON-R6] Se connecter : si clUtilisateur.DoubleAuthentification = 1 → le traitement est interrompu — hors périmètre (double authentification, décision « Périmètre du lot L19 »)
    // - [CON-R7] Se connecter : si bConnexionOk _ET_ clUtilisateur.DoubleAuthentification = 2 → le traitement est interrompu — hors périmètre (même décision)
    // - [CON-R8] Se connecter : si PAS bConnexionOk ET nCode = gpwErreur → message (illisible) — domain/rules/connexion.ts
    // - [CON-R9] Se connecter : si PAS bConnexionOk ET (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide) → message (illisible) — domain/rules/connexion.ts
    // - [CON-R10] Se connecter : sinon → « Erreur de connexion [ErreurInfo(errRésumé)] » — domain/rules/connexion.ts
    // - [CON-R15] Enregistrer le mot de passe (Controle_Validite_Expiration_MotPasse) : si HLitRechercheDernier(GPU_HistoMdp, Login, Login (nom d'utilisateur)) ET dDateActuelle > dDateButoire → « Votre mot de passe à expiré. Changez votre mot de passe. » — domain/rules/expiration-mot-de-passe.ts
    return sansEmpreintes(await this.repository.create(input));
  }

  async update(id: string, input: Partial<GpuHistoMdp>): Promise<GpuHistoMdp> {
    // Règle d'origine relevée sur les écrans :
    // - [CON-R15] Enregistrer le mot de passe : traduite dans connexion.service.ts (modifierMotDePasse,
    //   puis Controle_Validite_Expiration_MotPasse) — domain/rules/expiration-mot-de-passe.ts
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `GPU_HistoMdp ${id} introuvable`);
    return sansEmpreintes(row);
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `GPU_HistoMdp ${id} introuvable`);
  }
}
