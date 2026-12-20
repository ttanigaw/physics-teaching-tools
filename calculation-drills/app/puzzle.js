const number = (value) => ({ kind: "number", value })
const square = (fn, angle, coefficient = 1) => ({ kind: "square", fn, angle, coefficient })
const trig = (fn, angle) => ({ kind: "trig", fn, angle })
const fraction = (denominator) => ({ kind: "fraction", denominator })
const ratio = (numerator, denominator) => ({ kind: "ratio", numerator, denominator })
const product = (coefficient, value, negative = false) => ({ kind: "product", coefficient, value, negative })
const multiplyPair = (label, left, right) => ({ label, action: "multiply", keys: [left, right] })
const calculateAt = (label, keys, scope = []) => ({ label, action: "calculate", keys, scope })
const cancelPair = (top, bottom, factor) => ({
  label: `選んだ因子を ${factor} で割る`,
  action: "cancel",
  keys: [top, `d:${bottom}`],
  factor,
})
const division = (source, dividend, divisor, answer, multiplier, comparison) => ({
  source,
  terms: [number(dividend), number(divisor)],
  enclosure: { kind: "decimal-division" },
  answer: [number(answer)],
  exampleMoves: [
    { label: `両方に ${multiplier} を掛ける`, action: "scale", keys: ["0", "1"], factor: multiplier },
    { label: "変形後の商を求める", action: "divide", keys: ["0", "1"] },
  ],
  comparison,
})
const factorBy = (divisor, values, scope = []) => ({
  label: `${divisor} をくくる`,
  action: "factor",
  keys: values.map((_, index) => String(index)),
  factor: { divisor, values: new Map(values.map((value, index) => [String(index), value])) },
  scope,
})

const onDenominator = (move) => ({ ...move, keys: move.keys.map((key) => `d:${key}`) })

const multiplication = (source, factors, answer, details) => ({
  source,
  terms: factors.map(number),
  enclosure: { kind: "multiplication" },
  answer: [number(answer)],
  ...details,
})

