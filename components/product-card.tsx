import Image from 'next/image'
import Link from 'next/link'
import { getCategoryLabel, type Product } from '@/lib/products'
import { cn } from '@/lib/utils'

export function ProductCard({
  product,
  className,
  aspect = 'aspect-[4/5]',
  sizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw',
}: {
  product: Product
  className?: string
  aspect?: string
  sizes?: string
}) {
  return (
    <Link href={`/collections/${product.slug}`} className={cn('group flex flex-col gap-5', className)}>
      <div className={cn('relative overflow-hidden bg-secondary', aspect)}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            {getCategoryLabel(product.category)}
          </p>
          <h3 className="font-serif text-2xl font-light leading-tight text-balance">{product.name}</h3>
        </div>
        <span className="mt-6 shrink-0 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-primary opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          View
        </span>
      </div>
    </Link>
  )
}
