/** Table d'origine GPU_HistoMdp : une ligne, telle que l'API la renvoie (/gpu_histomdp). */
export interface GpuHistoMdp {
  IDGPU_HistoMdp?: number;
  Login?: string;
  Date_Maj?: string;
  MotPasse1?: string;
  MotPasse2?: string;
  MotPasse3?: string;
}

/** Corps de « Se connecter » (CONTRAT-LOT.md, POST /gpu_histomdp/se-connecter). */
export interface DemandeConnexion {
  login: string;
  motDePasse: string;
}

/** Réponse de « Se connecter » : l'utilisateur connecté et son droit superviseur. */
export interface SessionOuverte {
  login: string;
  superviseur: boolean;
}

/** État d'expiration du mot de passe d'un identifiant ([CON-R15], GET /gpu_histomdp/expiration). */
export interface EtatExpiration {
  expire: boolean;
  /** Renseigné seulement s'il reste 100 jours ou moins. */
  joursRestants: number | null;
}

/** Corps de « Enregistrer le mot de passe » (POST /gpu_histomdp/modifier-mot-de-passe). */
export interface DemandeModificationMotDePasse {
  login: string;
  ancienMotDePasse: string;
  nouveauMotDePasse: string;
}
