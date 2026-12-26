import { describe, expect, test } from 'bun:test'
import { campaignParameters, consentFromStorage, safePageLocation, validMeasurementId } from '@/lib/analytics/client'

describe('analytics privacy boundary', () => {
  test('only a real-shaped GA4 ID enables configuration', () => {
    expect(validMeasurementId(undefined)).toBe('')
    expect(validMeasurementId('G-ABCD123456')).toBe('G-ABCD123456')
    expect(validMeasurementId('G-<script>')).toBe('')
    expect(validMeasurementId('UA-123456-1')).toBe('')
  })
  test('missing, malformed, future and expired consent do not enable analytics', () => {
    const now = 180 * 86400000
    expect(consentFromStorage(null, now)).toBeNull()
    expect(consentFromStorage('{broken', now)).toBeNull()
    expect(consentFromStorage(JSON.stringify({ choice: 'granted', at: 0 }), now)).toBeNull()
    expect(consentFromStorage(JSON.stringify({ choice: 'granted', at: now + 1 }), now)).toBeNull()
    expect(consentFromStorage(JSON.stringify({ choice: 'granted', at: now - 1 }), now)).toBe('granted')
    expect(consentFromStorage(JSON.stringify({ choice: 'denied', at: now - 1 }), now)).toBe('denied')
  })
  test('page locations omit query, fragment and unknown/private path data', () => {
    expect(safePageLocation('https://beabhi.vercel.app/en?email=private@example.com#secret')).toBe('https://beabhi.vercel.app/en')
    expect(safePageLocation('https://beabhi.vercel.app/en/focus/ai-and-cloud?code=secret')).toBe('https://beabhi.vercel.app/en/focus/ai-and-cloud')
    expect(safePageLocation('https://beabhi.vercel.app/en/private@example.com')).toBe('https://beabhi.vercel.app/not-found')
  })
  test('blog pages are reported by their own path', () => {
    expect(safePageLocation('https://beabhi.vercel.app/en/blog?ref=x')).toBe('https://beabhi.vercel.app/en/blog')
    expect(safePageLocation('https://beabhi.vercel.app/en/blog/cloud-101-aws-community#top')).toBe('https://beabhi.vercel.app/en/blog/cloud-101-aws-community')
    expect(safePageLocation('https://beabhi.vercel.app/en/blog/Not_A_Slug')).toBe('https://beabhi.vercel.app/not-found')
  })
})
describe('campaign attribution', () => {
  test('maps campaign slugs while leaving the tracked URL clean', () => {
    const url = 'https://beabhi.vercel.app/en?utm_source=linkedin&utm_medium=social&utm_campaign=portfolio&utm_content=hero&utm_id=launch_01'
    expect(campaignParameters(url)).toEqual({ campaign_source: 'linkedin', campaign_medium: 'social', campaign_name: 'portfolio', campaign_content: 'hero', campaign_id: 'launch_01' })
    expect(safePageLocation(url)).toBe('https://beabhi.vercel.app/en')
  })
})
