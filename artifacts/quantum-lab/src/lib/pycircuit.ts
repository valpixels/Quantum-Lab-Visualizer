import type { CircuitGate } from "@/lib/websocket";
import { NUM_QUBITS, NUM_STEPS } from "@/lib/quantum";

/**
 * A tiny, safe interpreter for a small Python-like language, so students can build circuits by writing code.
 * It never calls eval or new Function: the program is parsed and walked here, with a hard step limit.
 *
 * Supported: numbers, strings, True/False, lists, variables (=, +=, -=, *=), arithmetic (+ - * / // % **),
 * comparisons, and/or/not, for ... in range(...) / list, if/elif/else, def/return, print(...),
 * plus len, range, str, int, abs, min, max, list.append, and the circuit methods below.
 *
 *   qc = Circuit(2)
 *   qc.h(0)  qc.x(0)  qc.y(0)  qc.z(0)  qc.s(0)  qc.t(0)
 *   qc.cx(control, target)   qc.swap(a, b)   qc.measure(q)   qc.measure_all()
 */

export interface PyError {
  line: number;
  en: string;
  ar: string;
}

export interface PyResult {
  ok: boolean;
  gates: CircuitGate[];
  numQubits: number;
  output: string[];
  error?: PyError;
}

const MAX_OPS = 200_000;
const MAX_DEPTH = 30;
const MAX_OUTPUT_LINES = 200;

class PyFailure extends Error {
  constructor(public line: number, public en: string, public ar: string) {
    super(en);
  }
}

// ───────────────────────────── Tokenizer ─────────────────────────────

type Tok =
  | { k: "num"; v: number }
  | { k: "str"; v: string }
  | { k: "name"; v: string }
  | { k: "op"; v: string };

interface Line {
  no: number;
  indent: number;
  toks: Tok[];
}

const OPS3 = ["**=", "//="];
const OPS2 = ["==", "!=", "<=", ">=", "**", "//", "+=", "-=", "*=", "/="];
const OPS1 = "+-*/%()[],:.=<>";

function tokenize(src: string): Line[] {
  const lines: Line[] = [];
  const raw = src.replace(/\r\n?/g, "\n").split("\n");
  raw.forEach((text, i) => {
    const no = i + 1;
    let indent = 0;
    let p = 0;
    while (p < text.length && (text[p] === " " || text[p] === "\t")) {
      indent += text[p] === "\t" ? 4 : 1;
      p++;
    }
    const toks: Tok[] = [];
    while (p < text.length) {
      const c = text[p];
      if (c === " " || c === "\t") {
        p++;
      } else if (c === "#") {
        break;
      } else if (/[0-9]/.test(c) || (c === "." && /[0-9]/.test(text[p + 1] ?? ""))) {
        const m = /^[0-9]*\.?[0-9]*(?:[eE][+-]?[0-9]+)?/.exec(text.slice(p))!;
        toks.push({ k: "num", v: parseFloat(m[0]) });
        p += m[0].length;
      } else if (/[A-Za-z_]/.test(c)) {
        const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(text.slice(p))!;
        toks.push({ k: "name", v: m[0] });
        p += m[0].length;
      } else if (c === '"' || c === "'") {
        const end = text.indexOf(c, p + 1);
        if (end < 0) throw new PyFailure(no, "This text is missing its closing quote.", "هذا النص ينقصه علامة الاقتباس الختامية.");
        toks.push({ k: "str", v: text.slice(p + 1, end) });
        p = end + 1;
      } else {
        const three = text.slice(p, p + 3);
        const two = text.slice(p, p + 2);
        if (OPS3.includes(three)) {
          toks.push({ k: "op", v: three });
          p += 3;
        } else if (OPS2.includes(two)) {
          toks.push({ k: "op", v: two });
          p += 2;
        } else if (OPS1.includes(c)) {
          toks.push({ k: "op", v: c });
          p++;
        } else {
          throw new PyFailure(no, `I don't understand the symbol "${c}".`, `لا أفهم الرمز "${c}".`);
        }
      }
    }
    if (toks.length) lines.push({ no, indent, toks });
  });
  return lines;
}

// ───────────────────────────── Parser ─────────────────────────────

type Expr =
  | { t: "num"; v: number }
  | { t: "str"; v: string }
  | { t: "bool"; v: boolean }
  | { t: "name"; n: string }
  | { t: "list"; items: Expr[] }
  | { t: "bin"; op: string; l: Expr; r: Expr }
  | { t: "un"; op: string; e: Expr }
  | { t: "call"; f: Expr; args: Expr[] }
  | { t: "attr"; o: Expr; n: string }
  | { t: "index"; o: Expr; i: Expr };

