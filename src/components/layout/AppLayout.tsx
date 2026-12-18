import { useEffect, useState, type ReactNode } from 'react'
import { BrandLogo } from '@/components/layout/BrandLogo'
import { MobileHeader } from '@/components/layout/MobileHeader'
import { WorkspaceNav } from '@/components/layout/WorkspaceNav'

const NOTICE_TIMEOUT_MS = 3000

export function AppLayout({ children }: { children: ReactNode }) {
  const [notice, setNotice] = useState<string | null>(null)

  useEffect(() => {
    if (!notice) return
    const timeoutId = window.setTimeout(() => setNotice(null), NOTICE_TIMEOUT_MS)
    return () => window.clearTimeout(timeoutId)
  }, [notice])

  const showUnavailableNotice = (sectionName: string) => {
    setNotice(`${sectionName} is coming soon. Only Runs is available in this demo.`)
  }

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <MobileHeader onUnavailableClick={showUnavailableNotice} />

      <aside className="hidden bg-primary text-primary-foreground md:sticky md:top-0 md:flex md:h-dvh md:flex-col md:gap-8 md:p-5">
        <BrandLogo />
        <div>
          <p className="mb-2 px-3 text-[11px] font-bold tracking-widest text-primary-foreground/50 uppercase">
            Workspace
          </p>
          <WorkspaceNav onUnavailableClick={showUnavailableNotice} />
        </div>
      </aside>

      <main className="min-w-0 px-4 py-6 sm:px-6 md:px-10 md:py-10">{children}</main>

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
      >
        {notice && (
          <p className="rounded-xl bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-lg">
            {notice}
          </p>
        )}
      </div>
    </div>
  )
}