export const numberPuzzles = [
  multiplication("操作練習", [2.5, 4], 10, {
    guide: "multiply",
    bestMoves: [multiplyPair("2.5 × 4 を計算", "0", "1")],
    comparison: "2.5 を4つ集めると10になります。より長い掛け算の中でも、この組を先に計算できます。",
  }),
  {
    source: "操作練習",
    guide: "factor",
    gameFactor: 12,
    terms: [product(12, 7), product(12, 3)],
    answer: [number(120)],
    bestMoves: [
      factorBy(12, [12, 12]),
      calculateAt("7 + 3 を計算", ["0:inside"]),
      calculateAt("12 × 10 を計算", ["0"]),
    ],
    comparison: "12 × 7 と 12 × 3 を別々に計算する代わりに、12 × (7 + 3) として掛け算を1回にできます。",
  },
  multiplication("A2-F2C-N3P13-D0-05", [25, 73, 0.04], 73, {
    bestMoves: [
      multiplyPair("25 × 0.04 を先に計算", "0", "2"),
      multiplyPair("1 × 73 を計算", "0", "1"),
    ],
    comparison: "25 × 73 を先に計算すると1825になります。離れた25と0.04を先に掛けると1になり、73が残ります。",
  }),
  multiplication("A2-F2A_F3A-N4P13_P42-D0_D0-01", [25, 8, 4, 125], 100000, {
    bestMoves: [
      multiplyPair("25 × 4 を計算", "0", "2"),
      multiplyPair("8 × 125 を計算", "1", "2"),
      multiplyPair("100 × 1000 を計算", "0", "1"),
    ],
    comparison: "25 × 4 は100、8 × 125 は1000です。掛け算は3回ですが、最後は100 × 1000なので桁を移すだけで計算できます。",
  }),
  {
    source: "A4-N2T12-P22-L22-R1K0-H0S0-01",
    gameFactor: 86,
    terms: [product(11, 86), product(59, 86)],
    answer: [number(6020)],
    bestMoves: [
      factorBy(86, [86, 86]),
      calculateAt("11 + 59 を計算", ["0:inside"]),
      calculateAt("86 × 70 を計算", ["0"]),
    ],
    comparison: "86をくくると86 × 70です。11 × 86 と 59 × 86 を別々に計算すると掛け算が2回、くくると1回で済みます。",
  },
  {
    source: "A4-N3T123-P121-L33-R0K0-H0S1-01",
    gameFactor: 205,
    terms: [product(205, 469), product(432, 205), product(205, 894, true)],
    answer: [number(1435)],
    bestMoves: [
      factorBy(205, [205, 205, 205]),
      calculateAt("432 − 894 を先に計算", ["1", "2"], [0]),
      factorBy(7, [469, 462], [0]),
      calculateAt("67 − 66 と残りの掛け算を計算", ["0:inside"]),
    ],
    comparison: "205をくくると括弧の中は469 + 432 − 894 = 7です。3桁同士の掛け算3回が、205 × 7 の1回になります。",
  },
  {
    source: "A4-N2T12-P11-L22-R0K0-H1AS0-01",
    gameFactor: 44,
    terms: [product(88, 16), product(44, 21)],
    answer: [number(2332)],
    bestMoves: [
      factorBy(44, [88, 44]),
      calculateAt("括弧の中の 2 × 16 + 21 を計算", ["0:inside"]),
      calculateAt("44 × 53 を計算", ["0"]),
    ],
    comparison: "88は44の2倍です。44をくくると44 × (2 × 16 + 21) になり、88 × 16 と 44 × 21 の両方を別々に計算する手順を省けます。",
  },
  {
    source: "SKILLS A1 の例題",
    terms: [number(36), number(7)],
    enclosure: { kind: "numeric-quotient", denominator: [number(9)] },
    answer: [number(28)],
    bestMoves: [
      cancelPair("0", "0", 9),
      multiplyPair("4 × 7 を計算", "0", "1"),
    ],
    comparison: "36 × 7 を先に計算すると252になります。36と9を先に約分すると、4 × 7 だけで答えが出ます。",
  },
  {
    source: "A1 の約分を試すための作問",
    terms: [number(28), number(15)],
    enclosure: { kind: "numeric-quotient", denominator: [number(7), number(5)] },
    answer: [number(12)],
    bestMoves: [
      cancelPair("0", "0", 7),
      cancelPair("1", "0", 5),
      multiplyPair("4 × 3 を計算", "0", "1"),
    ],
    comparison: "分子と分母の組を先に約分すると、28 × 15 と 7 × 5 の代わりに、4 × 3 の掛け算だけで済みます。",
  },
  {
    source: "A1 の約分を試すための作問",
    terms: [number(18), number(35)],
    enclosure: { kind: "numeric-quotient", denominator: [number(14), number(15)] },
    answer: [number(3)],
    bestMoves: [
      cancelPair("0", "0", 2),
      cancelPair("1", "0", 7),
      cancelPair("0", "0", 3),
      cancelPair("1", "0", 5),
    ],
    comparison: "一度で全てを約分する必要はありません。約分して現れた数を別の因子と組にすると、分子・分母の大きな掛け算を省けます。",
  },
  division("SKILLS・DESIGN C2-1 の例", 4.8, 0.16, 30, 100,
    "両方を100倍すると480 ÷ 16です。小数を含む割り算を、整数同士の割り算にできます。"),
  division("SKILLS・DESIGN C2-2 の例", 2, 2.5, 0.8, 4,
    "2倍の4 ÷ 5でも、4倍の8 ÷ 10でも答えは0.8です。分母を10にすると位を移して答えが出ます。"),
  division("SKILLS・DESIGN C2-2 の例", 7, 1.25, 5.6, 8,
    "4倍で28 ÷ 5、8倍で56 ÷ 10になります。分母をどう変えると商を求めやすいか考える問題です。"),
]

