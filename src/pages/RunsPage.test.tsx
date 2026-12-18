import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '@/App'

async function renderLoadedApp() {
  const user = userEvent.setup()
  render(<App />)
  const runsList = await screen.findByRole('list', { name: 'Runs' })
  return { user, runsList }
}

function expectVisibleRuns(runNames: string[]) {
  const runsList = screen.getByRole('list', { name: 'Runs' })
  const items = within(runsList).getAllByRole('listitem')
  expect(items).toHaveLength(runNames.length)
  runNames.forEach((runName, index) => expect(items[index]).toHaveTextContent(runName))
}

function getStatusFilterButton(label: RegExp) {
  const filterGroup = screen.getByRole('group', { name: /filter by status/i })
  return within(filterGroup).getByRole('button', { name: label })
}

describe('Runs page', () => {
  it('shows a loading state and then the list of runs', async () => {
    render(<App />)
    expect(screen.getByRole('status')).toHaveTextContent(/loading runs/i)

    const runsList = await screen.findByRole('list', { name: 'Runs' })
    expect(within(runsList).getAllByRole('listitem')).toHaveLength(8)
  })

  it('filters runs by status', async () => {
    const { user } = await renderLoadedApp()

    await user.click(getStatusFilterButton(/^failed/i))

    expect(getStatusFilterButton(/^failed/i)).toHaveAttribute('aria-pressed', 'true')
    expect(getStatusFilterButton(/^all/i)).toHaveAttribute('aria-pressed', 'false')
    expectVisibleRuns(['Migrate billing webhooks', 'Upgrade to React 19'])
    expect(window.location.search).toContain('status=failed')
  })

  it('searches by run name or repository together with the status filter', async () => {
    const { user } = await renderLoadedApp()
    const searchInput = screen.getByRole('searchbox', { name: /search runs/i })

    await user.type(searchInput, 'PAYMENTS')
    expectVisibleRuns(['Fix checkout tests', 'Migrate billing webhooks'])

    await user.click(getStatusFilterButton(/^succeeded/i))
    expectVisibleRuns(['Fix checkout tests'])

    await user.clear(searchInput)
    await user.type(searchInput, 'auth refactor')
    expect(screen.queryByRole('list', { name: 'Runs' })).not.toBeInTheDocument()
    expect(screen.getByText(/no runs found/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /reset filters/i }))
    expect(searchInput).toHaveValue('')
    expect(within(screen.getByRole('list', { name: 'Runs' })).getAllByRole('listitem')).toHaveLength(8)
  })

  it('opens run details and returns to the list', async () => {
    const { user, runsList } = await renderLoadedApp()

    await user.click(within(runsList).getByRole('button', { name: /fix checkout tests/i }))

    const dialog = await screen.findByRole('dialog', { name: 'Fix checkout tests' })
    expect(within(dialog).getByText('Succeeded')).toBeInTheDocument()
    expect(within(dialog).getByText('fix/checkout-flaky-tests')).toBeInTheDocument()
    expect(within(dialog).getByText('6m 52s')).toBeInTheDocument()
    expect(within(dialog).getByText(/148 tests passed/)).toBeInTheDocument()
    expect(within(dialog).getByText(/fixed 3 flaky checkout tests/i)).toBeInTheDocument()
    expect(window.location.search).toContain('run=run_1047')

    await user.click(within(dialog).getByRole('button', { name: /back to runs/i }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(window.location.search).not.toContain('run=')
  })

  it('shows details of a run without duration and result', async () => {
    const { user, runsList } = await renderLoadedApp()

    await user.click(within(runsList).getByRole('button', { name: /auth refactor/i }))

    const dialog = await screen.findByRole('dialog', { name: 'Auth refactor' })
    expect(within(dialog).getByText('—')).toBeInTheDocument()
    expect(within(dialog).getByText(/the agent is still working/i)).toBeInTheDocument()
  })

  it('shows an error and loads runs after retry', async () => {
    window.history.replaceState(null, '', '/?fail=1')
    const user = userEvent.setup()
    render(<App />)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(/couldn.t load runs/i)

    await user.click(within(alert).getByRole('button', { name: /retry/i }))
    expect(await screen.findByRole('list', { name: 'Runs' })).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
