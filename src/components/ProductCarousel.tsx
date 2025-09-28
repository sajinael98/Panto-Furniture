import { Carousel } from '@mantine/carousel'
import type { ProductCardProps } from './ProductCard'
import ProductCard from './ProductCard'

type ProductCarouselProps = {
  products: ProductCardProps[]
  slidesToShow?: number
}

const ProductCarousel = ({
  products,
  slidesToShow = 4,
}: ProductCarouselProps) => {
  return (
    <Carousel
      slideSize={{ base: '100%', sm: '80%', md: `${100 / slidesToShow}%` }}
      slideGap="md"
      withIndicators={false}
      w={{
        base: '80%',
      }}
      emblaOptions={{
        loop: true,
        dragFree: false,
        align: 'center',
      }}
      mx="auto"
      mb={60}
      withControls={false}
    >
      {products.map((product) => (
        <Carousel.Slide key={product.title}>
          <ProductCard {...product} />
        </Carousel.Slide>
      ))}
    </Carousel>
  )
}

export default ProductCarousel
