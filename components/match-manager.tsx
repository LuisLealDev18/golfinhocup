'use client'

import {
  addGoal,
  deleteGoal,
  reopenMatch,
  saveScore,
  setWinner,
} from '@/app/actions/admin'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ROUND_LABELS, ROUNDS, type Round } from '@/lib/bracket'
import type { Match } from '@/lib/db/schema'
import type { GoalWithTeam, TeamMap } from '@/lib/queries'
import { cn } from '@/lib/utils'
import { CheckCircle2, Goal, RotateCcw, Save, Trophy, X } from 'lucide-react'

function MatchCard({
  match,
  teamMap,
  goals,
}: {
  match: Match
  teamMap: TeamMap
  goals: GoalWithTeam[]
}) {
  const home = match.homeTeamId ? teamMap[match.homeTeamId] : null
  const away = match.awayTeamId ? teamMap[match.awayTeamId] : null
  const ready = Boolean(home && away)
  const finished = match.status === 'finished'

  return (
    <Card className={cn(finished && 'border-secondary/50 bg-secondary/5')}>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between text-base">
          <span className="truncate font-display uppercase tracking-wide">
            {home?.name ?? 'A definir'}{' '}
            <span className="text-muted-foreground">vs</span>{' '}
            {away?.name ?? 'A definir'}
          </span>
          {finished && (
            <span className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
              <CheckCircle2 className="h-3 w-3" />
              Encerrado
            </span>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {!ready ? (
          <p className="rounded-md bg-muted px-3 py-2 text-sm text-muted-foreground">
            Aguardando definição dos times das fases anteriores.
          </p>
        ) : (
          <>
            {/* Placar */}
            <form
              action={saveScore}
              className="flex items-end gap-2 rounded-lg border border-border bg-card p-3"
            >
              <input type="hidden" name="matchId" value={match.id} />
              <div className="flex-1">
                <Label htmlFor={`home-${match.id}`} className="text-xs">
                  {home?.shortName ?? home?.name}
                </Label>
                <Input
                  id={`home-${match.id}`}
                  name="homeScore"
                  type="number"
                  min={0}
                  defaultValue={match.homeScore ?? 0}
                  className="text-center"
                />
              </div>
              <span className="pb-2 font-display text-lg font-bold text-muted-foreground">
                :
              </span>
              <div className="flex-1">
                <Label htmlFor={`away-${match.id}`} className="text-xs">
                  {away?.shortName ?? away?.name}
                </Label>
                <Input
                  id={`away-${match.id}`}
                  name="awayScore"
                  type="number"
                  min={0}
                  defaultValue={match.awayScore ?? 0}
                  className="text-center"
                />
              </div>
              <Button type="submit" size="icon" variant="outline" aria-label="Salvar placar">
                <Save className="h-4 w-4" />
              </Button>
            </form>

            {/* Gols */}
            <div className="rounded-lg border border-border bg-card p-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Goal className="h-3.5 w-3.5" />
                Gols
              </p>
              {goals.length > 0 && (
                <ul className="mb-3 flex flex-col gap-1.5">
                  {goals.map((g) => (
                    <li
                      key={g.id}
                      className="flex items-center justify-between gap-2 rounded bg-muted px-2 py-1 text-sm"
                    >
                      <span className="truncate">
                        <span className="font-medium">{g.playerName}</span>
                        <span className="text-muted-foreground">
                          {' '}
                          — {teamMap[g.teamId]?.shortName ?? teamMap[g.teamId]?.name}
                          {g.minute ? ` (${g.minute}')` : ''}
                        </span>
                      </span>
                      <form action={deleteGoal}>
                        <input type="hidden" name="id" value={g.id} />
                        <button
                          type="submit"
                          className="text-muted-foreground hover:text-destructive"
                          aria-label="Remover gol"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </form>
                    </li>
                  ))}
                </ul>
              )}
              <form
                action={async (formData) => {
                  await addGoal(formData)
                  const form = document.getElementById(
                    `goal-form-${match.id}`,
                  ) as HTMLFormElement | null
                  form?.reset()
                }}
                id={`goal-form-${match.id}`}
                className="flex flex-wrap items-end gap-2"
              >
                <input type="hidden" name="matchId" value={match.id} />
                <div className="min-w-32 flex-1">
                  <Label htmlFor={`player-${match.id}`} className="text-xs">
                    Autor do gol
                  </Label>
                  <Input
                    id={`player-${match.id}`}
                    name="playerName"
                    required
                    placeholder="Nome do jogador"
                  />
                </div>
                <div className="w-32">
                  <Label htmlFor={`goalteam-${match.id}`} className="text-xs">
                    Time
                  </Label>
                  <select
                    id={`goalteam-${match.id}`}
                    name="teamId"
                    required
                    defaultValue={match.homeTeamId ?? ''}
                    className="flex h-9 w-full rounded-md border border-input bg-background px-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    <option value={match.homeTeamId ?? ''}>{home?.name}</option>
                    <option value={match.awayTeamId ?? ''}>{away?.name}</option>
                  </select>
                </div>
                <div className="w-20">
                  <Label htmlFor={`minute-${match.id}`} className="text-xs">
                    Min.
                  </Label>
                  <Input
                    id={`minute-${match.id}`}
                    name="minute"
                    type="number"
                    min={0}
                    max={130}
                    placeholder="45"
                  />
                </div>
                <Button type="submit" variant="secondary">
                  Adicionar gol
                </Button>
              </form>
            </div>

            {/* Vencedor */}
            <div className="rounded-lg border border-border bg-card p-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Trophy className="h-3.5 w-3.5" />
                Definir vencedor e avançar
              </p>
              {finished ? (
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-secondary">
                    <CheckCircle2 className="h-4 w-4" />
                    {match.winnerTeamId
                      ? teamMap[match.winnerTeamId]?.name
                      : ''}{' '}
                    avançou
                  </span>
                  <form action={reopenMatch}>
                    <input type="hidden" name="matchId" value={match.id} />
                    <Button type="submit" variant="outline" size="sm">
                      <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                      Reabrir
                    </Button>
                  </form>
                </div>
              ) : (
                <form action={setWinner} className="flex flex-wrap gap-2">
                  <input type="hidden" name="matchId" value={match.id} />
                  <div className="flex flex-1 gap-2">
                    <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-md border border-input px-3 py-2 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/10">
                      <input
                        type="radio"
                        name="winnerTeamId"
                        value={match.homeTeamId ?? ''}
                        required
                        className="accent-primary"
                      />
                      <span className="truncate">{home?.name}</span>
                    </label>
                    <label className="flex flex-1 cursor-pointer items-center gap-2 rounded-md border border-input px-3 py-2 text-sm has-[:checked]:border-primary has-[:checked]:bg-primary/10">
                      <input
                        type="radio"
                        name="winnerTeamId"
                        value={match.awayTeamId ?? ''}
                        required
                        className="accent-primary"
                      />
                      <span className="truncate">{away?.name}</span>
                    </label>
                  </div>
                  <Button type="submit" className="w-full sm:w-auto">
                    Confirmar e avançar
                  </Button>
                </form>
              )}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  )
}

export function MatchManager({
  matches,
  teamMap,
  goalsByMatch,
}: {
  matches: Match[]
  teamMap: TeamMap
  goalsByMatch: Record<number, GoalWithTeam[]>
}) {
  return (
    <div className="space-y-8">
      {ROUNDS.map((round) => {
        const roundMatches = matches
          .filter((m) => m.round === round)
          .sort((a, b) => a.slot - b.slot)
        return (
          <section key={round}>
            <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wide text-foreground">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              {ROUND_LABELS[round as Round]}
            </h2>
            <div className="grid gap-4 lg:grid-cols-2">
              {roundMatches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  teamMap={teamMap}
                  goals={goalsByMatch[match.id] ?? []}
                />
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
