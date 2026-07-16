import { LoginForm } from '@/components/login-form'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { isAdmin } from '@/lib/auth'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function LoginPage() {
  if (await isAdmin()) redirect('/admin')

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary/5 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex flex-col items-center text-center">
          <Image
            src="/golfinhos-cup-logo.png"
            alt="Logo da Golfinhos Cup"
            width={72}
            height={72}
            className="h-18 w-18 object-contain"
          />
          <h1 className="mt-4 font-display text-2xl font-bold uppercase tracking-wide text-foreground">
            Painel Administrativo
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Golfinhos Cup 2026
          </p>
        </div>

        <Card>
          <CardHeader />
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-sm">
          <Link
            href="/"
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Voltar ao site público
          </Link>
        </p>
      </div>
    </div>
  )
}
