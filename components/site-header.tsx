'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/logo'
import { buttonClasses } from '@/components/button-link'
import { navigation } from '@/lib/site'
import { cn } from '@/lib/utils'

export function SiteHeader() {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => {
            document.body.style.overflow = ''
        }
    }, [open])

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-sm">
                <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between gap-6 px-5 md:h-20 md:px-10">
                    <Logo className="w-32 md:w-40" />

                    <nav aria-label="Primary" className="hidden lg:block">
                        <ul className="flex items-center gap-9">
                            {navigation.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        aria-current={isActive(item.href) ? 'page' : undefined}
                                        className={cn(
                                            'text-xs font-medium uppercase tracking-[0.22em] transition-colors hover:text-primary',
                                            isActive(item.href) ? 'text-primary' : 'text-foreground',
                                        )}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link href="/contact" className={buttonClasses('dark', 'hidden min-h-11 px-6 sm:inline-flex')}>
                            Enquire
                        </Link>
                        <button
                            type="button"
                            className="inline-flex size-11 items-center justify-center lg:hidden"
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            onClick={() => setOpen((v) => !v)}
                        >
                            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
                        </button>
                    </div>
                </div>
            </header>

            {open && (
                <div
                    id="mobile-menu"
                    className="fixed inset-x-0 top-18 bottom-0 z-40 flex flex-col justify-between bg-background px-5 pt-6 pb-10 animate-in fade-in duration-300 md:top-20 md:px-10 lg:hidden"
                >
                    <nav aria-label="Mobile">
                        <ul className="flex flex-col">
                            {navigation.map((item) => (
                                <li key={item.href} className="border-b border-border">
                                    <Link
                                        href={item.href}
                                        onClick={() => setOpen(false)}
                                        aria-current={isActive(item.href) ? 'page' : undefined}
                                        className="block py-5 font-serif text-3xl font-light"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <Link href="/contact" onClick={() => setOpen(false)} className={buttonClasses('dark', 'w-full')}>
                        Make an Enquiry
                    </Link>
                </div>
            )}
        </>
    )
}
