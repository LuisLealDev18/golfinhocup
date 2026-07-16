import { db } from '@/lib/db'
import { goals, matches, teams, type Match, type Team } from '@/lib/db/schema'
import { asc, desc, eq } from 'drizzle-orm'

export type TeamMap = Record<number, Team>

export async function getTeams() {
  return db.select().from(teams).orderBy(asc(teams.name))
}

export async function getTeamMap(): Promise<TeamMap> {
  const all = await getTeams()
  return all.reduce<TeamMap>((acc, t) => {
    acc[t.id] = t
    return acc
  }, {})
}

export async function getMatches(): Promise<Match[]> {
  return db.select().from(matches).orderBy(asc(matches.slot))
}

export type GoalWithTeam = {
  id: number
  matchId: number
  teamId: number
  playerName: string
  minute: number | null
}

export async function getGoalsForMatches() {
  const rows = await db.select().from(goals).orderBy(asc(goals.minute))
  const byMatch: Record<number, GoalWithTeam[]> = {}
  for (const g of rows) {
    if (!byMatch[g.matchId]) byMatch[g.matchId] = []
    byMatch[g.matchId].push(g)
  }
  return byMatch
}

export type ScorerRow = {
  playerName: string
  teamId: number
  goals: number
}

export async function getTopScorers(): Promise<ScorerRow[]> {
  const rows = await db
    .select({
      playerName: goals.playerName,
      teamId: goals.teamId,
      count: goals.id,
    })
    .from(goals)

  const map = new Map<string, ScorerRow>()
  for (const r of rows) {
    const key = `${r.playerName}__${r.teamId}`
    const existing = map.get(key)
    if (existing) existing.goals += 1
    else map.set(key, { playerName: r.playerName, teamId: r.teamId, goals: 1 })
  }
  return Array.from(map.values()).sort((a, b) => b.goals - a.goals)
}

export async function getUpcomingMatches(limit = 5): Promise<Match[]> {
  const rows = await db
    .select()
    .from(matches)
    .where(eq(matches.status, 'scheduled'))
    .orderBy(asc(matches.matchDate))
  return rows.filter((m) => m.homeTeamId && m.awayTeamId).slice(0, limit)
}

export async function getRecentResults(limit = 5): Promise<Match[]> {
  return db
    .select()
    .from(matches)
    .where(eq(matches.status, 'finished'))
    .orderBy(desc(matches.matchDate))
    .limit(limit)
}
