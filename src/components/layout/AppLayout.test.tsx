import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { AppLayout } from '@/components/layout/AppLayout'

describe('AppLayout navigation', () => {
  it('opens the mobile menu with workspace links and closes it from the active link', async () => {
    const user = userEvent.setup()
    render(<AppLayout>content</AppLayout>)

    await user.click(screen.getByRole('button', { name: /open menu/i }))

    const menu = await screen.findByRole('dialog', { name: /workspace/i })
    expect(within(menu).getByRole('link', { name: 'Runs' })).toHaveAttribute('aria-current', 'page')

    await user.click(within(menu).getByRole('link', { name: 'Runs' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('explains that unavailable sections are coming soon', async () => {
    const user = userEvent.setup()
    render(<AppLayout>content</AppLayout>)

    await user.click(screen.getByRole('button', { name: /open menu/i }))
    const menu = await screen.findByRole('dialog', { name: /workspace/i })
    await user.click(within(menu).getByRole('button', { name: /projects/i }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText(/projects is coming soon/i)).toBeInTheDocument()
  })
})
