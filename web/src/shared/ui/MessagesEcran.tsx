import { Badge, ElementListe, ListeElements, Repli } from '../ds';

/** Nature d'un message d'origine, telle que les maquettes l'affichent dans son badge. */
export type NatureMessage = 'Contrôle' | 'Erreur' | 'Question' | 'Information' | 'Avertissement';

/** Message d'origine d'un écran : sa nature, son texte, et quand il paraît. */
export interface MessageDocumente {
  nature: NatureMessage;
  texte: string;
  /** Action et condition qui le déclenchent. */
  contexte?: string;
}

const TON = { Contrôle: 'alerte', Avertissement: 'alerte', Erreur: 'danger', Question: 'info', Information: 'info' } as const;

interface Props {
  /** Titre du repli (« Messages de la liste », « Messages de la fiche »). */
  titre: string;
  messages: MessageDocumente[];
}

/** Repli fermé qui liste les messages d'origine de l'écran (maquettes : badge de nature, texte, contexte). */
export default function MessagesEcran({ titre, messages }: Readonly<Props>) {
  return (
    <Repli titre={titre}>
      <ListeElements>
        {messages.map((message) => (
          <ElementListe key={`${message.nature}-${message.texte}`}>
            <Badge ton={TON[message.nature]}>{message.nature}</Badge>
            <span className="list__main">
              <strong>{message.texte}</strong>
              {message.contexte && <small>{message.contexte}</small>}
            </span>
          </ElementListe>
        ))}
      </ListeElements>
    </Repli>
  );
}
