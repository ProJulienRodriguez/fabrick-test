/* Surface publique de l'entité : modèle et port. L'adaptateur reste dans infrastructure/, branché par app/. */
export type { Messageseditions } from './model/messageseditions';
export { messageseditionsGateway, type MessageseditionsGateway } from './api/messageseditions.gateway';
