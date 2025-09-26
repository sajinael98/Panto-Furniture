import { AppShell } from '@mantine/core'
import Hero from './Hero'
import WhyChooseUs from './WhyChooseUs'

const Main = () => {
  return (
    <AppShell.Main style={{ paddingTop: 0 }}>
      <Hero />
      
      <WhyChooseUs />
    </AppShell.Main>
  )
}

export default Main
