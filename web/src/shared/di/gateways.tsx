import { createContext, useContext, type ReactNode } from 'react';

/** Jeton d'un port : identifie l'adaptateur à fournir (app/gateways.ts). */
export interface Token<T> {
  readonly key: string;
  /** Type porté par le jeton (jamais lu à l'exécution). */
  readonly type?: T;
}

export function token<T>(key: string): Token<T> {
  return { key };
}

/** Adaptateurs fournis, par clé de jeton. */
export type Gateways = Map<string, unknown>;

export function provide<T>(port: Token<T>, adapter: T): [string, unknown] {
  return [port.key, adapter];
}

const GatewaysContext = createContext<Gateways>(new Map());

/** Fournit les adaptateurs à l'application (composition root : app/). */
export function GatewaysProvider({ gateways, children }: Readonly<{ gateways: Gateways; children: ReactNode }>) {
  return <GatewaysContext.Provider value={gateways}>{children}</GatewaysContext.Provider>;
}

/** Adaptateur fourni pour un port ; un port non branché est une erreur de câblage. */
export function useGateway<T>(port: Token<T>): T {
  const adapter = useContext(GatewaysContext).get(port.key);
  if (adapter === undefined) throw new Error(`Aucun adaptateur pour ${port.key} : le brancher dans app/gateways.ts`);
  return adapter as T;
}
