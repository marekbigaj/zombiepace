import { getTranslations } from 'next-intl/server'
import { fetchPosts } from '@/lib/wordpress/client'
import { FeaturedPost } from '@/components/features/FeaturedPost'
import { PostList } from '@/components/features/PostList'

export const revalidate = 3600

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const [posts, t] = await Promise.all([
    fetchPosts({ perPage: 10, locale }),
    getTranslations('HomePage'),
  ])

  const [featuredPost, ...restPosts] = posts

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {featuredPost && (
        <section className="mb-12">
          <FeaturedPost post={featuredPost} />
        </section>
      )}
      <section>
        <div className="flex items-center gap-3 mb-7">
          <h2 className="text-xl font-bold text-gray-900">{t('latestPosts')}</h2>
          <div className="flex-1 h-px bg-gray-200" />
        </div>
        <PostList posts={restPosts} />
      </section>
    </div>
  )
}
