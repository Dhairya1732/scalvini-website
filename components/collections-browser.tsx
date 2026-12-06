'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { ProductCard } from '@/components/product-card'
import { categories, products, type Category } from '@/lib/products'
import { cn } from '@/lib/utils'

export function CollectionsBrowser() {
  const router = useRouter()
  const params = useSearchParams()
  const requested = params.get('category')
  const active = categories.some((c) => c.id === requested) ? (requested as Category) : 'all'
  const visible = active === 'all' ? products : products.filter((p) => p.category === active)
  const activeCategory = categories.find((c) => c.id === active)

  const select = (id: Category | 'all') => {
    router.replace(id === 'all' ? '/collections' : `/collections?category=${id}`, { scroll: false })
  }

  const filters: { id: Category | 'all'; label: string; count: number }[] = [
    { id: 'all', label: 'All pieces', count: products.length },
    ...categories.map((c) => ({ id: c.id, label: c.label, count: products.filter((p) => p.category === c.id).length })),
  ]

  return (
    <div className="flex flex-col gap-12">
      <div className="sticky top-18 z-30 -mx-5 border-y border-border bg-background/95 px-5 backdrop-blur-sm md:top-20 md:-mx-10 md:px-10">
        <div role="group" aria-label="Filter by category" className="flex gap-8 overflow-x-auto py-4">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => select(f.id)}
              className={cn(
                'shrink-0 border-b pb-1 text-xs font-semibold uppercase tracking-[0.2em] transition-colors',
                active === f.id ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {f.label} <span className="font-normal text-muted-foreground">({f.count})</span>
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="max-w-xl text-base leading-relaxed text-muted-foreground">
        {activeCategory ? activeCategory.description : 'The complete Scalvini catalogue — every piece designed with intent and made with care.'}
      </p>

      <ul className="grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  )
}
