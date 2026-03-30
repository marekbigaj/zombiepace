import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { WPPost } from '@/types/wordpress'
import { stripHtml, formatDate, getFeaturedImageUrl, getPostTags } from '@/lib/wordpress/helpers'

interface FeaturedPostProps {
  post: WPPost
}

export async function FeaturedPost({ post }: FeaturedPostProps) {
  const t = await getTranslations('FeaturedPost')
  const imageUrl = getFeaturedImageUrl(post)
  const tags = getPostTags(post)
  const excerpt = stripHtml(post.excerpt.rendered)
  const title = stripHtml(post.title.rendered)
  const date = formatDate(post.date)

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-neutral-dark shadow-xl">
      {/* Background image */}
      {imageUrl && (
        <div className="absolute inset-0">
          <Image
            src={imageUrl}
            alt={post._embedded?.['wp:featuredmedia']?.[0]?.alt_text ?? title}
            fill
            className="object-cover opacity-50 group-hover:opacity-40 transition-opacity duration-500"
            priority
            sizes="(max-width: 1024px) 100vw, 960px"
          />
        </div>
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-darkest via-neutral-dark/60 to-transparent" />

      {/* Content */}
      <div className="relative flex flex-col justify-end min-h-[480px] sm:min-h-[520px] p-6 sm:p-10">
        {/* Tags + badge */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-brand-accent text-white text-xs font-bold uppercase tracking-wider rounded-full">
            <span>⭐</span> {t('badge')}
          </span>
          {tags.map((tag) => (
            <Link
              key={tag.id}
              href={`/tag/${tag.slug}`}
              className="px-3 py-1 bg-white/10 hover:bg-brand-accent text-white text-xs font-medium rounded-full backdrop-blur-sm transition-colors"
            >
              {tag.name}
            </Link>
          ))}
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight mb-3">
          <Link
            href={`/post/${post.slug}`}
            className="hover:text-brand-accent-light transition-colors"
          >
            {title}
          </Link>
        </h2>

        <p className="text-neutral-on-dark text-sm sm:text-base leading-relaxed mb-5 line-clamp-3 max-w-2xl">
          {excerpt}
        </p>

        <div className="flex items-center justify-between">
          <time className="text-neutral-subtle text-sm">{date}</time>
          <Link
            href={`/post/${post.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-accent hover:bg-brand-accent-dark text-white text-sm font-semibold rounded-full transition-colors"
          >
            {t('readMore')}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
