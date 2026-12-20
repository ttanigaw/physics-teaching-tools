import { actions, bestRouteFor, countEvaluations, expressionText, formulaText, isFinished, numberPuzzles, puzzles, termText, transform } from "./puzzle.js"
import { scoreGame } from "./game.js"

const element = (id) => document.getElementById(id)
const expression = element("expression")
const feedback = element("feedback")
const result = element("result")
const history = element("history")
const selection = new Set()
const completed = new Set()
let puzzleIndex = 0
let steps = []
let motion = !matchMedia("(prefers-reduced-motion: reduce)").matches
let puzzleTabs = []
let topic = "trig"
let lastQuickTap
let demonstration
let numberEntryAction = "factor"

const topicPuzzles = () => topic === "numbers" ? numberPuzzles : puzzles
const currentPuzzle = () => topicPuzzles()[puzzleIndex]
const currentState = () => steps.at(-1) ?? currentPuzzle()
const totalCost = () => steps.reduce((sum, step) => sum + step.cost, 0)
const completionKey = (index) => `${topic}:${index}`

function mathLabel(term) {
  if (term.kind === "square" || term.kind === "trig") {
    const name = term.fn === "sin" ? "サイン" : "コサイン"
    if (term.kind === "trig") return `${name} ${term.angle}`
    const coefficient = term.coefficient === 1 ? "" : `${term.coefficientText ?? term.coefficient} かける `
    return `${coefficient}${name} ${term.angle} の二乗`
  }
  return termText(term)
}

function termButton(key, label, text = label) {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "term"
  button.dataset.key = key
  button.textContent = text
  button.setAttribute("aria-label", label)
  return button
}

function showDivisorEntry(show) {
  element("divisor-entry").hidden = !show
  element("standard-controls").hidden = show
}

function openNumberEntry(action, label, limit = Infinity) {
  numberEntryAction = action
  element("divisor-label").textContent = label
  element("apply-divisor").textContent = {
    scale: "両方に掛ける", factor: "くくる", cancel: "約分する", root: "平方根を確かめる",
  }[action]
  element("divisor").value = ""
  element("prime-keys").querySelectorAll("[data-prime]").forEach((button) => {
    button.hidden = Number(button.dataset.prime) > limit
  })
  showDivisorEntry(true)
  announce("")
  element("divisor-entry").focus({ preventScroll: true })
}

function updateSelection() {
  showDivisorEntry(false)
  expression.querySelectorAll(".term").forEach((button) => {
    const { key, operandOf, pair } = button.dataset
    const selected = pair ? pair.split(",").every((operand) => selection.has(operand))
      : selection.has(key) || selection.has(operandOf)
    button.setAttribute("aria-pressed", String(selected))
  })
  highlightGroups(expression, selection)
  element("selection-count").textContent = `${selection.size} 箇所を選択`
  element("clear").disabled = selection.size === 0
}

function highlightGroups(board, keys) {
  for (const group of board.querySelectorAll(".bracket-span")) {
    const { groupKey, operandOf } = group.dataset
    group.classList.toggle("bracket-selected", keys.has(groupKey) || keys.has(operandOf))
  }
  for (const row of board.querySelectorAll(".fraction .sum-row.numerator, .fraction .sum-row.denominator")) {
    row.classList.toggle("sum-selected", row.children.length > 1 &&
      [...row.children].every((item) => keys.has(item.dataset.termKey)))
  }
}

function factorButton(key, value, label = String(value)) {
  const button = termButton(key, label)
  button.dataset.factor = String(value)
  return button
}

function isNumericTerm(term) {
  if (term.kind === "group") return term.terms.every(isNumericTerm)
  return ["number", "product"].includes(term.kind)
}

