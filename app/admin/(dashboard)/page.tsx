import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  getGoalsForMatches,
  getMatches,
  getTeams,
} from '@/lib/queries'
import { CalendarClock, Goal, Trophy, Users } from 'lucide-react'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const [teams, matches, goalsByMatch] = await Promise.all([
    getTeams(),
    getMatches(),
    getGoalsForMatches(),
  ])

  const finished = matches.filter((m) => m.status === 'finished').length
  const pending = matches.filter(
    (m) => m.status !== 'finished' && m.homeTeamId && m.awayTeamId,
  ).length
  const totalGoals = Object.values(goalsByMatch).reduce(
    (s, g) => s + g.length,
    0,
  )

  const stats = [
    { label: 'Times cadastrados', value: teams.length, icon: Users },
    { label: 'Jogos finalizados', value: finished, icon: Trophy },
    { label: 'Jogos pendentes', value: pending, icon: CalendarClock },
    { label: 'Gols registrados', value: totalGoals, icon: Goal },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground">
          Painel de Controle
        </h1>
        <p className="mt-1 text-muted-foreground">
          Gerencie o campeonato Golfinhos Cup.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.label}>
              <CardContent className="flex flex-col gap-2 pt-6">
                <Icon className="h-5 w-5 text-primary" />
                <span className="font-display text-3xl font-bold text-foreground">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground">
                  {stat.label}
                </span>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Link href="/admin/times">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display uppercase tracking-wide">
                <Users className="h-5 w-5 text-primary" />
                Gerenciar Times
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Cadastre, edite nomes e cores dos times participantes.
            </CardContent>
          </Card>
        </Link>

        <Link href="/admin/jogos">
          <Card className="h-full transition-shadow hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-display uppercase tracking-wide">
                <CalendarClock className="h-5 w-5 text-secondary" />
                Gerenciar Jogos
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">
              Registre placares, adicione gols e avance os vencedores de fase.
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  )
}
