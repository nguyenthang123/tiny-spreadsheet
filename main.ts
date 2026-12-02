import * as fs from 'node:fs';
const I = process.env.MAKEFUN_INPUT_DIR ?? '/input', O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const [DI, VA, RE, NA, N_, NU, CI] = ['#DIV/0!', '#VALUE!', '#REF!', '#NAME?', '#N/A', '#NUM!', '#CIRC!'].map((e) => ({ e }));
const isE = (v: any) => v?.e;
const fin = (x: number) => (isFinite(x) ? x : NU);
const N = (v: any): any => {
  if (v === null) return 0;
  if (typeof v == 'string') {
    const m = /^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);
    return m ? (m[5] ? m[1] / 100 : +m[1]) : VA;
  }
  return typeof v == 'boolean' ? +v : v;
};
const T = (v: any): any =>
  v === null ? '' : typeof v == 'boolean' ? (v ? 'TRUE' : 'FALSE') : typeof v == 'number' ? (v ? '' + +v.toPrecision(15) : '0') : v;
const B = (v: any): any => {
  if (typeof v == 'string') {
    const u = v.toUpperCase();
    return u == 'TRUE' ? true : u == 'FALSE' ? false : VA;
  }
  return typeof v == 'number' ? v != 0 : v === null ? false : v;
};
const rank = (v: any) => (typeof v == 'number' ? 0 : typeof v == 'string' ? 1 : 2);
const cmp = (a: any, b: any) => {
  if (a === null) a = b === null ? 0 : [0, '', false][rank(b)];
  if (b === null) b = [0, '', false][rank(a)];
  const d = rank(a) - rank(b);
  if (d) return d;
  if (typeof a == 'string') (a = a.toLowerCase()), (b = b.toLowerCase());
  return a < b ? -1 : a > b ? 1 : 0;
};
const W = (v: any) => (isE(v) ? v : Math.trunc(v));
const dfc = (y: number, m: number, d: number) => {
  y -= +(m <= 2);
  const e = Math.floor(y / 400), yo = y - e * 400;
  return e * 146097 + yo * 365 + Math.floor(yo / 4) - Math.floor(yo / 100) + Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 1 - 719468;
};
const EP = dfc(1899, 12, 30);
const civ = (z: number) => {
  z += 719468;
  const e = Math.floor(z / 146097), doe = z - e * 146097;
  const yo = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  const doy = doe - (365 * yo + Math.floor(yo / 4) - Math.floor(yo / 100));
  const mp = Math.floor((5 * doy + 2) / 153);
  const m = mp + (mp < 10 ? 3 : -9);
  return [yo + e * 400 + +(m <= 2), m, doy - Math.floor((153 * mp + 2) / 5) + 1];
};

