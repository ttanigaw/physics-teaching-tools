// Append reproducible introductory items to the existing fixed A1 bank.
import {parseArgs} from "node:util";
import {readBank, writeList} from "./lib/bank_io.mjs";
import {equal, evaluate, rational} from "./lib/exact_expression.mjs";
import {classifyA1} from "./lib/validate_a1_focus.mjs";

const range = (first, last) => Array.from({length: last - first + 1}, (_, i) => first + i);
const node = value => typeof value === "number" ? String(value) : value;
const expr = (op, ...args) => [op, ...args.map(node)];
const frac = (a, b) => expr("frac", a, b);
const mul = (a, b) => expr("mul", a, b);
const group = a => expr("group", a);
const buildProduct = values => values.filter(value => value !== "1").reduce((a, b) => a === "1" ? b : mul(a, b), "1");
const coprime = (a, b) => rational(BigInt(a), BigInt(b))[1] === BigInt(b);
const pair = (a, b, reverse) => reverse ? mul(b, a) : mul(a, b);
const magnitudes = n => typeof n === "string" ? [Number(n)] : n.slice(1).flatMap(magnitudes);

const digits = range(3, 9);
const small = range(3, 16);
const rules = [];
function addRule(group, name, form, axes, candidates) {
  rules.push({group, name, form, axes, candidates});
}

for (const reverse of [false, true]) {
  const position = reverse ? "21" : "11";
  for (const d of digits) {
    addRule("A", `divide-${position}-${d}`, "E0", `N21P${position} D1R1`, function* () {
      // Put the smallest factors first, including e.g. 6, 8 and 9.
      for (const offset of small.keys()) for (const q of range(2, 5)) {
        const b = small[(offset + q - 2) % small.length];
        if (coprime(b, d)) yield frac(pair(d * q, b, reverse), d);
      }
    });
  }

  for (const g of [2, 3]) {
    addRule("B", `partial-${position}-${g}`, "E0", `N21P${position} D3R2`, function* () {
      for (const a of digits) for (const d of digits) for (const b of digits) {
        if (a !== d && g * a <= 27 && coprime(a * b, d))
          yield frac(pair(g * a, b, reverse), g * d);
      }
    });
  }

  for (const [x, y] of [[2, 3], [3, 5]]) {
    addRule("C", `split-${position}-${x}-${y}`, "E0", "N21P1121 D31R1", function* () {
      for (const a of range(2, 6)) for (const b of range(2, 6)) {
        const left = x * a, right = y * b, d = x * y;
        if (left % d && right % d) yield frac(pair(left, right, reverse), d);
      }
    });
  }

  for (const a of [3, 5]) {
    addRule("D", `products-${position}-${a}`, "E0", `N22P${reverse ? "1221" : "1122"} D11R1`, function* () {
      for (const b of digits) for (const q of range(2, 4)) for (const r of range(2, 4)) {
        if (a !== b && (a * q) % b && (b * r) % a)
          yield frac(mul(a * q, b * r), pair(a, b, reverse));
      }
    });
  }
}

addRule("E", "negative-numerator", "E0", "N21P11 D1R1", function* () {
  for (const d of digits) for (const b of digits) if (coprime(b, d))
    yield frac(mul(expr("neg", 2 * d), b), d);
});
addRule("E", "negative-denominator", "E0", "N21P21 D1R1", function* () {
  for (const d of digits) for (const b of digits) if (coprime(b, d))
    yield frac(mul(b, 2 * d), expr("neg", d));
});
addRule("E", "fraction-product", "E1", "N22P1221 D33R2", function* () {
  for (const a of small) for (const b of small) for (const c of small) for (const d of small)
    yield mul(group(frac(a, b)), group(frac(c, d)));
});
addRule("E", "fraction-quotient", "E2", "N22P1221 D11R1", function* () {
  for (const a of digits) for (const b of digits) if (coprime(a, b))
    for (const q of range(2, 4)) yield frac(frac(q * a, b), frac(a, 2 * b));
});

addRule("F", "sum-one-term", "E4", "N21P00 D5R2", function* () {
  for (const d of [4, 6, 8]) for (const a of range(2, 4)) for (const b of digits)
    if (b % d) yield {
      expression: frac(expr("+", d * a, b), d),
      solution: expr("+", a, b),
      transform_valid: false,
      description: "和の一項だけを割ると値が変わる。分母で割るなら両項を割る。",
    };
});
addRule("F", "difference-both-terms", "E4", "N21P00 D4R1", function* () {
  for (const d of digits) for (const b of range(1, 3)) for (const a of range(b + 1, 4))
    yield {
      expression: frac(expr("-", d * a, d * b), d),
      solution: expr("-", a, b),
      transform_valid: true,
      description: "差の両項を同じ数で割っている。",
    };
});
addRule("F", "product-both-sides", "E0", "N22P1122 D11R1", function* () {
  for (const a of digits) for (const b of digits)
    if (coprime(a, b)) yield {
      expression: frac(mul(3 * a, 2 * b), mul(a, b)),
      solution: mul(3, 2),
      transform_valid: true,
      description: "分子・分母の対応する因子をそれぞれ同じ数で割っている。",
    };
});
addRule("F", "zero-denominator", "E0", "N12P00 D0R0", function* () {
  for (const b of digits) yield {
    expression: frac(0, mul(b, 0)),
    solution: frac(1, b),
    transform_valid: false,
    description: "分母が0なので、式の値は定義されない。",
  };
});

