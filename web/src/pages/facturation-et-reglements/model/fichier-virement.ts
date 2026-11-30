/*
 * « Produire un fichier de virement » (DEC-40) : en attendant le port du composant local demandé au lead front, le
 * fichier SEPA dont le serveur rend le contenu est remis au poste par le navigateur (téléchargement), équivalent web du
 * dépôt dans le répertoire d'export (SAI_REP). Ce module sera remplacé par le port du socle à l'intégration.
 */

/** Nom du fichier : le virement et sa date, extension XML (format SEPA). */
export function nomFichierVirement(idVirement: number | undefined, dateVirement: string | undefined): string {
  const date = (dateVirement ?? '').slice(0, 10);
  return `virement-${idVirement ?? ''}${date ? `-${date}` : ''}.xml`;
}

/** Remet le contenu au poste sous forme de fichier téléchargé. */
export function produireFichierVirement(nom: string, contenu: string): void {
  const url = URL.createObjectURL(new Blob([contenu], { type: 'application/xml' }));
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = nom;
  document.body.appendChild(lien);
  lien.click();
  lien.remove();
  URL.revokeObjectURL(url);
}
