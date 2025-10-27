import { Anchor, Group } from '@mantine/core'
import type { AnchorProps } from '@mantine/core'
import { IconArrowRight } from '@tabler/icons-react'

interface SectionLinkProps extends AnchorProps {
  href: string
  label: string
  iconSize?: number
  color?: string
}

const SectionLink = ({
  href,
  label,
  iconSize = 14,
  color = 'orange',
  ...props
}: SectionLinkProps) => {
  return (
    <Anchor href={href} c={color} fz="sm" {...props}>
      <Group gap={4} align="center">
        {label} <IconArrowRight size={iconSize} />
      </Group>
    </Anchor>
  )
}

export default SectionLink
