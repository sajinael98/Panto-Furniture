import {
  Anchor,
  AppShell,
  Badge,
  Box,
  Group,
  Text,
  ThemeIcon,
} from '@mantine/core'
import { IconChevronDown, IconShoppingBag } from '@tabler/icons-react'

const links = [
  { label: 'Furniture', withIcon: true },
  { label: 'Shop' },
  { label: 'About Us' },
  { label: 'Contact' },
]

const Header = () => {
  return (
    <AppShell.Header
      withBorder={false}
      style={{
        background: 'transparent',
        position: 'absolute',
        top: 0,
        width: '100%',
      }}
    >
      <Group h="100%" px="md" justify="space-between">
        {/* Logo */}
        <Text fw={700} fz={28} span>
          Panto
        </Text>

        {/* Links */}
        <Group gap="xl" visibleFrom="md">
          {links.map((link) => (
            <Anchor
              key={link.label}
              style={{ minHeight: 22, display: 'flex', alignItems: 'center' }}
              component="button"
              underline="never"
              c="dark"
              fz={14}
              fw={500}
            >
              <Group gap={4}>
                {link.label}
                {link.withIcon && (
                  <ThemeIcon variant="transparent" size={16} c="dark">
                    <IconChevronDown size={14} />
                  </ThemeIcon>
                )}
              </Group>
            </Anchor>
          ))}
        </Group>

        {/* Cart */}
        <Box pos="relative" w={24} h={24}>
          <IconShoppingBag size={24} />

          <Badge
            color="red"
            size="sm"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              transform: 'translate(50%, -10%)',
            }}
          >
            0
          </Badge>
        </Box>
      </Group>
    </AppShell.Header>
  )
}

export default Header
