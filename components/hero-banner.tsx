import Image from 'next/image'

export function HeroBanner({
  teamsCount,
  matchesPlayed,
  totalGoals,
}: {
  teamsCount: number
  matchesPlayed: number
  totalGoals: number
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/stadium-banner.png"
          alt="Estádio lotado durante a Golfinhos Cup"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-primary/70 to-primary/40" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:py-24">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/golfinhos-cup-logo.png"
            alt="Logo da Golfinhos Cup"
            width={120}
            height={120}
            priority
            className="h-24 w-24 animate-in fade-in zoom-in duration-700 sm:h-32 sm:w-32"
          />
          <span className="mt-4 inline-flex items-center rounded-full bg-secondary/90 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-secondary-foreground">
            Mata-mata • 16 Times
          </span>
          <h1 className="mt-4 text-balance font-display text-4xl font-bold uppercase tracking-tight text-white drop-shadow-md sm:text-6xl">
            Golfinhos Cup 2026
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-base text-white/90 sm:text-lg">
            O campeonato de futebol mais emocionante da temporada. Acompanhe o
            chaveamento, os placares e a artilharia em tempo real.
          </p>

          <dl className="mt-10 grid w-full max-w-lg grid-cols-3 gap-3">
            {[
              { label: 'Times', value: teamsCount },
              { label: 'Jogos disputados', value: matchesPlayed },
              { label: 'Gols marcados', value: totalGoals },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-4 backdrop-blur-sm"
              >
                <dd className="font-display text-3xl font-bold text-white">
                  {stat.value}
                </dd>
                <dt className="mt-1 text-xs font-medium uppercase tracking-wide text-white/80">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
