import { CircleCheck, CircleX, Clock3, LoaderCircle, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { STATUS_LABELS } from '@/lib/runs'
import type { RunStatus } from '@/types/run'

const STATUS_APPEARANCE: Record<RunStatus, { Icon: LucideIcon; className: string }> = {
  queued: { Icon: Clock3, className: 'bg-status-queued-bg text-status-queued' },
  running: {
    Icon: LoaderCircle,
    className: 'bg-status-running-bg text-status-running [&>svg]:motion-safe:animate-spin',
  },
  succeeded: { Icon: CircleCheck, className: 'bg-status-succeeded-bg text-status-succeeded' },
  failed: { Icon: CircleX, className: 'bg-status-failed-bg text-status-failed' },
}

type StatusBadgeProps = {
  status: RunStatus
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { Icon, className: statusClassName } = STATUS_APPEARANCE[status]

  return (
    <Badge
      data-status={status}
      className={cn(
        'h-6 gap-1.5 px-2.5 text-[11px] font-bold tracking-wider uppercase',
        statusClassName,
        className,
      )}
    >
      <Icon aria-hidden="true" />
      {STATUS_LABELS[status]}
    </Badge>
  )
}
