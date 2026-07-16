'use client'

import { createTeam, deleteTeam, updateTeam } from '@/app/actions/admin'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Team } from '@/lib/db/schema'
import { Check, Pencil, Plus, Trash2, X } from 'lucide-react'
import { useState } from 'react'

function TeamRow({ team }: { team: Team }) {
  const [editing, setEditing] = useState(false)

  if (editing) {
    return (
      <form
        action={async (formData) => {
          await updateTeam(formData)
          setEditing(false)
        }}
        className="flex flex-col gap-3 rounded-lg border border-primary/40 bg-primary/5 p-3 sm:flex-row sm:items-end"
      >
        <input type="hidden" name="id" value={team.id} />
        <div className="flex-1">
          <Label htmlFor={`name-${team.id}`} className="text-xs">
            Nome
          </Label>
          <Input
            id={`name-${team.id}`}
            name="name"
            defaultValue={team.name}
            required
          />
        </div>
        <div className="w-full sm:w-28">
          <Label htmlFor={`short-${team.id}`} className="text-xs">
            Sigla
          </Label>
          <Input
            id={`short-${team.id}`}
            name="shortName"
            defaultValue={team.shortName ?? ''}
            maxLength={4}
          />
        </div>
        <div className="w-full sm:w-20">
          <Label htmlFor={`color-${team.id}`} className="text-xs">
            Cor
          </Label>
          <Input
            id={`color-${team.id}`}
            name="color"
            type="color"
            defaultValue={team.color}
            className="h-9 p-1"
          />
        </div>
        <div className="flex gap-2">
          <Button type="submit" size="icon" aria-label="Salvar">
            <Check className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            size="icon"
            variant="outline"
            onClick={() => setEditing(false)}
            aria-label="Cancelar"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </form>
    )
  }

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
      <span
        className="h-8 w-8 shrink-0 rounded-full border border-border"
        style={{ backgroundColor: team.color }}
        aria-hidden="true"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-foreground">{team.name}</p>
        {team.shortName && (
          <p className="text-xs text-muted-foreground">{team.shortName}</p>
        )}
      </div>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        onClick={() => setEditing(true)}
        aria-label={`Editar ${team.name}`}
      >
        <Pencil className="h-4 w-4" />
      </Button>
      <form action={deleteTeam}>
        <input type="hidden" name="id" value={team.id} />
        <Button
          type="submit"
          size="icon"
          variant="ghost"
          className="text-destructive hover:text-destructive"
          aria-label={`Remover ${team.name}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </form>
    </div>
  )
}

export function TeamManager({ teams }: { teams: Team[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-1">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-display uppercase tracking-wide">
            <Plus className="h-5 w-5 text-secondary" />
            Novo Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            action={async (formData) => {
              await createTeam(formData)
              const form = document.getElementById(
                'new-team-form',
              ) as HTMLFormElement | null
              form?.reset()
            }}
            id="new-team-form"
            className="flex flex-col gap-4"
          >
            <div>
              <Label htmlFor="new-name">Nome do time</Label>
              <Input id="new-name" name="name" required placeholder="Ex: Golfinhos FC" />
            </div>
            <div>
              <Label htmlFor="new-short">Sigla (opcional)</Label>
              <Input id="new-short" name="shortName" maxLength={4} placeholder="GOL" />
            </div>
            <div>
              <Label htmlFor="new-color">Cor do time</Label>
              <Input
                id="new-color"
                name="color"
                type="color"
                defaultValue="#2563eb"
                className="h-10 p-1"
              />
            </div>
            <Button type="submit">
              <Plus className="mr-2 h-4 w-4" />
              Adicionar time
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="font-display uppercase tracking-wide">
            Times ({teams.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {teams.length === 0 ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Nenhum time cadastrado ainda.
            </p>
          ) : (
            <div className="flex flex-col gap-3">
              {teams.map((team) => (
                <TeamRow key={team.id} team={team} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
