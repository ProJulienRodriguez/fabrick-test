import { complete, modulo97, sansEspace } from './texte-wlangage';

/*
 * Calcul de la clé R.I.B. — Fiche RIB/IBAN.Controle_Fiche_Local, « controle du rib » (l. 44 à 95 du
 * code d'origine, docs/origine/fiche_cccavet4.md) :
 *
 *   Wvar1=Complète(SansEspace(T4RIBBANQ),5)+Complète(SansEspace(T4RIBGUI),5)+Complète(SansEspace(T4RIBCPTE),11)+"00"
 *   POUR Wind=1 A 23 : LOCA=Milieu(SansEspace(Wvar1),Wind,1)
 *     chiffre gardé ; lettre majuscule : A,J=1 B,K,S=2 C,L,T=3 D,M,U=4 E,N,V=5 F,O,W=6 G,P,X=7 H,Q,Y=8 I,R,Z=9 ;
 *     tout autre caractère (espace, minuscule, ponctuation, position absente) = 0
 *   Wreste = (nombre de 23 chiffres) modulo 97 (division par morceaux, Boucle1)
 *   LOCA=Droite("00"+(97-Wreste),2)
 *
 * Conservé tel quel : SansEspace s'applique à la chaîne complète, donc un code banque vide (cinq
 * espaces de tête) décale les chiffres suivants, comme à l'origine.
 */

const VALEUR_DES_LETTRES: Readonly<Record<string, string>> = {
  A: '1', J: '1',
  B: '2', K: '2', S: '2',
  C: '3', L: '3', T: '3',
  D: '4', M: '4', U: '4',
  E: '5', N: '5', V: '5',
  F: '6', O: '6', W: '6',
  G: '7', P: '7', X: '7',
  H: '8', Q: '8', Y: '8',
  I: '9', R: '9', Z: '9',
};

/** Chiffre d'un caractère du RIB (boucle POUR Wind=1 A 23). */
function chiffreDuCaractere(caractere: string): string {
  if (caractere >= '0' && caractere <= '9' && caractere.length === 1) return caractere;
  return VALEUR_DES_LETTRES[caractere] ?? '0';
}

/** Clé R.I.B. calculée (deux chiffres) à partir du code banque, du code guichet et du numéro de compte. */
export function calculerCleRib(codeBanque: string, codeGuichet: string, numeroCompte: string): string {
  const wvar1 = sansEspace(
    complete(sansEspace(codeBanque), 5) + complete(sansEspace(codeGuichet), 5) + complete(sansEspace(numeroCompte), 11) + '00',
  );
  let wvar2 = '';
  for (let position = 0; position < 23; position++) wvar2 += chiffreDuCaractere(wvar1.charAt(position));
  const reste = modulo97(wvar2);
  return ('00' + String(97 - reste)).slice(-2);
}
