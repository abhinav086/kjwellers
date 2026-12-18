/* Rupees with Indian digit grouping, and the little unit tails that sit
   beside a rate on a jeweller's board. */

export function formatRupees(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
  try {
    return `₹ ${new Intl.NumberFormat('en-IN').format(value)}`
  } catch {
    return `₹ ${value}`
  }
}

/** '1gm' → 'per 1 g', '10gm' → 'per 10 g', 'kg' → 'per kg' */
export function unitLabel(unit) {
  if (!unit) return ''
  if (unit === 'kg') return 'per kg'
  const match = /^(\d+)gm$/.exec(unit)
  return match ? `per ${match[1]} g` : `per ${unit}`
}
