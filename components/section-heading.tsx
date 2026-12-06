import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('text-xs font-semibold uppercase tracking-[0.28em] text-primary', className)}>{children}</p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
  as: Tag = 'h2',
  tone = 'dark',
}: {
  eyebrow?: string
  title: string
  intro?: string
  className?: string
  as?: 'h1' | 'h2'
  tone?: 'dark' | 'light'
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-5', className)}>
      {eyebrow && <Eyebrow className={tone === 'light' ? 'text-secondary' : undefined}>{eyebrow}</Eyebrow>}
      <Tag className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-balance md:text-5xl lg:text-6xl">
        {title}
      </Tag>
      {intro && (
        <p
          className={cn(
            'max-w-xl text-base leading-relaxed text-pretty',
            tone === 'light' ? 'text-background/75' : 'text-muted-foreground',
          )}
        >
          {intro}
        </p>
      )}
    </div>
  )
}
