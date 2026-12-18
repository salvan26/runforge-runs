import { cn } from '@/lib/utils'

const WORKSPACE_LINKS = ['Runs', 'Projects', 'Devboxes', 'Previews', 'Snapshots', 'Settings']
const ACTIVE_LINK = 'Runs'

const itemClassName =
  'flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none'

type WorkspaceNavProps = {
  onNavigate?: () => void
  onUnavailableClick: (sectionName: string) => void
}

export function WorkspaceNav({ onNavigate, onUnavailableClick }: WorkspaceNavProps) {
  return (
    <nav aria-label="Workspace">
      <ul className="flex flex-col gap-1">
        {WORKSPACE_LINKS.map((link) => (
          <li key={link}>
            {link === ACTIVE_LINK ? (
              <a
                href="/"
                aria-current="page"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate?.()
                }}
                className={cn(itemClassName, 'bg-primary-foreground font-semibold text-primary')}
              >
                {link}
              </a>
            ) : (
              <button
                type="button"
                aria-disabled="true"
                onClick={() => onUnavailableClick(link)}
                className={cn(
                  itemClassName,
                  'text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground',
                )}
              >
                {link}
                <span className="rounded-full bg-primary-foreground/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-primary-foreground/60 uppercase">
                  Soon
                </span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
