import { RunListItem } from '@/components/runs/RunListItem'
import { RUN_ROW_GRID } from '@/components/runs/runRowGrid'
import type { Run } from '@/types/run'

const COLUMN_TITLES = ['Run', 'Repository', 'Status', 'Created', 'Duration']

type RunsListProps = {
  runs: Run[]
  onSelectRun: (runId: string) => void
}

export function RunsList({ runs, onSelectRun }: RunsListProps) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div
        aria-hidden="true"
        className={`hidden gap-x-4 border-b px-5 py-3 text-[11px] font-bold tracking-widest text-muted-foreground uppercase lg:grid ${RUN_ROW_GRID}`}
      >
        {COLUMN_TITLES.map((title) => (
          <span key={title} className={title === 'Duration' ? 'text-right' : undefined}>
            {title}
          </span>
        ))}
      </div>
      <ul aria-label="Runs" className="divide-y">
        {runs.map((run) => (
          <li key={run.id}>
            <RunListItem run={run} onSelect={onSelectRun} />
          </li>
        ))}
      </ul>
    </div>
  )
}
