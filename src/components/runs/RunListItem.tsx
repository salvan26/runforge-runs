import { CalendarDays, GitBranch, Timer } from 'lucide-react'
import { RUN_ROW_GRID } from '@/components/runs/runRowGrid'
import { StatusBadge } from '@/components/runs/StatusBadge'
import { formatDateTime, formatDuration } from '@/lib/format'
import type { Run } from '@/types/run'

type RunListItemProps = {
  run: Run
  onSelect: (runId: string) => void
}

export function RunListItem({ run, onSelect }: RunListItemProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => onSelect(run.id)}
      className={`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-4 text-left transition-colors [grid-template-areas:"name_status""repo_repo""created_duration"] hover:bg-muted/70 focus-visible:bg-muted/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset lg:px-5 ${RUN_ROW_GRID}`}
    >
      <span className="min-w-0 [grid-area:name]">
        <span className="block truncate font-semibold">{run.name}</span>
        <span className="block font-mono text-xs text-muted-foreground">{run.id}</span>
      </span>

      <span className="min-w-0 text-sm [grid-area:repo]">
        <span className="block truncate font-medium">{run.repository}</span>
        <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
          <GitBranch aria-hidden="true" className="size-3 shrink-0" />
          <span className="truncate">{run.branch}</span>
        </span>
      </span>

      <span className="justify-self-end [grid-area:status] lg:justify-self-start">
        <StatusBadge status={run.status} />
      </span>

      <span className="flex items-center gap-1.5 text-sm text-muted-foreground [grid-area:created] lg:text-foreground">
        <CalendarDays aria-hidden="true" className="size-3.5 shrink-0 lg:hidden" />
        <span className="sr-only">Created </span>
        <time dateTime={run.createdAt}>{formatDateTime(run.createdAt)}</time>
      </span>

      <span className="flex items-center gap-1.5 justify-self-end text-sm text-muted-foreground tabular-nums [grid-area:duration] lg:text-foreground">
        <Timer aria-hidden="true" className="size-3.5 shrink-0 lg:hidden" />
        <span className="sr-only">Duration </span>
        {formatDuration(run.durationSeconds)}
      </span>
    </button>
  )
}
