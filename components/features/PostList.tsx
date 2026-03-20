import { getTranslations } from 'next-intl/server'
import type { WPPost } from '@/types/wordpress'
import { PostCard } from './PostCard'

interface PostListProps {
  posts: WPPost[]
}

export async function PostList({ posts }: PostListProps) {
  const t = await getTranslations('PostList')

  if (posts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-4">🧟</p>
        <p className="text-gray-500 text-lg">{t('empty')}</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} priority={index < 3} />
      ))}
    </div>
  )
}
