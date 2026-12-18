import { mockRuns } from '@/mocks/runs'
import type { Run } from '@/types/run'

const RESPONSE_DELAY_MS = import.meta.env.MODE === 'test' ? 0 : 900

type FetchRunsOptions = {
  shouldFail?: boolean
}

export function fetchRuns({ shouldFail = false }: FetchRunsOptions = {}): Promise<Run[]> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) {
        reject(new Error('Runs service is unavailable. Please try again.'))
        return
      }
      resolve(structuredClone(mockRuns))
    }, RESPONSE_DELAY_MS)
  })
}
