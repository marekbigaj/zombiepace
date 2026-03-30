export interface WPRendered {
  rendered: string
}

export interface WPPost {
  id: number
  date: string
  slug: string
  status: string
  sticky: boolean
  title: WPRendered
  excerpt: WPRendered
  content: WPRendered
  featured_media: number
  tags: number[]
  categories: number[]
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string
      alt_text: string
      media_details?: {
        sizes?: {
          medium_large?: { source_url: string }
          large?: { source_url: string }
          full?: { source_url: string }
        }
      }
    }>
    'wp:term'?: Array<Array<WPTag | WPCategory>>
  }
}

export interface WPPage {
  id: number
  date: string
  slug: string
  title: WPRendered
  content: WPRendered
  excerpt: WPRendered
}

export interface WPTag {
  id: number
  name: string
  slug: string
  count: number
}

export interface WPCategory {
  id: number
  name: string
  slug: string
  count: number
}

export interface WPRaceResult {
  id: number
  date: string
  slug: string
  title: WPRendered
  acf?: {
    distance?: string
    time?: string
    pace?: string
    race_date?: string
    location?: string
  }
}

export interface WPRoute {
  id: number
  date: string
  slug: string
  title: WPRendered
  content: WPRendered
  acf?: {
    distance?: string
    elevation?: string
    difficulty?: string
  }
}

export interface FetchPostsParams {
  tag?: string
  search?: string
  page?: number
  perPage?: number
  locale?: string
}
