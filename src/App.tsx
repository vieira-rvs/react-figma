import { Button } from './components/Button'

function App() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16, padding: 32 }}>
      <Button>Button</Button>
      <Button showIcon>Button</Button>
      <Button disabled>Button</Button>
      <Button showIcon disabled>Button</Button>
    </main>
  )
}

export default App
