import { AppShell } from '@mantine/core'
import Hero from './Hero'
import WhyChooseUs from './WhyChooseUs'
import BestSellingProductsSection from './BestSellingProductsSection'
import ExperienceSection from './ExperienceSection'
import MaterialsShowcaseSection from './materials-showcase-section'

const Main = () => {
  return (
    <AppShell.Main style={{ paddingTop: 0 }}>
      <Hero />

      <WhyChooseUs />

      <BestSellingProductsSection />

      <ExperienceSection />

      <MaterialsShowcaseSection />
    </AppShell.Main>
  )
}

export default Main
