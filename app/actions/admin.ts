'use server'

import {
  checkPassword,
  createAdminSession,
  destroyAdminSession,
  isAdmin,
} from '@/lib/auth'
import { advanceTarget, type Round } from '@/lib/bracket'
import { db } from '@/lib/db'
import { goals, matches, teams } from '@/lib/db/schema'
import { and, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

async function requireAdmin() {
  if (!(await isAdmin())) throw new Error('Não autorizado')
}

export async function login(_prev: unknown, formData: FormData) {
  const password = String(formData.get('password') ?? '')
  if (!checkPassword(password)) {
    return { error: 'Senha incorreta. Tente novamente.' }
  }
  await createAdminSession()
  redirect('/admin')
}

export async function logout() {
  await destroyAdminSession()
  redirect('/admin/login')
}

export async function createTeam(formData: FormData) {
  await requireAdmin()
  const name = String(formData.get('name') ?? '').trim()
  if (!name) return
  const shortName = String(formData.get('shortName') ?? '').trim() || null
  const color = String(formData.get('color') ?? '#2563eb')
  await db.insert(teams).values({ name, shortName, color })
  revalidatePath('/admin/times')
  revalidatePath('/')
}

export async function updateTeam(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get('id'))
  const name = String(formData.get('name') ?? '').trim()
  if (!id || !name) return
  const shortName = String(formData.get('shortName') ?? '').trim() || null
  const color = String(formData.get('color') ?? '#2563eb')
  await db
    .update(teams)
    .set({ name, shortName, color })
    .where(eq(teams.id, id))
  revalidatePath('/admin/times')
  revalidatePath('/')
}

export async function deleteTeam(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get('id'))
  if (!id) return
  await db.delete(teams).where(eq(teams.id, id))
  revalidatePath('/admin/times')
  revalidatePath('/')
}

export async function saveScore(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get('matchId'))
  const homeScore = Number(formData.get('homeScore'))
  const awayScore = Number(formData.get('awayScore'))
  if (!id) return
  await db
    .update(matches)
    .set({ homeScore, awayScore })
    .where(eq(matches.id, id))
  revalidatePath('/admin/jogos')
  revalidatePath('/')
}

export async function addGoal(formData: FormData) {
  await requireAdmin()
  const matchId = Number(formData.get('matchId'))
  const teamId = Number(formData.get('teamId'))
  const playerName = String(formData.get('playerName') ?? '').trim()
  const minuteRaw = formData.get('minute')
  const minute = minuteRaw ? Number(minuteRaw) : null
  if (!matchId || !teamId || !playerName) return
  await db.insert(goals).values({ matchId, teamId, playerName, minute })
  revalidatePath('/admin/jogos')
  revalidatePath('/')
}

export async function deleteGoal(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get('id'))
  if (!id) return
  await db.delete(goals).where(eq(goals.id, id))
  revalidatePath('/admin/jogos')
  revalidatePath('/')
}

export async function setWinner(formData: FormData) {
  await requireAdmin()
  const matchId = Number(formData.get('matchId'))
  const winnerTeamId = Number(formData.get('winnerTeamId'))
  if (!matchId || !winnerTeamId) return

  const [match] = await db
    .select()
    .from(matches)
    .where(eq(matches.id, matchId))
  if (!match) return

  await db
    .update(matches)
    .set({ winnerTeamId, status: 'finished' })
    .where(eq(matches.id, matchId))

  // Advance winner to the next round automatically.
  const target = advanceTarget(match.round as Round, match.slot)
  if (target) {
    const [nextMatch] = await db
      .select()
      .from(matches)
      .where(
        and(eq(matches.round, target.round), eq(matches.slot, target.slot)),
      )
    if (nextMatch) {
      await db
        .update(matches)
        .set(
          target.isHome
            ? { homeTeamId: winnerTeamId }
            : { awayTeamId: winnerTeamId },
        )
        .where(eq(matches.id, nextMatch.id))
    }
  }

  revalidatePath('/admin/jogos')
  revalidatePath('/')
}

export async function reopenMatch(formData: FormData) {
  await requireAdmin()
  const matchId = Number(formData.get('matchId'))
  if (!matchId) return
  await db
    .update(matches)
    .set({ status: 'scheduled', winnerTeamId: null })
    .where(eq(matches.id, matchId))
  revalidatePath('/admin/jogos')
  revalidatePath('/')
}
