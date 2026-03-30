import { getTranslations } from 'next-intl/server'
import type { WPPost } from '@/types/wordpress'
import { cn } from '@/lib/utils'
import { PostCard } from './PostCard'

interface PostListProps {
  posts: WPPost[]
  columns?: 2 | 3
}

export async function PostList({ posts, columns = 3 }: PostListProps) {
  const t = await getTranslations('PostList')

  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-4">🧟</p>
        <p className="text-neutral-muted text-lg">{t('empty')}</p>
      </div>
    )
  }

  return (
    <div className={cn('grid grid-cols-1 sm:grid-cols-2 gap-6', columns === 3 && 'lg:grid-cols-3')}>
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} priority={index < 3} />
      ))}
    </div>
  )
}
