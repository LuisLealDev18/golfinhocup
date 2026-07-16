import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ROUND_LABELS, type Round } from '@/lib/bracket'
import type { Match } from '@/lib/db/schema'
import type { GoalWithTeam, TeamMap } from '@/lib/queries'
import { cn } from '@/lib/utils'
import { CheckCircle2, Goal } from 'lucide-react'

export function RecentResults({
  matches,
  teamMap,
  goalsByMatch,
}: {
  matches: Match[]
  teamMap: TeamMap
  goalsByMatch: Record<number, GoalWithTeam[]>
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-display uppercase tracking-wide">
          <Goal className="h-5 w-5 text-secondary" />
          Últimos Resultados
        </CardTitle>
      </CardHeader>
      <CardContent>
        {matches.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Nenhum jogo finalizado ainda.
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {matches.map((m) => {
              const home = m.homeTeamId ? teamMap[m.homeTeamId] : null
              const away = m.awayTeamId ? teamMap[m.awayTeamId] : null
              const winner = m.winnerTeamId ? teamMap[m.winnerTeamId] : null
              const matchGoals = goalsByMatch[m.id] ?? []
              return (
                <li
                  key={m.id}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-secondary">
                    {ROUND_LABELS[m.round as Round]}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        'flex-1 truncate text-sm',
                        m.winnerTeamId === m.homeTeamId
                          ? 'font-bold text-foreground'
                          : 'text-muted-foreground',
                      )}
                    >
                      {home?.name ?? 'A definir'}
                    </span>
                    <span className="shrink-0 rounded-lg bg-primary px-3 py-1 font-display text-base font-bold tabular-nums text-primary-foreground">
                      {m.homeScore ?? 0} - {m.awayScore ?? 0}
                    </span>
                    <span
                      className={cn(
                        'flex-1 truncate text-right text-sm',
                        m.winnerTeamId === m.awayTeamId
                          ? 'font-bold text-foreground'
                          : 'text-muted-foreground',
                      )}
                    >
                      {away?.name ?? 'A definir'}
                    </span>
                  </div>

                  {matchGoals.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-1.5 border-t border-border pt-3">
                      {matchGoals.map((g) => (
                        <li
                          key={g.id}
                          className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground"
                        >
                          <Goal className="h-3 w-3 text-secondary" />
                          {g.playerName}
                          {g.minute ? ` ${g.minute}'` : ''}
                        </li>
                      ))}
                    </ul>
                  )}

                  {winner && (
                    <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-secondary">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {winner.name} avançou de fase
                    </p>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