export const puzzles = [
  {
    source: "操作練習",
    guide: "identity",
    terms: [square("sin", "θ"), square("cos", "θ")],
    answer: [number(1)],
    comparison: "同じ角の正弦の二乗と余弦の二乗を足すと1になります。",
  },
  {
    source: "操作練習",
    guide: "difference",
    terms: [number(1), square("cos", "α", -1)],
    answer: [square("sin", "α")],
    comparison: "平方和が1なので、1から余弦の二乗を引くと、正弦の二乗が残ります。",
  },
  {
    source: "詳細設計 §6",
    terms: [square("sin", "θ", 3), number(5), square("cos", "θ", 3)],
    answer: [number(8)],
  },
  {
    source: "TR-S-04",
    terms: [square("sin", "θ"), number(7), square("cos", "θ")],
    answer: [number(8)],
  },
  {
    source: "TR-F-03",
    terms: [square("cos", "θ", 5), number(2), square("sin", "θ", 5)],
    answer: [number(7)],
  },
  {
    source: "詳細設計 §6",
    terms: [square("sin", "α", 2), square("cos", "β", 3), square("cos", "α", 2), number(7)],
    answer: [number(9), square("cos", "β", 3)],
  },
  {
    source: "TR-M-01",
    terms: [square("sin", "α"), square("cos", "β")],
    answer: [square("sin", "α"), square("cos", "β")],
  },
  {
    source: "詳細設計 §6 の混合例をもとにした試作問題",
    terms: [
      square("sin", "α", 4), square("cos", "β", 3), number(7),
      square("cos", "α", 4), square("sin", "β", 3), square("cos", "γ", 2),
    ],
    answer: [number(14), square("cos", "γ", 2)],
  },
  {
    source: "TR-C-01",
    terms: [number(1), square("cos", "θ", -1)],
    enclosure: fraction([trig("sin", "θ")]),
    domain: "sin θ ≠ 0",
    answer: [trig("sin", "θ")],
  },
  {
    source: "TR-M-06",
    terms: ["sin", "cos"].map((fn) => ({ ...square(fn, "37°", 144), coefficientText: "12²" })),
    enclosure: { kind: "root" },
    answer: [number(12)],
  },
  {
    source: "TR-C-01 をもとにした試作問題",
    terms: [number(1), square("cos", "θ", -1)],
    enclosure: fraction([number(3), square("cos", "θ", -3)]),
    domain: "sin θ ≠ 0",
    answer: [ratio(1, 3)],
    bestMoves: [
      onDenominator(factorBy(3, [3, 3])),
      { label: "分子の2項と分母の括弧を選んで約分", action: "cancel", keys: ["0", "1", "d:0:inside"] },
    ],
    comparison: "分母から3をくくると、両側に同じ 1 − cos² θ が現れます。この式全体を約分すると2手で 1/3 になります。元の条件は sin θ ≠ 0 です。",
  },
  {
    source: "TR-C-01 をもとにした試作問題",
    terms: [number(4), square("sin", "α", -4)],
    enclosure: fraction([number(1), square("cos", "α"), square("sin", "α", -1)]),
    domain: "cos α ≠ 0",
    answer: [number(2)],
    exampleMoves: [
      onDenominator({ label: "1 − sin² α を cos² α に置き換える", action: "difference", keys: ["0", "2"] }),
      onDenominator({ label: "分母の cos² α をまとめる", action: "combine", keys: ["0", "1"] }),
      factorBy(4, [4, 4]),
      { label: "分子の括弧の中を cos² α に置き換える", action: "difference", keys: ["0:inside"] },
      { label: "両側の cos² α を約分", action: "cancel", keys: ["0", "d:0"] },
    ],
    comparison: "分子と分母をそれぞれ cos² α の倍数にすると約分できます。元の条件は cos α ≠ 0 です。",
  },
]

const integer = (value) => String(value).replace("-", "−")

const coefficientNumber = ({ coefficient, coefficientText }) => ({
  ...number(coefficient), valueText: coefficientText, wasGrouped: true,
})

export function termText(term) {
  if (term.kind === "number") return term.valueText ?? integer(term.value)
  if (term.kind === "ratio") return `${integer(term.numerator)}/${integer(term.denominator)}`
  if (term.kind === "product") return `${term.negative ? "−" : ""}${integer(term.coefficient)} × ${integer(term.value)}`
  if (term.kind === "group") return `${term.coefficientText ?? integer(term.coefficient)}(${expressionText(term.terms)})`
  if (term.kind === "trig") return `${term.fn} ${term.angle}`
  const coefficient = term.coefficientText ?? ({ 1: "", "-1": "−" }[term.coefficient] ?? integer(term.coefficient))
  return `${coefficient}${term.fn}² ${term.angle}`
}

export function expressionText(terms) {
  return terms.map(termText).join(" + ").replaceAll(" + −", " − ")
}

export function formulaText({ terms, enclosure }) {
  if (enclosure?.kind === "multiplication") return terms.map(termText).join(" × ")
  if (enclosure?.kind === "decimal-division") return terms.map(termText).join(" ÷ ")
  if (enclosure?.kind === "numeric-quotient") {
    return `(${terms.map(termText).join(" × ")}) / (${enclosure.denominator.map(termText).join(" × ")})`
  }
  const sum = expressionText(terms)
  if (enclosure?.kind === "fraction") {
    const denominator = expressionText(enclosure.denominator)
    return `(${sum}) / ${enclosure.denominator.length === 1 ? denominator : `(${denominator})`}`
  }
  if (enclosure?.kind === "root") return `√(${sum})`
  return sum
}

export const actions = {
  divide: { label: "商を求める", icon: "÷" },
  scale: { label: "両方に同じ数を掛ける", icon: "×" },
  multiply: { label: "選んだ数を掛ける", icon: "×" },
  factor: { label: "共通因子をくくる", icon: "( )" },
  identity: { label: "平方和を 1 にする", icon: "↦ 1" },
  calculate: { label: "数を計算する", icon: "＋" },
  difference: { label: "平方の差を置き換える", icon: "↦ □²" },
  combine: { label: "同類項をまとめる", icon: "＋" },
  cancel: { label: "約分する", icon: "÷" },
  root: { label: "平方根を求める", icon: "√" },
}

