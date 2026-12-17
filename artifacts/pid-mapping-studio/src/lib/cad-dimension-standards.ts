type DxfValue = number | string;
type DxfProperty = readonly [number, DxfValue];

/** Read an extractor value without splitting semicolons inside quoted DXF text. */
function detailValue(detail: string, key: string): string | undefined {
  let start = 0;
  let quoted = false;
  let escaped = false;
  let depth = 0;
  for (let i = 0; i <= detail.length; i += 1) {
    const char = detail[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === '(') depth += 1;
    else if (char === ')') depth -= 1;
    if (i === detail.length || (char === ';' && !quoted && depth === 0)) {
      const field = detail.slice(start, i).trim();
      const equals = field.indexOf('=');
      if (field.slice(0, equals).trim().toLowerCase() === key.toLowerCase()) {
        return field.slice(equals + 1).trim();
      }
      start = i + 1;
    }
  }
  return undefined;
}

/** Strict data-only parser. Extractor text is never evaluated or emitted as code. */
function parsePairs(value: string): DxfProperty[] {
  if (/^nil$/i.test(value.trim())) return [];
  let offset = 0;
  const skip = () => { while (/\s/.test(value[offset] ?? '') && offset < value.length) offset += 1; };
  const consume = (text: string) => {
    skip();
    if (!value.startsWith(text, offset)) throw new Error('Invalid DXF property list.');
    offset += text.length;
  };
  const number = () => {
    skip();
    const token = value.slice(offset).match(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i)?.[0];
    if (!token || !Number.isFinite(Number(token))) throw new Error('Invalid DXF numeric property.');
    offset += token.length;
    return Number(token);
  };
  const string = () => {
    consume('"');
    let result = '';
    while (offset < value.length) {
      const char = value[offset++];
      if (char === '"') return result;
      if (char === '\\') {
        const escaped = value[offset++];
        if (escaped !== '\\' && escaped !== '"') throw new Error('Unsupported DXF string escape.');
        result += escaped;
      } else {
        if (char.charCodeAt(0) < 32) throw new Error('Invalid control character in DXF property.');
        result += char;
      }
    }
    throw new Error('Unterminated DXF string.');
  };
  consume('(');
  const result: DxfProperty[] = [];
  const codes = new Set<number>();
  while (true) {
    skip();
    if (value[offset] === ')') { offset += 1; break; }
    consume('(');
    const code = number();
    if (!Number.isInteger(code) || codes.has(code)) throw new Error('Duplicate or invalid DXF property code.');
    codes.add(code);
    consume('.');
    skip();
    const content = value[offset] === '"' ? string() : number();
    consume(')');
    result.push([code, content]);
    if (result.length > 200) throw new Error('Too many DXF properties.');
  }
  skip();
  if (offset !== value.length) throw new Error('Unexpected code after DXF properties.');
  return result;
}

function scalarCode(code: number): boolean {
  return (code >= 40 && code <= 99 && code !== 70) ||
    (code >= 140 && code <= 149) || (code >= 170 && code <= 179) ||
    (code >= 270 && code <= 299) || (code >= 370 && code <= 389) ||
    (code >= 420 && code <= 429) || (code >= 440 && code <= 459);
}

export function parseDimensionStyleDefinition(name: string, detail: string): {
  properties: DxfProperty[];
  resources: DxfProperty[];
} {
  const fail = (reason: string): never => {
    throw new Error(`Legends dimension style "${name}": ${reason} Re-extract it with the current local extractor; partial dimension settings are not substituted.`);
  };
  if (detailValue(detail, 'format') !== 'DXF_PROPERTIES_V1') fail('complete DXF properties are missing.');
  if (detailValue(detail, 'recordComplete') !== '1') fail('the complete native DXF table-record declaration is missing.');
  if (!/^(?:\(\s*\)|nil)$/i.test(detailValue(detail, 'unsupportedCodes') ?? '')) fail('unsupported source properties were reported.');
  try {
    const properties = parsePairs(detailValue(detail, 'dxfData') ?? '');
    const resources = parsePairs(detailValue(detail, 'resources') ?? '');
    if (!properties.every(([code, value]) =>
      (scalarCode(code) && typeof value === 'number') ||
      ([3, 4].includes(code) && typeof value === 'string'))) fail('invalid property type.');
    // Native DXF legally omits default-valued fields. Preserve that omission;
    // do not invent scale/arrow/text dimensions from a hard-coded fallback.
    if (!resources.every(([code, value]) => code >= 340 && code <= 347 && typeof value === 'string' && value.trim())) fail('invalid named resource.');
    if (!resources.some(([code]) => code === 340)) fail('the source text-style reference is missing.');
    return { properties, resources };
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Legends dimension style')) throw error;
    return fail(error instanceof Error ? error.message : 'invalid DXF properties.');
  }
}