type Stmt = { line: number } & (
  | { s: "assign"; name: string; op: string; e: Expr }
  | { s: "expr"; e: Expr }
  | { s: "for"; v: string; iter: Expr; body: Stmt[] }
  | { s: "if"; cond: Expr; body: Stmt[]; orelse: Stmt[] }
  | { s: "def"; name: string; params: string[]; body: Stmt[] }
  | { s: "return"; e: Expr | null }
  | { s: "pass" }
);

const KEYWORDS = new Set(["for", "in", "if", "elif", "else", "def", "return", "pass", "and", "or", "not", "True", "False", "import", "from", "while"]);

class Parser {
  private i = 0;
  private toks: Tok[] = [];
  private no = 0;

  constructor(private lines: Line[]) {}

  parseProgram(): Stmt[] {
    const out: Stmt[] = [];
    let pos = 0;
    const [stmts, next] = this.block(pos, 0);
    pos = next;
    if (pos < this.lines.length) {
      throw new PyFailure(this.lines[pos].no, "This line is indented too far or too little.", "هذا السطر مُزاح أكثر أو أقل من اللازم.");
    }
    out.push(...stmts);
    return out;
  }

  /** Parse statements starting at line index `pos` that all share indentation `indent`. */
  private block(pos: number, indent: number): [Stmt[], number] {
    const out: Stmt[] = [];
    while (pos < this.lines.length) {
      const ln = this.lines[pos];
      if (ln.indent < indent) break;
      if (ln.indent > indent) {
        throw new PyFailure(ln.no, "This line is indented more than the lines above it. Check your spaces.", "هذا السطر مُزاح أكثر من الأسطر فوقه. تحقق من المسافات.");
      }
      const [stmt, next] = this.statement(pos);
      if (stmt) out.push(stmt);
      pos = next;
    }
    return [out, pos];
  }

  private body(pos: number, parentIndent: number, lineNo: number): [Stmt[], number] {
    const next = this.lines[pos];
    if (!next || next.indent <= parentIndent) {
      throw new PyFailure(lineNo, "After the colon ':' the next line must be indented.", "بعد النقطتين ':' يجب أن يكون السطر التالي مُزاحاً.");
    }
    return this.block(pos, next.indent);
  }

  private statement(pos: number): [Stmt | null, number] {
    const ln = this.lines[pos];
    this.toks = ln.toks;
    this.i = 0;
    this.no = ln.no;
    const first = this.toks[0];

    if (first.k === "name") {
      if (first.v === "import" || first.v === "from") return [null, pos + 1];
      if (first.v === "pass") return [{ line: ln.no, s: "pass" }, pos + 1];
      if (first.v === "while") {
        throw new PyFailure(ln.no, "while loops are not available here. Use for ... in range(...).", "حلقات while غير متاحة هنا. استخدم for ... in range(...).");
      }
      if (first.v === "return") {
        this.i = 1;
        const e = this.i < this.toks.length ? this.expr() : null;
        this.end();
        return [{ line: ln.no, s: "return", e }, pos + 1];
      }
      if (first.v === "for") {
        this.i = 1;
        const v = this.ident();
        this.word("in");
        const iter = this.expr();
        this.colon();
        const [body, next] = this.body(pos + 1, ln.indent, ln.no);
        return [{ line: ln.no, s: "for", v, iter, body }, next];
      }
      if (first.v === "if") {
        this.i = 1;
        return this.ifChain(pos, ln.indent);
      }
      if (first.v === "def") {
        this.i = 1;
        const name = this.ident();
        this.op("(");
        const params: string[] = [];
        while (!this.peekOp(")")) {
          params.push(this.ident());
          if (!this.peekOp(")")) this.op(",");
        }
        this.op(")");
        this.colon();
        const [body, next] = this.body(pos + 1, ln.indent, ln.no);
        return [{ line: ln.no, s: "def", name, params, body }, next];
      }
      if (first.v === "else" || first.v === "elif") {
        throw new PyFailure(ln.no, `"${first.v}" needs an "if" before it, at the same indentation.`, `"${first.v}" تحتاج إلى "if" قبلها بنفس الإزاحة.`);
      }
      // assignment?
      const second = this.toks[1];
      if (second && second.k === "op" && ["=", "+=", "-=", "*=", "/=", "//=", "**="].includes(second.v)) {
        if (KEYWORDS.has(first.v)) throw new PyFailure(ln.no, `"${first.v}" is a reserved word, choose another name.`, `"${first.v}" كلمة محجوزة، اختر اسماً آخر.`);
        this.i = 2;
        const e = this.expr();
        this.end();
        return [{ line: ln.no, s: "assign", name: first.v, op: second.v, e }, pos + 1];
      }
    }
    const e = this.expr();
    if (this.i < this.toks.length && this.toks[this.i].k === "op" && (this.toks[this.i] as { v: string }).v === "=") {
      throw new PyFailure(ln.no, "You can only assign to a plain variable name, like x = 3.", "يمكنك الإسناد إلى اسم متغير فقط، مثل x = 3.");
    }
    this.end();
    return [{ line: ln.no, s: "expr", e }, pos + 1];
  }

