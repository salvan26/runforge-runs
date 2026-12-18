import { useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { RunsPage } from '@/pages/RunsPage'

function shouldSimulateError(): boolean {
  return new URLSearchParams(window.location.search).get('fail') === '1'
}

function App() {
  const [failFirstRequest] = useState(shouldSimulateError)

  return (
    <AppLayout>
      <RunsPage failFirstRequest={failFirstRequest} />
    </AppLayout>
  )
}

export default App