const fail = (message) => ({ message })

function replaceTerms(terms, indices, replacement) {
  return terms.flatMap((term, index) => {
    if (index === indices[0]) return [replacement]
    return indices.includes(index) ? [] : [term]
  })
}

function commonDivisor(a, b) {
  a = Math.abs(a)
  b = Math.abs(b)
  while (b) [a, b] = [b, a % b]
  return a
}

function factorSignature(terms) {
  return terms.map((term) => {
    if (term.kind === "number") return JSON.stringify([term.kind, term.value])
    if (term.kind === "square") return JSON.stringify([term.kind, term.fn, term.angle, term.coefficient])
    if (term.kind === "group") return JSON.stringify([term.kind, term.coefficient, factorSignature(term.terms)])
    return JSON.stringify(termText(term))
  }).sort().join("|")
}

function selectedFactor(terms, keys) {
  if (terms.length > 1) {
    if (keys.length !== terms.length || !terms.every((_, index) => keys.includes(String(index)))) return
    return { expression: terms, coefficient: 1 }
  }
  const [term] = terms
  if (keys.length !== 1 || !term) return
  if (keys[0] === "0:inside" && term.kind === "group") {
    return { expression: term.terms, coefficient: term.coefficient }
  }
  if (keys[0] === "0" && ["trig", "square"].includes(term.kind)) {
    return { expression: [{ ...term, coefficient: 1 }], coefficient: term.coefficient ?? 1 }
  }
}

function cancel(terms, denominator, numeratorKeys, denominatorKeys) {
  const top = selectedFactor(terms, numeratorKeys)
  // Preserve the shortcut when the only denominator is already the linear factor.
  const implicitLinear = denominator?.length === 1 && denominator[0].kind === "trig" &&
    terms.length === 1 && terms[0].kind === "square" && terms[0].coefficient === 1
  const bottom = selectedFactor(denominator ?? [], denominatorKeys.length || !implicitLinear ? denominatorKeys : ["0"])
  if (!top || !bottom) {
    return fail("分子・分母それぞれで、共通する因子を選んでください。式全体ならすべての項、括弧なら左右どちらかを選びます。")
  }
  const [left] = top.expression
  const [right] = bottom.expression
  const message = "共通する因子で約分しました。元の式の条件は引き継ぎます。"
  if (top.coefficient === 1 && bottom.coefficient === 1 &&
      top.expression.length === 1 && bottom.expression.length === 1 &&
      left.kind === "square" && right.kind === "trig" && left.fn === right.fn && left.angle === right.angle) {
    return { terms: [trig(right.fn, right.angle)], enclosure: null, changedIndex: 0, message }
  }
  if (!bottom.coefficient || factorSignature(top.expression) !== factorSignature(bottom.expression) ||
      (bottom.expression.every((term) => Number.isFinite(numericValue(term))) &&
       calculateTerms(bottom.expression).value === 0)) {
    return fail("分子と分母に共通する、0でない因子を選んでください。")
  }
  const divisor = commonDivisor(top.coefficient, bottom.coefficient) * Math.sign(bottom.coefficient)
  const a = top.coefficient / divisor
  const b = bottom.coefficient / divisor
  return { terms: [b === 1 ? number(a) : ratio(a, b)], enclosure: null, changedIndex: 0, message }
}