  private ifChain(pos: number, indent: number): [Stmt, number] {
    const ln = this.lines[pos];
    const cond = this.expr();
    this.colon();
    const [body, afterBody] = this.body(pos + 1, indent, ln.no);
    let orelse: Stmt[] = [];
    let next = afterBody;
    const nl = this.lines[next];
    if (nl && nl.indent === indent && nl.toks[0].k === "name") {
      const w = (nl.toks[0] as { v: string }).v;
      if (w === "else") {
        this.toks = nl.toks;
        this.i = 1;
        this.no = nl.no;
        this.colon();
        [orelse, next] = this.body(next + 1, indent, nl.no);
      } else if (w === "elif") {
        this.toks = nl.toks;
        this.i = 1;
        this.no = nl.no;
        const [nested, after] = this.ifChain(next, indent);
        orelse = [nested];
        next = after;
      }
    }
    return [{ line: ln.no, s: "if", cond, body, orelse }, next];
  }

  // ── token helpers
  private fail(en: string, ar: string): never {
    throw new PyFailure(this.no, en, ar);
  }
  private peekOp(v: string): boolean {
    const t = this.toks[this.i];
    return !!t && t.k === "op" && t.v === v;
  }
  private peekWord(v: string): boolean {
    const t = this.toks[this.i];
    return !!t && t.k === "name" && t.v === v;
  }
  private op(v: string) {
    if (!this.peekOp(v)) this.fail(`I expected "${v}" here.`, `كنت أتوقع "${v}" هنا.`);
    this.i++;
  }
  private word(v: string) {
    if (!this.peekWord(v)) this.fail(`I expected the word "${v}" here.`, `كنت أتوقع الكلمة "${v}" هنا.`);
    this.i++;
  }
  private colon() {
    if (!this.peekOp(":")) this.fail("This line should end with a colon ':'.", "يجب أن ينتهي هذا السطر بنقطتين ':'.");
    this.i++;
    if (this.i < this.toks.length) this.fail("Put the code that belongs here on the next line, indented.", "ضع الشيفرة التابعة لهذا السطر في السطر التالي مع إزاحة.");
  }
  private ident(): string {
    const t = this.toks[this.i];
    if (!t || t.k !== "name" || KEYWORDS.has(t.v)) this.fail("I expected a name here.", "كنت أتوقع اسماً هنا.");
    this.i++;
    return (t as { v: string }).v;
  }
  private end() {
    if (this.i < this.toks.length) this.fail("There is something extra at the end of this line.", "هناك شيء زائد في نهاية هذا السطر.");
  }

