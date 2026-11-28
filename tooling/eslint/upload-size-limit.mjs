/*
 * Téléversement sans plafond de taille — le risque derrière le hotspot Sonar S5693.
 *
 * Pourquoi une règle maison en plus de `sonarjs/content-length` : celle-ci ne contrôle que les
 * appels DIRECTS `multer({...})`. Or Nest ne les écrit jamais ainsi : les options partent dans
 * `FileInterceptor('champ', options)`, souvent définies dans un autre fichier (`*.upload.ts`).
 * Sans limite, multer accepte un fichier de taille illimitée, écrit sur le volume.
 *
 * Deux contrôles, chacun local à un fichier :
 * - un intercepteur de fichier reçoit TOUJOURS ses options (sinon : défauts multer, sans limite) ;
 * - un objet d'options multer (son `storage` vaut `diskStorage(…)` / `memoryStorage(…)`, appel
 *   nu ou `multer.…`) déclare `limits: { fileSize }`. Une simple clé `storage` ne suffit pas :
 *   les specs nomment ainsi leurs doublures de port.
 */
const INTERCEPTOR_OPTIONS_INDEX = {
  FileInterceptor: 1,
  FilesInterceptor: 2,
  FileFieldsInterceptor: 1,
  AnyFilesInterceptor: 0,
};

const keyName = (property) => {
  if (property.type !== 'Property' || property.computed) return null;
  return property.key.type === 'Identifier' ? property.key.name : property.key.value;
};

const findProperty = (object, name) => object.properties.find((p) => keyName(p) === name);

const MULTER_STORAGES = new Set(['diskStorage', 'memoryStorage']);

function isMulterStorage(value) {
  if (value?.type !== 'CallExpression') return false;
  const { callee } = value;
  if (callee.type === 'Identifier') return MULTER_STORAGES.has(callee.name);
  return callee.type === 'MemberExpression' && !callee.computed && MULTER_STORAGES.has(callee.property.name);
}

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: 'Exige une limite de taille sur tout téléversement multer (Sonar S5693)' },
    messages: {
      missingOptions:
        "{{name}} sans options : multer applique alors ses défauts, SANS limite de taille. Passer des options avec `limits: { fileSize }`.",
      missingLimit: "Options de téléversement sans `limits: { fileSize }` : la taille des fichiers n'est pas plafonnée.",
    },
    schema: [],
  },
  create(context) {
    return {
      CallExpression(node) {
        if (node.callee.type !== 'Identifier') return;
        const index = INTERCEPTOR_OPTIONS_INDEX[node.callee.name];
        if (index !== undefined && node.arguments.length <= index) {
          context.report({ node, messageId: 'missingOptions', data: { name: node.callee.name } });
        }
      },
      ObjectExpression(node) {
        if (!isMulterStorage(findProperty(node, 'storage')?.value)) return;
        const limits = findProperty(node, 'limits');
        const ok = limits?.value.type === 'ObjectExpression' && findProperty(limits.value, 'fileSize');
        if (!ok) context.report({ node, messageId: 'missingLimit' });
      },
    };
  },
};