function renderSum(terms, keyPrefix = "", operation = "") {
  const sum = document.createElement("span")
  sum.className = "sum-row"
  if (topic === "trig") {
    sum.classList.add("trig-sum")
    if (terms.length > 3) sum.classList.add("long-sum")
  }
  terms.forEach((term, index) => {
    const item = document.createElement("span")
    item.className = "term-item"
    const text = termText(term)
    const subtract = index > 0 && text.startsWith("−")
    const key = `${keyPrefix}${index}`
    item.dataset.termKey = key
    if (index > 0) {
      const symbol = operation || (subtract ? "−" : "+")
      const previous = terms[index - 1]
      const numericPair = term.kind === "number" && previous.kind === "number"
      const sign = termButton(`${key}:operator`, `${symbol} の両側を選ぶ`, symbol)
      sign.classList.add("term-operator")
      if (numericPair || topic === "trig") sign.dataset.pair = `${keyPrefix}${index - 1},${key}`
      else sign.dataset.blockedPair = ""
      if (numericPair) sign.dataset.quickAction = operation === "÷" ? "divide" : operation === "×" ? "multiply" : "calculate"
      if (term.kind === "square" && previous.kind === "square") {
        sign.dataset.quickAction = term.fn === previous.fn ? "combine" : "identity"
      }
      item.append(sign)
    }

    if (term.kind === "product") {
      const times = termButton(key, `積全体 ${mathLabel(term)}`, "×")
      times.classList.add("term-operator")
      times.title = "積全体を選ぶ"
      times.dataset.calculateProduct = ""
      times.dataset.quickAction = "calculate"
      const left = factorButton(`${key}:left`, term.coefficient)
      const right = factorButton(`${key}:right`, term.value)
      left.dataset.operandOf = key
      right.dataset.operandOf = key
      if (term.negative && !subtract) item.append("−")
      item.append(left, times, right)
    } else if (term.kind === "group") {
      const coefficient = subtract ? Math.abs(term.coefficient) : term.coefficient
      const label = `括弧全体 ${expressionText(term.terms)}`
      const brackets = document.createElement("span")
      brackets.className = "bracket-span"
      brackets.dataset.groupKey = `${key}:inside`
      brackets.dataset.operandOf = key
      const open = termButton(`${key}:inside`, label, "(")
      const close = termButton(`${key}:inside`, label, ")")
      open.classList.add("term-parenthesis")
      close.classList.add("term-parenthesis")
      open.dataset.operandOf = close.dataset.operandOf = key
      if (term.terms.every(isNumericTerm)) open.dataset.quickAction = close.dataset.quickAction = "calculate"
      item.classList.add("nested-term")
      brackets.append(open, renderSum(term.terms, `${key}/`), close)
      if (coefficient !== 1 || topic === "numbers") {
        const outside = factorButton(`${key}:outside`, coefficient, term.coefficientText)
        outside.classList.add("term-coefficient")
        outside.dataset.operandOf = key
        item.append(outside)
      }
      item.append(brackets)
    } else if (term.kind === "square" && Math.abs(term.coefficient) !== 1) {
      const coefficient = factorButton(`${key}:coefficient`, Math.abs(term.coefficient), term.coefficientText)
      coefficient.classList.add("term-coefficient")
      if (term.coefficientText) {
        coefficient.setAttribute("aria-label", `係数 ${term.coefficientText}`)
      }
      if (term.coefficient < 0 && !subtract) item.append("−")
      const symbol = termButton(key, mathLabel({ ...term, coefficient: 1, coefficientText: undefined }), `${term.fn}² ${term.angle}`)
      symbol.classList.add("term-function")
      item.append(coefficient, symbol)
    } else if (term.kind === "ratio") {
      const button = termButton(key, mathLabel(term), "")
      const stack = document.createElement("span")
      stack.className = "ratio-display"
      const top = document.createElement("span")
      top.textContent = String(subtract ? Math.abs(term.numerator) : term.numerator)
      const bottom = document.createElement("span")
      bottom.textContent = String(term.denominator)
      stack.append(top, bottom)
      button.append(stack)
      item.append(button)
    } else {
      const button = termButton(key, mathLabel(term), subtract ? text.slice(1) : text)
      if (term.kind === "square" || term.kind === "trig") button.classList.add("term-function")
      if (!operation && term.kind === "number") button.dataset.factor = String(Math.abs(term.value))
      item.append(button)
    }
    sum.append(item)
  })
  return sum
}

function inlineOperation(enclosure) {
  if (enclosure?.kind === "decimal-division") return "÷"
  return enclosure?.kind === "multiplication" ? "×" : ""
}

