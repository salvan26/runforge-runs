import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { BrandLogo } from '@/components/layout/BrandLogo'
import { WorkspaceNav } from '@/components/layout/WorkspaceNav'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'

const iconButtonClassName =
  'grid size-10 place-items-center rounded-lg text-primary-foreground transition-colors hover:bg-primary-foreground/10 focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none'

type MobileHeaderProps = {
  onUnavailableClick: (sectionName: string) => void
}

export function MobileHeader({ onUnavailableClick }: MobileHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground md:hidden">
      <BrandLogo />
      <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
        <SheetTrigger asChild>
          <button type="button" aria-label="Open menu" className={iconButtonClassName}>
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </SheetTrigger>
        <SheetContent
          side="left"
          showCloseButton={false}
          aria-describedby={undefined}
          className="gap-6 border-r-0 bg-primary p-4 text-primary-foreground data-[side=left]:w-72"
        >
          <div className="flex items-center justify-between">
            <BrandLogo />
            <SheetClose asChild>
              <button type="button" aria-label="Close menu" className={iconButtonClassName}>
                <X aria-hidden="true" className="size-5" />
              </button>
            </SheetClose>
          </div>
          <SheetTitle className="text-[11px] font-bold tracking-widest text-primary-foreground/50 uppercase">
            Workspace
          </SheetTitle>
          <WorkspaceNav
            onNavigate={() => setIsMenuOpen(false)}
            onUnavailableClick={(sectionName) => {
              setIsMenuOpen(false)
              onUnavailableClick(sectionName)
            }}
          />
        </SheetContent>
      </Sheet>
    </header>
  )
}
