import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Scalvini — home" className={cn('inline-flex shrink-0 items-center', className)}>
      <Image
        src="/brand/scalvini-logo.png"
        alt="Scalvini"
        width={2446}
        height={331}
        priority
        className="h-auto w-full"
      />
    </Link>
  )
}
