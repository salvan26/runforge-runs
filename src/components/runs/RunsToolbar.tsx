import { SearchInput } from '@/components/runs/SearchInput'
import { SortSelect } from '@/components/runs/SortSelect'
import { StatusFilter } from '@/components/runs/StatusFilter'
import type { RunsSortValue, StatusFilterValue } from '@/types/run'

type RunsToolbarProps = {
  query: string
  status: StatusFilterValue
  sort: RunsSortValue
  statusCounts?: Record<StatusFilterValue, number>
  onQueryChange: (query: string) => void
  onStatusChange: (status: StatusFilterValue) => void
  onSortChange: (sort: RunsSortValue) => void
}

export function RunsToolbar({
  query,
  status,
  sort,
  statusCounts,
  onQueryChange,
  onStatusChange,
  onSortChange,
}: RunsToolbarProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchInput value={query} onChange={onQueryChange} />
        <SortSelect value={sort} onChange={onSortChange} />
      </div>
      <StatusFilter value={status} counts={statusCounts} onChange={onStatusChange} />
    </div>
  )
}
