import type { WPPost, WPPage, WPTag, WPRaceResult, WPRoute, FetchPostsParams } from '@/types/wordpress'
import { mockPostsPl, mockPostsEn, mockTagsPl, mockTagsEn } from './mock-data'

// When WordPress is connected, replace mock returns with real fetch calls.
// Multilingual support requires Polylang or WPML on the WordPress side.
// Both plugins expose a `?lang=` query param on the REST API.

const USE_MOCK = true

async function apiFetch<T>(endpoint: string): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_WP_API_URL
  const url = `${baseUrl}${endpoint}`
  const res = await fetch(url, { next: { revalidate: 3600 } })
  if (!res.ok) {
    throw new Error(`WordPress API error: ${res.status} ${res.statusText} (${url})`)
  }
  return res.json() as Promise<T>
}

export async function fetchPosts(params?: FetchPostsParams): Promise<WPPost[]> {
  if (USE_MOCK) {
    const locale = params?.locale ?? 'pl'
    const allPosts = locale === 'en' ? mockPostsEn : mockPostsPl
    const allTags = locale === 'en' ? mockTagsEn : mockTagsPl

    let posts = [...allPosts]
    if (params?.tag) {
      const tag = allTags.find((t) => t.slug === params.tag)
      if (tag) {
        posts = posts.filter((p) => p.tags.includes(tag.id))
      }
    }
    if (params?.search) {
      const q = params.search.toLowerCase()
      posts = posts.filter(
        (p) =>
          p.title.rendered.toLowerCase().includes(q) ||
          p.excerpt.rendered.toLowerCase().includes(q),
      )
    }
    const page = params?.page ?? 1
    const perPage = params?.perPage ?? 10
    return posts.slice((page - 1) * perPage, page * perPage)
  }

  // Real WP API — Polylang/WPML use ?lang= to filter by language
  const query = new URLSearchParams({ _embed: '1', per_page: String(params?.perPage ?? 10) })
  if (params?.locale) query.set('lang', params.locale)
  if (params?.tag) query.set('tags', params.tag)
  if (params?.search) query.set('search', params.search)
  if (params?.page) query.set('page', String(params.page))
  return apiFetch<WPPost[]>(`/wp/v2/posts?${query}`)
}

export async function fetchPost(slug: string, locale?: string): Promise<WPPost> {
  if (USE_MOCK) {
    const posts = locale === 'en' ? mockPostsEn : mockPostsPl
    const post = posts.find((p) => p.slug === slug)
    if (!post) throw new Error(`Post not found: ${slug}`)
    return post
  }
  const query = new URLSearchParams({ slug, _embed: '1' })
  if (locale) query.set('lang', locale)
  const posts = await apiFetch<WPPost[]>(`/wp/v2/posts?${query}`)
  if (!posts.length) throw new Error(`Post not found: ${slug}`)
  return posts[0]
}

export async function fetchPage(slug: string, locale?: string): Promise<WPPage> {
  if (USE_MOCK) {
    throw new Error('Mock pages not implemented')
  }
  const query = new URLSearchParams({ slug })
  if (locale) query.set('lang', locale)
  const pages = await apiFetch<WPPage[]>(`/wp/v2/pages?${query}`)
  if (!pages.length) throw new Error(`Page not found: ${slug}`)
  return pages[0]
}

export async function fetchTags(locale?: string): Promise<WPTag[]> {
  if (USE_MOCK) return locale === 'en' ? mockTagsEn : mockTagsPl
  const query = new URLSearchParams({ per_page: '50' })
  if (locale) query.set('lang', locale)
  return apiFetch<WPTag[]>(`/wp/v2/tags?${query}`)
}

export async function fetchRaceResults(): Promise<WPRaceResult[]> {
  if (USE_MOCK) return []
  return apiFetch<WPRaceResult[]>('/wp/v2/race-results?per_page=50')
}

export async function fetchRoutes(): Promise<WPRoute[]> {
  if (USE_MOCK) return []
  return apiFetch<WPRoute[]>('/wp/v2/routes?per_page=50')
}