  // ── expressions (precedence climbing)
  private expr(): Expr {
    return this.orExpr();
  }
  private orExpr(): Expr {
    let l = this.andExpr();
    while (this.peekWord("or")) {
      this.i++;
      l = { t: "bin", op: "or", l, r: this.andExpr() };
    }
    return l;
  }
  private andExpr(): Expr {
    let l = this.notExpr();
    while (this.peekWord("and")) {
      this.i++;
      l = { t: "bin", op: "and", l, r: this.notExpr() };
    }
    return l;
  }
  private notExpr(): Expr {
    if (this.peekWord("not")) {
      this.i++;
      return { t: "un", op: "not", e: this.notExpr() };
    }
    return this.cmp();
  }
  private cmp(): Expr {
    let l = this.add();
    const ops = ["==", "!=", "<=", ">=", "<", ">"];
    const t = this.toks[this.i];
    if (t && t.k === "op" && ops.includes(t.v)) {
      this.i++;
      l = { t: "bin", op: t.v, l, r: this.add() };
    }
    return l;
  }
  private add(): Expr {
    let l = this.mul();
    for (;;) {
      const t = this.toks[this.i];
      if (t && t.k === "op" && (t.v === "+" || t.v === "-")) {
        this.i++;
        l = { t: "bin", op: t.v, l, r: this.mul() };
      } else return l;
    }
  }
  private mul(): Expr {
    let l = this.unary();
    for (;;) {
      const t = this.toks[this.i];
      if (t && t.k === "op" && (t.v === "*" || t.v === "/" || t.v === "//" || t.v === "%")) {
        this.i++;
        l = { t: "bin", op: t.v, l, r: this.unary() };
      } else return l;
    }
  }
  private unary(): Expr {
    if (this.peekOp("-")) {
      this.i++;
      return { t: "un", op: "-", e: this.unary() };
    }
    if (this.peekOp("+")) {
      this.i++;
      return this.unary();
    }
    return this.power();
  }
  private power(): Expr {
    const base = this.postfix();
    if (this.peekOp("**")) {
      this.i++;
      return { t: "bin", op: "**", l: base, r: this.unary() };
    }
    return base;
  }
  private postfix(): Expr {
    let e = this.atom();
    for (;;) {
      if (this.peekOp("(")) {
        this.i++;
        const args: Expr[] = [];
        while (!this.peekOp(")")) {
          if (this.i >= this.toks.length) this.fail('A bracket "(" is never closed.', 'قوس "(" لم يُغلق.');
          args.push(this.expr());
          if (!this.peekOp(")")) this.op(",");
        }
        this.op(")");
        e = { t: "call", f: e, args };
      } else if (this.peekOp(".")) {
        this.i++;
        const t = this.toks[this.i];
        if (!t || t.k !== "name") this.fail("I expected a name after the dot.", "كنت أتوقع اسماً بعد النقطة.");
        this.i++;
        e = { t: "attr", o: e, n: (t as { v: string }).v };
      } else if (this.peekOp("[")) {
        this.i++;
        const idx = this.expr();
        this.op("]");
        e = { t: "index", o: e, i: idx };
      } else return e;
    }
  }
  private atom(): Expr {
    const t = this.toks[this.i];
    if (!t) this.fail("This line stops too early. Something is missing.", "ينتهي هذا السطر مبكراً. هناك شيء ناقص.");
    this.i++;
    if (t.k === "num") return { t: "num", v: t.v };
    if (t.k === "str") return { t: "str", v: t.v };
    if (t.k === "name") {
      if (t.v === "True") return { t: "bool", v: true };
      if (t.v === "False") return { t: "bool", v: false };
      if (KEYWORDS.has(t.v)) {
        this.i--;
        this.fail(`"${t.v}" can't be used here.`, `لا يمكن استخدام "${t.v}" هنا.`);
      }
      return { t: "name", n: t.v };
    }
    if (t.k === "op" && t.v === "(") {
      const e = this.expr();
      this.op(")");
      return e;
    }
    if (t.k === "op" && t.v === "[") {
      const items: Expr[] = [];
      while (!this.peekOp("]")) {
        if (this.i >= this.toks.length) this.fail('A bracket "[" is never closed.', 'قوس "[" لم يُغلق.');
        items.push(this.expr());
        if (!this.peekOp("]")) this.op(",");
      }
      this.op("]");
      return { t: "list", items };
    }
    this.i--;
    return this.fail(`I didn't expect "${(t as { v: string | number }).v}" here.`, `لم أتوقع "${(t as { v: string | number }).v}" هنا.`);
  }
}

// ───────────────────────────── Interpreter ─────────────────────────────

class CircuitObj {
  gates: CircuitGate[] = [];
  /** Next free column for each qubit. */
  free: number[];
  measured = false;
  constructor(public n: number) {
    this.free = new Array(n).fill(0);
  }
}

class FuncVal {
  constructor(public name: string, public params: string[], public body: Stmt[]) {}
}

type Builtin = (args: Val[], line: number) => Val;
type Val = number | string | boolean | Val[] | CircuitObj | FuncVal | Builtin | BoundMethod | null;
interface BoundMethod {
  bound: true;
  fn: (args: Val[], line: number) => Val;
  label: string;
}

const GATE_METHODS: Record<string, string> = { h: "H", x: "X", y: "Y", z: "Z", s: "S", t: "T" };

function show(v: Val): string {
  if (v === null) return "None";
  if (typeof v === "boolean") return v ? "True" : "False";
  if (typeof v === "number") return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e9) / 1e9);
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return "[" + v.map((x) => (typeof x === "string" ? `'${x}'` : show(x))).join(", ") + "]";
  if (v instanceof CircuitObj) return `<Circuit with ${v.n} qubits>`;
  return "<function>";
}

function truthy(v: Val): boolean {
  if (typeof v === "number") return v !== 0;
  if (typeof v === "string") return v.length > 0;
  if (Array.isArray(v)) return v.length > 0;
  return !!v;
}

