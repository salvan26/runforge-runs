import { useCallback, useEffect, useState } from 'react'
import { SORT_VALUES, STATUS_FILTER_VALUES } from '@/lib/runs'
import type { RunsSortValue, StatusFilterValue } from '@/types/run'

export type RunsUrlState = {
  status: StatusFilterValue
  query: string
  sort: RunsSortValue
  selectedRunId: string | null
}

const DEFAULT_STATE: RunsUrlState = {
  status: 'all',
  query: '',
  sort: 'created-desc',
  selectedRunId: null,
}

const PARAM_KEYS = {
  status: 'status',
  query: 'q',
  sort: 'sort',
  selectedRunId: 'run',
} as const

function isOneOf<T extends string>(values: readonly T[], value: string | null): value is T {
  return value !== null && (values as readonly string[]).includes(value)
}

function readStateFromUrl(): RunsUrlState {
  const params = new URLSearchParams(window.location.search)
  const status = params.get(PARAM_KEYS.status)
  const sort = params.get(PARAM_KEYS.sort)

  return {
    status: isOneOf(STATUS_FILTER_VALUES, status) ? status : DEFAULT_STATE.status,
    query: params.get(PARAM_KEYS.query) ?? DEFAULT_STATE.query,
    sort: isOneOf(SORT_VALUES, sort) ? sort : DEFAULT_STATE.sort,
    selectedRunId: params.get(PARAM_KEYS.selectedRunId),
  }
}

function writeStateToUrl(state: RunsUrlState) {
  const params = new URLSearchParams(window.location.search)

  for (const key of Object.keys(PARAM_KEYS) as (keyof RunsUrlState)[]) {
    const value = state[key]
    if (value === DEFAULT_STATE[key] || value === null || value === '') {
      params.delete(PARAM_KEYS[key])
    } else {
      params.set(PARAM_KEYS[key], value)
    }
  }

  const search = params.toString()
  const nextUrl = `${window.location.pathname}${search ? `?${search}` : ''}${window.location.hash}`
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`
  if (nextUrl !== currentUrl) window.history.replaceState(null, '', nextUrl)
}

export function useRunsUrlState() {
  const [state, setState] = useState<RunsUrlState>(readStateFromUrl)

  useEffect(() => {
    writeStateToUrl(state)
  }, [state])

  useEffect(() => {
    const syncFromUrl = () => setState(readStateFromUrl())
    window.addEventListener('popstate', syncFromUrl)
    return () => window.removeEventListener('popstate', syncFromUrl)
  }, [])

  const updateState = useCallback((patch: Partial<RunsUrlState>) => {
    setState((current) => ({ ...current, ...patch }))
  }, [])

  const resetFilters = useCallback(() => {
    setState((current) => ({ ...current, status: DEFAULT_STATE.status, query: DEFAULT_STATE.query }))
  }, [])

  return { state, updateState, resetFilters }
}
