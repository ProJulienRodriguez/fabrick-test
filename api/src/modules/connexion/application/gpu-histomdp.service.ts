import { Injectable } from '@nestjs/common';
import { BusinessError } from '../../../core/errors/business-error';
import type { GpuHistoMdp } from '../domain/gpu-histomdp';
import { GpuHistoMdpRepository } from './ports/gpu-histomdp.repository';

/**
 * Cas d'usage de la ressource GPU_HistoMdp. Une règle de gestion s'écrit dans domain/rules/ (fonction
 * pure, testée) et s'appelle ici ; elle lève une BusinessError, traduite en statut HTTP par le
 * filtre du socle.
 */
@Injectable()
export class GpuHistoMdpService {
  constructor(private readonly repository: GpuHistoMdpRepository) {}

  list(): Promise<GpuHistoMdp[]> {
    return this.repository.findAll();
  }

  async get(id: string): Promise<GpuHistoMdp> {
    const row = await this.repository.findOne(id);
    if (!row) throw new BusinessError('not_found', `GPU_HistoMdp ${id} introuvable`);
    return row;
  }

  create(input: Partial<GpuHistoMdp>): Promise<GpuHistoMdp> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [FEN_GPU_WD_Login/BTN_Connexion.Clic/R1] FEN_GPU_WD_Login › Se connecter : si goUtilisateur.MotDePasseASaisir ET PAS SAI_MotPasse.EstValide → le message « message traduit non lisible dans les sources » est affiché
    // - [FEN_GPU_WD_Login/BTN_Connexion.Clic/R2] FEN_GPU_WD_Login › Se connecter : si clUtilisateur.DoubleAuthentification = 1 → le traitement est interrompu
    // - [FEN_GPU_WD_Login/BTN_Connexion.Clic/R3] FEN_GPU_WD_Login › Se connecter : si bConnexionOk _ET_ clUtilisateur.DoubleAuthentification = 2 → le traitement est interrompu
    // - [FEN_GPU_WD_Login/BTN_Connexion.Clic/R4] FEN_GPU_WD_Login › Se connecter : si PAS bConnexionOk ET nCode = gpwErreur → le message « message traduit non lisible dans les sources » est affiché
    // - [FEN_GPU_WD_Login/BTN_Connexion.Clic/R5] FEN_GPU_WD_Login › Se connecter : si PAS bConnexionOk ET (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide) → le message « message traduit non lisible dans les sources » est affiché
    // - [FEN_GPU_WD_Login/BTN_Connexion.Clic/R6] FEN_GPU_WD_Login › Se connecter : si PAS bConnexionOk ET PAS (nCode = gpwErreur) ET PAS (nCode = gpwUtilisateurInconnu OU nCode = gpwMotPasseInvalide) → le message « Erreur de connexion [ErreurInfo(errRésumé)] » est affiché
    // - [FEN_GPU_WD_Login/Controle_Validite_Expiration_MotPasse/R1] FEN_GPU_WD_Login › Enregistrer le mot de passe : si HLitRechercheDernier(GPU_HistoMdp, Login, SAI_Login) ET dDateActuelle > dDateButoire → le message « Votre mot de passe à expiré. Changez votre mot de passe. » est affiché
    return this.repository.create(input);
  }

  async update(id: string, input: Partial<GpuHistoMdp>): Promise<GpuHistoMdp> {
    // Règles d'origine relevées sur les écrans (à réécrire ici) :
    // - [FEN_GPU_WD_Login/Controle_Validite_Expiration_MotPasse/R1] FEN_GPU_WD_Login › Enregistrer le mot de passe : si HLitRechercheDernier(GPU_HistoMdp, Login, SAI_Login) ET dDateActuelle > dDateButoire → le message « Votre mot de passe à expiré. Changez votre mot de passe. » est affiché
    const row = await this.repository.update(id, input);
    if (!row) throw new BusinessError('not_found', `GPU_HistoMdp ${id} introuvable`);
    return row;
  }

  async remove(id: string): Promise<void> {
    if (!(await this.repository.remove(id))) throw new BusinessError('not_found', `GPU_HistoMdp ${id} introuvable`);
  }
}