class Interp {
  ops = 0;
  depth = 0;
  circuit: CircuitObj | null = null;
  output: string[] = [];
  globals = new Map<string, Val>();
  line = 0;

  constructor(private maxQubits: number, private maxSteps: number) {
    const g = this.globals;
    const bi = (name: string, fn: Builtin) => g.set(name, fn);
    bi("Circuit", (a, ln) => this.makeCircuit(a, ln));
    bi("QuantumCircuit", (a, ln) => this.makeCircuit(a, ln));
    bi("range", (a, ln) => {
      const nums = a.map((x) => this.int(x, ln, "range"));
      let [start, stop, step] = nums.length === 1 ? [0, nums[0], 1] : nums.length === 2 ? [nums[0], nums[1], 1] : [nums[0], nums[1], nums[2]];
      if (nums.length < 1 || nums.length > 3) this.fail(ln, "range() takes 1 to 3 numbers.", "تأخذ range() من 1 إلى 3 أعداد.");
      if (step === 0) this.fail(ln, "range() step can't be 0.", "لا يمكن أن تكون خطوة range() صفراً.");
      const out: number[] = [];
      for (let v = start; step > 0 ? v < stop : v > stop; v += step) {
        out.push(v);
        if (out.length > 10_000) this.fail(ln, "That range is far too long.", "هذا النطاق طويل جداً.");
      }
      return out;
    });
    bi("len", (a, ln) => {
      const v = a[0];
      if (Array.isArray(v) || typeof v === "string") return v.length;
      return this.fail(ln, "len() needs a list or text.", "تحتاج len() إلى قائمة أو نص.");
    });
    bi("print", (a) => {
      if (this.output.length < MAX_OUTPUT_LINES) this.output.push(a.map(show).join(" "));
      return null;
    });
    bi("str", (a) => show(a[0] ?? null));
    bi("int", (a, ln) => Math.trunc(this.num(a[0], ln, "int")));
    bi("abs", (a, ln) => Math.abs(this.num(a[0], ln, "abs")));
    bi("min", (a, ln) => Math.min(...this.numList(a, ln, "min")));
    bi("max", (a, ln) => Math.max(...this.numList(a, ln, "max")));
  }

  fail(line: number, en: string, ar: string): never {
    throw new PyFailure(line, en, ar);
  }

  private numList(a: Val[], ln: number, what: string): number[] {
    const src = a.length === 1 && Array.isArray(a[0]) ? (a[0] as Val[]) : a;
    if (!src.length) this.fail(ln, `${what}() needs at least one number.`, `تحتاج ${what}() إلى عدد واحد على الأقل.`);
    return src.map((x) => this.num(x, ln, what));
  }

  num(v: Val, ln: number, what: string): number {
    if (typeof v === "number") return v;
    if (typeof v === "boolean") return v ? 1 : 0;
    return this.fail(ln, `${what} needs a number here.`, `يحتاج ${what} إلى عدد هنا.`);
  }

  int(v: Val, ln: number, what: string): number {
    const n = this.num(v, ln, what);
    if (!Number.isInteger(n)) this.fail(ln, `${what} needs a whole number, but got ${show(n)}.`, `يحتاج ${what} إلى عدد صحيح لكن حصل على ${show(n)}.`);
    return n;
  }

  private tick(ln: number) {
    if (++this.ops > MAX_OPS) this.fail(ln, "Your program ran for too long. Is a loop going on forever?", "استغرق برنامجك وقتاً طويلاً. هل هناك حلقة لا تنتهي؟");
  }

  private makeCircuit(a: Val[], ln: number): Val {
    if (this.circuit) this.fail(ln, "You already made a circuit. This lab uses one circuit per program.", "لقد أنشأت دائرة بالفعل. يستخدم هذا المختبر دائرة واحدة لكل برنامج.");
    const n = this.int(a[0] ?? 1, ln, "Circuit(...)");
    if (n < 1 || n > this.maxQubits) this.fail(ln, `Circuit(n) needs n between 1 and ${this.maxQubits}.`, `تحتاج Circuit(n) إلى n بين 1 و${this.maxQubits}.`);
    this.circuit = new CircuitObj(n);
    return this.circuit;
  }

  private place(c: CircuitObj, type: string, qubit: number, ln: number, target?: number) {
    const lo = target === undefined ? qubit : Math.min(qubit, target);
    const hi = target === undefined ? qubit : Math.max(qubit, target);
    let step = 0;
    for (let q = lo; q <= hi; q++) step = Math.max(step, c.free[q]);
    if (step >= this.maxSteps) {
      this.fail(ln, `The circuit is too long: this lab fits ${this.maxSteps} columns.`, `الدائرة طويلة جداً: يتسع هذا المختبر لـ ${this.maxSteps} عموداً.`);
    }
    for (let q = lo; q <= hi; q++) c.free[q] = step + 1;
    c.gates.push({
      id: `code-${c.gates.length}`,
      type,
      qubit,
      step,
      ...(target === undefined ? {} : { target }),
    });
    if (type === "M") c.measured = true;
  }