function renderExpression() {
  lastQuickTap = undefined
  document.querySelectorAll(".term-ghost").forEach((ghost) => ghost.remove())
  expression.replaceChildren()
  const state = currentState()
  const { terms, enclosure } = state
  if (enclosure?.kind === "fraction" || enclosure?.kind === "numeric-quotient") {
    expression.append(renderFraction(state))
  } else if (enclosure?.kind === "root") {
    const sum = renderSum(terms)
    const radical = document.createElement("span")
    radical.className = "radical"
    const radicand = terms.length === 1 && terms[0].kind === "number" ? sum.querySelector(".term") : null
    const symbol = radicand ? termButton("root-symbol", "平方根の対象を選ぶ", "√") : document.createElement("span")
    symbol.classList.add("radical-symbol")
    if (radicand) {
      symbol.dataset.pair = radicand.dataset.key
      symbol.dataset.quickAction = radicand.dataset.quickAction = "root"
    } else {
      symbol.textContent = "√"
    }
    sum.setAttribute("role", "group")
    sum.setAttribute("aria-label", "根号の中")
    radical.append(symbol, sum)
    expression.append(radical)
  } else {
    expression.append(renderSum(terms, "", inlineOperation(enclosure)))
  }
  const domain = element("domain")
  domain.hidden = !currentPuzzle().domain
  domain.textContent = currentPuzzle().domain ? `条件    ${currentPuzzle().domain}` : ""
  updateSelection()
  renderGuide()
  renderActions()
}

function renderFraction({ terms, enclosure }) {
  const fraction = document.createElement("span")
  fraction.className = "fraction"
  const operation = enclosure.kind === "numeric-quotient" ? "×" : ""
  const numerator = renderSum(terms, "", operation)
  const denominator = renderSum(enclosure.denominator, "d:", operation)
  numerator.classList.add("numerator")
  denominator.classList.add("denominator")
  numerator.setAttribute("role", "group")
  numerator.setAttribute("aria-label", "分子")
  denominator.setAttribute("role", "group")
  denominator.setAttribute("aria-label", "分母")
  fraction.append(numerator)
  if (enclosure.kind === "fraction") {
    const keysForSide = (row, prefix) => row.map((term, index) =>
      prefix + index + (row.length === 1 && term.kind === "group" ? ":inside" : ""))
    const bar = termButton("fraction-bar", "分数線：分子と分母を選ぶ", "")
    bar.classList.add("fraction-bar")
    bar.dataset.quickAction = "cancel"
    bar.dataset.pair = [...keysForSide(terms, ""), ...keysForSide(enclosure.denominator, "d:")].join(",")
    bar.dataset.replaceSelection = ""
    fraction.classList.add("selectable-fraction")
    fraction.append(bar)
  }
  fraction.append(denominator)
  return fraction
}

function renderGuide() {
  const puzzle = currentPuzzle()
  const guide = element("guide")
  guide.hidden = !puzzle.guide
  if (!puzzle.guide) return
  const state = currentState()
  const prompts = {
    identity: "同じ角の sin² と cos² を両方選んで「平方和を 1 にする」を押してみましょう。",
    difference: "1 と、引かれている cos² の項を選んで「平方の差を置き換える」を押してみましょう。",
    multiply: "2.5 と 4 を選んで「選んだ数を掛ける」を押してみましょう。",
    factor: "それぞれの積で共通する数を選び、「共通因子をくくる」を押してみましょう。",
  }
  let instruction = prompts[puzzle.guide]
  if (isFinished(state, puzzle.answer)) {
    instruction = "変形できました。結果を最初の式と見比べましょう。"
  } else if (puzzle.guide === "factor" && steps.length) {
    instruction = state.terms.some(({ kind }) => kind === "group")
      ? "括弧の中を選んで「数を計算する」を押してみましょう。"
      : "残った数や積を選び、「数を計算する」で答えまで進めましょう。"
  }
  guide.textContent = instruction
}

function renderActions() {
  const puzzle = currentPuzzle()
  const kind = puzzle.enclosure?.kind
  const available = kind === "multiplication" ? ["multiply"]
    : topic === "numbers" ? ["factor", "calculate"]
      : ["factor", "identity", "calculate"]
  if (topic === "trig") available.push("difference", "combine")
  if (currentState().enclosure?.kind === "fraction") available.push("cancel")
  if (kind === "numeric-quotient") {
    available.splice(0, available.length, "multiply")
    if (currentState().enclosure?.kind === "numeric-quotient") available.push("cancel")
  }
  if (kind === "decimal-division") {
    available.splice(0)
    if (currentState().enclosure) available.push("scale", "divide")
  }
  if (kind === "root") available.push("root")
  element("actions").querySelectorAll("[data-action]").forEach((button) => {
    button.hidden = !available.includes(button.dataset.action)
  })
}

