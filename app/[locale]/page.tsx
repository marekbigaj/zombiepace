import { getTranslations } from 'next-intl/server'
import { fetchFeaturedPost, fetchPosts, fetchAboutPage } from '@/lib/wordpress/client'
import { FeaturedPost } from '@/components/features/FeaturedPost'
import { PostList } from '@/components/features/PostList'
import { AboutSidebar } from '@/components/features/AboutSidebar'

export const revalidate = 3600

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  const [featuredPost, posts, aboutPage, t] = await Promise.all([
    fetchFeaturedPost(locale),
    fetchPosts({ perPage: 10, locale }),
    fetchAboutPage(locale),
    getTranslations('HomePage'),
  ])

  const restPosts = posts.filter((p) => p.id !== featuredPost.id)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <section className="mb-12">
        <FeaturedPost post={featuredPost} />
      </section>

      <div className="flex flex-col lg:flex-row gap-10">
        <section className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-7">
            <h2 className="text-xl font-bold text-gray-900">{t('latestPosts')}</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <PostList posts={restPosts} columns={2} />
        </section>

        <aside className="lg:w-72 xl:w-80 flex-shrink-0">
          <AboutSidebar page={aboutPage} />
        </aside>
      </div>
    </div>
  )
}
