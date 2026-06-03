'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

type SiteHeaderProps = {
  absolute?: boolean
}

export default function SiteHeader({ absolute = false }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className={absolute ? 'absolute inset-x-0 top-0 z-30' : 'relative z-30 bg-stone-950 text-white'}>
      <div className="section-shell">
        <div className="flex min-h-24 items-center justify-between py-4">
          <Link href="/" className="flex items-center text-white" onClick={closeMenu}>
            <Image
              src="/cedar-logo.png"
              width={400}
              height={400}
              alt="Cedar Security logo"
              className="h-auto w-[220px] md:w-[280px] lg:w-[340px]"
            />
          </Link>

          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('#') ? (
                    <a className="nav-link" href={link.href}>
                      {link.label}
                    </a>
                  ) : (
                    <Link className="nav-link" href={link.href}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="mb-4 rounded-3xl border border-white/15 bg-black/80 p-4 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {links.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('#') ? (
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-2xl px-4 py-3 text-sm font-medium uppercase tracking-[0.16em] text-white/85 transition hover:bg-white/10 hover:text-white"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="block rounded-2xl px-4 py-3 text-sm font-medium uppercase tracking-[0.16em] text-white/85 transition hover:bg-white/10 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  )
}