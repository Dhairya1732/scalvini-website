import Link from 'next/link'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  solid: 'bg-primary text-primary-foreground hover:bg-foreground hover:text-background',
  dark: 'bg-foreground text-background hover:bg-primary hover:text-primary-foreground',
  outline: 'border border-foreground/40 text-foreground hover:border-foreground hover:bg-foreground hover:text-background',
  'outline-light': 'border border-background/50 text-background hover:border-background hover:bg-background hover:text-foreground',
  light: 'bg-background text-foreground hover:bg-primary hover:text-primary-foreground',
}

export type ButtonVariant = keyof typeof variants

export const buttonClasses = (variant: ButtonVariant = 'solid', className?: string) =>
  cn(
    'inline-flex min-h-12 items-center justify-center gap-3 px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60',
    variants[variant],
    className,
  )

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant; external?: boolean }

export function ButtonLink({ variant = 'solid', className, external, ...props }: ButtonLinkProps) {
  if (external) {
    return (
      <a
        href={String(props.href)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses(variant, className)}
        aria-label={props['aria-label']}
      >
        {props.children}
      </a>
    )
  }
  return <Link className={buttonClasses(variant, className)} {...props} />
}

export function TextLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        'group inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground',
        className,
      )}
      {...props}
    >
      <span className="border-b border-current pb-1 transition-colors group-hover:text-primary">{props.children}</span>
    </Link>
  )
}
