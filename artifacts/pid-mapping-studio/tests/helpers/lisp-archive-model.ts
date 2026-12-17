// Deliberately small AutoLISP model for the GENERATED archival transaction.
// It models entity/layer/XData operations, not AutoCAD geometry or DWG I/O.
type Sym = { symbol: string };
type Value = null | boolean | number | string | Sym | Pair | Value[] | Selection | Error;
class Pair {
  constructor(public key: Value, public value: Value) {}
}
class Selection {
  constructor(public entities: string[]) {}
}
const sym = (name: string): Sym => ({ symbol: name.toLowerCase() });
const isSym = (value: Value): value is Sym =>
  value !== null && typeof value === 'object' && 'symbol' in value;
const truth = (value: Value) =>
  value !== null && value !== false && !(Array.isArray(value) && value.length === 0);
const list = (value: Value): Value[] => {
  if (value === null) return [];
  if (!Array.isArray(value)) throw new Error('Expected a Lisp list (not a selection set)');
  return value;
};
const first = (value: Value): Value => value instanceof Pair ? value.key : list(value)[0] ?? null;
const rest = (value: Value): Value => value instanceof Pair ? value.value : list(value).slice(1);
const assoc = (key: Value, value: Value): Value =>
  list(value).find((entry) => first(entry) === key) ?? null;
const field = (key: Value, value: Value): Value => {
  const found = assoc(key, value);
  return found === null ? null : rest(found);
};
function parse(source: string): Value[] {
  const tokens = (source.match(/;[^\n]*|"(?:\\.|[^"\\])*"|[()']|[^\s()']+/g) ?? [])
    .filter((token) => !token.startsWith(';'));
  let index = 0;
  function expression(): Value {
    const token = tokens[index++];
    if (token === '(') {
      const values: Value[] = [];
      while (tokens[index] !== ')') {
        if (index >= tokens.length) throw new Error('Unclosed Lisp list');
        if (tokens[index] === '.') {
          index++;
          const tail = expression();
          if (tokens[index++] !== ')' || values.length !== 1) throw new Error('Unsupported dotted list');
          return new Pair(values[0], tail);
        }
        values.push(expression());
      }
      index++;
      return values;
    }
    if (token === "'") return [sym('quote'), expression()];
    if (token.startsWith('"')) return JSON.parse(token);
    return /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(token) ? Number(token) : sym(token);
  }
  const values: Value[] = [];
  while (index < tokens.length) values.push(expression());
  return values;
}
type RecordData = { data: Value[]; apps: Map<string, Value[]> };
export class LispArchiveModel {
  private functions = new Map<string, Value[]>();
  private scopes = [new Map<string, Value>()];
  private natives = new Map<string, (...args: Value[]) => Value>();
  private records = new Map<string, RecordData>();
  private apps = new Set<string>(['PIDPAGE']);
  readonly events: string[] = [];
  failMove: string | null = null;
  throwMove: string | null = null;
  failLog = false;
  validGeometry = true;