for (const id of fs.readdirSync(I)) {
  const cells = new Map<number, any>();
  const forms: any[] = [];
  const out: string[] = [];
  const val = (c: number, r: number): any => {
    const x = cells.get(r * 32 + c);
    if (!x) return null;
    if (x.f) {
      if (x.circ) return CI;
      if (x.v === undefined) {
        const v = x.f();
        x.v = v === null ? 0 : v;
      }
    }
    return x.v;
  };
  const cellsOf = (q: number[]) => {
    const o: any[] = [];
    for (let r = q[1]; r <= q[3]; r++) for (let c = q[0]; c <= q[2]; c++) o.push(val(c, r));
    return o;
  };
  // numbers read by SUM/AVERAGE/MIN/MAX: array or error
  const nums = (a: any[]) => {
    const o: number[] = [];
    for (const f of a) {
      if (f.q) {
        for (const v of cellsOf(f.q)) {
          if (isE(v)) return v;
          if (typeof v == 'number') o.push(v);
        }
      } else {
        const v = N(f());
        if (isE(v)) return v;
        o.push(v);
      }
    }
    return o;
  };
  const look = (v: any, l: any[], t: number) => {
    let k = -1;
    for (let i = 0; i < l.length; i++) {
      const x = l[i];
      if (x === null || isE(x) || rank(x) != rank(v)) continue;
      const o = cmp(x, v);
      if (!t) {
        if (!o) return i;
      } else if (t * o <= 0) k = i;
      else break;
    }
    return k;
  };
  const side = (a: any[], left: boolean) => {
    if (a.length < 1 || a.length > 2) return VA;
    const t = T(a[0]());
    if (isE(t)) return t;
    const n = a[1] ? W(N(a[1]())) : 1;
    if (isE(n)) return n;
    return n < 0 ? VA : left ? t.slice(0, n) : n ? t.slice(-n) : '';
  };
  const part = (a: any[], k: number) => {
    if (a.length != 1) return VA;
    let n = N(a[0]());
    if (isE(n)) return n;
    n = Math.floor(n);
    return n < 61 || n > 2958465 ? NU : civ(n + EP)[k];
  };
  const reduce = (a: any[], g: (xs: number[]) => any) => {
    const xs = nums(a);
    return isE(xs) ? xs : g(xs);
  };
  const sum = (xs: number[]) => {
    let s = 0;
    for (const x of xs) s += x;
    return s;
  };
  const F: any = {
    SUM: (a: any[]) => reduce(a, (xs) => fin(sum(xs))),
    AVERAGE: (a: any[]) => reduce(a, (xs) => (xs.length ? fin(sum(xs) / xs.length) : DI)),
    MIN: (a: any[]) => reduce(a, (xs) => xs.reduce((m, x) => (x < m ? x : m), xs.length ? xs[0] : 0)),
    MAX: (a: any[]) => reduce(a, (xs) => xs.reduce((m, x) => (x > m ? x : m), xs.length ? xs[0] : 0)),
    COUNT: (a: any[]) => {
      let n = 0;
      for (const f of a) {
        if (f.q) for (const v of cellsOf(f.q)) n += +(typeof v == 'number');
        else {
          const v = f();
          n += +(typeof v == 'number' || typeof v == 'boolean' || (typeof v == 'string' && !isE(N(v))));
        }
      }
      return n;
    },
    IF: (a: any[]) => {
      if (a.length < 2 || a.length > 3) return VA;
      const c = B(a[0]());
      return isE(c) ? c : c ? a[1]() : a[2] ? a[2]() : false;
    },
    VLOOKUP: (a: any[]) => {
      if (a.length < 3 || a.length > 4) return VA;
      const v = a[0]();
      if (isE(v)) return v;
      if (v === null) return N_;
      const q = a[1].q;
      if (!q) return VA;
      const col = W(N(a[2]()));
      if (isE(col)) return col;
      const ap = a[3] ? B(a[3]()) : true;
      if (isE(ap)) return ap;
      if (col < 1) return VA;
      if (col > q[2] - q[0] + 1) return RE;
      const k = look(v, cellsOf([q[0], q[1], q[0], q[3]]), +ap);
      return k < 0 ? N_ : val(q[0] + col - 1, q[1] + k);
    },
    INDEX: (a: any[]) => {
      if (a.length < 2 || a.length > 3) return VA;
      const q = a[0].q;
      if (!q) return VA;
      let row = W(N(a[1]())), col: any = 1;
      if (isE(row)) return row;
      if (a[2]) {
        col = W(N(a[2]()));
        if (isE(col)) return col;
      } else if (q[1] == q[3] && q[2] > q[0]) (col = row), (row = 1);
      if (row < 1 || col < 1) return VA;
      if (row > q[3] - q[1] + 1 || col > q[2] - q[0] + 1) return RE;
      return val(q[0] + col - 1, q[1] + row - 1);
    },
    MATCH: (a: any[]) => {
      if (a.length < 2 || a.length > 3) return VA;
      const v = a[0]();
      if (isE(v)) return v;
      if (v === null) return N_;
      const q = a[1].q;
      if (!q) return VA;
      let t: any = 1;
      if (a[2]) {
        t = W(N(a[2]()));
        if (isE(t)) return t;
        t = Math.sign(t);
      }
      if (q[1] != q[3] && q[0] != q[2]) return N_;
      const k = look(v, cellsOf(q), t);
      return k < 0 ? N_ : k + 1;
    },
    CONCAT: (a: any[]) => {
      let s = '';
      for (const f of a)
        for (const v of f.q ? cellsOf(f.q) : [f()]) {
          const t = T(v);
          if (isE(t)) return t;
          s += t;
        }
      return s;
    },
    LEFT: (a: any[]) => side(a, true),
    RIGHT: (a: any[]) => side(a, false),
    LEN: (a: any[]) => {
      if (a.length != 1) return VA;
      const t = T(a[0]());
      return isE(t) ? t : t.length;
    },
    DATE: (a: any[]) => {
      if (a.length != 3) return VA;
      const p: number[] = [];
      for (const f of a) {
        const x = W(N(f()));
        if (isE(x)) return x;
        p.push(x);
      }
      const [y, m, d] = p;
      if (y < 1900 || y > 9999) return NU;
      const ms = y * 12 + m - 1, yy = Math.floor(ms / 12);
      const s = dfc(yy, ms - yy * 12 + 1, 1) + d - 1 - EP;
      return s < 61 || s > 2958465 ? NU : s;
    },
    YEAR: (a: any[]) => part(a, 0),
    MONTH: (a: any[]) => part(a, 1),
    DAY: (a: any[]) => part(a, 2),
  };
  const bin = (op: string, a: any, b: any) => {
    if (op == '&') {
      const s = T(a);
      if (isE(s)) return s;
      const t = T(b);
      return isE(t) ? t : s + t;
    }
    if ('<=>'.includes(op[0])) {
      if (isE(a)) return a;
      if (isE(b)) return b;
      const o = cmp(a, b);
      return op == '=' ? !o : op == '<>' ? !!o : op == '<' ? o < 0 : op == '>' ? o > 0 : op == '<=' ? o <= 0 : o >= 0;
    }
    const x = N(a);
    if (isE(x)) return x;
    const y = N(b);
    if (isE(y)) return y;
    if (op == '+') return fin(x + y);
    if (op == '-') return fin(x - y);
    if (op == '*') return fin(x * y);
    if (op == '/') return y ? fin(x / y) : DI;
    if (!x && !y) return NU;
    if (!x && y < 0) return DI;
    const p = x ** y;
    return p != p ? NU : fin(p);
  };
  const parse = (src: string, deps: number[][]) => {
    const re = /\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?([A-Z])\$?([1-9]\d{0,2})(?::\$?([A-Z])\$?([1-9]\d{0,2}))?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
    const ts: any[] = [];
    let m: any;
    while (re.lastIndex < src.length && /\S/.test(src.slice(re.lastIndex)) && (m = re.exec(src))) ts.push(m);
    let i = 0;
    const op = (v: string) => ts[i] && ts[i][9] == v;
    const lvl = (next: () => any, ops: string[]) => () => {
      let a = next();
      while (ts[i] && ops.includes(ts[i][9])) {
        const o = ts[i++][9], l = a, r = next();
        a = () => bin(o, l(), r());
      }
      return a;
    };
    const prim = (): any => {
      const t = ts[i++];
      if (t[1]) return () => +t[1];
      if (t[2]) {
        const s = t[2].slice(1, -1).replaceAll('""', '"');
        return () => s;
      }
      if (t[3]) {
        const c1 = t[4].charCodeAt(0) - 64, r1 = +t[5];
        const c2 = t[6] ? t[6].charCodeAt(0) - 64 : c1, r2 = t[6] ? +t[7] : r1;
        const q = [Math.min(c1, c2), Math.min(r1, r2), Math.max(c1, c2), Math.max(r1, r2)];
        deps.push(q);
        const f: any = t[6] ? () => VA : () => val(c1, r1);
        f.q = q;
        return f;
      }
      if (t[8]) {
        const w = t[8].toUpperCase();
        if (op('(')) {
          i++;
          const args: any[] = [];
          if (!op(')')) {
            args.push(cmpL());
            while (op(',')) i++, args.push(cmpL());
          }
          i++;
          const g = Object.hasOwn(F, w) ? F[w] : null;
          return g ? () => g(args) : () => NA;
        }
        return w == 'TRUE' ? () => true : w == 'FALSE' ? () => false : () => NA;
      }
      const e = cmpL();
      i++;
      return e;
    };
    const un = (): any => {
      if (op('-')) {
        i++;
        const a = un();
        return () => {
          const x = N(a());
          return isE(x) ? x : x ? -x : 0;
        };
      }
      if (op('+')) {
        i++;
        const a = un();
        return () => a();
      }
      return prim();
    };
    const pct = () => {
      let a = un();
      while (op('%')) {
        i++;
        const b = a;
        a = () => {
          const x = N(b());
          return isE(x) ? x : x / 100;
        };
      }
      return a;
    };
    const cmpL = lvl(lvl(lvl(lvl(lvl(pct, ['^']), ['*', '/']), ['+', '-']), ['&']), ['=', '<>', '<', '>', '<=', '>=']);
    return cmpL();
  };
  const text = fs.readFileSync(`${I}/${id}/workbook.txt`, 'utf8');
  for (const line of text.split('\n')) {
    if (!line) continue;
    const t = line.indexOf('\t'), ref = line.slice(0, t), s = line.slice(t + 1);
    const x: any = { ref, c: ref.charCodeAt(0) - 64, r: +ref.slice(1) };
    if (s[0] == '=') (x.d = []), (x.f = parse(s.slice(1), x.d)), forms.push(x);
    else x.v = s[0] == "'" ? s.slice(1) : s == 'TRUE' ? true : s == 'FALSE' ? false : /^-?\d+(\.\d+)?$/.test(s) ? +s : s;
    cells.set(x.r * 32 + x.c, x);
  }
  for (const x of forms) x.out = forms.filter((g) => x.d.some((q: number[]) => g.c >= q[0] && g.c <= q[2] && g.r >= q[1] && g.r <= q[3]));
  for (const x of forms) {
    const seen = new Set(), st = [...x.out];
    while (st.length) {
      const g = st.pop();
      if (g == x) {
        x.circ = 1;
        break;
      }
      if (!seen.has(g)) seen.add(g), st.push(...g.out);
    }
  }
  for (const x of forms) {
    const v = val(x.c, x.r);
    out.push(`${x.ref}\t${isE(v) ? v.e : typeof v == 'boolean' ? (v ? 'TRUE' : 'FALSE') : typeof v == 'string' ? JSON.stringify(v) : '' + v}\n`);
  }
  fs.mkdirSync(`${O}/${id}`, { recursive: true });
  fs.writeFileSync(`${O}/${id}/values.txt`, out.join(''));
}
