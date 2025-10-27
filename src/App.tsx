import { AppShell } from '@mantine/core'
import { Footer, Header, Main } from './components/layout'

const App = () => {
  return (
    <AppShell
      header={{ height: 60 }}
      styles={(theme) => ({
        main: {
          paddingInline: theme.spacing.xl,
        },
      })}
    >
      <Header />

      <Main />

      <Footer />
    </AppShell>
  )
}

export default App
