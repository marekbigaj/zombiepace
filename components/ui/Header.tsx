'use client'

import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { Link, usePathname, useRouter } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const t = useTranslations('Header')
  const locale = useLocale()
  const pathname = usePathname()
  const router = useRouter()

  const navLinks = [
    { label: t('nav.blog'), href: '/' as const },
    { label: t('nav.raceResults'), href: '/race-results' as const },
    { label: t('nav.routes'), href: '/routes' as const },
    { label: t('nav.tools'), href: '/tools' as const },
    { label: t('nav.about'), href: '/about' as const },
  ]

  const switchLocale = (next: 'pl' | 'en') => {
    router.replace(pathname, { locale: next })
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => setMenuOpen(false)}
          >
            <span className="text-2xl" role="img" aria-label="zombie">🧟</span>
            <span className="font-bold text-lg tracking-tight text-gray-900 group-hover:text-orange-500 transition-colors">
              Zombie<span className="text-orange-500">Pace</span>
            </span>
          </Link>

          {/* Desktop nav + lang switcher */}
          <div className="hidden md:flex items-center gap-1">
            <nav className="flex items-center gap-1 mr-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-gray-600 hover:text-orange-500 hover:bg-orange-50 rounded-md transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <LanguageSwitcher locale={locale} onSwitch={switchLocale} />
          </div>

          {/* Mobile: lang + hamburger */}
          <div className="md:hidden flex items-center gap-2">
            <LanguageSwitcher locale={locale} onSwitch={switchLocale} />
            <button
              type="button"
              className="p-2 rounded-md text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-colors"
              aria-label="Otwórz menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span
                className={cn(
                  'block w-5 h-0.5 bg-current mb-1 transition-transform',
                  menuOpen && 'rotate-45 translate-y-1.5',
                )}
              />
              <span
                className={cn(
                  'block w-5 h-0.5 bg-current mb-1 transition-opacity',
                  menuOpen && 'opacity-0',
                )}
              />
              <span
                className={cn(
                  'block w-5 h-0.5 bg-current transition-transform',
                  menuOpen && '-rotate-45 -translate-y-1.5',
                )}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <nav className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}

interface LanguageSwitcherProps {
  locale: string
  onSwitch: (locale: 'pl' | 'en') => void
}

function LanguageSwitcher({ locale, onSwitch }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center rounded-full border border-gray-200 overflow-hidden text-xs font-semibold">
      <button
        type="button"
        onClick={() => onSwitch('pl')}
        className={cn(
          'px-2.5 py-1 transition-colors',
          locale === 'pl'
            ? 'bg-orange-500 text-white'
            : 'text-gray-500 hover:text-orange-500',
        )}
      >
        PL
      </button>
      <button
        type="button"
        onClick={() => onSwitch('en')}
        className={cn(
          'px-2.5 py-1 transition-colors',
          locale === 'en'
            ? 'bg-orange-500 text-white'
            : 'text-gray-500 hover:text-orange-500',
        )}
      >
        EN
      </button>
    </div>
  )
}