export function transform({ terms, enclosure }, selection, action, factor, scope = []) {
  if (!selection.size) return fail("式から操作したい箇所を選んでください。")
  if (scope.length) {
    const [location, ...innerScope] = scope
    const onDenominator = typeof location === "string" && location.startsWith("d:")
    const index = onDenominator ? Number(location.slice(2)) : Number(location)
    const row = onDenominator ? enclosure?.denominator : terms
    const group = row?.[index]
    if (group?.kind !== "group") return fail("変形する括弧を選び直してください。")
    const change = transform(group, selection, action, factor, innerScope)
    if (!change.terms) return change
    const [only] = change.terms
    let replacement = { ...group, terms: change.terms }
    if (change.terms.length === 1 && only.kind === "square") {
      replacement = {
        ...square(only.fn, only.angle, group.coefficient * only.coefficient),
        coefficientText: only.coefficient === 1 ? group.coefficientText : undefined,
      }
    } else if (change.terms.length === 1 && only.kind === "number" && only.value === 1) {
      replacement = coefficientNumber(group)
    }
    const updated = replaceTerms(row, [index], replacement)
    return onDenominator
      ? { ...change, terms, enclosure: { ...enclosure, denominator: updated }, changedSide: "denominator" }
      : { ...change, terms: updated, enclosure }
  }
  if (enclosure?.kind === "decimal-division") {
    if (!selection.has("0") || !selection.has("1") || selection.size !== 2) {
      return fail("÷ または両側の数を選んでください。")
    }
    const [a, b] = terms.map((term) => term.value)
    if (action === "scale") {
      if (!Number.isSafeInteger(factor) || factor < 2) return fail("倍率には2以上の整数を選んでください。")
      const scaled = [a, b].map((value) => multiplyDecimals([value, factor]))
      if (scaled.some((value) => value >= 1e12)) return fail("試作で扱える数の範囲を超えました。")
      return {
        terms: scaled.map(number), enclosure, changedIndex: 0,
        cost: multiplicationCost(a, factor) + multiplicationCost(b, factor),
        message: `両方に ${factor} を掛けました。商は同じです。`,
      }
    }
    if (action === "divide") {
      const places = String(b).split(".")[1]?.length ?? 0
      const integerDivisor = multiplyDecimals([b, 10 ** places])
      const decimals = Math.max(places, String(a).split(".")[1]?.length ?? 0)
      const denominator = multiplyDecimals([b, 10 ** decimals])
      const answer = number(multiplyDecimals([a, 10 ** decimals]) / denominator)
      const significantDigits = (value) => String(value).replace(".", "").replace(/^0+|0+$/g, "").length
      const cost = /^10*$/.test(String(integerDivisor)) && places === 0 ? 0
        : places + significantDigits(integerDivisor) * significantDigits(answer.value)
      return { terms: [answer], enclosure: null, changedIndex: 0, cost,
        message: `${a} ÷ ${b} = ${termText(answer)}` }
    }
    return fail("商を求めるか、両方に同じ数を掛けられます。")
  }
  if (enclosure?.kind === "numeric-quotient") return transformQuotient(terms, enclosure, selection, action, factor)
  if (enclosure?.kind === "multiplication") {
    if (action !== "multiply" || selection.size !== 2) return fail("一度に掛ける数をちょうど2つ選んでください。離れた数も選べます。")
    const indices = [...selection].map(Number).sort((a, b) => a - b)
    const factors = indices.map((index) => terms[index])
    const result = number(multiplyDecimals(factors.map((factor) => factor.value)))
    const remaining = replaceTerms(terms, indices, result)
    return {
      terms: remaining,
      enclosure: remaining.length > 1 ? enclosure : null,
      changedIndex: indices[0],
      cost: multiplicationCost(factors[0].value, factors[1].value),
      multiplication: { factors: factors.map((term) => term.value), product: result.value },
      cheaperChoice: comparePairs(terms, indices, multiplyTerms),
      message: `${factors.map(termText).join(" × ")} = ${termText(result)}`,
    }
  }
  const numeratorKeys = [...selection].filter((key) => !key.startsWith("d:"))
  const denominatorKeys = [...selection].filter((key) => key.startsWith("d:")).map((key) => key.slice(2))
  const denominator = enclosure?.denominator
  if (action === "cancel") return cancel(terms, denominator, numeratorKeys, denominatorKeys)
  if (denominatorKeys.length && numeratorKeys.length) {
    return fail("分子か分母のどちらか一方の項を選んで変形してください。")
  }

  if (action === "root") {
    const [key] = numeratorKeys
    const selected = numeratorKeys.length === 1 &&
      (key === "0" || (key === "0:inside" && terms[0]?.kind === "group"))
    const value = selected && terms.length === 1 ? numericValue(terms[0]) : NaN
    const root = Math.sqrt(value)
    if (enclosure?.kind !== "root" || !Number.isSafeInteger(value) || !Number.isInteger(root)) {
      return fail("根号の中が平方数になってから、その数や積を選びます。")
    }
    const [radicand] = terms
    const displayedBase = radicand.kind === "number" && radicand.valueText?.match(/^(\d+)²$/)
    const shownRoot = displayedBase && Number(displayedBase[1]) === root ? root : undefined
    const answer = factor ?? shownRoot
    if (answer === undefined) return { rootInputLimit: root }
    if (!Number.isSafeInteger(answer) || answer < 0 || answer ** 2 !== value) {
      return fail("入力した数を2乗して、根号の中の値と一致するか確かめてください。")
    }
    return {
      terms: [number(answer)], enclosure: null, changedIndex: 0,
      cost: 1 + productCost(terms[0]),
      message: `√${radicand.kind === "number" ? termText(radicand) : integer(value)} = ${integer(answer)}`,
    }
  }

  const onDenominator = denominatorKeys.length > 0
  const change = transformTerms(onDenominator ? denominator : terms, onDenominator ? denominatorKeys : numeratorKeys, action, factor)
  if (!change.terms) return change
  if (onDenominator) {
    return { ...change, terms, enclosure: fraction(change.terms), changedSide: "denominator" }
  }
  return { ...change, enclosure }
}

