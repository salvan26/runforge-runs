import { useRef, useState, type ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { StatusBadge } from '@/components/runs/StatusBadge'
import { formatDateTime, formatDuration } from '@/lib/format'
import type { Run, RunStatus } from '@/types/run'

const MISSING_RESULT_TEXT: Record<RunStatus, string> = {
  queued: 'The run has not started yet. The result will appear after it finishes.',
  running: 'The agent is still working. The result will appear after the run finishes.',
  succeeded: 'The agent did not report a result for this run.',
  failed: 'The agent did not report a result for this run.',
}

type RunDetailsSheetProps = {
  run?: Run
  onClose: () => void
}

function DetailsSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
        {title}
      </h3>
      {children}
    </section>
  )
}

function RunDetails({ run }: { run: Run }) {
  const details = [
    { label: 'Repository', value: run.repository },
    { label: 'Branch', value: run.branch, isMono: true },
    {
      label: 'Created',
      value: <time dateTime={run.createdAt}>{formatDateTime(run.createdAt)}</time>,
    },
    { label: 'Duration', value: formatDuration(run.durationSeconds) },
  ]

  return (
    <div className="flex flex-col gap-6 overflow-y-auto px-5 pb-4">
      <DetailsSection title="Details">
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-2 rounded-xl border bg-background p-4 text-sm">
          {details.map(({ label, value, isMono }) => (
            <div key={label} className="contents">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className={isMono ? 'font-mono break-all' : 'font-medium break-words'}>{value}</dd>
            </div>
          ))}
        </dl>
      </DetailsSection>

      <DetailsSection title="Logs">
        {run.logs.length > 0 ? (
          <pre className="max-h-72 overflow-auto rounded-xl bg-primary p-4 font-mono text-xs leading-relaxed break-words whitespace-pre-wrap text-primary-foreground">
            {run.logs.join('\n')}
          </pre>
        ) : (
          <p className="text-sm text-muted-foreground">No logs yet.</p>
        )}
      </DetailsSection>

      <DetailsSection title="Result">
        {run.result ? (
          <p className="rounded-xl border bg-background p-4 text-sm leading-relaxed">{run.result}</p>
        ) : (
          <p className="text-sm text-muted-foreground">{MISSING_RESULT_TEXT[run.status]}</p>
        )}
      </DetailsSection>
    </div>
  )
}

export function RunDetailsSheet({ run, onClose }: RunDetailsSheetProps) {
  const [displayedRun, setDisplayedRun] = useState(run)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  if (run && run !== displayedRun) setDisplayedRun(run)

  return (
    <Sheet open={Boolean(run)} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent
        className="gap-0 bg-card data-[side=right]:w-full data-[side=right]:sm:max-w-xl"
        onOpenAutoFocus={() => {
          returnFocusRef.current =
            document.activeElement instanceof HTMLElement ? document.activeElement : null
        }}
        onCloseAutoFocus={(event) => {
          const elementToFocus = returnFocusRef.current
          if (elementToFocus?.isConnected && elementToFocus !== document.body) {
            event.preventDefault()
            elementToFocus.focus()
          }
        }}
      >
        {displayedRun && (
          <>
            <SheetHeader className="gap-3 p-5 pr-14">
              <StatusBadge status={displayedRun.status} />
              <SheetTitle className="text-xl font-bold">{displayedRun.name}</SheetTitle>
              <SheetDescription className="font-mono text-xs">{displayedRun.id}</SheetDescription>
            </SheetHeader>
            <RunDetails run={displayedRun} />
            <SheetFooter className="border-t p-5">
              <SheetClose asChild>
                <Button size="lg" variant="outline">
                  <ArrowLeft aria-hidden="true" />
                  Back to runs
                </Button>
              </SheetClose>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
