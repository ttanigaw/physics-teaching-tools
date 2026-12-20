const movePoints = 1
const comboPoints = 10
const perfectPoints = 20

function isPlaceShift(value) {
  return /^10*(?:\.0*)?$|^0\.0*1$/.test(String(value))
}

function outerFactor(terms) {
  let factor = 1
  while (terms.length === 1 && terms[0].kind === "group") {
    factor *= terms[0].coefficient
    terms = terms[0].terms
  }
  return factor
}

export function scoreGame(puzzle, steps, solved = false) {
  const multiplication = puzzle.enclosure?.kind === "multiplication"
  const quotient = puzzle.enclosure?.kind === "numeric-quotient"
  const goal = puzzle.gameFactor
  if (!multiplication && !goal && !quotient) return null

  const comboCount = multiplication && puzzle.terms.length === 2 ? 1 : 2
  const unlocked = new Map()
  const usefulProducts = new Set()
  let earned = []
  let previousTerms = puzzle.terms
  for (const [index, step] of steps.entries()) {
    earned = []
    function unlock(id, label) {
      if (unlocked.has(id)) return
      unlocked.set(id, { id, label, index })
      earned.push(label)
    }

    if (multiplication && step.multiplication) {
      const { factors, product } = step.multiplication
      if (comboCount > 1 && factors.some((value) => usefulProducts.has(value))) {
        unlock("reuse", "作った組を次の計算に活用")
      }
      if ((comboCount === 1 || step.cheaperChoice) &&
          isPlaceShift(product) && factors.every((value) => !isPlaceShift(value))) {
        usefulProducts.add(product)
        unlock("pair", "きりのよい組をつくった")
      }
    }
    if (quotient) {
      if (step.earlyCancellation) unlock("cancel-first", "積を計算する前に約分")
      if (unlocked.has("cancel-first") && !step.enclosure && step.terms.length === 1) {
        unlock("cancel-finish", "約分した式で計算を仕上げた")
      }
    }
    if (goal && step.action === "factor" && outerFactor(step.terms) % goal === 0) {
      unlock("factor", "共通因子で式全体を整理")
    }
    if (goal && unlocked.has("factor") && step.action === "calculate" &&
        previousTerms.length === 1 && previousTerms[0].kind === "group" &&
        step.terms.length === 1 && step.terms[0].kind !== "group") {
      unlock("calculate", "くくった式を計算に活用")
    }
    previousTerms = step.terms
  }

  const perfect = solved && unlocked.size === comboCount
  const moveScore = steps.length * movePoints
  const comboScore = unlocked.size * comboPoints
  const perfectScore = perfect ? perfectPoints : 0
  return {
    points: moveScore + comboScore + perfectScore,
    moveScore,
    comboScore,
    perfectScore,
    comboCount,
    unlocks: [...unlocked.values()],
    perfect,
    earned,
    movePoints,
    comboPoints,
    perfectPoints,
  }
}
