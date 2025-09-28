import { AppShell } from '@mantine/core'
import Hero from './Hero'
import WhyChooseUs from './WhyChooseUs'
import BestSellingProductsSection from './BestSellingProductsSection'

const Main = () => {
  return (
    <AppShell.Main style={{ paddingTop: 0 }}>
      <Hero />

      <WhyChooseUs />

      <BestSellingProductsSection />
    </AppShell.Main>
  )
}

export default Main