// These fixed exercises use short finite decimals. Multiply the unscaled integers
// first so every allowed ordering gives the same decimal result.
function multiplyDecimals(values) {
  let digits = 0
  let unscaled = 1n
  for (const value of values) {
    const [whole, fraction = ""] = String(value).split(".")
    digits += fraction.length
    unscaled *= BigInt(whole + fraction)
  }
  return Number(unscaled) / 10 ** digits
}

function multiplyTerms(a, b) {
  return { term: number(multiplyDecimals([a.value, b.value])), cost: multiplicationCost(a.value, b.value) }
}

function transformQuotient(terms, enclosure, selection, action, divisor) {
  const { denominator } = enclosure
  const keys = [...selection]
  const upper = keys.filter((key) => !key.startsWith("d:")).map(Number)
  const lower = keys.filter((key) => key.startsWith("d:")).map((key) => Number(key.slice(2)))
  if (action === "cancel") {
    if (upper.length !== 1 || lower.length !== 1) return fail("分子と分母から、約分する因子を1つずつ選んでください。")
    const a = terms[upper[0]].value
    const b = denominator[lower[0]].value
    if (a === 1 || b === 1) return fail("1はそのままにし、約分できる因子を選び直してください。")
    if (divisor === undefined) return { divisorLimit: Math.min(a, b) }
    if (!Number.isSafeInteger(divisor) || divisor <= 1 || a % divisor !== 0 || b % divisor !== 0) {
      return fail("分子と分母で選んだ数を、両方割り切れる共通因子を指定してください。")
    }
    const reduce = (factors, index) => factors.length > 1 && factors[index].value === divisor
      ? factors.filter((_, i) => i !== index)
      : replaceTerms(factors, [index], number(factors[index].value / divisor))
    const numerator = reduce(terms, upper[0])
    const bottom = reduce(denominator, lower[0])
    const rest = bottom.length === 1 && bottom[0].value === 1
      ? (numerator.length > 1 ? { kind: "multiplication" } : null)
      : { ...enclosure, denominator: bottom }
    return {
      terms: numerator, enclosure: rest, changedIndex: Math.min(upper[0], numerator.length - 1),
      earlyCancellation: terms.length > 1 || denominator.length > 1,
      message: `${a} と ${b} を ${divisor} で約分しました。`,
    }
  }
  if (action !== "multiply" || (upper.length !== 2 && lower.length !== 2) || selection.size !== 2) {
    return fail("掛ける場合は分子か分母のどちらかで2つの因子を選んでください。")
  }
  const onDenominator = lower.length === 2
  const indices = (onDenominator ? lower : upper).sort((a, b) => a - b)
  const factors = onDenominator ? denominator : terms
  const { term, cost } = multiplyTerms(...indices.map((index) => factors[index]))
  const remaining = replaceTerms(factors, indices, term)
  return {
    terms: onDenominator ? terms : remaining,
    enclosure: onDenominator ? { ...enclosure, denominator: remaining } : enclosure,
    changedSide: onDenominator ? "denominator" : undefined,
    changedIndex: indices[0], cost,
    message: `${indices.map((index) => termText(factors[index])).join(" × ")} = ${termText(term)}`,
  }
}

// Compare the full remaining cost of each possible first pair, not just this move.
// The fixed exercises have at most four terms.
function comparePairs(terms, selected, combine) {
  function options(values) {
    return values.flatMap((left, i) => values.slice(i + 1).map((right, offset) => {
      const j = i + 1 + offset
      const { term, cost } = combine(left, right)
      const remaining = replaceTerms(values, [i, j], term)
      const tail = remaining.length < 2 ? 0 : Math.min(...options(remaining).map((entry) => entry.cost))
      return { i, j, cost: cost + tail }
    }))
  }
  if (terms.length < 3) return false
  const choices = options(terms)
  const least = Math.min(...choices.map(({ cost }) => cost))
  return choices.some(({ cost }) => cost > least) &&
    choices.some(({ i, j, cost }) => i === selected[0] && j === selected[1] && cost === least)
}

function numericValue(term) {
  if (term.kind === "number") return term.value
  if (term.kind === "product") return (term.negative ? -1 : 1) * term.coefficient * term.value
  if (term.kind === "group") return term.coefficient * term.terms.reduce((sum, inner) => sum + numericValue(inner), 0)
  return NaN
}

// Cost counts elementary written arithmetic on the displayed numbers.
function multiplicationCost(a, b) {
  const digits = (value) => String(Math.abs(value)).replace(".", "").replace(/^0+|0+$/g, "")
  const [left, right] = [digits(a), digits(b)]
  if (!left || !right || left === "1" || right === "1") return 0
  return left.length * right.length
}

