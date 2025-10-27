import { Box, Flex, Image, Text, Title } from '@mantine/core'
import image from '@/assets/Rectangle-1446.png'
import classes from './ExperienceSection.module.css'
import SectionLink from '../../ui/SectionLink'

const ExperienceSection = () => {
  return (
    <Flex
      direction={{ base: 'column', md: 'row' }}
      justify="space-between"
      gap="md"
      pt={{
        base: 'md',
        md: 'calc(var(--mantine-spacing-xl) * 9)',
      }}
      pb={{
        base: 'md',
        md: 'calc(var(--mantine-spacing-xl) * 8)',
      }}
      mb={{
        base: 'lg',
        md: 0,
      }}
    >
      <Box className={classes['experiance-image-container']}>
        <Image className={classes['experiance-image']} src={image} />
      </Box>

      <Box>
        <Text
          c="orange"
          tt="uppercase"
          size="sm"
          fw={500}
          mb="lg"
          mt={{ base: 0, md: 'lg' }}
        >
          experiences
        </Text>
        <Title order={2} fw={700} tt="capitalize" mb="lg">
          we provide you
          <br /> the best experience
        </Title>
        <Text c="dimmed" maw={500} mb="xl">
          You don’t have to worry about the result because all of these
          interiors are made by people who are professionals in their fields
          with an elegant and luxurious style and with premium quality
          materials.
        </Text>

        <SectionLink label="More Info" href="" />
      </Box>
    </Flex>
  )
}

export default ExperienceSection