  private qubit(c: CircuitObj, v: Val, ln: number, label: string): number {
    const q = this.int(v, ln, `${label} (a qubit number)`);
    if (q < 0 || q >= c.n) {
      this.fail(ln, `Qubit ${q} does not exist. This circuit has qubits 0 to ${c.n - 1}.`, `الكيوبت ${q} غير موجود. لهذه الدائرة كيوبتات من 0 إلى ${c.n - 1}.`);
    }
    return q;
  }

  private getAttr(o: Val, n: string, ln: number): Val {
    if (o instanceof CircuitObj) {
      const gate = GATE_METHODS[n];
      if (gate) {
        return { bound: true, label: `qc.${n}`, fn: (a, l) => {
          if (a.length !== 1) this.fail(l, `qc.${n}(q) takes one qubit number.`, `تأخذ qc.${n}(q) رقم كيوبت واحداً.`);
          this.place(o, gate, this.qubit(o, a[0], l, `qc.${n}`), l);
          return null;
        } };
      }
      if (n === "cx" || n === "swap") {
        return { bound: true, label: `qc.${n}`, fn: (a, l) => {
          if (a.length !== 2) this.fail(l, `qc.${n}(a, b) takes two qubit numbers.`, `تأخذ qc.${n}(a, b) رقمي كيوبت.`);
          const x = this.qubit(o, a[0], l, `qc.${n}`);
          const y = this.qubit(o, a[1], l, `qc.${n}`);
          if (x === y) this.fail(l, `qc.${n} needs two different qubits.`, `تحتاج qc.${n} إلى كيوبتين مختلفين.`);
          this.place(o, n === "cx" ? "CNOT" : "SWAP", x, l, y);
          return null;
        } };
      }
      if (n === "measure") {
        return { bound: true, label: "qc.measure", fn: (a, l) => {
          if (a.length !== 1) this.fail(l, "qc.measure(q) takes one qubit number.", "تأخذ qc.measure(q) رقم كيوبت واحداً.");
          this.place(o, "M", this.qubit(o, a[0], l, "qc.measure"), l);
          return null;
        } };
      }
      if (n === "measure_all") {
        return { bound: true, label: "qc.measure_all", fn: (_a, l) => {
          for (let q = 0; q < o.n; q++) this.place(o, "M", q, l);
          return null;
        } };
      }
      this.fail(ln, `A circuit has no "${n}". The gates are: h x y z s t cx swap measure measure_all.`, `ليس للدائرة "${n}". البوابات هي: h x y z s t cx swap measure measure_all.`);
    }
    if (Array.isArray(o) && n === "append") {
      return { bound: true, label: "append", fn: (a, l) => {
        if (a.length !== 1) this.fail(l, "append() takes one value.", "تأخذ append() قيمة واحدة.");
        o.push(a[0]);
        return null;
      } };
    }
    return this.fail(ln, `I can't use ".${n}" here.`, `لا يمكنني استخدام ".${n}" هنا.`);
  }

