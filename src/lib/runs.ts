import type { Run, RunStatus, RunsSortValue, StatusFilterValue } from '@/types/run'

export const RUN_STATUSES: RunStatus[] = ['queued', 'running', 'succeeded', 'failed']

export const STATUS_FILTER_VALUES: StatusFilterValue[] = ['all', ...RUN_STATUSES]

export const SORT_VALUES: RunsSortValue[] = [
  'created-desc',
  'created-asc',
  'duration-desc',
  'duration-asc',
]

export const STATUS_LABELS: Record<RunStatus, string> = {
  queued: 'Queued',
  running: 'Running',
  succeeded: 'Succeeded',
  failed: 'Failed',
}

export const SORT_LABELS: Record<RunsSortValue, string> = {
  'created-desc': 'Newest first',
  'created-asc': 'Oldest first',
  'duration-desc': 'Longest first',
  'duration-asc': 'Shortest first',
}

type RunsFilters = {
  status: StatusFilterValue
  query: string
}

export function filterRuns(runs: Run[], { status, query }: RunsFilters): Run[] {
  const normalizedQuery = query.trim().toLowerCase()

  return runs.filter((run) => {
    const matchesStatus = status === 'all' || run.status === status
    const matchesQuery =
      normalizedQuery === '' ||
      run.name.toLowerCase().includes(normalizedQuery) ||
      run.repository.toLowerCase().includes(normalizedQuery)
    return matchesStatus && matchesQuery
  })
}

function compareByDuration(a: Run, b: Run, direction: 1 | -1): number {
  if (a.durationSeconds === undefined && b.durationSeconds === undefined) return 0
  if (a.durationSeconds === undefined) return 1
  if (b.durationSeconds === undefined) return -1
  return (a.durationSeconds - b.durationSeconds) * direction
}

export function sortRuns(runs: Run[], sort: RunsSortValue): Run[] {
  const sorted = [...runs]

  switch (sort) {
    case 'created-desc':
      return sorted.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    case 'created-asc':
      return sorted.sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt))
    case 'duration-desc':
      return sorted.sort((a, b) => compareByDuration(a, b, -1))
    case 'duration-asc':
      return sorted.sort((a, b) => compareByDuration(a, b, 1))
  }
}

export function countRunsByStatus(runs: Run[]): Record<StatusFilterValue, number> {
  const counts: Record<StatusFilterValue, number> = {
    all: runs.length,
    queued: 0,
    running: 0,
    succeeded: 0,
    failed: 0,
  }
  for (const run of runs) counts[run.status] += 1
  return counts
}
