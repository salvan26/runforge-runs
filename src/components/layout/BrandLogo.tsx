import { Cloud } from 'lucide-react'

export function BrandLogo() {
  return (
    <a
      href="/"
      aria-label="Runforge, go to Runs"
      className="flex w-fit items-center gap-2.5 rounded-lg transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-primary-foreground/60 focus-visible:outline-none"
    >
      <span className="grid size-9 place-items-center rounded-lg bg-primary-foreground/10">
        <Cloud aria-hidden="true" className="size-5 fill-current" />
      </span>
      <span className="text-lg font-extrabold tracking-tight">Runforge</span>
    </a>
  )
}
