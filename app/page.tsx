import { Bracket } from '@/components/bracket'
import { HeroBanner } from '@/components/hero-banner'
import { RecentResults } from '@/components/recent-results'
import { SiteHeader } from '@/components/site-header'
import { TopScorers } from '@/components/top-scorers'
import { UpcomingMatches } from '@/components/upcoming-matches'
import {
  getGoalsForMatches,
  getMatches,
  getRecentResults,
  getTeamMap,
  getTopScorers,
  getUpcomingMatches,
} from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [teamMap, matches, scorers, upcoming, recent, goalsByMatch] =
    await Promise.all([
      getTeamMap(),
      getMatches(),
      getTopScorers(),
      getUpcomingMatches(6),
      getRecentResults(6),
      getGoalsForMatches(),
    ])

  const teamsCount = Object.keys(teamMap).length
  const matchesPlayed = matches.filter((m) => m.status === 'finished').length
  const totalGoals = Object.values(goalsByMatch).reduce(
    (sum, g) => sum + g.length,
    0,
  )

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <HeroBanner
        teamsCount={teamsCount}
        matchesPlayed={matchesPlayed}
        totalGoals={totalGoals}
      />

      <main className="mx-auto max-w-6xl space-y-16 px-4 py-16">
        <section id="chaveamento" className="scroll-mt-20">
          <div className="mb-6">
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground">
              Chaveamento
            </h2>
            <p className="mt-1 text-muted-foreground">
              Acompanhe o caminho dos times rumo ao título. Deslize para ver
              todas as fases.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card/50 p-4 sm:p-6">
            <Bracket matches={matches} teamMap={teamMap} />
          </div>
        </section>

        <section id="proximos" className="grid gap-6 scroll-mt-20 lg:grid-cols-2">
          <UpcomingMatches matches={upcoming} teamMap={teamMap} />
          <div id="artilharia" className="scroll-mt-20">
            <TopScorers scorers={scorers} teamMap={teamMap} />
          </div>
        </section>

        <section className="scroll-mt-20">
          <RecentResults
            matches={recent}
            teamMap={teamMap}
            goalsByMatch={goalsByMatch}
          />
        </section>
      </main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-muted-foreground">
          <p className="font-display font-bold uppercase tracking-wide text-foreground">
            Golfinhos Cup 2026
          </p>
          <p className="mt-1">
            Campeonato de futebol • Todos os direitos reservados
          </p>
        </div>
      </footer>
    </div>
  )
}
