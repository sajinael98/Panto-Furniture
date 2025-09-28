import {
  ActionIcon,
  Box,
  Card,
  Flex,
  Image,
  Rating,
  Stack,
  Text,
} from '@mantine/core'
import { IconPlus } from '@tabler/icons-react'

export type ProductCardProps = {
  image: string
  category: string
  title: string
  rating: number
  price: number
}

const ProductCard = ({
  image,
  category,
  title,
  rating,
  price,
}: ProductCardProps) => {
  return (
    <Card shadow="sm" radius="lg" withBorder miw={250}>
      <Card.Section bg="gray.0">
        <Image src={image} alt={title} height={220} fit="contain" />
      </Card.Section>

      <Stack justify="space-between" h="100%" mt="md">
        <Box>
          <Text fz="sm" c="dimmed">
            {category}
          </Text>
          <Text fw={700} c="dark" lineClamp={1}>
            {title}
          </Text>
          <Rating value={rating} readOnly size="sm" />
        </Box>

        <Flex justify="space-between" align="center" mt="sm">
          <Text fw={600}>
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(price)}
          </Text>
          <ActionIcon size="lg" radius="xl" color="dark" variant="filled">
            <IconPlus size={18} />
          </ActionIcon>
        </Flex>
      </Stack>
    </Card>
  )
}

export default ProductCard