  eval(e: Expr, scope: Map<string, Val>, ln: number): Val {
    this.tick(ln);
    switch (e.t) {
      case "num":
      case "str":
      case "bool":
        return e.v;
      case "name": {
        if (scope.has(e.n)) return scope.get(e.n)!;
        if (this.globals.has(e.n)) return this.globals.get(e.n)!;
        return this.fail(ln, `I don't know the name "${e.n}". Did you create it earlier, and spell it the same way?`, `لا أعرف الاسم "${e.n}". هل أنشأته سابقاً وكتبته بالطريقة نفسها؟`);
      }
      case "list":
        return e.items.map((x) => this.eval(x, scope, ln));
      case "attr":
        return this.getAttr(this.eval(e.o, scope, ln), e.n, ln);
      case "index": {
        const o = this.eval(e.o, scope, ln);
        const i = this.int(this.eval(e.i, scope, ln), ln, "index");
        if (!Array.isArray(o) && typeof o !== "string") return this.fail(ln, "Only lists and text can be indexed with [ ].", "يمكن فقط فهرسة القوائم والنصوص بـ [ ].");
        const k = i < 0 ? o.length + i : i;
        if (k < 0 || k >= o.length) return this.fail(ln, `Index ${i} is outside the list (it has ${o.length} items).`, `الفهرس ${i} خارج القائمة (فيها ${o.length} عنصراً).`);
        return Array.isArray(o) ? o[k] : o[k];
      }
      case "call": {
        const f = this.eval(e.f, scope, ln);
        const args = e.args.map((a) => this.eval(a, scope, ln));
        if (typeof f === "function") return f(args, ln);
        if (f && typeof f === "object" && "bound" in f && (f as BoundMethod).bound) return (f as BoundMethod).fn(args, ln);
        if (f instanceof FuncVal) return this.callUser(f, args, ln);
        return this.fail(ln, "This is not something you can call like a function.", "هذا ليس شيئاً يمكن استدعاؤه كدالة.");
      }
      case "un": {
        const v = this.eval(e.e, scope, ln);
        return e.op === "not" ? !truthy(v) : -this.num(v, ln, "minus");
      }
      case "bin": {
        if (e.op === "and") {
          const l = this.eval(e.l, scope, ln);
          return truthy(l) ? this.eval(e.r, scope, ln) : l;
        }
        if (e.op === "or") {
          const l = this.eval(e.l, scope, ln);
          return truthy(l) ? l : this.eval(e.r, scope, ln);
        }
        const l = this.eval(e.l, scope, ln);
        const r = this.eval(e.r, scope, ln);
        return this.binary(e.op, l, r, ln);
      }
    }
  }

  private binary(op: string, l: Val, r: Val, ln: number): Val {
    if (op === "+" && typeof l === "string" && typeof r === "string") return l + r;
    if (op === "+" && Array.isArray(l) && Array.isArray(r)) return [...l, ...r];
    if (op === "*" && Array.isArray(l) && typeof r === "number") {
      if (l.length * r > 10_000) this.fail(ln, "That list would be too long.", "ستكون هذه القائمة طويلة جداً.");
      const out: Val[] = [];
      for (let i = 0; i < r; i++) out.push(...l);
      return out;
    }
    if (op === "==" ) return l === r || (Array.isArray(l) && Array.isArray(r) && show(l) === show(r));
    if (op === "!=") return !(l === r || (Array.isArray(l) && Array.isArray(r) && show(l) === show(r)));
    if (typeof l === "string" && typeof r === "string" && ["<", ">", "<=", ">="].includes(op)) {
      return op === "<" ? l < r : op === ">" ? l > r : op === "<=" ? l <= r : l >= r;
    }
    if (typeof l === "string" || typeof r === "string" || Array.isArray(l) || Array.isArray(r)) {
      return this.fail(ln, `You can't use "${op}" with these two kinds of values (text, lists and numbers don't mix).`, `لا يمكنك استخدام "${op}" مع هذين النوعين من القيم (النصوص والقوائم والأعداد لا تُخلط).`);
    }
    const a = this.num(l, ln, `"${op}"`);
    const b = this.num(r, ln, `"${op}"`);
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": if (b === 0) return this.fail(ln, "You can't divide by zero.", "لا يمكن القسمة على صفر."); return a / b;
      case "//": if (b === 0) return this.fail(ln, "You can't divide by zero.", "لا يمكن القسمة على صفر."); return Math.floor(a / b);
      case "%": if (b === 0) return this.fail(ln, "You can't divide by zero.", "لا يمكن القسمة على صفر."); return ((a % b) + b) % b;
      case "**": return Math.pow(a, b);
      case "<": return a < b;
      case ">": return a > b;
      case "<=": return a <= b;
      case ">=": return a >= b;
    }
    return this.fail(ln, `Unknown operator "${op}".`, `عامل غير معروف "${op}".`);
  }

  private callUser(f: FuncVal, args: Val[], ln: number): Val {
    if (args.length !== f.params.length) {
      this.fail(ln, `${f.name}() needs ${f.params.length} value(s) but got ${args.length}.`, `تحتاج ${f.name}() إلى ${f.params.length} قيمة لكن أُعطيت ${args.length}.`);
    }
    if (++this.depth > MAX_DEPTH) this.fail(ln, "A function calls itself too many times.", "دالة تستدعي نفسها مرات كثيرة جداً.");
    const local = new Map<string, Val>();
    f.params.forEach((p, i) => local.set(p, args[i]));
    const r = this.exec(f.body, local);
    this.depth--;
    return r && "ret" in r ? r.ret : null;
  }

  exec(stmts: Stmt[], scope: Map<string, Val>): { ret: Val } | undefined {
    for (const st of stmts) {
      this.line = st.line;
      this.tick(st.line);
      switch (st.s) {
        case "pass":
          break;
        case "expr":
          this.eval(st.e, scope, st.line);
          break;
        case "assign": {
          let v = this.eval(st.e, scope, st.line);
          if (st.op !== "=") {
            const cur = scope.has(st.name) ? scope.get(st.name)! : this.globals.get(st.name);
            if (cur === undefined) this.fail(st.line, `"${st.name}" has no value yet, so ${st.op} can't change it.`, `"${st.name}" بلا قيمة بعد، فلا تستطيع ${st.op} تغييره.`);
            v = this.binary(st.op.slice(0, -1), cur, v, st.line);
          }
          scope.set(st.name, v);
          break;
        }
        case "def":
          scope.set(st.name, new FuncVal(st.name, st.params, st.body));
          break;
        case "return":
          return { ret: st.e ? this.eval(st.e, scope, st.line) : null };
        case "if": {
          const r = this.exec(truthy(this.eval(st.cond, scope, st.line)) ? st.body : st.orelse, scope);
          if (r) return r;
          break;
        }
        case "for": {
          const it = this.eval(st.iter, scope, st.line);
          const seq = Array.isArray(it) ? it : typeof it === "string" ? it.split("") : null;
          if (!seq) this.fail(st.line, "A for loop needs range(...) or a list to go through.", "تحتاج حلقة for إلى range(...) أو قائمة لتمرّ عليها.");
          for (const item of [...seq]) {
            scope.set(st.v, item);
            const r = this.exec(st.body, scope);
            if (r) return r;
          }
          break;
        }
      }
    }
    return undefined;
  }
}

