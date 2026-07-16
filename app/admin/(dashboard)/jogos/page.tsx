import { MatchManager } from '@/components/match-manager'
import { getGoalsForMatches, getMatches, getTeamMap } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function MatchesPage() {
  const [matches, teamMap, goalsByMatch] = await Promise.all([
    getMatches(),
    getTeamMap(),
    getGoalsForMatches(),
  ])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground">
          Jogos
        </h1>
        <p className="mt-1 text-muted-foreground">
          Registre placares, adicione os autores dos gols e escolha o vencedor
          para avançar de fase automaticamente.
        </p>
      </div>
      <MatchManager
        matches={matches}
        teamMap={teamMap}
        goalsByMatch={goalsByMatch}
      />
    </div>
  )
}
