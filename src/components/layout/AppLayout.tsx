import type { ReactNode } from 'react'
import { Cloud } from 'lucide-react'
import { cn } from '@/lib/utils'

const WORKSPACE_LINKS = ['Runs', 'Projects', 'Devboxes', 'Previews', 'Snapshots', 'Settings']
const ACTIVE_LINK = 'Runs'

function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Cloud aria-hidden="true" className="size-5 fill-current" />
      </span>
      <span className="text-lg font-extrabold tracking-tight">Runforge</span>
    </div>
  )
}

function WorkspaceNav({ className }: { className?: string }) {
  return (
    <nav aria-label="Workspace" className={className}>
      <ul className="flex gap-1 md:flex-col">
        {WORKSPACE_LINKS.map((link) => {
          const isActive = link === ACTIVE_LINK
          return (
            <li key={link}>
              <span
                aria-current={isActive ? 'page' : undefined}
                aria-disabled={isActive ? undefined : true}
                className={cn(
                  'block rounded-lg px-3 py-1.5 text-sm whitespace-nowrap',
                  isActive
                    ? 'bg-primary-foreground font-semibold text-primary'
                    : 'text-primary-foreground/60',
                )}
              >
                {link}
              </span>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="bg-primary text-primary-foreground md:sticky md:top-0 md:flex md:h-dvh md:flex-col md:gap-8 md:p-5">
        <div className="px-4 pt-4 md:p-0">
          <BrandLogo />
        </div>
        <div className="px-4 pt-4 pb-3 md:p-0">
          <p className="mb-2 hidden text-[11px] font-bold tracking-widest text-primary-foreground/50 uppercase md:block">
            Workspace
          </p>
          <WorkspaceNav className="-mx-4 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0" />
        </div>
      </aside>
      <main className="min-w-0 px-4 py-6 sm:px-6 md:px-10 md:py-10">{children}</main>
    </div>
  )
}
