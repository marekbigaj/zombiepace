import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { stripHtml } from '@/lib/wordpress/helpers'
import type { WPPage } from '@/types/wordpress'

interface AboutSidebarProps {
  page: WPPage
}

export async function AboutSidebar({ page }: AboutSidebarProps) {
  const t = await getTranslations('AboutSidebar')
  const bio = stripHtml(page.excerpt.rendered)

  return (
    <aside className="bg-neutral-surface rounded-xl border border-neutral-fill shadow-sm p-6 flex flex-col items-center text-center gap-4">
      <div className="relative w-24 h-24 rounded-full overflow-hidden ring-4 ring-brand-accent-muted flex-shrink-0">
        <Image
          src="/images/author.jpg"
          alt={t('photoAlt')}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>

      <div>
        <p className="font-bold text-neutral-dark text-base mb-1">{t('name')}</p>
        <p className="text-neutral-muted text-sm leading-relaxed">{bio}</p>
      </div>

      <Link
        href="/my-story"
        className="inline-flex items-center gap-1.5 px-4 py-2 bg-brand-accent hover:bg-brand-accent-dark text-white text-sm font-semibold rounded-full transition-colors"
      >
        {t('cta')}
        <span aria-hidden>→</span>
      </Link>
    </aside>
  )
}
