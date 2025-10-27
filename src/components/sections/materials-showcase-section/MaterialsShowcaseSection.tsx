import { Box, Flex, Grid, Image, Text, Title } from '@mantine/core'
import image1 from '@/assets/Group 48095417.png'
import image2 from '@/assets/Group 48095419.png'
import image3 from '@/assets/Rectangle 1446.png'
import SectionLink from '../../ui/SectionLink'

const MaterialsShowcaseSection = () => {
  return (
    <Flex
      direction={{ base: 'column-reverse', md: 'row' }}
      justify="space-between"
      align="center"
      gap="md"
      mb={{
        base: 'lg',
        md: 0,
      }}
    >
      <Box>
        <Text
          c="orange"
          tt="uppercase"
          size="sm"
          fw={500}
          mb="lg"
          mt={{ base: 0, md: 'lg' }}
        >
          Materials
        </Text>
        <Title order={2} fw={700} tt="capitalize" mb="lg">
          Very serious <br /> materials for making
          <br /> furniture
        </Title>
        <Text c="dimmed" maw={500} mb="xl">
          Because panto was very serious about designing furniture for our
          environment, using a very expensive and famous capital but at a
          relatively low price
        </Text>

        <SectionLink label="More Info" href="" />
      </Box>
      <Grid>
        <Grid.Col span={4}>
          <Image src={image1} />
          <Image src={image2} />
        </Grid.Col>
        <Grid.Col
          span={8}
          style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: 80 }}
        >
          <Image src={image3} />
        </Grid.Col>
      </Grid>
    </Flex>
  )
}

export default MaterialsShowcaseSection
