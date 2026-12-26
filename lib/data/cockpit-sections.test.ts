import { describe, expect, test } from 'bun:test'
import { SECTIONS } from './cockpit-sections'

describe('cockpit-sections', () => {
  test('SECTIONS only contains planet sections', () => {
    for (const section of SECTIONS) {
      expect(section.kind).toBe('planet')
    }
  })

  test('SECTIONS ids are unique', () => {
    const ids = SECTIONS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  test('every planet has a positive radius', () => {
    for (const s of SECTIONS) {
      expect(s.radius).toBeGreaterThan(0)
    }
  })

  test('includes the poetry planet alongside core sections', () => {
    const ids = SECTIONS.map((s) => s.id)
    expect(ids).toContain('poetry')
    expect(ids).toContain('about')
    expect(ids).toContain('contact')
  })
})
