import type { Match } from '@/lib/db/schema'
import type { TeamMap } from '@/lib/queries'
import { cn } from '@/lib/utils'

function TeamLine({
  teamId,
  score,
  isWinner,
  finished,
  teamMap,
}: {
  teamId: number | null
  score: number | null
  isWinner: boolean
  finished: boolean
  teamMap: TeamMap
}) {
  const team = teamId ? teamMap[teamId] : null
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-2 px-3 py-2 transition-colors',
        isWinner ? 'bg-secondary/10' : 'bg-transparent',
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          className="h-5 w-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: team?.color ?? 'var(--muted-foreground)' }}
          aria-hidden="true"
        />
        <span
          className={cn(
            'truncate text-sm',
            team ? 'text-foreground' : 'italic text-muted-foreground',
            isWinner && 'font-bold',
          )}
        >
          {team?.name ?? 'A definir'}
        </span>
      </div>
      <span
        className={cn(
          'ml-2 min-w-6 shrink-0 rounded-md px-1.5 text-center font-display text-sm font-bold tabular-nums',
          finished && isWinner
            ? 'bg-secondary text-secondary-foreground'
            : 'bg-muted text-muted-foreground',
        )}
      >
        {score ?? '–'}
      </span>
    </div>
  )
}

export function BracketMatch({
  match,
  teamMap,
}: {
  match: Match
  teamMap: TeamMap
}) {
  const finished = match.status === 'finished'
  return (
    <div className="w-56 overflow-hidden rounded-xl border border-border bg-card shadow-sm ring-1 ring-transparent transition-shadow hover:shadow-md">
      <TeamLine
        teamId={match.homeTeamId}
        score={match.homeScore}
        isWinner={finished && match.winnerTeamId === match.homeTeamId}
        finished={finished}
        teamMap={teamMap}
      />
      <div className="h-px bg-border" />
      <TeamLine
        teamId={match.awayTeamId}
        score={match.awayScore}
        isWinner={finished && match.winnerTeamId === match.awayTeamId}
        finished={finished}
        teamMap={teamMap}
      />
    </div>
  )
}