function refreshHistory() {
  history.replaceChildren()
  const entries = [{ ...currentPuzzle(), label: "最初の式" }, ...steps]
  entries.forEach((entry, index) => {
    const row = document.createElement("li")
    const title = document.createElement("span")
    title.className = "step-label"
    title.textContent = index ? `${entry.label} · 負荷 ${entry.cost} 点` : entry.label
    const formula = document.createElement("span")
    formula.className = "step-formula"
    formula.textContent = formulaText(entry)
    if (index === entries.length - 1) row.className = "current-step"
    row.append(title, formula)
    history.append(row)
  })
  element("step-count").textContent = `${steps.length} 手`
  element("total-cost").textContent = `総計算負荷 ${totalCost()} 点`
  element("undo").disabled = steps.length === 0
  element("reset").disabled = steps.length === 0 && result.hidden
  element("check").hidden = !result.hidden
  renderGame()
}

function renderGame(showPoints = false) {
  const score = scoreGame(currentPuzzle(), steps, !result.hidden)
  element("game-meter").hidden = !score
  element("game-result").hidden = !score || result.hidden
  const earned = element("game-earned")
  earned.textContent = ""
  if (!score) return
  const { points, unlocks, comboCount, perfect, movePoints, comboPoints, perfectPoints } = score
  element("game-score").textContent = `スコア ${points} 点`
  element("game-combos").textContent = `コンボ ${unlocks.length}${result.hidden ? "" : ` / ${comboCount}`}`
  if (showPoints) {
    const bonuses = score.earned.map((label) => `コンボ +${comboPoints} · ${label}`)
    const awards = [`+${movePoints}`, ...bonuses]
    if (perfect) awards.push(`パーフェクト +${perfectPoints}`)
    earned.textContent = awards.join("　")
    if (motion && (bonuses.length || perfect)) {
      earned.animate([{ opacity: .3, transform: "translateY(5px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 260, easing: "ease-out" })
    }
  }
  if (result.hidden) return
  element("game-result").dataset.perfect = String(perfect)
  element("game-result-title").textContent = perfect ? "パーフェクト！" : "クリア！"
  element("game-result-score").textContent = `スコア ${points} 点 · コンボ ${unlocks.length} / ${comboCount}`
  const bonus = perfect ? ` · パーフェクト +${score.perfectScore}` : ""
  element("game-breakdown").textContent = `操作 +${score.moveScore} · コンボ +${score.comboScore}${bonus}。計算負荷は別に集計します。`
  element("game-result-combos").replaceChildren(...unlocks.map(({ label }) => {
    const item = document.createElement("li")
    item.textContent = `${label} +${comboPoints}`
    return item
  }))
}

function announce(message, tone = "") {
  feedback.dataset.tone = tone
  feedback.textContent = message
}

function updateTabs() {
  puzzleTabs.forEach((tab, index) => {
    const done = completed.has(completionKey(index))
    tab.classList.toggle("completed", done)
    tab.setAttribute("aria-label", `${tab.dataset.label}${done ? " 確認済み" : ""}`)
    tab.setAttribute("aria-pressed", String(index === puzzleIndex))
    if (index === puzzleIndex) tab.setAttribute("aria-current", "true")
    else tab.removeAttribute("aria-current")
  })
}

function openPuzzle(index, focus = false) {
  demonstration = undefined
  element("best-route").hidden = true
  puzzleIndex = index
  selection.clear()
  steps = []
  result.hidden = true
  updateTabs()
  renderExpression()
  refreshHistory()
  announce("")
  if (focus) expression.focus()
}

function focusTerm(index, side) {
  const button = termAt(index, side)
  if (button) button.focus({ preventScroll: true })
  else expression.focus({ preventScroll: true })
}

function termAt(index, side) {
  const row = expression.querySelector(side === "denominator" ? ".denominator" : ".sum-row")
  const item = row?.children[index]
  return item?.querySelector(":scope > .bracket-span > .term-parenthesis")
    ?? item?.querySelector('.term:not([data-key$=":operator"])')
}

function snapshotSelection() {
  return [...expression.querySelectorAll('[aria-pressed="true"]')].map((button) => ({
    rect: button.getBoundingClientRect(),
    text: button.textContent,
  }))
}

function animateChange(previous, target, cost) {
  const weight = Math.min(cost, 15) / 15
  const duration = 230 + 560 * weight
  const end = target.getBoundingClientRect()
  previous.forEach(({ rect, text }) => {
    const ghost = document.createElement("span")
    ghost.className = "term-ghost"
    ghost.setAttribute("aria-hidden", "true")
    ghost.textContent = text
    Object.assign(ghost.style, {
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
    })
    document.body.append(ghost)
    const dx = end.left + (end.width - rect.width) / 2 - rect.left
    const dy = end.top + (end.height - rect.height) / 2 - rect.top
    const flight = ghost.animate([
      { transform: "translate(0, 0) scale(1)", opacity: 0.92 },
      { transform: `translate(${dx * .26}px, ${dy * .26}px) scale(${1 - .13 * weight})`,
        opacity: .85, offset: .23 + .27 * weight },
      { transform: `translate(${dx}px, ${dy}px) scale(.55)`, opacity: 0 },
    ], { duration, easing: weight >= .4 ? "cubic-bezier(.44, 0, .32, 1)" : "ease-out" })
    flight.finished.then(() => ghost.remove(), () => ghost.remove())
  })
  target.animate([
    { opacity: 0, transform: "scale(.94)" },
    { opacity: .28, transform: `scale(${.97 - .1 * weight})`, offset: .45 + .22 * weight },
    { opacity: 1, transform: `scale(${1.05 + .035 * weight})`, offset: .82 },
    { opacity: 1, transform: "scale(1)" },
  ], { duration: duration + 85, easing: "ease-out" })
}

function apply(action, requestedValue) {
  const scopeOf = (key) => key.slice(0, key.lastIndexOf("/") + 1)
  const localKey = (key) => key.slice(key.lastIndexOf("/") + 1)
  const scopes = new Set([...selection].map(scopeOf))
  if (scopes.size > 1) {
    announce("同じ括弧の中か、括弧の外で並んでいる項を選んでください。", "notice")
    return
  }
  const scope = scopes.values().next().value ?? ""
  let chosen = new Set([...selection].map(localKey))
  let factor
  const picked = [...expression.querySelectorAll("[data-factor]")].filter((button) => selection.has(button.dataset.key))
  if (action === "scale") {
    if (!chosen.has("0") || !chosen.has("1") || chosen.size !== 2) {
      announce("÷ または両側の数を選んでください。", "notice")
      return
    }
    if (requestedValue === undefined) {
      openNumberEntry("scale", "倍率")
      return
    }
    factor = requestedValue
  } else if (action === "root" || (action === "cancel" && currentState().enclosure?.kind === "numeric-quotient")) {
    factor = requestedValue
  } else if (action === "factor") {
    const termKey = (key) => localKey(key).match(/^(?:d:)?\d+/)[0]
    chosen = new Set(picked.map((button) => termKey(button.dataset.key)))
    const onDenominator = [...chosen].some((key) => key.startsWith("d:"))
    if (picked.length !== selection.size || picked.length !== chosen.size || chosen.size < 2 ||
        (onDenominator && [...chosen].some((key) => !key.startsWith("d:")))) {
      announce("異なる項から、因子として見る数を1つずつ選んでください。", "notice")
      return
    }
    const values = new Map(picked.map((button) => [termKey(button.dataset.key).replace(/^d:/, ""), Number(button.dataset.factor)]))
    const [first, ...rest] = values.values()
    const divisor = requestedValue ?? (first > 1 && rest.every((value) => value === first) ? first : undefined)
    if (divisor === undefined) {
      const limit = Math.min(...[...values.values()].filter((value) => value > 0))
      if (limit === 1) {
        announce("選んだ数に、2以上の共通因子はありません。", "notice")
        return
      }
      openNumberEntry("factor", "共通因子", limit)
      return
    }
    factor = { divisor, values }
  } else if (picked.some((button) => /:(left|right|outside|coefficient)$/.test(localKey(button.dataset.key)))) {
    announce("積全体なら ×、括弧全体なら左右どちらかの括弧を選んでください。三角関数の項は関数の部分を選びます。", "notice")
    return
  }
  const change = transform(currentState(), chosen, action, factor, scope.split("/").filter(Boolean))
  if (change.divisorLimit !== undefined) {
    openNumberEntry("cancel", "共通因子", change.divisorLimit)
    return
  }
  if (change.rootInputLimit !== undefined) {
    openNumberEntry("root", "平方根", change.rootInputLimit)
    return
  }
  if (!change.terms) {
    announce(change.message, "notice")
    return
  }

  const previous = motion ? snapshotSelection() : []
  const label = actions[action].label
  const cost = change.cost ?? 0
  steps.push({
    terms: change.terms,
    enclosure: change.enclosure,
    action,
    multiplication: change.multiplication,
    earlyCancellation: change.earlyCancellation,
    cheaperChoice: change.cheaperChoice,
    cost,
    label: scope ? `括弧内 · ${label}` : change.changedSide === "denominator" ? `分母 · ${label}` : label,
  })
  selection.clear()
  result.hidden = true
  renderExpression()
  refreshHistory()
  announce(`${change.message}　この手の負荷 ${cost} 点`, "success")
  const key = `${scope}${change.changedIndex}`
  const target = (scope && expression.querySelector(`[data-key="${key}"], [data-key^="${key}:"]:not([data-key$=":operator"])`))
    || (scope && expression.querySelector(`[data-key="${scope.slice(0, -1)}"]`))
    || termAt(change.changedIndex, change.changedSide)
  if (motion && target) animateChange(previous, target, cost)
  target?.focus({ preventScroll: true })
  if (change.terms.length === 1 && isFinished(currentState(), currentPuzzle().answer)) {
    check(false)
    const verdict = element("cost-verdict")
    if (!verdict.hidden) announce(verdict.textContent, "success")
  }
  renderGame(true)
}

function renderBestRoute(puzzle) {
  const route = bestRouteFor(puzzle)
  const earnedIds = new Set(scoreGame(puzzle, steps)?.unlocks.map(({ id }) => id))
  const missed = route ? (scoreGame(puzzle, route)?.unlocks ?? []).filter(({ id }) => !earnedIds.has(id)) : []
  element("missed-combos").hidden = missed.length === 0
  element("missed-list").replaceChildren(...missed.map(({ label }) => {
    const item = document.createElement("li")
    item.textContent = label
    return item
  }))
  element("show-example").hidden = !route
  element("best-route").hidden = true
  demonstration = route ? { route, missed, index: 0, applied: false } : undefined
  if (!route || !puzzle.bestMoves) return undefined
  return route.reduce((sum, { cost }) => sum + cost, 0)
}

function renderDemonstration() {
  const { route, missed, index, applied } = demonstration
  const step = route[index]
  const before = route[index - 1] ?? currentPuzzle()
  const state = applied ? step : before
  const board = element("demo-expression")
  board.replaceChildren(["numeric-quotient", "fraction"].includes(state.enclosure?.kind)
    ? renderFraction(state)
    : renderSum(state.terms, "", inlineOperation(state.enclosure)))
  const prefix = step.scope?.length ? step.scope.join("/") + "/" : ""
  const keys = new Set(step.keys.map((key) => prefix + key))
  for (const button of board.querySelectorAll(".term")) {
    const { key, factor, operandOf } = button.dataset
    const local = key.slice(prefix.length)
    const termKey = local.match(/^(?:d:)?\d+/)?.[0]
    const selectedFactor = step.factor?.values?.get(termKey?.replace(/^d:/, ""))
    const selected = !applied && (step.action === "factor"
      ? key.startsWith(prefix) && !local.includes("/") && keys.has(prefix + termKey) && factor === String(selectedFactor)
      : keys.has(key) || keys.has(operandOf))
    button.tabIndex = -1
    button.disabled = true
    button.setAttribute("aria-pressed", String(selected))
  }
  highlightGroups(board, applied ? new Set() : keys)
  const points = applied ? ` · 負荷 ${step.cost} 点` : ""
  element("demo-caption").textContent = `${index + 1} / ${route.length} 手 · ${step.label}${points}`
  element("demo-combo").textContent = applied
    ? missed.filter((entry) => entry.index === index).map(({ label }) => `ここで成立 · ${label}`).join("　")
    : ""
  element("demo-next").textContent = !applied ? `${actions[step.action].label}を再生`
    : index + 1 < route.length ? "次の手" : "同じ問題に再挑戦"
}

element("show-example").addEventListener("click", () => {
  if (result.hidden || !demonstration) return
  demonstration.index = 0
  demonstration.applied = false
  element("best-route").hidden = false
  renderDemonstration()
  element("demo-next").focus()
})
element("demo-next").addEventListener("click", () => {
  if (!demonstration || result.hidden) return
  if (!demonstration.applied) {
    const board = element("demo-expression")
    const before = motion ? [...board.querySelectorAll('[aria-pressed="true"]')].map((button) => ({
      rect: button.getBoundingClientRect(),
      text: button.textContent,
    })) : []
    demonstration.applied = true
    renderDemonstration()
    const step = demonstration.route[demonstration.index]
    const key = [...(step.scope ?? []), step.changedIndex].join("/")
    const target = board.querySelector(`[data-key="${key}"], [data-key^="${key}:"]:not([data-key$=":operator"])`)
    if (motion && target) animateChange(before, target, step.cost)
    return
  }
  if (demonstration.index + 1 < demonstration.route.length) {
    demonstration.index += 1
    demonstration.applied = false
  } else {
    openPuzzle(puzzleIndex, true)
    return
  }
  renderDemonstration()
})

function check(focus = true) {
  const puzzle = currentPuzzle()
  if (!isFinished(currentState(), puzzle.answer)) {
    announce("もう少し簡単にできる箇所があります。式を見直してみましょう。", "notice")
    return
  }

  completed.add(completionKey(puzzleIndex))
  updateTabs()
  result.hidden = false
  refreshHistory()
  element("result-title").textContent = steps.length ? "式を簡単にできました" : "この形で大丈夫です"
  element("before").textContent = formulaText(puzzle)
  const answer = formulaText(currentState())
  element("after").textContent = puzzle.domain ? `${answer}（${puzzle.domain}）` : answer
  const verdict = element("cost-verdict")
  const best = renderBestRoute(puzzle)
  verdict.hidden = best === undefined
  if (best !== undefined) {
    const excess = totalCost() - best
    verdict.dataset.best = String(excess <= 0)
    verdict.textContent = excess === 0
      ? `最小負荷でクリア · ${best} 点`
      : excess > 0
        ? `さらに軽い手順あり · 今回 ${totalCost()} 点 ／ 最小 ${best} 点（+${excess} 点）`
        : `記録より軽い手順 · 今回 ${totalCost()} 点 ／ 最小記録 ${best} 点`
  }
  const before = countEvaluations(puzzle)
  const after = countEvaluations(currentState())
  element("saving").textContent = puzzle.comparison ?? (before === after
    ? "異なる角の項が残るので、平方和の公式を使わずにこの形を保ちます。"
    : `三角関数の値を直接求める手順と比べると、数値計算は ${before} 回から ${after} 回に減ります。`)
  element("next").hidden = puzzleIndex === topicPuzzles().length - 1
  element("result-cost").textContent = `${steps.length} 手 · 総計算負荷 ${totalCost()} 点`
  if (focus) element("result-title").focus()
}

function confirmNumberEntry() {
  if (element("divisor-entry").hidden) return
  const input = element("divisor")
  const value = input.value.trim().normalize("NFKC")
  const minimum = numberEntryAction === "root" ? 0 : 2
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < minimum) {
    announce(`${minimum}以上の整数を入力してください。`, "notice")
    return
  }
  apply(numberEntryAction, Number(value))
}

const primeKeys = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]
for (const prime of primeKeys) {
  const button = document.createElement("button")
  button.type = "button"
  button.dataset.prime = String(prime)
  button.textContent = String(prime)
  button.setAttribute("aria-label", `${prime} を掛ける`)
  button.addEventListener("click", () => {
    const input = element("divisor")
    const text = input.value.trim().normalize("NFKC")
    const value = text === "" ? 1 : Number(text)
    if ((text !== "" && !/^\d+$/.test(text)) || !Number.isSafeInteger(value) || value < 1) {
      announce("欄を消去するか、正の整数を入力してから素数を押してください。", "notice")
      return
    }
    const next = value * prime
    if (!Number.isSafeInteger(next)) {
      announce("値が大きすぎます。欄を消去して組み立て直せます。", "notice")
      return
    }
    input.value = String(next)
    announce("")
  })
  element("prime-keys").append(button)
}

function updateMotion() {
  element("motion").setAttribute("aria-pressed", String(motion))
  element("motion-state").textContent = motion ? "オン" : "オフ"
  document.documentElement.dataset.motion = motion ? "on" : "off"
  if (!motion) {
    document.querySelectorAll(".term-ghost").forEach((ghost) => ghost.remove())
    expression.getAnimations({ subtree: true }).forEach((animation) => animation.cancel())
  }
}

expression.addEventListener("click", (event) => {
  const button = event.target.closest(".term")
  if (!button) return
  const { key, quickAction, pair } = button.dataset
  if ("blockedPair" in button.dataset) {
    lastQuickTap = undefined
    announce("演算子の両側をそれぞれ一つの数にしてから計算できます。", "notice")
    return
  }
  const keys = pair ? pair.split(",") : [key]
  if (quickAction && event.detail > 0) {
    if (lastQuickTap?.button === button && event.timeStamp - lastQuickTap.timeStamp < 400) {
      selection.clear()
      keys.forEach((operand) => selection.add(operand))
      updateSelection()
      lastQuickTap = undefined
      apply(quickAction)
      return
    }
    lastQuickTap = { button, timeStamp: event.timeStamp }
  } else {
    lastQuickTap = undefined
  }
  if (keys.every((operand) => selection.has(operand))) {
    keys.forEach((operand) => selection.delete(operand))
  } else {
    if ("replaceSelection" in button.dataset) selection.clear()
    keys.forEach((operand) => selection.add(operand))
    if ("calculateProduct" in button.dataset) {
      selection.delete(`${key}:left`)
      selection.delete(`${key}:right`)
    }
    if (button.dataset.operandOf) selection.delete(button.dataset.operandOf)
    const group = button.closest(".bracket-span")
    if (group && group.dataset.groupKey !== key) {
      selection.delete(group.dataset.groupKey)
      selection.delete(group.dataset.operandOf)
    } else if (group) {
      const prefix = group.dataset.operandOf + "/"
      for (const selected of selection) if (selected.startsWith(prefix)) selection.delete(selected)
    }
  }
  updateSelection()
  announce("")
})

element("clear").addEventListener("click", () => {
  selection.clear()
  updateSelection()
  announce("")
  focusTerm(0)
})
element("undo").addEventListener("click", () => {
  steps.pop()
  selection.clear()
  result.hidden = true
  renderExpression()
  refreshHistory()
  announce("1手戻しました。")
  focusTerm(0)
})
element("reset").addEventListener("click", () => openPuzzle(puzzleIndex, true))
element("replay").addEventListener("click", () => openPuzzle(puzzleIndex, true))
element("check").addEventListener("click", () => check())
element("apply-divisor").addEventListener("click", confirmNumberEntry)
element("cancel-divisor").addEventListener("click", () => {
  showDivisorEntry(false)
  announce("")
  element("actions").querySelector(`[data-action="${numberEntryAction}"]`).focus()
})
element("clear-divisor").addEventListener("click", () => {
  element("divisor").value = ""
  announce("")
})
element("divisor").addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.isComposing) confirmNumberEntry()
})
element("next").addEventListener("click", () => openPuzzle(puzzleIndex + 1, true))
element("motion").addEventListener("click", () => {
  motion = !motion
  updateMotion()
})