addRule("G", "coprime", "E0", "N21P00 D0R2", function* () {
  for (const a of digits) for (const b of range(a + 1, 10)) for (const d of digits)
    if (coprime(a * b, d)) yield {
      expression: frac(mul(a, b), d),
      solution: frac(a * b, d),
    };
});
addRule("G", "mixed-decimal", "E0", "N21P21 D1R2", function* () {
  for (const x of ["1.2", "1.3", "2.1", "2.3"]) for (const d of digits)
    for (const q of range(2, 3)) yield frac(mul(x, d * q), d);
});
addRule("G", "quotient-first", "E3", "N21P11 D1R1", function* () {
  for (const d of digits) for (const q of range(2, 4)) for (const b of digits)
    if (coprime(b, d)) yield mul(group(frac(d * q, d)), b);
});
addRule("G", "product-denominator", "E0", "N22P1122 D11R1", function* () {
  for (const a of digits) for (const b of digits)
    if (coprime(a, 2 * b) && b !== 3) yield frac(mul(2 * a, 3 * b), mul(a, b));
});

// Recognize reversed products as the same numbers within a single fraction.
// Keep the order of terms of a difference, operands of a quotient and other presentations.
function expressionKey(value) {
  if (!Array.isArray(value)) return value;
  const [op, ...args] = value;
  const children = args.map(expressionKey);
  if (op === "mul" && args.every(item => typeof item === "string" || item[0] === "neg")) children.sort();
  return JSON.stringify([op, ...children]);
}

function makeCandidate(raw, rule) {
  const {expression, ...details} = Array.isArray(raw) ? {expression: raw} : raw;
  const numbers = magnitudes(expression);
  if (!numbers.some(n => n >= 3 && n <= 9) || Math.max(...numbers) > 36) return null;
  const {axes, numerator, denominator} = classifyA1(expression, rule.form);
  if (axes.slice(1, 3).join(" ") !== rule.axes) return null;
  const value = evaluate(expression);
  const answer = value === null
    ? {kind: "undefined"}
    : {numerator: Number(value[0]), denominator: Number(value[1])};
  const top = buildProduct(numerator);
  const bottom = buildProduct(denominator);
  const solution = details.solution ?? (bottom === "1" ? top : frac(top, bottom));
  if (equal(value, evaluate(solution)) !== (details.transform_valid ?? true))
    throw Error("作問時の検算に失敗しました: " + JSON.stringify(expression));
  return {expression, answer, solution, diagnostic_axes: axes, ...details};
}

const {values} = parseArgs({options: {group: {type: "string"}, "per-pattern": {type: "string"}}});
if (values.group && !/^[A-G]$/.test(values.group)) throw Error("--group は A〜G を指定してください。");
const requested = values["per-pattern"];
if (requested !== undefined && !/^[1-9][0-9]?$/.test(requested))
  throw Error("--per-pattern は1〜99を指定してください。");

const bank = readBank("A1");
const used = new Set(bank.problems.map(p => expressionKey(p.expression)));
const nextNumbers = new Map();
const counts = new Map();
for (const {id, generation_rule} of bank.problems) {
  const prefix = id.slice(0, -3);
  nextNumbers.set(prefix, Math.max(nextNumbers.get(prefix) ?? 0, Number(id.slice(-2))));
  if (generation_rule) counts.set(generation_rule, (counts.get(generation_rule) ?? 0) + 1);
}
for (const rule of rules) {
  if (values.group && values.group !== rule.group) continue;
  const target = requested === undefined ? (rule.group === "A" ? 2 : 3) : Number(requested);
  let count = counts.get(rule.name) ?? 0;
  for (const raw of rule.candidates()) {
    if (count >= target) break;
    const candidate = makeCandidate(raw, rule);
    if (!candidate) continue;
    const key = expressionKey(candidate.expression);
    if (used.has(key)) continue;
    const prefix = "A1-" + candidate.diagnostic_axes.join("-");
    const serial = (nextNumbers.get(prefix) ?? 0) + 1;
    if (serial > 99) throw Error("IDの連番が上限に達しました: " + prefix);
    const id = prefix + "-" + String(serial).padStart(2, "0");
    bank.problems.push({
      id, skill: "A1", status: "draft", group: rule.group,
      task_type: rule.group === "F" ? "judge_transform" : "calculate",
      level: "intro",
      generation_rule: rule.name,
      ...candidate,
    });
    used.add(key);
    nextNumbers.set(prefix, serial);
    count++;
  }
  if (count < target) throw Error(`${rule.group}/${rule.name} は条件に合う候補が ${count} 問です。`);
}
const {problems, ...metadata} = bank;
const output = JSON.stringify(metadata, null, 2).slice(0, -2)
  + ',\n  "problems": [\n' + problems.map(p => "    " + JSON.stringify(p)).join(",\n") + "\n  ]\n}\n";
writeList("problems/a1_bank.json", output);
console.log(`A1 ${problems.length} 問（入門 ${problems.filter(p => p.level === "intro").length} 問）`);
