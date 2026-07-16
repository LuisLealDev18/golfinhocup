import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ROUND_LABELS, type Round } from '@/lib/bracket'
import type { Match } from '@/lib/db/schema'
import type { TeamMap } from '@/lib/queries'
import { CalendarDays } from 'lucide-react'

function formatDate(date: Date | null) {
  if (!date) return 'Data a definir'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function UpcomingMatches({
  matches,
  teamMap,
}: {
  matches: Match[]
  teamMap: TeamMap
}) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-display uppercase tracking-wide">
          <CalendarDays className="h-5 w-5 text-primary" />
          Próximos Jogos
        </CardTitle>
      </CardHeader>
      <CardContent>
        {matches.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Nenhum jogo agendado no momento.
          </p>
        ) : (
          <ul className="flex flex-col gap-3">
            {matches.map((m) => {
              const home = m.homeTeamId ? teamMap[m.homeTeamId] : null
              const away = m.awayTeamId ? teamMap[m.awayTeamId] : null
              return (
                <li
                  key={m.id}
                  className="rounded-lg border border-border bg-card p-3"
                >
                  <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-semibold uppercase tracking-wide text-secondary">
                      {ROUND_LABELS[m.round as Round]}
                    </span>
                    <span>{formatDate(m.matchDate)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex-1 truncate text-sm font-medium text-foreground">
                      {home?.name ?? 'A definir'}
                    </span>
                    <span className="rounded bg-muted px-2 py-0.5 font-display text-xs font-bold text-muted-foreground">
                      VS
                    </span>
                    <span className="flex-1 truncate text-right text-sm font-medium text-foreground">
                      {away?.name ?? 'A definir'}
                    </span>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
