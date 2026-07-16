import { BracketMatch } from '@/components/bracket-match'
import { ROUND_LABELS, ROUNDS, type Round } from '@/lib/bracket'
import type { Match } from '@/lib/db/schema'
import type { TeamMap } from '@/lib/queries'

export function Bracket({
  matches,
  teamMap,
}: {
  matches: Match[]
  teamMap: TeamMap
}) {
  const byRound = (round: Round) =>
    matches
      .filter((m) => m.round === round)
      .sort((a, b) => a.slot - b.slot)

  return (
    <div className="overflow-x-auto pb-4">
      <div className="flex min-w-max gap-4 sm:gap-6">
        {ROUNDS.map((round) => {
          const roundMatches = byRound(round)
          return (
            <div key={round} className="flex flex-col">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-foreground">
                  {ROUND_LABELS[round]}
                </h3>
              </div>
              <div className="flex flex-1 flex-col justify-around gap-4">
                {roundMatches.map((match) => (
                  <BracketMatch
                    key={match.id}
                    match={match}
                    teamMap={teamMap}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
