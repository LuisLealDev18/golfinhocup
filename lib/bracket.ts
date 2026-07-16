export const ROUNDS = ['round_of_16', 'quarter', 'semi', 'final'] as const
export type Round = (typeof ROUNDS)[number]

export const ROUND_LABELS: Record<Round, string> = {
  round_of_16: 'Oitavas de Final',
  quarter: 'Quartas de Final',
  semi: 'Semifinal',
  final: 'Final',
}

export const ROUND_SLOTS: Record<Round, number> = {
  round_of_16: 8,
  quarter: 4,
  semi: 2,
  final: 1,
}

/**
 * Given a match's round and slot, returns which match it feeds into next.
 * Returns null for the final (no next match).
 */
export function getNextMatch(
  round: Round,
): { round: Round; divisor: number } | null {
  const index = ROUNDS.indexOf(round)
  if (index === -1 || index === ROUNDS.length - 1) return null
  return { round: ROUNDS[index + 1], divisor: 2 }
}

/** Where a winner from (round, slot) advances to. */
export function advanceTarget(round: Round, slot: number) {
  const next = getNextMatch(round)
  if (!next) return null
  return {
    round: next.round,
    slot: Math.floor(slot / 2),
    isHome: slot % 2 === 0,
  }
}
