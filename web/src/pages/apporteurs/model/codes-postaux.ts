/*
 * Code postal et ville (contrôle composé « CP et ville » des fiches de l'origine) : la ville se choisit
 * parmi celles dont le code postal commence par celui saisi (`CodePostal like '<cp>*'`) ; une seule
 * ville trouvée est prise d'office ; changer le code postal vide la ville.
 * À reprendre : l'ajout d'une ville absente de la table des villes (question « La ville '…' n'est pas
 * référencée… ») écrit ZCODESPOSTAUX, table d'un autre lot sans opération d'écriture pour cet écran.
 */
import { useState } from 'react';
import { zcodespostauxGateway, type Zcodespostaux } from '../../../entities/zcodespostaux';
import { useGateway } from '../../../shared/di';
import type { OptionListe } from '../../../shared/ui';

/** Villes dont le code postal commence par `codePostal` ; aucune sans code postal. */
export function villesDuCodePostal(codes: readonly Zcodespostaux[], codePostal: string): Zcodespostaux[] {
  const cp = codePostal.trim();
  if (cp === '') return [];
  return codes.filter((code) => (code.CodePostal ?? '').startsWith(cp));
}

/** Valeurs proposées pour la ville : celles du code postal, et la ville déjà enregistrée. */
export function optionsVilles(codes: readonly Zcodespostaux[], codePostal: string, villeCourante: string): OptionListe[] {
  const villes = [...new Set(villesDuCodePostal(codes, codePostal).map((code) => code.Ville ?? ''))].filter((ville) => ville !== '');
  if (villeCourante !== '' && !villes.includes(villeCourante)) villes.unshift(villeCourante);
  return villes.map((ville) => ({ valeur: ville, libelle: ville }));
}

/** Ville prise d'office : la seule ville du code postal, sinon aucune. */
export function villeUnique(codes: readonly Zcodespostaux[], codePostal: string): Zcodespostaux | undefined {
  const villes = villesDuCodePostal(codes, codePostal);
  return villes.length === 1 ? villes[0] : undefined;
}

/** Table des villes, lue par le port à la première saisie d'un code postal. */
export function useCodesPostaux(signaler: (message: string) => void) {
  const passerelle = useGateway(zcodespostauxGateway);
  const [codes, setCodes] = useState<Zcodespostaux[] | null>(null);
  const charger = () => {
    if (codes !== null) return;
    setCodes([]);
    passerelle
      .list()
      .then(setCodes)
      .catch((cause: Error) => signaler(cause.message));
  };
  return { codes: codes ?? [], charger };
}
