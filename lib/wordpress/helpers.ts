export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim()
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getFeaturedImageUrl(post: {
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url: string }>
  }
}): string | null {
  const media = post._embedded?.['wp:featuredmedia']?.[0]
  return media?.source_url ?? null
}

export function getPostTags(post: {
  _embedded?: {
    'wp:term'?: Array<Array<{ id: number; name: string; slug: string }>>
  }
}): Array<{ id: number; name: string; slug: string }> {
  return post._embedded?.['wp:term']?.[0] ?? []
}
