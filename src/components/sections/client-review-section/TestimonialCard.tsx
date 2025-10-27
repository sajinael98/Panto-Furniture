import { Card, Image, Paper, Rating, Text, Title } from '@mantine/core'

interface TestimonialProps {
  name: string
  role: string
  message: string
  rating: number
  image: string
  avatar: string
}

const TestimonialCard = ({
  name,
  role,
  message,
  rating,
  image,
  avatar,
}: TestimonialProps) => {
  return (
    <Card radius="lg" shadow="lg" h={506} w="100%" pos="relative">
      <Image
        h="100%"
        w="100%"
        pos="absolute"
        top={0}
        left={0}
        src={image}
        style={{ borderRadius: 'inherit' }}
      />

      <Paper
        w={{ base: '90%', md: '95%' }}
        h={206}
        bg="white"
        pos="absolute"
        bottom={20}
        left="50%"
        style={{
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-end',
          paddingTop: 40,
          transition: 'transform 200ms ease',
        }}
        pb="md"
        radius="lg"
        shadow="sm"
      >
        <Image
          src={avatar}
          w={70}
          h={70}
          radius="50%"
          pos="absolute"
          top={-35}
          left="50%"
          style={{
            transform: 'translateX(-50%)',
            border: '4px solid white',
            borderRadius: '50%',
            objectFit: 'cover',
          }}
        />

        <Title order={4} fw={700} mb="xs" mt="sm">
          {name}
        </Title>

        <Text size="xs" c="dimmed" mb="md">
          {role}
        </Text>

        <Text
          size="sm"
          c="gray.8"
          fs="italic"
          mb="sm"
          maw="80%"
          mx="auto"
          ta="center"
          mih={50}
        >
          {message}
        </Text>

        <Rating value={rating} size="sm" />
      </Paper>
    </Card>
  )
}

export default TestimonialCard
