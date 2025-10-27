import { Box, Flex, Title } from '@mantine/core'
import FeatureCard from './FeatureCard'

const features = [
  {
    title: 'Luxury facilities',
    description:
      'The advantage of hiring a workspace with us is that gives you comfortable service and all-around facilities.',
    link: '#',
  },
  {
    title: 'Affordable Price',
    description:
      'You can get a workspace of the highest quality at an affordable price and still enjoy the facilities that are oly here.',
    link: '#',
  },
  {
    title: 'Many Choices',
    description:
      'We provide many unique work space choices so that you can choose the workspace to your liking.',
    link: '#',
  },
]

const WhyChooseUsSection = () => {
  return (
    <Flex
      direction={{ base: 'column', md: 'row' }}
      gap={'md'}
      py={{
        base: 'calc(var(--mantine-spacing-xl) * 2)',
        md: 'calc(var(--mantine-spacing-xl) * 4)',
      }}
    >
      <Flex
        flex={1}
        justify={{ base: 'flex-start', md: 'center' }}
        align="flex-start"
      >
        <Title order={2} fz={{ base: 28, md: 36 }} fw={700}>
          Why <br /> Choosing Us
        </Title>
      </Flex>
      {features.map((f) => (
        <Box key={f.title} flex={1}>
          <FeatureCard {...f} />
        </Box>
      ))}
    </Flex>
  )
}

export default WhyChooseUsSection
