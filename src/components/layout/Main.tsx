import { AppShell } from '@mantine/core'
import Hero from '../sections/hero-section'
import BestSellingProductsSection from '../sections/best-selling-products-section'
import WhyChooseUsSection from '../sections/why-choose-us-section'
import ExperienceSection from '../sections/experience-section'
import MaterialsShowcaseSection from '../sections/materials-showcase-section'
import ClientReviewSection from '../sections/client-review-section'

const Main = () => {
  return (
    <AppShell.Main style={{ paddingTop: 0 }}>
      <Hero />

      <WhyChooseUsSection />

      <BestSellingProductsSection />

      <ExperienceSection />

      <MaterialsShowcaseSection />

      <ClientReviewSection />
    </AppShell.Main>
  )
}

export default Main