/** Functions defined at the top level need to see each other, so top-level scope doubles as globals. */
export function runProgram(src: string, opts: { maxQubits?: number; maxSteps?: number } = {}): PyResult {
  const maxQubits = opts.maxQubits ?? NUM_QUBITS;
  const maxSteps = opts.maxSteps ?? NUM_STEPS;
  const interp = new Interp(maxQubits, maxSteps);
  try {
    if (src.length > 5000) throw new PyFailure(1, "This program is too long (5000 characters at most).", "هذا البرنامج طويل جداً (5000 حرف على الأكثر).");
    const lines = tokenize(src);
    const program = new Parser(lines).parseProgram();
    const top = interp.globals;
    // User functions are looked up through `globals`, so run the top level directly in it.
    interp.exec(program, top);
    if (!interp.circuit) {
      throw new PyFailure(interp.line || 1, "Start with a circuit, for example: qc = Circuit(2)", "ابدأ بإنشاء دائرة، مثلاً: qc = Circuit(2)");
    }
    return { ok: true, gates: interp.circuit.gates, numQubits: interp.circuit.n, output: interp.output };
  } catch (e) {
    if (e instanceof PyFailure) {
      return { ok: false, gates: interp.circuit?.gates ?? [], numQubits: interp.circuit?.n ?? 0, output: interp.output, error: { line: e.line, en: e.en, ar: e.ar } };
    }
    if (e instanceof RangeError) {
      return { ok: false, gates: [], numQubits: 0, output: interp.output, error: { line: interp.line || 1, en: "Your program is too deeply nested.", ar: "برنامجك متداخل بعمق شديد." } };
    }
    throw e;
  }
}

// ───────────────────────────── Circuit → code ─────────────────────────────

const TYPE_TO_METHOD: Record<string, string> = { H: "h", X: "x", Y: "y", Z: "z", S: "s", T: "t" };

/** Turn grid gates into a program that rebuilds them (in column order). */
export function gatesToCode(gates: CircuitGate[], numQubits: number): string {
  const lines = [`qc = Circuit(${numQubits})`];
  const sorted = [...gates].sort((a, b) => a.step - b.step || a.qubit - b.qubit);
  for (const g of sorted) {
    if (g.type === "CNOT" && typeof g.target === "number") lines.push(`qc.cx(${g.qubit}, ${g.target})`);
    else if (g.type === "SWAP" && typeof g.target === "number") lines.push(`qc.swap(${g.qubit}, ${g.target})`);
    else if (g.type === "M") lines.push(`qc.measure(${g.qubit})`);
    else if (TYPE_TO_METHOD[g.type]) lines.push(`qc.${TYPE_TO_METHOD[g.type]}(${g.qubit})`);
  }
  return lines.join("\n") + "\n";
}

/** Highest qubit index used + 1, at least `min`. */
export function qubitsNeeded(gates: CircuitGate[], min = 1): number {
  let n = min;
  for (const g of gates) n = Math.max(n, g.qubit + 1, typeof g.target === "number" ? g.target + 1 : 0);
  return n;
}
