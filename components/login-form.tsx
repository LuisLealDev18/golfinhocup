'use client'

import { login } from '@/app/actions/admin'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AlertCircle, Lock } from 'lucide-react'
import { useActionState } from 'react'

const initialState: { error?: string } = {}

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, initialState)

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Senha de administrador</Label>
        <Input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          placeholder="••••••••"
        />
      </div>

      {state?.error && (
        <p className="flex items-center gap-2 rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
          <AlertCircle className="h-4 w-4" />
          {state.error}
        </p>
      )}

      <Button type="submit" disabled={pending} className="w-full">
        <Lock className="mr-2 h-4 w-4" />
        {pending ? 'Entrando...' : 'Entrar'}
      </Button>
    </form>
  )
}
