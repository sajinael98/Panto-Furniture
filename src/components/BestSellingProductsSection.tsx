import { Box, Button, Tabs, Text, Title } from '@mantine/core'
import productImage1 from '../assets/p-1.png'
import productImage2 from '../assets/p-2.png'
import productImage3 from '../assets/p-3.png'
import productImage4 from '../assets/p-4.png'
import classes from './BestSellingProductsSection.module.css'
import ProductCarousel from './ProductCarousel'
import { IconArrowRight } from '@tabler/icons-react'

const categories = ['Chair', 'Beds', 'Sofa', 'Lamp']

export const products = [
  {
    id: 1,
    category: 'Chair',
    title: 'Sakarias Armchair',
    price: 392,
    rating: 5,
    image: productImage1,
  },
  {
    id: 2,
    category: 'Chair',
    title: 'Baltsar Chair',
    price: 299,
    rating: 5,
    image: productImage2,
  },
  {
    id: 3,
    category: 'Chair',
    title: 'Anjay Chair',
    price: 519,
    rating: 5,
    image: productImage3,
  },
  {
    id: 4,
    category: 'Chair',
    title: 'Nyantuy Chair',
    price: 921,
    rating: 5,
    image: productImage4,
  },
]

const BestSellingProductsSection = () => {
  return (
    <Box
      bg="gray.0"
      style={(theme) => ({
        marginLeft: `calc(-1 * ${theme.spacing.xl})`,
        marginRight: `calc(-1 * ${theme.spacing.xl})`,
      })}
      py={{
        base: 'xl',
        md: 'calc(var(--mantine-spacing-xl) * 1.5)',
      }}
    >
      <Title
        order={2} // h2
        fz={{ base: 24, md: 32 }}
        fw={700}
        ta="center"
        mx="auto"
        mb={32}
      >
        Best Selling Products
      </Title>

      <Tabs
        orientation="horizontal"
        variant="pills"
        radius="xl"
        defaultValue={categories[0]}
        classNames={{
          list: classes['category-list'],
          tab: classes['category-tab'],
        }}
      >
        <Tabs.List justify="center">
          {categories.map((c) => (
            <Tabs.Tab key={c} value={c}>
              {c}
            </Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs>

      <ProductCarousel products={products} />

      <Button
        display="block"
        mx="auto"
        variant="transparent"
        rightSection={<IconArrowRight size={20} />}
        color="orange"
      >
        View All
      </Button>
    </Box>
  )
}

export default BestSellingProductsSection
