import { ArrowDownUp, ChevronDown } from 'lucide-react'
import { SORT_LABELS, SORT_VALUES } from '@/lib/runs'
import type { RunsSortValue } from '@/types/run'

type SortSelectProps = {
  value: RunsSortValue
  onChange: (value: RunsSortValue) => void
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <label className="relative flex shrink-0 items-center">
      <span className="sr-only">Sort runs</span>
      <ArrowDownUp
        aria-hidden="true"
        className="pointer-events-none absolute left-3 size-4 text-muted-foreground"
      />
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as RunsSortValue)}
        className="h-10 w-full appearance-none rounded-lg border border-input bg-card pr-9 pl-9 text-sm font-medium outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
      >
        {SORT_VALUES.map((sortValue) => (
          <option key={sortValue} value={sortValue}>
            {SORT_LABELS[sortValue]}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-3 size-4 text-muted-foreground"
      />
    </label>
  )
}
