import { useCallback, useEffect, useState } from 'react'
import { fetchRuns } from '@/api/runsApi'
import type { Run } from '@/types/run'

export type RunsRequestState =
  | { status: 'loading' }
  | { status: 'success'; runs: Run[] }
  | { status: 'error'; message: string }

type UseRunsOptions = {
  failFirstRequest?: boolean
}

export function useRuns({ failFirstRequest = false }: UseRunsOptions = {}) {
  const [requestState, setRequestState] = useState<RunsRequestState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let isActual = true

    fetchRuns({ shouldFail: failFirstRequest && attempt === 0 })
      .then((runs) => {
        if (isActual) setRequestState({ status: 'success', runs })
      })
      .catch((error: unknown) => {
        if (!isActual) return
        const message = error instanceof Error ? error.message : 'Failed to load runs.'
        setRequestState({ status: 'error', message })
      })

    return () => {
      isActual = false
    }
  }, [attempt, failFirstRequest])

  const retry = useCallback(() => {
    setRequestState({ status: 'loading' })
    setAttempt((current) => current + 1)
  }, [])

  return { requestState, retry }
}
