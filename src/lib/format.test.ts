import { describe, expect, it } from 'vitest'
import { EMPTY_VALUE, formatDateTime, formatDuration } from '@/lib/format'

describe('formatDuration', () => {
  it.each([
    [0, '0s'],
    [58, '58s'],
    [412, '6m 52s'],
    [3725, '1h 2m 5s'],
  ])('formats %i seconds as "%s"', (seconds, expected) => {
    expect(formatDuration(seconds)).toBe(expected)
  })

  it('returns a placeholder when the duration is unknown or invalid', () => {
    expect(formatDuration(undefined)).toBe(EMPTY_VALUE)
    expect(formatDuration(-5)).toBe(EMPTY_VALUE)
    expect(formatDuration(Number.NaN)).toBe(EMPTY_VALUE)
  })
})

describe('formatDateTime', () => {
  it('formats a valid ISO date', () => {
    expect(formatDateTime('2026-12-18T09:42:10Z')).toMatch(/Dec 2026/)
  })

  it('returns a placeholder for an invalid date', () => {
    expect(formatDateTime('not a date')).toBe(EMPTY_VALUE)
  })
})