export const dimensionStyleExtractorLisp = String.raw`
(defun pid:dim-scalar-code-p (code)
  (or (and (>= code 40) (<= code 99) (/= code 70))
      (and (>= code 140) (<= code 149)) (and (>= code 170) (<= code 179))
      (and (>= code 270) (<= code 299)) (and (>= code 370) (<= code 389))
      (and (>= code 420) (<= code 429)) (and (>= code 440) (<= code 459))))
(defun pid:dim-resource-name (value / entity)
  (setq entity (cond ((= (type value) 'ENAME) value)
                     ((= (type value) 'STR) (handent value))))
  (if entity (cdr (assoc 2 (entget entity))) nil))
(defun pid:dimension-style-detail (row / pair code value properties resources unsupported name)
  (setq properties nil resources nil unsupported nil)
  (foreach pair row
    (setq code (car pair) value (cdr pair))
    (cond
      ((member code '(-1 0 2 5 70 100 102 105 330)) nil)
      ((and (pid:dim-scalar-code-p code) (numberp value))
        (setq properties (cons pair properties)))
      ((and (member code '(3 4)) (= (type value) 'STR))
        (setq properties (cons pair properties)))
      ((and (>= code 340) (<= code 347))
        (setq name (pid:dim-resource-name value))
        (if name (setq resources (cons (cons code name) resources))
          (setq unsupported (cons code unsupported))))
      (T (setq unsupported (cons code unsupported)))))
  (strcat "format=DXF_PROPERTIES_V1;recordComplete=1;dxfData=" (vl-prin1-to-string (reverse properties))
    ";resources=" (vl-prin1-to-string (reverse resources))
    ";unsupportedCodes=" (vl-prin1-to-string (reverse unsupported))))
`;

export function createCadDimensionStandards(prefix: string): string {
  return `
(defun ${prefix}-dimension-property-code-p (code)
  (or (and (>= code 40) (<= code 99) (/= code 70))
      (and (>= code 140) (<= code 149)) (and (>= code 170) (<= code 179))
      (and (>= code 270) (<= code 299)) (and (>= code 340) (<= code 347))
      (and (>= code 370) (<= code 389)) (and (>= code 420) (<= code 429))
      (and (>= code 440) (<= code 459)) (member code '(3 4))))
(defun ${prefix}-apply-dimension-standards (/ spec name pairs pair code resource table reference entity data expected)
  (foreach spec *p2dwg-approved-dimension-styles*
    (setq name (car spec) pairs (cadr spec))
    (foreach resource (caddr spec)
      (setq code (car resource)
        table (cond ((= code 340) "STYLE") ((<= code 344) "BLOCK") (T "LTYPE"))
        reference (if (= table "BLOCK")
          (if (tblsearch "BLOCK" (cdr resource))
            (vlax-vla-object->ename (vla-item
              (vla-get-Blocks (vla-get-ActiveDocument (vlax-get-acad-object))) (cdr resource))) nil)
          (tblobjname table (cdr resource))))
      (if (null reference)
        (p2dwg-raise (strcat "Dimension style " name " requires missing " table " resource " (cdr resource)
          ". The source definition will not be approximated.")))
      (setq pairs (append pairs (list (cons code reference)))))
    (setq entity (tblobjname "DIMSTYLE" name))
    (if entity
      (progn
        ; Replace the complete property set, including native omissions.
        ; Template-only dimension overrides must not leak into the source style.
        (setq data (vl-remove-if
          '(lambda (entry) (${prefix}-dimension-property-code-p (car entry))) (entget entity)))
        (setq data (append data pairs))
        (if (not (entmod data)) (p2dwg-raise (strcat "Cannot update approved dimension style " name))))
      (if (not (entmake (append
          (list '(0 . "DIMSTYLE") '(100 . "AcDbSymbolTableRecord")
            '(100 . "AcDbDimStyleTableRecord") (cons 2 name) '(70 . 0)) pairs)))
        (p2dwg-raise (strcat "Cannot create approved dimension style " name))))
    (setq entity (tblobjname "DIMSTYLE" name) data (if entity (entget entity) nil))
    (foreach expected pairs
      (if (not (and (assoc (car expected) data)
                   (equal (cdr (assoc (car expected) data)) (cdr expected) 1e-8)))
        (p2dwg-raise (strcat "Dimension style verification failed: " name " group " (itoa (car expected))))))
    (${prefix}-batch-log (strcat "CAD_DIMENSION_STANDARD_APPLIED|" name
      "|PROPERTIES=" (itoa (length pairs))
      "|OMITTED_PROPERTIES=NATIVE_DXF_DEFAULTS|FONT_POLICY=ARIAL_NARROW|VERIFIED"))))
`;
}
