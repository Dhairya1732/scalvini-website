import { ButtonLink } from '@/components/button-link'

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60svh] max-w-[1440px] flex-col items-start justify-center gap-6 px-5 py-24 md:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Page not found</p>
      <h1 className="font-serif text-5xl font-light md:text-7xl">This room is empty.</h1>
      <p className="max-w-md leading-relaxed text-muted-foreground">The page you were looking for has moved or no longer exists.</p>
      <ButtonLink href="/collections" variant="dark">Explore the Collection</ButtonLink>
    </section>
  )
}
