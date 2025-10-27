import {
  Anchor,
  AppShell,
  Badge,
  Box,
  Burger,
  Drawer,
  Group,
  Stack,
  Text,
  ThemeIcon,
  rem,
} from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { IconChevronDown, IconShoppingBag } from '@tabler/icons-react'

const links = [
  { label: 'Furniture', withIcon: true },
  { label: 'Shop' },
  { label: 'About Us' },
  { label: 'Contact' },
]

const Header = () => {
  const [opened, { toggle, close }] = useDisclosure(false)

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
        <Text fw={700} fz={28} span c="white">
          Panto
        </Text>

        <Group gap="xl" visibleFrom="md">
          {links.map((link) => (
            <Anchor
              key={link.label}
              style={{ minHeight: 22, display: 'flex', alignItems: 'center' }}
              component="button"
              underline="never"
              c="white"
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

        <Group gap="md">
          <Box pos="relative" w={24} h={24}>
            <IconShoppingBag size={24} color="white" />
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

          <Burger
            opened={opened}
            onClick={toggle}
            hiddenFrom="md"
            color="white"
            size="sm"
          />
        </Group>
      </Group>

      <Drawer
        opened={opened}
        onClose={close}
        padding="xl"
        size="xs"
        title="Menu"
        overlayProps={{ opacity: 0.55, blur: 3 }}
      >
        <Stack>
          {links.map((link) => (
            <Anchor
              key={link.label}
              onClick={close}
              underline="never"
              c="dark"
              fz="md"
              fw={500}
            >
              <Group gap={6}>
                {link.label}
                {link.withIcon && (
                  <ThemeIcon variant="transparent" size={18} c="gray">
                    <IconChevronDown size={16} />
                  </ThemeIcon>
                )}
              </Group>
            </Anchor>
          ))}
        </Stack>
      </Drawer>
    </AppShell.Header>
  )
}

export default Header
