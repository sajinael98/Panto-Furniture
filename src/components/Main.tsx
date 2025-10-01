import { AppShell } from '@mantine/core'
import Hero from './Hero'
import WhyChooseUs from './WhyChooseUs'
import BestSellingProductsSection from './BestSellingProductsSection'
import ExperienceSection from './ExperienceSection'

const Main = () => {
  return (
    <AppShell.Main style={{ paddingTop: 0 }}>
      <Hero />

      <WhyChooseUs />

      <BestSellingProductsSection />

      <ExperienceSection />
    </AppShell.Main>
  )
}

export default Main
