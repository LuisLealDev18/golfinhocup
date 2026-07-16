import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'

export const teams = pgTable('teams', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  shortName: text('short_name'),
  color: text('color').notNull().default('#2563eb'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const matches = pgTable('matches', {
  id: serial('id').primaryKey(),
  round: text('round').notNull(),
  slot: integer('slot').notNull(),
  homeTeamId: integer('home_team_id'),
  awayTeamId: integer('away_team_id'),
  homeScore: integer('home_score'),
  awayScore: integer('away_score'),
  winnerTeamId: integer('winner_team_id'),
  matchDate: timestamp('match_date'),
  status: text('status').notNull().default('scheduled'),
  nextMatchSlot: integer('next_match_slot'),
  nextMatchHome: boolean('next_match_home'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export const goals = pgTable('goals', {
  id: serial('id').primaryKey(),
  matchId: integer('match_id').notNull(),
  teamId: integer('team_id').notNull(),
  playerName: text('player_name').notNull(),
  minute: integer('minute'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
})

export type Team = typeof teams.$inferSelect
export type Match = typeof matches.$inferSelect
export type Goal = typeof goals.$inferSelect
