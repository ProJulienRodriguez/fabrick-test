import { analyserXml, decoderEntites, enfant, enfants, XmlIllisible } from './xml-simple';

describe('analyserXml', () => {
  it('lit éléments, attributs (préfixes retirés, xmlns ignorés) et texte', () => {
    const racine = analyserXml(
      '<?xml version="1.0"?><!-- note --><x:a xmlns:x="urn:essai" r:id=\'rId1\' b="1 &gt; 0"><x:c>un</x:c><c/><c><![CDATA[<brut>]]></c></x:a>',
    );
    expect(racine.nom).toBe('a');
    expect([...racine.attributs.entries()]).toEqual([['id', 'rId1'], ['b', '1 > 0']]);
    expect(enfants(racine, 'c').map((c) => c.texte)).toEqual(['un', '', '<brut>']);
    expect(enfant(racine, 'absent')).toBeUndefined();
  });

  it('accepte un « > » dans une valeur d’attribut', () => {
    expect(analyserXml('<a v="x>y"/>').attributs.get('v')).toBe('x>y');
  });

  it('refuse une DTD et un document mal formé', () => {
    expect(() => analyserXml('<!DOCTYPE a [<!ENTITY e "x">]><a>&e;</a>')).toThrow(XmlIllisible);
    expect(() => analyserXml('<a><b></a>')).toThrow(XmlIllisible);
    expect(() => analyserXml('<a v=x/>')).toThrow(XmlIllisible);
    expect(() => analyserXml('texte seul')).toThrow(XmlIllisible);
    expect(() => analyserXml('<a>')).toThrow(XmlIllisible);
  });
});

describe('decoderEntites', () => {
  it('décode les entités prédéfinies et numériques, laisse les autres', () => {
    expect(decoderEntites('&lt;&amp;&quot;&apos;&#233;&#xE9;&inconnue;')).toBe('<&"\'éé&inconnue;');
  });
});
