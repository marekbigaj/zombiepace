import { describe, it, expect } from 'vitest'
import { stripHtml, formatDate, getFeaturedImageUrl, getPostTags } from './helpers'

describe('stripHtml', () => {
  it('strips simple tags', () => {
    expect(stripHtml('<p>Hello</p>')).toBe('Hello')
  })

  it('strips nested tags', () => {
    expect(stripHtml('<p><strong>Hello</strong> world</p>')).toBe('Hello world')
  })

  it('trims surrounding whitespace', () => {
    expect(stripHtml('  <p>Hello</p>  ')).toBe('Hello')
  })

  it('returns empty string for empty input', () => {
    expect(stripHtml('')).toBe('')
  })

  it('returns plain text unchanged', () => {
    expect(stripHtml('No tags here')).toBe('No tags here')
  })

  it('handles self-closing tags', () => {
    expect(stripHtml('Line one<br/>Line two')).toBe('Line oneLine two')
  })
})

describe('formatDate', () => {
  it('returns a non-empty string for a valid date', () => {
    const result = formatDate('2026-03-15T08:00:00')
    expect(result).toBeTruthy()
    expect(typeof result).toBe('string')
  })

  it('includes the year in the output', () => {
    expect(formatDate('2026-03-15T08:00:00')).toContain('2026')
  })

  it('includes the day in the output', () => {
    expect(formatDate('2026-03-15T08:00:00')).toContain('15')
  })
})

describe('getFeaturedImageUrl', () => {
  it('returns the source_url when media is embedded', () => {
    const post = {
      _embedded: {
        'wp:featuredmedia': [{ source_url: 'https://example.com/image.jpg' }],
      },
    }
    expect(getFeaturedImageUrl(post)).toBe('https://example.com/image.jpg')
  })

  it('returns null when _embedded is missing', () => {
    expect(getFeaturedImageUrl({})).toBeNull()
  })

  it('returns null when wp:featuredmedia is empty', () => {
    const post = {
      _embedded: { 'wp:featuredmedia': [] },
    }
    expect(getFeaturedImageUrl(post)).toBeNull()
  })

  it('returns null when wp:featuredmedia is undefined', () => {
    const post = { _embedded: {} }
    expect(getFeaturedImageUrl(post)).toBeNull()
  })
})

describe('getPostTags', () => {
  it('returns tags from the first wp:term group', () => {
    const tags = [{ id: 1, name: 'Maraton', slug: 'maraton' }]
    const post = {
      _embedded: { 'wp:term': [tags] },
    }
    expect(getPostTags(post)).toEqual(tags)
  })

  it('returns empty array when _embedded is missing', () => {
    expect(getPostTags({})).toEqual([])
  })

  it('returns empty array when wp:term is empty', () => {
    const post = { _embedded: { 'wp:term': [] } }
    expect(getPostTags(post)).toEqual([])
  })

  it('returns empty array when wp:term is undefined', () => {
    const post = { _embedded: {} }
    expect(getPostTags(post)).toEqual([])
  })
})
