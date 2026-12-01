import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Aide, Badge, Bouton, Champ, ElementListe, Icone, Libelle, ListeElements, Repli, Saisie, Touche } from '../../../shared/ds';
import { fermer } from '../../../shared/router';
import { Message } from '../../../shared/ui';
import { ecritureParametreProvisoire } from '../model/ecriture-parametre-provisoire';
import { enregistrerMotDePasseSmtp } from '../model/ecriture-parametre.port';

/** Temps laissé pour lire « Enregistré. » avant de fermer la page. */
const DELAI_FERMETURE_MS = 1200;

/**
 * Page « SMTP : saisie du mot de passe » (lot L4 — Paramétrage), d'après sa maquette
 * (docs/maquettes/fen_smtpmdp.html) et sa spécification (docs/specs/fen_smtpmdp.md).
 *
 * Origine : un seul champ, le mot de passe du serveur d'envoi ; « Valider » écrit le paramètre
 * (famille « Dossier[Préférences] », clé « EmailingSMTPMDP ») chiffré, puis ferme l'écran ;
 * « Sortir » ferme l'écran sans rien écrire.
 */

/** Contrôles faits à l'enregistrement du paramètre, rappelés dans le repli de la maquette. */
const CONTROLES: ReadonlyArray<{ regle: string; ton: 'alerte' | 'danger'; nature: string; texte: string; cas: string }> = [
  { regle: 'COM-R127', ton: 'alerte', nature: 'Contrôle', texte: 'Famille : [famille] · Clé : [clé] · La famille doit être comprise entre 0 et 50 caractères', cas: 'Valider · famille du paramètre vide ou trop longue' },
  { regle: 'COM-R128', ton: 'alerte', nature: 'Contrôle', texte: 'Famille : [famille] · Clé : [clé] · La clé doit être comprise entre 0 et 50 caractères', cas: 'Valider · clé du paramètre vide ou trop longue' },
  { regle: 'COM-R129', ton: 'alerte', nature: 'Contrôle', texte: 'Famille : [famille] · Clé : [clé] · Valeur : [valeur] · La valeur doit être comprise entre 0 et 255 caractères', cas: 'Valider · mot de passe de plus de 255 caractères' },
  { regle: 'COM-R130', ton: 'danger', nature: 'Erreur', texte: "Le paramètre [famille] [clé] n'est pas défini comme un paramètre valide", cas: 'Valider · paramètre absent des définitions' },
  { regle: 'COM-R131', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] doit être un booléen (0,1)', cas: 'Valider · paramètre de type booléen' },
  { regle: 'COM-R132', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] doit être numérique', cas: 'Valider · paramètre de type numérique' },
  { regle: 'COM-R133', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] a comme nombre de décimale(s) : [nombre de décimales]', cas: 'Valider · trop de décimales' },
  { regle: 'COM-R134', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] a comme borne minimum : [borne minimum]', cas: 'Valider · valeur numérique ou date sous la borne minimum' },
  { regle: 'COM-R135', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] a comme borne maximum : [borne maximum]', cas: 'Valider · valeur numérique ou date au-dessus de la borne maximum' },
  { regle: 'COM-R136', ton: 'alerte', nature: 'Contrôle', texte: 'Le paramètre [titre] doit être une date', cas: 'Valider · paramètre de type date' },
];

export default function SmtpSaisieDuMotDePasse() {
  const [motDePasse, setMotDePasse] = useState('');
  const [message, setMessage] = useState('');
  const [ton, setTon] = useState<'succes' | 'erreur'>('erreur');
  // À reprendre : adaptateur provisoire, à remplacer par celui du port « paramètres » du socle branché par app/.
  const [ecriture] = useState(ecritureParametreProvisoire);

  // Origine : « Sortir » ferme l'écran sans rien écrire. La valeur rendue à la fermeture est masquée
  // dans les sources (« *** ») et aucun appelant n'est connu (spécification, « Accès ») : rien n'est rendu.
  function sortir() {
    fermer();
  }

  // Raccourci d'origine de « Sortir » : Échap (le raccourci Entrée de « Valider » passe par le formulaire).
  useEffect(() => {
    const touche = (event: KeyboardEvent) => {
      if (event.key === 'Escape') fermer();
    };
    window.addEventListener('keydown', touche);
    return () => window.removeEventListener('keydown', touche);
  }, []);

  async function valider(event?: FormEvent) {
    event?.preventDefault();
    // Origine : écriture du paramètre (famille « Dossier[Préférences] », clé « EmailingSMTPMDP ») avec la
    // valeur saisie, puis fermeture de l'écran. Le chiffrement (clé masquée dans les sources) devient le
    // rangement en coffre, côté serveur (DEC-21, DEC-42).
    // Les contrôles de l'écriture sont appliqués par le serveur (port « paramètres » du socle, DEC-13) ;
    // leur message revient de l'API et s'affiche tel quel :
    // [COM-R127] famille vide ou de plus de 50 caractères → « Famille : … Clé : … La famille doit être compris entre 0 et 50 caractéres »
    // [COM-R128] clé vide ou de plus de 50 caractères → « Famille : … Clé : … La clé doit être compris entre 0 et 50 caractéres »
    // [COM-R129] valeur de plus de 255 caractères → « Famille : … Clé : … Valeur : … La valeur doit être comprise entre 0 et 255 caractéres »
    // [COM-R130] paramètre absent des définitions ([COM-R7]) → « Le paramètre … … n'est pas défini comme un paramètre valide »
    // [COM-R131] à [COM-R138] : contrôles de type (booléen, numérique, décimales, bornes, date) de la définition.
    setMessage('');
    const resultat = await enregistrerMotDePasseSmtp(ecriture, motDePasse);
    if (!resultat.enregistre) {
      setMessage(resultat.message);
      setTon('erreur');
      return;
    }
    setMessage('Enregistré.');
    setTon('succes');
    // Laisse lire « Enregistré. » avant la fermeture d'origine.
    window.setTimeout(() => fermer(), DELAI_FERMETURE_MS);
  }

  return (
    <div className="auth__main" data-page={"smtp-saisie-du-mot-de-passe"}>
      <form className="auth__panel" onSubmit={(event) => void valider(event)} noValidate>
        <h1 className="auth__title">SMTP : saisie du mot de passe</h1>
        <Champ>
          <Libelle>Mot de passe SMTP</Libelle>
          <Saisie
            type="password"
            autoComplete="current-password"
            autoFocus
            maxLength={255}
            aria-describedby="smtp-mdp-aide"
            value={motDePasse}
            onChange={(event) => setMotDePasse(event.target.value)}
          />
          <Aide id="smtp-mdp-aide">
            255 caractères au plus. Valider : <Touche>Entrée</Touche> · sortir : <Touche>Échap</Touche>
          </Aide>
        </Champ>
        <Bouton type="submit" variante="principal" aria-keyshortcuts="Enter">
          <Icone nom="check" />
          Valider (Entrée)
        </Bouton>
        <Bouton aria-keyshortcuts="Escape" onClick={sortir}>
          <Icone nom="x" />
          Sortir (Échap)
        </Bouton>
        <Message texte={message} ton={ton} />
        <Repli titre="Contrôles à l'enregistrement">
          <ListeElements>
            {CONTROLES.map((controle) => (
              <ElementListe key={controle.regle}>
                <Badge ton={controle.ton}>{controle.nature}</Badge>
                <span className="list__main">
                  <strong>{controle.texte}</strong>
                  <small>{controle.cas}</small>
                </span>
              </ElementListe>
            ))}
          </ListeElements>
        </Repli>
      </form>
    </div>
  );
}
