import { Anchor, Group, Text } from '@mantine/core'
import { IconArrowRight } from '@tabler/icons-react'
import type React from 'react'

type FeatureCardProps = {
  title: string
  description: string
  link: string
}

const FeatureCard: React.FC<FeatureCardProps> = (props) => {
  const { title, description, link } = props
  return (
    <div>
      <Text fw={700} fz="lg">
        {title}
      </Text>
      <Text c="dimmed" fz="sm" mt="xs" mb="sm">
        {description}
      </Text>
      <Anchor href={link} c="orange" fz="sm">
        <Group gap={4}>
          More Info <IconArrowRight size={14} />
        </Group>
      </Anchor>
    </div>
  )
}

export default FeatureCard
