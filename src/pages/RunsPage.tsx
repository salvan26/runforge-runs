import { useMemo } from 'react'
import { RunDetailsSheet } from '@/components/runs/RunDetailsSheet'
import { RunsList } from '@/components/runs/RunsList'
import { EmptyState, ErrorState, RunsSkeleton } from '@/components/runs/RunsStates'
import { RunsToolbar } from '@/components/runs/RunsToolbar'
import { useRuns, type RunsRequestState } from '@/hooks/useRuns'
import { useRunsUrlState } from '@/hooks/useRunsUrlState'
import { countRunsByStatus, filterRuns, sortRuns } from '@/lib/runs'

type RunsPageProps = {
  failFirstRequest?: boolean
}

function getLoadedRuns(requestState: RunsRequestState) {
  return requestState.status === 'success' ? requestState.runs : []
}

export function RunsPage({ failFirstRequest = false }: RunsPageProps) {
  const { requestState, retry } = useRuns({ failFirstRequest })
  const { state, updateState, resetFilters } = useRunsUrlState()
  const { status, query, sort, selectedRunId } = state

  const loadedRuns = getLoadedRuns(requestState)

  const runsMatchingQuery = useMemo(
    () => filterRuns(loadedRuns, { status: 'all', query }),
    [loadedRuns, query],
  )
  const visibleRuns = useMemo(
    () => sortRuns(filterRuns(runsMatchingQuery, { status, query: '' }), sort),
    [runsMatchingQuery, status, sort],
  )
  const statusCounts = useMemo(() => countRunsByStatus(runsMatchingQuery), [runsMatchingQuery])
  const selectedRun = loadedRuns.find((run) => run.id === selectedRunId)

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">
          Workspace / Runs
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Runs</h1>
        <p className="max-w-xl text-muted-foreground">
          Runs of AI agents across your repositories. Search, filter by status and open a run to
          see its logs and result.
        </p>
      </header>

      <RunsToolbar
        query={query}
        status={status}
        sort={sort}
        statusCounts={requestState.status === 'success' ? statusCounts : undefined}
        onQueryChange={(nextQuery) => updateState({ query: nextQuery })}
        onStatusChange={(nextStatus) => updateState({ status: nextStatus })}
        onSortChange={(nextSort) => updateState({ sort: nextSort })}
      />

      {requestState.status === 'loading' && <RunsSkeleton />}

      {requestState.status === 'error' && (
        <ErrorState message={requestState.message} onRetry={retry} />
      )}

      {requestState.status === 'success' && (
        <section aria-label="Runs results" className="flex flex-col gap-3">
          <p aria-live="polite" className="text-sm text-muted-foreground">
            Showing {visibleRuns.length} of {loadedRuns.length} runs
          </p>
          {visibleRuns.length > 0 ? (
            <RunsList
              runs={visibleRuns}
              onSelectRun={(runId) => updateState({ selectedRunId: runId })}
            />
          ) : (
            <EmptyState onReset={resetFilters} />
          )}
        </section>
      )}

      <RunDetailsSheet run={selectedRun} onClose={() => updateState({ selectedRunId: null })} />
    </div>
  )
}
