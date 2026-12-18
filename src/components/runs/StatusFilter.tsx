import { cn } from '@/lib/utils'
import { STATUS_FILTER_VALUES, STATUS_LABELS } from '@/lib/runs'
import type { StatusFilterValue } from '@/types/run'

type StatusFilterProps = {
  value: StatusFilterValue
  counts?: Record<StatusFilterValue, number>
  onChange: (value: StatusFilterValue) => void
}

function getFilterLabel(value: StatusFilterValue): string {
  return value === 'all' ? 'All' : STATUS_LABELS[value]
}

export function StatusFilter({ value, counts, onChange }: StatusFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter by status"
      className="flex flex-wrap gap-2"
    >
      {STATUS_FILTER_VALUES.map((filterValue) => {
        const isActive = filterValue === value
        return (
          <button
            key={filterValue}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filterValue)}
            className={cn(
              'inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:ring-3 focus-visible:ring-ring/40 focus-visible:outline-none',
              isActive
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted',
            )}
          >
            {getFilterLabel(filterValue)}
            {counts && (
              <span
                className={cn(
                  'min-w-5 rounded-full px-1.5 text-center text-xs tabular-nums',
                  isActive ? 'bg-primary-foreground/15' : 'bg-muted text-muted-foreground',
                )}
              >
                {counts[filterValue]}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
