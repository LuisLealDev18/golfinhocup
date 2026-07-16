import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ScorerRow, TeamMap } from '@/lib/queries'
import { Trophy } from 'lucide-react'

export function TopScorers({
  scorers,
  teamMap,
}: {
  scorers: ScorerRow[]
  teamMap: TeamMap
}) {
  const medal = ['bg-amber-400', 'bg-slate-300', 'bg-amber-700']

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-display uppercase tracking-wide">
          <Trophy className="h-5 w-5 text-secondary" />
          Artilharia
        </CardTitle>
      </CardHeader>
      <CardContent>
        {scorers.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Nenhum gol registrado ainda.
          </p>
        ) : (
          <ol className="flex flex-col gap-2">
            {scorers.slice(0, 10).map((s, i) => {
              const team = teamMap[s.teamId]
              return (
                <li
                  key={`${s.playerName}-${s.teamId}`}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      i < 3
                        ? `${medal[i]} text-slate-900`
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {s.playerName}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {team?.name ?? 'Time'}
                    </p>
                  </div>
                  <span className="font-display text-lg font-bold tabular-nums text-primary">
                    {s.goals}
                    <span className="ml-1 text-xs font-normal text-muted-foreground">
                      {s.goals === 1 ? 'gol' : 'gols'}
                    </span>
                  </span>
                </li>
              )
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  )
}