  constructor(source: string) {
    for (const node of parse(source)) {
      if (Array.isArray(node) && isSym(node[0]) && node[0].symbol === 'defun') {
        this.functions.set((node[1] as Sym).symbol, node.slice(2));
      }
    }
    this.installNatives();
    this.set('*p2dwg-replacement-validation*', [true, 2, 0, 0, 0, 1, 0.5]);
    this.set('*p2dwg-entity-map-path*', 'local-map.log');
  }
  set(name: string, value: Value) { this.scopes[0].set(name.toLowerCase(), value); }
  private get(name: string): Value {
    if (name === 'nil') return null;
    if (name === 't') return true;
    for (const scope of [...this.scopes].reverse()) if (scope.has(name)) return scope.get(name)!;
    return null;
  }
  private assign(name: string, value: Value) {
    const scope = [...this.scopes].reverse().find((candidate) => candidate.has(name)) ?? this.scopes[0];
    scope.set(name, value);
  }
  private sequence(values: Value[]): Value {
    let result: Value = null;
    for (const node of values) result = this.evaluate(node);
    return result;
  }
  private evaluate(value: Value): Value {
    if (isSym(value)) return this.get(value.symbol);
    if (!Array.isArray(value)) return value;
    if (!value.length) return null;
    const name = (value[0] as Sym).symbol;
    const args = value.slice(1);
    switch (name) {
      case 'quote': return args[0];
      case 'progn': return this.sequence(args);
      case 'setq': {
        let result: Value = null;
        for (let i = 0; i < args.length; i += 2) {
          result = this.evaluate(args[i + 1]);
          this.assign((args[i] as Sym).symbol, result);
        }
        return result;
      }
      case 'if': return truth(this.evaluate(args[0])) ? this.evaluate(args[1]) : this.evaluate(args[2] ?? null);
      case 'and': {
        let result: Value = true;
        for (const arg of args) { result = this.evaluate(arg); if (!truth(result)) return null; }
        return result;
      }
      case 'or':
        for (const arg of args) { const result = this.evaluate(arg); if (truth(result)) return result; }
        return null;
      case 'cond':
        for (const arg of args) {
          const clause = list(arg);
          if (truth(this.evaluate(clause[0]))) return this.sequence(clause.slice(1));
        }
        return null;
      case 'while': {
        let iterations = 0;
        while (truth(this.evaluate(args[0]))) {
          if (++iterations > 5000) throw new Error('Lisp loop limit');
          this.sequence(args.slice(1));
        }
        return null;
      }
      case 'repeat': {
        const count = this.evaluate(args[0]) as number;
        let result: Value = null;
        for (let i = 0; i < count; i++) result = this.sequence(args.slice(1));
        return result;
      }
      case 'foreach':
        for (const entry of list(this.evaluate(args[1]))) {
          this.assign((args[0] as Sym).symbol, entry);
          this.sequence(args.slice(2));
        }
        return null;
      default: return this.invoke(name, args.map((arg) => this.evaluate(arg)));
    }
  }
  private invokeFunction(fn: Value, args: Value[]): Value {
    if (isSym(fn)) return this.invoke(fn.symbol, args);
    const lambda = list(fn);
    if (!isSym(lambda[0]) || lambda[0].symbol !== 'lambda') throw new Error('Unknown function');
    return this.runFunction(lambda.slice(1), args);
  }
  private runFunction(definition: Value[], args: Value[]): Value {
    const names = list(definition[0]) as Sym[];
    const scope = new Map<string, Value>();
    let local = false, index = 0;
    for (const name of names) {
      if (name.symbol === '/') { local = true; continue; }
      scope.set(name.symbol, local ? null : args[index++] ?? null);
    }
    this.scopes.push(scope);
    try { return this.sequence(definition.slice(1)); }
    finally { this.scopes.pop(); }
  }
  invoke(name: string, args: Value[] = []): Value {
    const native = this.natives.get(name.toLowerCase());
    if (native) return native(...args);
    const definition = this.functions.get(name.toLowerCase());
    if (!definition) throw new Error(`Unmodeled function: ${name}`);
    return this.runFunction(definition, args);
  }
  addLayer(name: string, color = 3, flags = 0) {
    this.records.set(`L:${name}`, { data: [
      new Pair(-1, `L:${name}`), new Pair(0, 'LAYER'), new Pair(2, name),
      new Pair(62, color), new Pair(70, flags), new Pair(6, 'CONTINUOUS'), new Pair(370, 25),
    ], apps: new Map() });
  }
  addEntity(handle: string, layer: string, type = 'LINE') {
    const data: Value[] = [
      new Pair(-1, handle), new Pair(0, type), new Pair(5, handle), new Pair(8, layer),
    ];
    if (type === 'INSERT') data.push(new Pair(2, 'APPROVED_PUMP'), new Pair(41, 2),
      new Pair(42, 2), new Pair(50, 0), new Pair(10, [10, 10, 0]));
    this.records.set(handle, { data, apps: new Map([['PIDPAGE', ['PIDPAGE', new Pair(1000, 'SOURCE_01')]]]) });
  }
  setEntityField(handle: string, code: number, value: Value) {
    const record = this.records.get(handle);
    if (!record) throw new Error('Missing modeled entity');
    record.data = [...record.data.filter((entry) => first(entry) !== code), new Pair(code, value)];
  }
  entityField(handle: string, code: number): Value { return field(code, this.records.get(handle)?.data ?? []); }
  mockFunction(name: string, implementation: (...args: any[]) => Value) {
    this.natives.set(name.toLowerCase(), implementation);
  }
  selection(...handles: string[]): Value { return new Selection(handles); }
  layer(handle: string) { return field(8, this.records.get(handle)?.data ?? []) as string; }
  layerState(name: string) {
    const record = this.records.get(`L:${name}`);
    return record ? { color: field(62, record.data), flags: field(70, record.data) } : null;
  }
  payload(handle: string) { return this.records.get(handle)?.apps.get('PIDMAPLINK') ?? null; }
  appPayload(handle: string, app: string) { return this.records.get(handle)?.apps.get(app) ?? null; }
  hasPageLink(handle: string) { return this.records.get(handle)?.apps.has('PIDPAGE') ?? false; }
  has(handle: string) { return this.records.has(handle); }
  reload(): LispArchiveModel {
    const copy = new LispArchiveModel('');
    copy.functions = this.functions;
    copy.apps = new Set(this.apps);
    copy.records = new Map([...this.records].map(([id, record]) =>
      [id, { data: [...record.data], apps: new Map(record.apps) }]));
    return copy;
  }
  private installNatives() {
    const native = (name: string, fn: (...args: any[]) => Value) => this.natives.set(name.toLowerCase(), fn);
    native('list', (...args) => args);
    native('cons', (a, b) => Array.isArray(b) ? [a, ...b] : b === null ? [a] : new Pair(a, b));
    native('car', first); native('cdr', rest);
    native('cadr', (v) => first(rest(v))); native('caddr', (v) => first(rest(rest(v))));
    native('nth', (i, v) => list(v)[i] ?? null);
    native('assoc', assoc);
    native('subst', (replacement, previous, values) =>
      list(values).map((entry) => entry === previous ? replacement : entry));
    native('append', (...values) => values.flatMap(list));
    native('reverse', (v) => [...list(v)].reverse());
    native('length', (v) => list(v).length);
    native('listp', (v) => v === null || Array.isArray(v) || v instanceof Pair);
    native('null', (v) => !truth(v)); native('not', (v) => !truth(v));
    native('=', (a, b) => a === b); native('/=', (a, b) => a !== b);
    native('>', (a, b) => a > b); native('<', (a, b) => a < b);
    native('>=', (a, b) => a >= b); native('<=', (a, b) => a <= b);
    native('+', (a, b) => a + b); native('-', (a, b) => b === undefined ? -a : a - b);
    native('*', (a, b) => a * b);
    native('/', (a, b) => a / b);
    native('distof', (v) => Number.isFinite(Number(v)) ? Number(v) : null);
    native('1+', (v) => v + 1); native('1-', (v) => v - 1);
    native('logand', (a, b) => a & b); native('abs', Math.abs);
    native('equal', (a, b, tolerance = 0) => {
      if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= tolerance;
      if (Array.isArray(a) && Array.isArray(b)) return JSON.stringify(a) === JSON.stringify(b);
      return a === b;
    });
    native('strcase', (v) => v.toUpperCase()); native('strlen', (v) => v.length);
    native('substr', (v, start, length) => length === undefined ? v.slice(start - 1) : v.slice(start - 1, start - 1 + length));
    native('strcat', (...v) => v.join('')); native('itoa', String);
    native('rtos', (v) => String(v)); native('vl-princ-to-string', (v) => JSON.stringify(v));
    native('vl-prin1-to-string', (v) => JSON.stringify(v));
    native('read', (v) => {
      try { return JSON.parse(v); } catch { return parse(v)[0]; }
    });
    native('numberp', (v) => typeof v === 'number');
    native('vl-string-search', (needle, value, start = 0) => {
      const index = value.indexOf(needle, start); return index < 0 ? null : index;
    });
    native('wcmatch', (value, patterns) => String(patterns).split(',').some((pattern) => {
      let regex = '';
      for (let i = 0; i < pattern.length; i++) {
        const c = pattern[i];
        if (c === '*') regex += '.*';
        else if (c === '?') regex += '.';
        else if (c === '#') regex += '[0-9]';
        else if (c === '[') {
          const end = pattern.indexOf(']', i + 1);
          if (end < 0) throw new Error('Malformed modeled wildcard');
          regex += '[' + pattern.slice(i + 1, end).replace(/^~/, '^') + ']'; i = end;
        } else regex += c.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&');
      }
      return new RegExp(`^${regex}$`, 's').test(String(value));
    }));
    native('vl-string-translate', (from, to, v) => v.split(from).join(to));
    native('chr', (value) => String.fromCharCode(value));
    native('vl-string-trim', (characters, value) => {
      const trimSet = new Set(String(characters).split(''));
      let start = 0, end = String(value).length;
      while (start < end && trimSet.has(String(value)[start])) start++;
      while (end > start && trimSet.has(String(value)[end - 1])) end--;
      return String(value).slice(start, end);
    });
    native('max', (...values) => Math.max(...values));
    native('initget', () => null);
    native('ssadd', (entity = null, selection = null) => {
      const target = selection instanceof Selection ? selection : new Selection([]);
      if (entity !== null && !target.entities.includes(String(entity))) target.entities.push(String(entity));
      return target;
    });
    native('member', (v, values) => { const i = list(values).indexOf(v); return i < 0 ? null : list(values).slice(i); });
    native('mapcar', (fn, values) => list(values).map((v) => this.invokeFunction(fn, [v])));
    native('vl-remove-if', (fn, values) => list(values).filter((v) => !truth(this.invokeFunction(fn, [v]))));
    native('vl-remove-if-not', (fn, values) => list(values).filter((v) => truth(this.invokeFunction(fn, [v]))));
    native('vl-sort', (values) => [...new Set(list(values))].sort());
    native('vl-catch-all-apply', (fn, args) => {
      try { return this.invokeFunction(fn, list(args)); }
      catch (error) { return error as Error; }
    });
    native('vl-catch-all-error-p', (v) => v instanceof Error);
    native('vl-catch-all-error-message', (v) => v.message);
    native('sslength', (v) => (v as Selection).entities.length);
    native('ssname', (v, i) => (v as Selection).entities[i]);
    native('ssget', (_mode, filter) => {
      const layer = field(8, filter);
      const handles = [...this.records].filter(([id, r]) => !id.startsWith('L:') && field(8, r.data) === layer).map(([id]) => id);
      return handles.length ? new Selection(handles) : null;
    });
    native('tblobjname', (table, name) => table === 'LAYER' && this.records.has(`L:${name}`) ? `L:${name}` : null);
    native('tblsearch', (table, name) => {
      if (table === 'APPID') return this.apps.has(name) ? [new Pair(2, name)] : null;
      // AutoCAD's table lookup is a subset, not the full entity DXF record.
      return this.records.get(`L:${name}`)?.data.filter(pair => first(pair) !== 370) ?? null;
    });
    native('regapp', (app) => { if (this.apps.has(app)) return null; this.apps.add(app); return app; });
    native('handent', (handle) => this.records.has(handle) ? handle : null);
    native('entget', (id, apps) => {
      const record = this.records.get(id);
      if (!record) return null;
      const requested = list(apps ?? null);
      const payloads = [...record.apps].filter(([app]) => requested.includes('*') || requested.includes(app)).map(([, payload]) => payload);
      return [...record.data, ...(payloads.length ? [[-3, ...payloads]] : [])];
    });
    native('entmod', (data) => {
      const id = field(-1, data) as string;
      const record = this.records.get(id);
      if (!record) return null;
      const oldLayer = field(8, record.data) as string;
      const newLayer = field(8, data) as string;
      if (oldLayer && newLayer !== oldLayer && id === this.throwMove) throw new Error('Injected move exception');
      if (oldLayer && newLayer !== oldLayer && id === this.failMove) return null;
      if (oldLayer && [oldLayer, newLayer].some((layer) =>
        ((this.layerState(layer)?.flags as number) & 4) !== 0)) return null;
      record.data = list(data).filter((pair) => first(pair) !== -3);
      for (const payload of list(rest(assoc(-3, data)))) {
        const values = list(payload), app = values[0] as string;
        if (values.length === 1) record.apps.delete(app); else record.apps.set(app, values);
      }
      return data;
    });
    native('entupd', (id) => this.records.has(id) ? id : null);
    native('entmake', (data) => {
      const name = field(2, data) as string;
      this.records.set(`L:${name}`, { data: [new Pair(-1, `L:${name}`), ...list(data)], apps: new Map() });
      return data;
    });
    native('entnext', (after) => {
      const ids = [...this.records.keys()].filter((id) => !id.startsWith('L:'));
      return ids[after ? ids.indexOf(after) + 1 : 0] ?? null;
    });
    native('entdel', (id) => { this.records.delete(id); return id; });
    native('vlax-ename->vla-object', (id) => id);
    native('vla-delete', (id) => {
      if (id.startsWith('L:') && [...this.records.values()].some((record) => field(8, record.data) === id.slice(2))) throw new Error('Layer in use');
      this.records.delete(id);
      return true;
    });
    native('vla-get-ActiveDocument', () => 'document');
    native('vlax-get-acad-object', () => 'application');
    native('prompt', () => null); native('princ', () => null);
    native('p2dwg-raise', (message) => { throw new Error(message); });
    native('p2dwg01-batch-log', (message) => { this.events.push(message); return true; });
    native('p2dwg01-write-replacement-log', () => !this.failLog);
    native('p2dwg01-write-text-log', () => !this.failLog);
    native('p2dwg01-current-overlay-valid-p', () => this.validGeometry);
  }
}
