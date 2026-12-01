import { adresseAcceptable, composerMessage } from './message-mime';

const DATE = new Date(Date.UTC(2025, 9, 6, 8, 30));

function decoder(texte: string): string {
  return texte.replace(/=\?UTF-8\?B\?([^?]*)\?=(?:\r\n )?/g, (_tout, code: string) => Buffer.from(code, 'base64').toString('utf8'));
}

describe('composerMessage', () => {
  const brut = composerMessage(
    {
      destinataires: ['contact@exemple', 'compta@exemple'],
      sujet: 'Relevé d’apports — campagne',
      corps: 'Bonjour,\n.\nCordialement',
      confirmationLecture: true,
      piecesJointes: [{ nom: 'Relevé 12.pdf', contenu: new Uint8Array([37, 80, 68, 70]), type: 'application/pdf', description: 'Relevé' }],
    },
    'cave@exemple',
    DATE,
  );

  it('pose les en-têtes : expéditeur, destinataires, objet encodé, date, accusé de lecture', () => {
    expect(brut).toContain('From: <cave@exemple>\r\n');
    expect(brut).toContain('To: <contact@exemple>,\r\n <compta@exemple>\r\n');
    expect(brut).toContain('Date: Mon, 06 Oct 2025 08:30:00 GMT\r\n');
    expect(brut).toContain('Disposition-Notification-To: <cave@exemple>\r\n');
    const objet = brut.slice(brut.indexOf('Subject: ') + 'Subject: '.length, brut.indexOf('\r\nDate: '));
    expect(decoder(objet)).toBe('Relevé d’apports — campagne');
    for (const ligne of objet.split('\r\n ')) expect(ligne.length).toBeLessThanOrEqual(75);
  });

  it('joint le corps en UTF-8 et la pièce jointe en base64, puis termine par « . » seul', () => {
    expect(brut).toContain(Buffer.from('Bonjour,\n.\nCordialement', 'utf8').toString('base64'));
    expect(brut).toContain('Content-Type: application/pdf; name="=?UTF-8?B?');
    expect(brut).toContain(`\r\n${Buffer.from('%PDF').toString('base64')}\r\n`);
    expect(brut.endsWith('--=_Partie_Courriel--\r\n.\r\n')).toBe(true);
  });

  it('n’ajoute pas d’accusé de lecture quand il n’est pas demandé ; un objet sur plusieurs lignes est encodé', () => {
    const sans = composerMessage(
      { destinataires: ['contact@exemple'], sujet: 'A\r\nBcc: x', corps: '', confirmationLecture: false, piecesJointes: [] },
      'cave@exemple',
      DATE,
    );
    expect(sans).not.toContain('Disposition-Notification-To');
    expect(sans).not.toContain('\r\nBcc:');
  });
});

describe('adresseAcceptable', () => {
  it('refuse une adresse vide ou porteuse d’espace, de fin de ligne, de chevron ou de virgule', () => {
    expect(adresseAcceptable('contact@exemple')).toBe(true);
    for (const adresse of ['', 'a b@exemple', 'a@exemple>\r\nRCPT', 'a,b@exemple']) expect(adresseAcceptable(adresse)).toBe(false);
  });
});
