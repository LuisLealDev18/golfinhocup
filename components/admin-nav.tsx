'use client'

import { logout } from '@/app/actions/admin'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { CalendarClock, LayoutDashboard, LogOut, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/admin', label: 'Painel', icon: LayoutDashboard },
  { href: '/admin/times', label: 'Times', icon: Users },
  { href: '/admin/jogos', label: 'Jogos', icon: CalendarClock },
]

export function AdminNav() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4">
        <Link href="/admin" className="flex items-center gap-2">
          <Image
            src="/golfinhos-cup-logo.png"
            alt="Golfinhos Cup"
            width={32}
            height={32}
            className="h-8 w-8 object-contain"
          />
          <span className="hidden font-display text-sm font-bold uppercase tracking-wide sm:block">
            Admin
          </span>
        </Link>

        <nav className="flex flex-1 items-center gap-1">
          {links.map((link) => {
            const active = pathname === link.href
            const Icon = link.icon
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            )
          })}
        </nav>

        <form action={logout}>
          <Button type="submit" variant="outline" size="sm">
            <LogOut className="h-4 w-4 sm:mr-1.5" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </form>
      </div>
    </header>
  )
}