function additionCost(a, b) {
  if (a === 0 || b === 0) return 0
  const parts = (value) => String(Math.abs(value)).split(".")
  const [wholeA, decimalA = ""] = parts(a)
  const [wholeB, decimalB = ""] = parts(b)
  return Math.max(wholeA.length, wholeB.length) + Math.max(decimalA.length, decimalB.length)
}

function productCost(term) {
  if (term.kind === "group") {
    const inner = calculateTerms(term.terms)
    return inner.cost + multiplicationCost(term.coefficient, inner.value)
  }
  return term.kind === "product" ? multiplicationCost(term.coefficient, term.value) : 0
}

function calculateTerms(terms) {
  let value = 0
  let cost = 0
  for (const term of terms) {
    const next = numericValue(term)
    cost += productCost(term) + additionCost(value, next)
    value += next
  }
  return { value, cost }
}

function sharedFactorText(terms, divisor) {
  const labels = terms.map((term) => {
    if (term.kind === "number" && term.value === divisor) return term.valueText
    if (["square", "group"].includes(term.kind) && term.coefficient === divisor) return term.coefficientText
  })
  return labels.every((label) => label === labels[0]) ? labels[0] : undefined
}

function transformTerms(terms, selection, action, factor) {
  const indices = selection.map((key) => Number(key.split(":")[0])).sort((a, b) => a - b)
  const inside = selection.some((key) => key.endsWith(":inside"))
  const chosen = indices.map((index) => terms[index])
  const [first, second] = chosen
  if (chosen.some((term) => !term) || new Set(indices).size !== indices.length) {
    return fail("変形する項を選び直してください。")
  }
  if (inside && chosen.length > 1 && action !== "factor") {
    return fail("括弧の中を変形するときは、括弧だけを選んでください。")
  }

  if (action === "factor") {
    if (factor) {
      const { divisor, values } = factor
      const selectedValues = indices.map((index) => values.get(String(index)))
      if (!Number.isSafeInteger(divisor) || divisor <= 1 ||
          !selectedValues.every((value) => Number.isSafeInteger(value) && value % divisor === 0)) {
        return fail("選んだ数をすべて割り切れる共通因子を入力してください。")
      }
      if (chosen.length < 2 || chosen.some((term) => !["number", "product", "square", "group"].includes(term.kind))) {
        return fail("異なる項から、共通因子として見る数を選んでください。")
      }
      const innerTerms = chosen.flatMap((term, index) => {
        if (term.kind === "number") return number(term.value / divisor)
        if (term.kind === "square") return square(term.fn, term.angle, term.coefficient / divisor)
        if (term.kind === "group") {
          const coefficient = term.coefficient / divisor
          return coefficient === 1 ? term.terms : { ...term, coefficient, coefficientText: undefined }
        }
        const selectedValue = selectedValues[index]
        const otherFactor = term.coefficient === selectedValue ? term.value : term.coefficient
        const remaining = selectedValue / divisor
        return remaining === 1 ? number(term.negative ? -otherFactor : otherFactor)
          : product(remaining, otherFactor, term.negative)
      })
      const cost = chosen.filter((term) => term.kind === "group" || term.wasGrouped).length
      const coefficientText = sharedFactorText(chosen, divisor)
      const label = coefficientText ?? integer(divisor)
      return {
        terms: replaceTerms(terms, indices, { kind: "group", coefficient: divisor, coefficientText, terms: innerTerms }),
        changedIndex: indices[0],
        cost,
        message: cost
          ? `${label} でまとめ直しました。既にくくったまとまり ${cost} 個分の負荷を加えます。`
          : `${label} を括弧の外に出しました。`,
      }
    }
    if (inside || chosen.length !== 2 || chosen.some((term) => !["number", "square"].includes(term.kind))) {
      return fail("共通因子をくくる2項を選んでください。")
    }
    const divisor = commonDivisor(first.coefficient ?? first.value, second.coefficient ?? second.value)
    if (divisor <= 1) return fail("選んだ2項に共通する整数の因子を探してください。")
    const coefficient = divisor * Math.sign((first.coefficient ?? first.value) || 1)
    const coefficientText = sharedFactorText(chosen, coefficient)
    return {
      terms: replaceTerms(terms, indices, {
        kind: "group",
        coefficient,
        coefficientText,
        terms: chosen.map((term) => term.kind === "number"
          ? number(term.value / coefficient)
          : square(term.fn, term.angle, term.coefficient / coefficient)),
      }),
      changedIndex: indices[0],
      message: `${coefficientText ?? integer(coefficient)} を括弧の外に出しました。`,
    }
  }

  if (action === "difference") {
    const pair = inside ? first.terms : chosen
    const [one, subtracted] = pair
    if (pair.length !== 2 || one.kind !== "number" || one.value !== 1 ||
        subtracted.kind !== "square" || subtracted.coefficient !== -1) {
      return fail("1 と、引かれている三角関数の二乗を選んでください。括弧の中も選べます。")
    }
    const replacement = square(subtracted.fn === "cos" ? "sin" : "cos", subtracted.angle)
    return {
      terms: replaceTerms(terms, indices, {
        ...replacement, coefficient: inside ? first.coefficient : 1,
        coefficientText: inside ? first.coefficientText : undefined,
      }),
      changedIndex: indices[0],
      message: `${expressionText(pair)} を ${termText(replacement)} に置き換えました。`,
    }
  }

  if (action === "combine") {
    if (inside || chosen.length !== 2 || chosen.some((term) => term.kind !== "square") ||
        first.fn !== second.fn || first.angle !== second.angle) {
      return fail("三角関数の種類と角が同じ2項を選んでください。")
    }
    const coefficient = first.coefficient + second.coefficient
    const replacement = coefficient ? square(first.fn, first.angle, coefficient) : number(0)
    return {
      terms: replaceTerms(terms, indices, replacement),
      changedIndex: indices[0],
      cost: additionCost(first.coefficient, second.coefficient),
      message: `${expressionText(chosen)} = ${termText(replacement)}`,
    }
  }

  if (action === "identity") {
    const pair = inside ? first.terms : chosen
    if (pair.length !== 2 || pair.some((term) => term.kind !== "square")) {
      return fail("三角関数の2項、または括弧の中の式を選んでください。")
    }
    const [left, right] = pair
    if (left.angle !== right.angle) return fail("平方和の公式を使うには、2項の角が同じである必要があります。")
    if (left.fn === right.fn) return fail("平方和の公式では、正弦の二乗と余弦の二乗を組にします。")
    if (pair.some((term) => term.coefficient !== 1)) {
      return fail("係数が付いた項の和を、そのまま 1 に置き換えることはできません。")
    }
    const replacement = inside ? coefficientNumber(first) : number(1)
    return {
      terms: replaceTerms(terms, indices, replacement),
      changedIndex: indices[0],
      message: "同じ角の正弦と余弦の平方和を 1 に置き換えました。",
    }
  }

  if (action === "calculate") {
    const selected = inside ? first.terms : chosen
    if (selected.some((term) => !Number.isFinite(numericValue(term)))) {
      return fail("計算する数や、数だけの積を選んでください。")
    }
    if (chosen.length === 1 && first.kind === "number") {
      return fail("足し引きは2項以上、括弧全体の計算は左右どちらかの括弧を選んでください。")
    }
    const { value, cost } = calculateTerms(selected)
    const finishSingle = inside && (selected.length === 1 || value === 1)
    let replacement = number(value)
    if (inside) {
      if (value === 1) replacement = coefficientNumber(first)
      else if (finishSingle) replacement = { ...number(first.coefficient * value), wasGrouped: true }
      else replacement = { ...product(first.coefficient, value), wasGrouped: true }
    }
    return {
      terms: replaceTerms(terms, indices, replacement),
      changedIndex: indices[0],
      cost: cost + (finishSingle ? multiplicationCost(first.coefficient, value) : 0),
      message: finishSingle
        ? `${termText(first)} = ${termText(replacement)}`
        : `${expressionText(selected)} = ${integer(value)}`,
    }
  }

  return fail("操作を選んでください。")
}

export function isFinished({ terms, enclosure }, answer) {
  const signature = (expression) => expression.map((term) =>
    term.kind === "number" ? integer(term.value) : termText(term)).sort().join("|")
  return !enclosure && signature(terms) === signature(answer)
}

export function bestRouteFor(puzzle) {
  const moves = puzzle.bestMoves ?? puzzle.exampleMoves
  if (!moves) return null
  const steps = []
  let state = puzzle
  for (const { label, keys, action, factor, scope } of moves) {
    state = transform(state, new Set(keys), action, factor, scope)
    if (!state.terms) return null
    steps.push({ ...state, action, label, keys, scope, factor, formula: formulaText(state), cost: state.cost ?? 0 })
  }
  return isFinished(state, puzzle.answer) ? steps : null
}

export function countEvaluations({ terms, enclosure }) {
  const leaves = (term) => term.kind === "group" ? term.terms.flatMap(leaves) : [term]
  const factors = [...terms, ...(enclosure?.denominator ?? [])].flatMap(leaves)
  return new Set(factors.filter(({ fn }) => fn).map(({ fn, angle }) => `${fn}:${angle}`)).size
}
