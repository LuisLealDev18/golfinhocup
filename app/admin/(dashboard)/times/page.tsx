import { TeamManager } from '@/components/team-manager'
import { getTeams } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function TeamsPage() {
  const teams = await getTeams()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold uppercase tracking-tight text-foreground">
          Times
        </h1>
        <p className="mt-1 text-muted-foreground">
          Cadastre novos times, edite nomes, siglas e cores.
        </p>
      </div>
      <TeamManager teams={teams} />
    </div>
  )
}
