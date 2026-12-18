import { CloudAlert, RotateCw, SearchX } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

const SKELETON_ROWS = 5

export function RunsSkeleton() {
  return (
    <div role="status" aria-live="polite" className="overflow-hidden rounded-2xl border bg-card">
      <span className="sr-only">Loading runs…</span>
      <ul aria-hidden="true" className="divide-y">
        {Array.from({ length: SKELETON_ROWS }, (_, index) => (
          <li key={index} className="flex items-center gap-4 px-4 py-5 md:px-5">
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-4 w-2/5" />
              <Skeleton className="h-3 w-1/4" />
            </div>
            <Skeleton className="hidden h-4 w-1/5 md:block" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </li>
        ))}
      </ul>
    </div>
  )
}

type StateMessageProps = {
  icon: ReactNode
  title: string
  description: ReactNode
  action: ReactNode
  role?: 'alert'
}

function StateMessage({ icon, title, description, action, role }: StateMessageProps) {
  return (
    <div
      role={role}
      className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-card px-6 py-14 text-center"
    >
      <span className="grid size-12 place-items-center rounded-full bg-muted text-foreground">
        {icon}
      </span>
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="max-w-sm text-sm text-muted-foreground">{description}</p>
      <div className="mt-2">{action}</div>
    </div>
  )
}

type ErrorStateProps = {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <StateMessage
      role="alert"
      icon={<CloudAlert aria-hidden="true" className="size-6" />}
      title="Couldn’t load runs"
      description={message}
      action={
        <Button size="lg" onClick={onRetry}>
          <RotateCw aria-hidden="true" />
          Retry
        </Button>
      }
    />
  )
}

type EmptyStateProps = {
  onReset: () => void
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <StateMessage
      icon={<SearchX aria-hidden="true" className="size-6" />}
      title="No runs found"
      description="No runs match the current search and status filter. Try another query or reset the filters."
      action={
        <Button size="lg" variant="outline" onClick={onReset}>
          Reset filters
        </Button>
      }
    />
  )
}
