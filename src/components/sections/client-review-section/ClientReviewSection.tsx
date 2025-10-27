import avatar3 from '@/assets/Ellipse-1131-(1).png'
import avatar2 from '@/assets/Ellipse-1131-(2).png'
import avatar1 from '@/assets/Ellipse-1131.png'
import image1 from '@/assets/unsplash__HqHX3LBN18.png'
import image3 from '@/assets/unsplash_h2_3dL9yLpU.png'
import image2 from '@/assets/unsplash_JaXs8Tk5Iww.png'
import { Carousel } from '@mantine/carousel'
import { Box, Text, Title } from '@mantine/core'
import TestimonialCard from './TestimonialCard'

export const testimonials = [
  {
    name: 'Bang Upin',
    role: 'Pedagang Asongan',
    message:
      'Terimakasih banyak, kini ruanganku menjadi lebih mewah dan terlihat mahal',
    rating: 4,
    image: image1,
    avatar: avatar1,
  },
  {
    name: 'Ibuk Sukijan',
    role: 'Ibu Rumah Tangga',
    message:
      'Makasih Panto, aku sekarang berasa tinggal di apartment karena barang-barang yang terlihat mewah',
    rating: 4,
    image: image2,
    avatar: avatar2,
  },
  {
    name: 'Mpok Ina',
    role: 'Karyawan Swasta',
    message: 'Sangat terjangkau untuk kantong saya yang tidak terlalu banyak',
    rating: 4,
    image: image3,
    avatar: avatar3,
  },
]

const ClientReviewSection = () => {
  return (
    <Box
      pt={{
        md: 'calc(var(--mantine-spacing-xl) * 7)',
      }}
      pb={{
        md: 'calc(var(--mantine-spacing-xl) * 5)',
      }}
    >
      <Text
        c="orange"
        tt="uppercase"
        size="sm"
        fw={500}
        mb={8}
        mx="auto"
        w="fit-content"
      >
        Testimonials
      </Text>

      <Title
        order={2}
        fw={700}
        mx="auto"
        w="fit-content"
        mb="calc(var(--mantine-spacing-xl) * 2)"
      >
        Our Client Reviews
      </Title>

      <Carousel
        slideSize={{
          base: '100%',
          sm: '80%',
          md: `${100 / testimonials.length}%`,
        }}
        slideGap="md"
        withIndicators={false}
        w={{ base: '85%', md: '80%' }}
        emblaOptions={{
          loop: true,
          dragFree: false,
          align: 'center',
        }}
        mx="auto"
        mb={60}
        withControls={false}
      >
        {testimonials.map((t) => (
          <Carousel.Slide key={t.name}>
            <TestimonialCard {...t} />
          </Carousel.Slide>
        ))}
      </Carousel>
    </Box>
  )
}

export default ClientReviewSection
