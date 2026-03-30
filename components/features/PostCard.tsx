import Image from 'next/image'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import type { WPPost } from '@/types/wordpress'
import { stripHtml, formatDate, getFeaturedImageUrl, getPostTags } from '@/lib/wordpress/helpers'

interface PostCardProps {
  post: WPPost
  priority?: boolean
}

export async function PostCard({ post, priority = false }: PostCardProps) {
  const t = await getTranslations('PostCard')
  const imageUrl = getFeaturedImageUrl(post)
  const tags = getPostTags(post)
  const excerpt = stripHtml(post.excerpt.rendered)
  const title = stripHtml(post.title.rendered)
  const date = formatDate(post.date)

  return (
    <article className="group flex flex-col bg-neutral-surface rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-neutral-fill transition-shadow duration-200">
      {/* Thumbnail */}
      <Link
        href={`/post/${post.slug}`}
        className="block relative overflow-hidden aspect-[16/9] bg-neutral-fill flex-shrink-0"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post._embedded?.['wp:featuredmedia']?.[0]?.alt_text ?? title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
            priority={priority}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-muted to-neutral-border flex items-center justify-center">
            <span className="text-4xl opacity-40">🧟</span>
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Tags */}
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {tags.map((tag) => (
              <Link
                key={tag.id}
                href={`/tag/${tag.slug}`}
                className="px-2.5 py-0.5 text-xs font-medium text-brand-accent-dark bg-brand-accent-subtle hover:bg-brand-accent-muted rounded-full transition-colors"
              >
                {tag.name}
              </Link>
            ))}
          </div>
        )}

        <h3 className="font-bold text-neutral-dark text-base leading-snug mb-2 group-hover:text-brand-accent transition-colors line-clamp-2">
          <Link href={`/post/${post.slug}`}>{title}</Link>
        </h3>

        <p className="text-neutral-muted text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
          {excerpt}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-neutral-fill">
          <time className="text-xs text-neutral-subtle">{date}</time>
          <Link
            href={`/post/${post.slug}`}
            className="text-sm font-medium text-brand-accent hover:text-brand-accent-dark transition-colors"
          >
            {t('read')} →
          </Link>
        </div>
      </div>
    </article>
  )
}
