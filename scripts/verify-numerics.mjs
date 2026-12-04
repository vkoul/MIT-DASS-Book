// Numerical checks for the formulas stated in the textbook.
// Run with: npm run verify
// No dependencies: plain Node. Each check compares a computed value to an analytic target.

let failures = 0
const close = (a, b, tol = 1e-12) => Math.abs(a - b) <= tol

function check(name, ok, detail = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`)
  if (!ok) failures++
}

// Histogram density: height_i = m_i / (n * h_i), area_i = height_i * h_i = m_i / n.

// Ch5 worked example: n = 9, width h = 10, counts 2,2,2,2,1.
{
  const n = 9
  const h = 10
  const counts = [2, 2, 2, 2, 1]
  const heights = counts.map(m => m / (n * h))
  const areas = heights.map(f => f * h)
  check('Ch5 density heights for first four bins equal 2/90', heights.slice(0, 4).every(f => close(f, 2 / 90)))
  check('Ch5 density height for last bin equals 1/90', close(heights[4], 1 / 90))
  check('Ch5 bin areas equal relative frequencies m_i/n', areas.every((a, i) => close(a, counts[i] / n)))
  check('Ch5 total area equals one', close(areas.reduce((s, a) => s + a, 0), 1))
}

// Ch5 unequal bins: [0,1) count 5 and [1,3) count 5, n = 10.
{
  const n = 10
  const bins = [
    { m: 5, h: 1 },
    { m: 5, h: 2 },
  ]
  const heights = bins.map(b => b.m / (n * b.h))
  const areas = bins.map((b, i) => heights[i] * b.h)
  check('Ch5 unequal bins: heights are 0.5 and 0.25', close(heights[0], 0.5) && close(heights[1], 0.25))
  check('Ch5 unequal bins: areas are equal at 0.5 each', areas.every(a => close(a, 0.5)))
  check('Ch5 unequal bins: total area is one', close(areas[0] + areas[1], 1))
}

// Ch6 example: f(x, y) = c * x^2 * y on -1 <= x <= 1, x^2 <= y <= 1.
// The unnormalized integral is 4/21, so c = 21/4. Check with midpoint quadrature.
{
  const N = 2000
  let total = 0
  for (let i = 0; i < N; i++) {
    const x = -1 + (i + 0.5) * (2 / N)
    const yLo = x * x
    const yHi = 1
    const M = 400
    let inner = 0
    for (let j = 0; j < M; j++) {
      const y = yLo + (j + 0.5) * ((yHi - yLo) / M)
      inner += x * x * y * ((yHi - yLo) / M)
    }
    total += inner * (2 / N)
  }
  check('Ch6 unnormalized integral of x^2 y over support is 4/21', Math.abs(total - 4 / 21) < 1e-4, `(numeric ${total.toFixed(6)}, target ${(4 / 21).toFixed(6)})`)
  check('Ch6 normalizing constant c = 21/4 makes the integral one', Math.abs(total * (21 / 4) - 1) < 1e-4)
}

if (failures > 0) {
  console.log(`\n${failures} check(s) failed.`)
  process.exit(1)
}
console.log('\nAll numerical checks passed.')
