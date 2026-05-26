import { APP_TAGLINE, APP_TITLE } from '@/lib/constants'

interface BrandHeaderProps {
  subtitle?: string
}

export function BrandHeader({ subtitle }: BrandHeaderProps) {
  return (
    <header className="mb-8 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 ring-1 ring-primary/40">
        <span className="text-lg font-bold text-primary">WX</span>
      </div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">
        {APP_TITLE}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{APP_TAGLINE}</p>
      {subtitle ? (
        <p className="mt-4 text-sm text-muted-foreground">{subtitle}</p>
      ) : null}
    </header>
  )
}
