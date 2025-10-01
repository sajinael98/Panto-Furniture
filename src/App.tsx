import { AppShell } from '@mantine/core'
import Header from './components/Header'
import Main from './components/Main'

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
    </AppShell>
  )
}

export default App
