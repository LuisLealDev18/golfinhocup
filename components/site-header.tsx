import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Lock } from 'lucide-react'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/golfinhos-cup-logo.png"
            alt="Escudo da Golfinhos Cup"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-bold uppercase tracking-wide text-foreground">
              Golfinhos Cup
            </span>
            <span className="block text-xs text-muted-foreground">
              Temporada 2026
            </span>
          </div>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-4">
          <a
            href="#chaveamento"
            className="hidden rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Chaveamento
          </a>
          <a
            href="#artilharia"
            className="hidden rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Artilharia
          </a>
          <a
            href="#proximos"
            className="hidden rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:block"
          >
            Próximos Jogos
          </a>
          <Button
            size="sm"
            variant="outline"
            render={<Link href="/admin/login" />}
          >
            <Lock className="mr-1.5 h-3.5 w-3.5" />
            Admin
          </Button>
        </nav>
      </div>
    </header>
  )
}