for (const [action, { icon, label }] of Object.entries(actions)) {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "action"
  button.dataset.action = action
  const symbol = document.createElement("span")
  symbol.className = "action-icon"
  symbol.setAttribute("aria-hidden", "true")
  symbol.textContent = icon
  const actionLabel = document.createElement("span")
  actionLabel.className = "action-label"
  actionLabel.textContent = label
  button.append(symbol, actionLabel)
  button.addEventListener("click", () => apply(action))
  element("actions").append(button)
}

const topicButtons = [...element("topics").querySelectorAll("button")]
function openTopic(nextTopic) {
  topic = nextTopic
  topicButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.topic === topic))
  })
  element("topic-label").textContent = topic === "numbers" ? "数字の計算" : "三角関数の式変形"
  let problemNumber = 0
  let practiceNumber = 0
  puzzleTabs = topicPuzzles().map((puzzle, index) => {
    const tab = document.createElement("button")
    tab.type = "button"
    if (puzzle.guide) {
      tab.textContent = `練習${++practiceNumber}`
      tab.dataset.label = tab.textContent
    } else {
      tab.textContent = String(++problemNumber)
      tab.dataset.label = `問題 ${problemNumber}`
      if (topic === "trig" && problemNumber >= 6) tab.className = "advanced"
    }
    tab.addEventListener("click", () => {
      if (puzzleIndex !== index) openPuzzle(index)
    })
    return tab
  })
  element("puzzles").replaceChildren(...puzzleTabs)
  openPuzzle(0)
}

topicButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (topic !== button.dataset.topic) openTopic(button.dataset.topic)
  })
})
updateMotion()
openTopic("numbers")
