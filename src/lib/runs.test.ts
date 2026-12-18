import { describe, expect, it } from 'vitest'
import { countRunsByStatus, filterRuns, sortRuns } from '@/lib/runs'
import { mockRuns } from '@/mocks/runs'

const ids = (runs: { id: string }[]) => runs.map((run) => run.id)

describe('filterRuns', () => {
  it('returns all runs for the "all" filter and an empty query', () => {
    expect(filterRuns(mockRuns, { status: 'all', query: '' })).toHaveLength(mockRuns.length)
  })

  it('matches the query against name and repository, ignoring case and spaces', () => {
    expect(ids(filterRuns(mockRuns, { status: 'all', query: '  API-SERVICE ' }))).toEqual([
      'run_1046',
      'run_1043',
    ])
    expect(ids(filterRuns(mockRuns, { status: 'all', query: 'react' }))).toEqual(['run_1041'])
  })

  it('does not match the query against the branch', () => {
    expect(filterRuns(mockRuns, { status: 'all', query: 'webhooks-v2' })).toHaveLength(0)
  })

  it('combines status and query', () => {
    expect(ids(filterRuns(mockRuns, { status: 'running', query: 'web-platform' }))).toEqual([
      'run_1048',
    ])
  })
})

describe('sortRuns', () => {
  it('sorts by creation date', () => {
    const newestFirst = ids(sortRuns(mockRuns, 'created-desc'))
    expect(newestFirst[0]).toBe('run_1042')
    expect(newestFirst.at(-1)).toBe('run_1041')
    expect(ids(sortRuns(mockRuns, 'created-asc'))).toEqual([...newestFirst].reverse())
  })

  it('sorts by duration and keeps runs without duration at the end', () => {
    expect(ids(sortRuns(mockRuns, 'duration-desc')).slice(0, 4)).toEqual([
      'run_1041',
      'run_1045',
      'run_1047',
      'run_1044',
    ])
    expect(ids(sortRuns(mockRuns, 'duration-asc')).slice(0, 4)).toEqual([
      'run_1044',
      'run_1047',
      'run_1045',
      'run_1041',
    ])
    const withoutDuration = sortRuns(mockRuns, 'duration-asc').slice(4)
    expect(withoutDuration.every((run) => run.durationSeconds === undefined)).toBe(true)
  })

  it('does not mutate the original array', () => {
    const original = ids(mockRuns)
    sortRuns(mockRuns, 'created-asc')
    expect(ids(mockRuns)).toEqual(original)
  })
})

describe('countRunsByStatus', () => {
  it('counts every status', () => {
    expect(countRunsByStatus(mockRuns)).toEqual({
      all: 8,
      queued: 2,
      running: 2,
      succeeded: 2,
      failed: 2,
    })
  })
})
